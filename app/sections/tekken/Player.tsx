// Look up a Tekken 8 player: their rating with every fighter and their last ranked games.
import { useEffect, useState, type CSSProperties } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { playerPage } from './Boards';
import { withBase } from '~/shell/paths';
import { by, F, TOOLS } from './data';
import { num, useLive } from './live';
import { Face, Page } from './Page';
import { codeOf, readPlayer, readSearch, type Found, type Player as Profile } from './wank';

const SITE = 'https://wank.wavu.wiki';
/** Their page doesn't let other sites read it, so it comes through our own address: public/_redirects on Netlify, vite.config.ts here. GitHub Pages can't. */
const get = (path: string) => fetch('/api/tekken' + path, { signal: AbortSignal.timeout(20000) }).then(r => { if (!r.ok) throw Error(String(r.status)); return r.text(); });
const idOf = (name: string) => F.find(f => f.name.replace(/ Jr\.$/, '') === name || f.name === name)?.id;
const ago = (s: number) => { const d = Math.floor((Date.now() / 1000 - s) / 86400); return d < 1 ? 'today' : d === 1 ? 'yesterday' : d < 60 ? `${d} days ago` : new Date(s * 1000).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }); };
const Who = ({ name, size }: { name: string; size: number }) => { const id = idOf(name); return id ? <Face game="8" id={id} size={size} /> : <span className="tp-face" style={{ '--s': size + 'px' } as CSSProperties} />; };
const SHOWN = 50;

type State = { at: 'start' } | { at: 'wait' } | { at: 'found'; list: Found[]; q: string; saved?: boolean } | { at: 'player'; p: Profile } | { at: 'fail'; code: string | null };
function Card({ p }: { p: Profile }) {
  const games = p.games.slice(0, SHOWN), won = games.filter(g => g.score[0] > g.score[1]).length, [top] = p.rated, all = p.rated.reduce((n, r) => n + r.games, 0), id = top && idOf(top.fighter);
  return (
    <>
      <section className="pl-head tk-box" style={{ '--ac': id ? by[id].ac : '#444' } as CSSProperties}>
        {top && <Who name={top.fighter} size={132} />}
        <div><h2>{p.name}</h2><p>{[p.region, p.code.match(/.{4}/g)!.join('-')].filter(Boolean).join(', ')}</p></div>
        <dl>
          {top && <div><dt>Best rating</dt><dd>{num(top.rating)}</dd></div>}
          {games.length > 0 && <div><dt>Win rate, last {games.length}</dt><dd>{Math.round((won / games.length) * 100)}%</dd></div>}
          <div><dt>Ranked games</dt><dd>{num(all)}</dd></div>
        </dl>
      </section>
      {p.rated.length > 0 && <><h2 className="tk-h2">Fighters</h2>
        <ul className="pl-f">{p.rated.map(r => <li key={r.fighter} className="tk-box"><Who name={r.fighter} size={52} /><span><b>{idOf(r.fighter) ? by[idOf(r.fighter)!].name : r.fighter}</b><small>{num(r.games)} {r.games === 1 ? 'game' : 'games'}, {ago(r.seen)}</small></span><strong>{num(r.rating)}{!r.sure && <small>still settling</small>}</strong></li>)}</ul></>}
      {games.length > 0 && <><h2 className="tk-h2">Last games</h2>
        <ol className="pl-g tk-box">{games.map((g, i) => { const win = g.score[0] > g.score[1]; return (
          <li key={g.at + '-' + i} className={win ? 'is-won' : undefined}><strong>{g.score.join('-')}<small>{win ? 'Won' : 'Lost'}</small></strong><Who name={g.mine} size={40} /><span className="pl-vs">vs</span><Who name={g.theirs} size={40} /><a href={playerPage(g.foeCode)}><b>{g.foe}</b><small>{idOf(g.theirs) ? by[idOf(g.theirs)!].name : g.theirs}</small></a><em className={g.change > 0 ? 'is-plus' : g.change < 0 ? 'is-bad' : undefined}>{g.change > 0 && '+'}{g.change}</em><time dateTime={new Date(g.at * 1000).toISOString()}>{ago(g.at)}</time></li>); })}</ol></>}
      <p className="tk-note">The rating is Wavu Wank’s, not the game’s own rank. It goes up when you beat strong players. <a href={`${SITE}/player/${p.code}`} target="_blank" rel="noreferrer">{p.name} on Wavu Wank</a> has every game.</p>
    </>
  );
}

