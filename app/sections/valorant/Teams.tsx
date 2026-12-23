// /valorant/teams: the pro teams, ?team=<vlr.gg id> opens one. Live from vlr.orlandomm.net, a free community API that
// reads vlr.gg: anything it sends may be missing, so every field is checked before it's drawn.
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router';
import { useParam } from './param';
import { Pick } from './Pick';
import { Section } from './Section';
import { Banner } from './Banner';

const API = 'https://vlr.orlandomm.net/api/v1/teams';
interface Team { id: string; name: string; img: string; country: string }
interface Person { id: string; user: string; name?: string; img?: string; country?: string; tag?: string }
interface Side { name: string; tag?: string; logo?: string; points?: string }
interface Match { match: { id: string; url: string }; event: { name: string }; teams: Side[]; utc: string }
interface Detail { info: { name: string; tag?: string; logo?: string }; players?: Person[]; staff?: Person[]; results?: Match[]; upcoming?: Match[]; events?: Array<{ name: string; results?: string[]; year?: string }> }

const cache = new Map<string, Promise<unknown>>();
function load<T>(url: string): Promise<T> {
  let p = cache.get(url);
  if (!p) {
    p = fetch(url, { signal: AbortSignal.timeout(15000) }).then(r => (r.ok ? r.json() : Promise.reject(new Error(String(r.status))))).then(j => {
      if (!j?.data) throw new Error('empty answer');
      return j.data;
    });
    p.catch(() => cache.delete(url)); // the next try asks again
    cache.set(url, p);
  }
  return p as Promise<T>;
}
/** undefined = loading, null = failed */
function useLoad<T>(url: string): [T | null | undefined, () => void] {
  const [got, setGot] = useState<{ url: string; data: T | null } | null>(null);
  const [n, again] = useState(0);
  useEffect(() => {
    if (!url) return;
    let on = true;
    setGot(null);
    load<T>(url).then(data => on && setGot({ url, data }), err => { console.warn('Pro teams unavailable:', err); if (on) setGot({ url, data: null }); });
    return () => { on = false; };
  }, [url, n]);
  return [got && got.url === url ? got.data : undefined, () => again(x => x + 1)];
}

// The main list is only the top of each region and skips teams as big as Sentinels, so the four big regions' own lists
// fill it in. Those come without names: the team's address has one ("g2-esports"), good enough until its page is opened.
const REGIONS = ['na', 'eu', 'ap', 'br'];
const fromUrl = (url?: string) => (url?.split('/').pop() || '').split('-').filter(Boolean)
  .map(w => (w.length < 3 || /^[^aeiouy]{3}$/.test(w) || /\d/.test(w) ? w.toUpperCase() : w[0].toUpperCase() + w.slice(1))).join(' ');

const img = (s?: string) => (s && /^https:\/\/[^/]/.test(s) && !/\/tmp\/vlr\.png|\/ph\/sil/.test(s) ? s : '');
const flag = (cc?: string) => (cc && /^[a-z]{2}$/.test(cc) ? new Intl.DisplayNames(['en'], { type: 'region' }).of(cc.toUpperCase()) : '');
const when = (utc: string, time = false) => {
  const d = new Date(utc);
  return isNaN(+d) ? '' : d.toLocaleString('en-US', time ? { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' } : { month: 'short', day: 'numeric', year: 'numeric' });
};
const Logo = ({ src, name, size }: { src?: string; name: string; size: number }) =>
  img(src) ? <img src={img(src)} alt="" width={size} height={size} loading="lazy" decoding="async" /> : <span className="vtm-nologo" aria-hidden="true">{name.slice(0, 2) || '?'}</span>;

export function Teams() {
  const id = useParam('team').replace(/\D/g, '');
  const [teams, retry] = useLoad<Team[]>(API + '?limit=200');
  const [team, retryTeam] = useLoad<Detail>(id ? `${API}/${id}` : '');
  const [query, setQuery] = useState('');
  const [country, setCountry] = useState('');
  const panel = useRef<HTMLElement>(null);

  const [more, setMore] = useState<Team[]>([]);
  useEffect(() => {
    let on = true;
    for (const r of REGIONS) {
      load<Array<Omit<Team, 'name'> & { url?: string }>>(`${API}?region=${r}&limit=40`)
        .then(l => { if (on) setMore(m => [...m, ...l.map(t => ({ ...t, name: fromUrl(t.url) }))]); }, () => {}); // the main list still stands
    }
    return () => { on = false; };
  }, []);

  const named = useMemo(() => {
    const byId = new Map<string, Team>(); // teams repeat, within a list and between them: the first, named one stays
    for (const t of [...(Array.isArray(teams) ? teams : []), ...(teams ? more : [])]) if (t.id && t.name && !byId.has(t.id)) byId.set(t.id, t);
    return [...byId.values()];
  }, [teams, more]);
  const countries = useMemo(() => [...new Set(named.map(t => t.country).filter(Boolean))].sort(), [named]);
  const words = query.trim().toLowerCase();
  const shown = named.filter(t => (!country || t.country === country) && (!words || t.name.toLowerCase().includes(words)));
  useEffect(() => { if (id) panel.current?.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }, [id]);

  return (
    <>
      <Banner agent="omen" color="#363a75" title="Pro Teams">Rosters, next matches and latest results, live.</Banner>

      {id && (
        <section className="ct-sec vtm-open" ref={panel} aria-labelledby="vtmOpen" aria-busy={team === undefined}>
          <header className="vtm-head">
            <Logo src={team?.info.logo} name={team?.info.name || ''} size={72} />
            <div><h2 className="ct-title" id="vtmOpen">{team ? team.info.name : team === null ? 'Team not found' : 'Loading…'}</h2>{team?.info.tag && <p>{team.info.tag}</p>}</div>
            <Link className="xh-key" to={{ search: '' }} preventScrollReset>Close</Link>
          </header>
          {team === null && <p className="vtm-msg">This team's page isn't answering. <button type="button" className="xh-key" onClick={retryTeam}>Try again</button></p>}
          {team && (
            <>
              <h3 className="vtm-sub">Roster</h3>
              {team.players?.length ? <ul className="vtm-people">{team.players.map(p => <PersonCard key={p.id} p={p} />)}</ul> : <p className="vtm-msg">No players listed right now.</p>}
              {!!team.staff?.length && <p className="vtm-staff">{team.staff.map(p => `${p.user}${p.tag ? ` (${p.tag})` : ''}`).join(' · ')}</p>}
              <div className="vtm-cols">
                <div>
                  <h3 className="vtm-sub">Next matches</h3>
                  {team.upcoming?.length ? <ul className="vtm-matches">{team.upcoming.slice(0, 5).map(m => <MatchRow key={m.match.id} m={m} me={team.info.name} />)}</ul> : <p className="vtm-msg">Nothing scheduled.</p>}
                </div>
                <div>
                  <h3 className="vtm-sub">Latest results</h3>
                  {team.results?.length ? <ul className="vtm-matches">{team.results.slice(0, 5).map(m => <MatchRow key={m.match.id} m={m} me={team.info.name} done />)}</ul> : <p className="vtm-msg">No results yet.</p>}
                </div>
              </div>
            </>
          )}
        </section>
      )}

      <Section id="vtmTitle" title="Find a team" last jett="Pick a team to see who plays, who's next and how it's going. Yes, I have a favourite. No, I won't say.">
        <div className="vsk-bar vtm-bar">
          <label className="lb-search" htmlFor="vtmQ">
            <input className="lb-search-input" id="vtmQ" type="search" placeholder="Find a team" autoComplete="off" spellCheck={false} maxLength={40} value={query} onChange={e => setQuery(e.target.value)} />
          </label>
          <Pick label="Country or region" value={country} onChange={setCountry} options={[{ value: '', text: 'Everywhere' }, ...countries.map(x => ({ value: x, text: x }))]} />
        </div>
        {teams === null && <p className="vtm-msg">The team list isn't answering right now. <button type="button" className="xh-key" onClick={retry}>Try again</button></p>}
        {teams === undefined && <ul className="vtm-list" aria-hidden="true">{Array.from({ length: 12 }, (_, i) => <li key={i} className="vtm-skel" />)}</ul>}
        {teams && (
          <ul className="vtm-list">
            {shown.map(t => (
              <li key={t.id}>
                <Link to={{ search: '?team=' + t.id }} preventScrollReset aria-current={t.id === id || undefined}>
                  <Logo src={t.img} name={t.name} size={44} /><span><b>{t.name}</b><small>{t.country}</small></span>
                </Link>
              </li>
            ))}
          </ul>
        )}
        {teams && !shown.length && <p className="vtm-msg">No team by that name here.</p>}
        <p className="ve-wait">Team data comes from vlr.gg through a free community service, so it can lag a little behind.</p>
      </Section>
    </>
  );
}

function PersonCard({ p }: { p: Person }) {
  return (
    <li>
      {img(p.img) ? <img src={img(p.img)} alt="" width="96" height="96" loading="lazy" decoding="async" /> : <span className="vtm-nologo" aria-hidden="true">{p.user.slice(0, 2)}</span>}
      <b>{p.user}</b>{p.name && <small>{p.name}</small>}{flag(p.country) && <small>{flag(p.country)}</small>}
    </li>
  );
}

function MatchRow({ m, me, done }: { m: Match; me: string; done?: boolean }) {
  const mine = m.teams.find(t => t.name === me), other = m.teams.find(t => t !== mine);
  const a = Number(mine?.points), b = Number(other?.points);
  const state = done && a !== b && !isNaN(a) && !isNaN(b) ? (a > b ? 'Won' : 'Lost') : '';
  return (
    <li>
      <a href={/^https:\/\/www\.vlr\.gg\//.test(m.match.url) ? m.match.url : 'https://www.vlr.gg/'} target="_blank" rel="noopener">
        <Logo src={other?.logo} name={other?.name || ''} size={32} />
        <span><b>{other?.name ? `vs ${other.name}` : 'Opponent to be decided'}</b><small>{m.event.name} · {when(m.utc, !done)}</small></span>
        {state && <strong data-s={state === 'Won' ? 'ok' : 'no'}>{state} {a}–{b}</strong>}
      </a>
    </li>
  );
}