/** The name you typed first, then the ones that start with it. */
const byName = (l: Found[], q: string) => { const n = q.trim().toLowerCase(), far = (f: Found) => { const x = f.name.toLowerCase(); return x === n ? 0 : x.startsWith(n) ? 1 : 2; }; return [...l].sort((a, b) => far(a) - far(b)); };
export function Player() {
  const live = useLive(), { search } = useLocation(), go = useNavigate(), [q, setQ] = useState(''), [s, set] = useState<State>({ at: 'start' });
  useEffect(() => {
    const at = new URLSearchParams(search), code = codeOf(at.get('id') ?? ''), name = (at.get('q') ?? '').trim(); let here = true; setQ(name || at.get('id') || '');
    if (!code && !name) { set({ at: 'start' }); return; }
    set({ at: 'wait' });
    (code ? get('/player/' + code).then((h): State => { const p = readPlayer(h, code); if (!p) throw Error('page'); return { at: 'player', p }; })
      : get('/player/search?q=' + encodeURIComponent(name)).then((h): State => ({ at: 'found', list: readSearch(h), q: name })))
      .catch((): State => { // the ones on the boards are in the site's own copy
        const known = name ? live.regions.flatMap(r => r.top).filter((t, i, l) => t[0].toLowerCase().includes(name.toLowerCase()) && l.findIndex(x => x[1] === t[1]) === i).map(t => ({ code: t[1], name: t[0] })) : [];
        return known.length ? { at: 'found', list: known, q: name, saved: true } : { at: 'fail', code };
      }).then(n => { if (here) set(n); });
    return () => { here = false; };
  }, [search]); // eslint-disable-line react-hooks/exhaustive-deps
  const best = live.regions.map(r => ({ region: r.name, t: r.top[0] }));
  return (
    <Page id="player" line="Look up any Tekken 8 player: their rating, their fighters and their last ranked games.">
      <form className="pl-find" role="search" onSubmit={e => { e.preventDefault(); const v = q.trim(); if (v) go(codeOf(v) ? '?id=' + codeOf(v) : '?q=' + encodeURIComponent(v)); }}>
        <div className="tk-find"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></svg>
          <input type="search" value={q} onChange={e => setQ(e.target.value)} aria-label="Player’s name or Tekken ID" placeholder="Name or Tekken ID" autoComplete="off" spellCheck={false} maxLength={40} /></div>
        <button type="submit" className="tk-key is-red" disabled={!q.trim() || s.at === 'wait'}>Search</button>
      </form>
      <div aria-live="polite">
        {s.at === 'wait' && <p className="tp-none tp-wait">Looking them up.</p>}
        {s.at === 'fail' && <div className="tp-none"><p>The player pages can’t be reached right now.</p><a className="tk-key" href={SITE + (s.code ? '/player/' + s.code : '/')} target="_blank" rel="noreferrer">Open it on Wavu Wank</a></div>}
        {s.at === 'found' && (s.list.length ? <><p className="tp-lead">{s.saved ? 'The search can’t be reached right now. These are on the boards:' : `${s.list.length} ${s.list.length === 1 ? 'player' : 'players'} called something like “${s.q}”. The code tells them apart.`}</p>
          <ul className="pl-l">{byName(s.list, s.q).map(f => <li key={f.code}><a className="tk-box" href={playerPage(f.code)}><b>{f.name}</b><small>{f.code.match(/.{4}/g)!.join('-')}</small></a></li>)}</ul></>
          : <p className="tp-none">Nobody is called “{s.q}”. The Tekken ID under your name in the game always works.</p>)}
        {s.at === 'player' && <Card key={s.p.code} p={s.p} />}
      </div>
      {s.at === 'start' && <><h2 className="tk-h2">First in each region</h2>
        <ul className="pl-f is-first">{best.map(({ region, t }) => <li key={region}><a className="tk-box" href={playerPage(t[1])}>{t[2] >= 0 && <Face game="8" id={live.ids[t[2]]} size={52} />}<span><b>{t[0]}</b><small>{region}</small></span><strong>{num(t[4])}</strong></a></li>)}
          <li><a className="tk-box" href={withBase('/tekken/leaderboards')}><img src={withBase(TOOLS.find(t => t.link === '/tekken/leaderboards')!.icon)} alt="" width="40" height="40" /><span><b>All 100 of each</b><small>Leaderboards</small></span></a></li></ul>
        <p className="tk-note">The rating goes up when you beat strong players. It comes from <a href="https://wank.wavu.wiki/" target="_blank" rel="noreferrer">Wavu Wank</a>, not from the game.</p></>}
    </Page>
  );
}
