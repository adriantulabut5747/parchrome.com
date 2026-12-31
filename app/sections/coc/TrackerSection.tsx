// The Player tracker on /coc/: one search for players and clans, and a 3D phone that leans toward it and swings round
// to face you with the answer. Before a search it shows the last player or clan opened on this device, else an example.
// The full pages it opens are /coc/player/<TAG> and /coc/clan/<TAG> (tracker/). Drawing the phone: phone.ts.

import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from 'react';
import { withBase } from '~/shell/paths';
import camp from './art/camp.webp';
import front from './art/phone-front.webp';
import turned from './art/phone-turn.webp';
import { readLookup } from './lookup';
import { pose, put, swing } from './phone';
import { api, clanHref, find, message, num, playerHref, readRecent, saveRecent, thIcon, type Any, type Recent } from './tracker/core';
import './tracker-section.css';

type Kind = 'player' | 'clan';
type Shown = { kind: Kind; d: Any };
type View = Shown | { kind: 'list'; name: string; all: Shown[] } | { kind: 'wait' };

const WALL = import.meta.glob<string>('./tracker/art/*.webp', { eager: true, query: '?url', import: 'default' });
const HINT = 'The tag sits under the name in the game.';
const badges = (id: string) => ({ small: `https://api-assets.clashofclans.com/badges/70/${id}.png`, medium: `https://api-assets.clashofclans.com/badges/200/${id}.png` });
const ASCENDERE = badges('hoeu9IEsBCOUOoPkJ6jquo0mG3J8ls4l7zA1wt0AjEA');
const EXAMPLES: Recent[] = [{ kind: 'player', tag: 'LL9PUCG8V', name: 'Wild_Parkour', th: 19 }, { kind: 'clan', tag: '2GYPGPJP9', name: 'ASCENDERE', icon: ASCENDERE.small }];
/** The example player as the game had them on December 29, 2026: what the phone shows until the live answer is in. */
const EXAMPLE: Shown = {
  kind: 'player',
  d: {
    tag: '#LL9PUCG8V', name: 'Wild_Parkour', townHallLevel: 19, expLevel: 241, warStars: 2228, bestTrophies: 6012,
    leagueTier: { name: 'Legend League III', iconUrls: { small: 'https://api-assets.clashofclans.com/leaguetiers/125/BvEu_UE53UzADvTRiU9AdyOrlvb1RqvBmMau_uX6xm0.png' } },
    clan: { name: 'ASCENDERE', badgeUrls: ASCENDERE },
    achievements: [{ name: 'Conqueror', value: 6613 }, { name: 'Friend in Need', value: 38693 }],
    heroes: Object.entries({ 'Barbarian King': 110, 'Archer Queen': 105, 'Grand Warden': 85, 'Royal Champion': 55, 'Minion Prince': 95, 'Dragon Duke': 25 }).map(([name, level]) => ({ name, level, village: 'home' })),
  },
};

const bare = (tag: string) => tag.replace('#', '');
const get = (kind: Kind, tag: string): Promise<Shown> => api(`type=${kind}&tag=${bare(tag)}`).then(d => ({ kind, d }));
const Hall = ({ th }: { th: number }) => (thIcon(th) ? <img src={withBase(thIcon(th))} alt="" /> : <b className="cpt-th">TH{th}</b>);
const Picture = ({ kind, d, big }: Shown & { big?: boolean }) => (kind === 'clan' ? <img src={d.badgeUrls[big ? 'medium' : 'small']} alt="" /> : <Hall th={d.townHallLevel} />);
const Facts = ({ of }: { of: [string, string | number][] }) => <dl className="cpt-facts">{of.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{typeof v === 'number' ? num(v) : v}</dd></div>)}</dl>;

// ---------- what is on the phone's screen ----------
function Top({ of, wall, about }: { of: Shown; wall: string; about: string }) {
  return (
    <div className="cpt-top" style={{ '--wall': `url("${WALL[`./tracker/art/${wall}.webp`]}")` } as CSSProperties}>
      <Picture {...of} big />
      <h3 dir="auto">{of.d.name}</h3>
      <p>{about}</p>
    </div>
  );
}

function Player({ d }: { d: Any }) {
  const league = d.leagueTier || d.league, heroes = (d.heroes || []).filter((h: Any) => h.village === 'home').slice(0, 6);
  const done = (name: string, or: number) => d.achievements?.find((a: Any) => a.name === name)?.value ?? or;
  return (
    <>
      {/* TH8's wallpaper is the plain village, right for the halls below it too */}
      <Top of={{ kind: 'player', d }} wall={`th${Math.min(19, Math.max(8, d.townHallLevel))}`} about={`Town Hall ${d.townHallLevel}, level ${d.expLevel}`} />
      <div className="cpt-in">
        <ul className="cpt-of">
          {league && <li><img src={league.iconUrls.small} alt="" /><span>{league.name}</span></li>}
          <li>{d.clan ? <><img src={d.clan.badgeUrls.small} alt="" /><span dir="auto">{d.clan.name}</span></> : <span>Not in a clan</span>}</li>
        </ul>
        <Facts of={[['War stars', d.warStars], ['Best trophies', d.bestTrophies], ['Attacks won', done('Conqueror', d.attackWins)], ['Donated', done('Friend in Need', d.donations)]]} />
        <h4>Heroes</h4>
        {heroes.length > 0
          ? <ul className="cpt-heroes">{heroes.map((h: Any) => <li key={h.name}><img src={withBase(`/clashofclans/coctools/units/${h.name.toLowerCase().replace(/ /g, '-')}.webp`)} alt={`${h.name}, level`} /><b>{h.level}</b></li>)}</ul>
          : <p className="cpt-none">None yet.</p>}
        <a className="cpt-key cpt-open" href={playerHref(d.tag)}>Open full profile</a>
      </div>
    </>
  );
}

/** The clan's war right now, from the Worker's type=warcard (it picks between a normal war and War League). */
function War({ tag }: { tag: string }) {
  const [w, setW] = useState<Any>(); // undefined = on its way, null = couldn't be read
  useEffect(() => {
    let gone = false;
    api('type=warcard&tag=' + tag).then(d => { if (!gone) setW(d); }, () => { if (!gone) setW(null); });
    return () => { gone = true; };
  }, [tag]);
  if (!w || w.state === 'notInWar') return <div className="cpt-war is-quiet"><p>{w === undefined ? 'Looking for their war' : !w ? 'The war can’t be read right now' : w.private ? 'This clan keeps its wars private' : 'Not in a war right now'}</p></div>;
  const left = (until: number) => { const m = Math.max(1, Math.round((until - Date.now()) / 6e4)); return m < 60 ? `${m}m` : `${Math.floor(m / 60)}h ${m % 60}m`; };
  const lead = w.us.stars - w.them.stars || w.us.pct - w.them.pct, day = /^CWL/.test(w.label) ? w.label.replace('CWL', 'War League') + ', ' : '';
  const line = w.state === 'preparation' ? `battle starts in ${left(w.start)}` : w.state === 'inWar' ? `${left(w.end)} left` : lead > 0 ? 'won' : lead < 0 ? 'lost' : 'a draw';
  const side = (c: Any) => <div><img src={c.badge} alt="" /><b dir="auto">{c.name}</b></div>;
  return (
    <div className="cpt-war">
      {side(w.us)}
      <strong>{w.state === 'preparation' ? 'VS' : `${w.us.stars} – ${w.them.stars}`}</strong>
      {side(w.them)}
      <p>{(day || (w.state === 'warEnded' ? 'Last war, ' : '')) + line}</p>
    </div>
  );
}

function Clan({ d }: { d: Any }) {
  return (
    <>
      <Top of={{ kind: 'clan', d }} wall="clan" about={(d.location ? d.location.name + ', clan' : 'Clan') + ' level ' + d.clanLevel} />
      <div className="cpt-in">
        <War key={d.tag} tag={bare(d.tag)} />
        <Facts of={[['Members', `${d.members} of 50`], ['Wars won', d.warWins], ['Win streak', d.warWinStreak], ['Clan points', d.clanPoints], ['War League', d.warLeague?.name.replace(' League', '') || 'None'], ['Capital Hall', d.clanCapital?.capitalHallLevel || 'None']]} />
        <a className="cpt-key cpt-open" href={clanHref(d.tag)}>Open full clan page</a>
      </div>
    </>
  );
}

function List({ name, all, pick }: { name: string; all: Shown[]; pick: (kind: Kind, tag: string) => void }) {
  return (
    <div className="cpt-list">
      <h3>Results for “{name}”</h3>
      <ul>{all.map(({ kind, d }) => (
        <li key={kind + d.tag}>
          <button type="button" onClick={() => pick(kind, d.tag)}>
            <Picture kind={kind} d={d} />
            <span><b dir="auto">{d.name}</b>{d.tag}{d.location && <><br />{d.location.name}</>}</span>
            <em>{kind === 'clan' ? `${d.members}/50` : 'Player'}</em>
          </button>
        </li>
      ))}</ul>
    </div>
  );
}

const START = pose(372, 0); // where the server draws it; the browser puts it right for its own width
/** The phone. `up`: it faces you. */
function Phone({ up, children }: { up: boolean; children: ReactNode }) {
  const el = useRef<HTMLDivElement>(null), at = useRef(0), [clock, setClock] = useState('');
  useEffect(() => {
    const sized = new ResizeObserver(() => put(el.current!, at.current)), tell = () => setClock(new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }).slice(0, -3));
    sized.observe(el.current!); tell();
    const every = setInterval(tell, 20000);
    return () => { sized.disconnect(); clearInterval(every); };
  }, []);
  useEffect(() => (at.current === +up ? undefined : swing(el.current!, at.current, +up, t => { at.current = t; })), [up]);
  return (
    <div className="cpt-phone" ref={el}>
      <img src={turned} alt="" width={780} height={1385} loading="lazy" style={{ transform: START.turn }} />
      <img src={front} alt="" width={780} height={1385} loading="lazy" style={{ transform: START.front, opacity: 0 }} />
      <div className="cpt-screen" style={{ transform: START.screen }}>
        <div className="cpt-status" aria-hidden="true"><span>{clock}</span><i /></div>
        {children}
      </div>
    </div>
  );
}

// ---------- the section ----------
export function TrackerSection() {
  const [rest, setRest] = useState(EXAMPLE), [view, setView] = useState<View | null>(null), [bad, setBad] = useState(''), [late, setLate] = useState<Recent[]>([]);
  const field = useRef<HTMLInputElement>(null), stage = useRef<HTMLDivElement>(null), turnNo = useRef(0); // a newer search wins over a slower older one

  // The resting phone asks for its numbers when the section comes near, not on every visit to the page.
  useEffect(() => {
    const seen = readRecent().slice(0, 3), { kind = 'player', tag } = seen[0] || EXAMPLES[0];
    setLate(seen);
    let gone = false;
    const near = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      near.disconnect();
      get(kind, tag).then(s => { if (!gone) setRest(s); }, () => { /* the example stays */ });
    }, { rootMargin: '600px' });
    near.observe(stage.current!);
    return () => { gone = true; near.disconnect(); };
  }, []);

  /** Runs a search on the phone; `ask` gives what to show, or null when it has told why there is nothing. */
  async function run(ask: () => Promise<View | string>) {
    const my = ++turnNo.current;
    setBad(''); setView({ kind: 'wait' });
    if (matchMedia('(pointer: coarse)').matches) field.current!.blur(); // the keyboard covers the phone
    // the whole phone in view, clear of the top bar and the phones' bottom bar
    const box = stage.current!.getBoundingClientRect();
    if (box.top < 86 || box.bottom > innerHeight - 60) stage.current!.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    const got = await ask().catch((e: Error) => message('player', e.message));
    if (my !== turnNo.current) return;
    if (typeof got === 'string') { setView(null); setBad(got); return; }
    setView(got);
    if (got.kind === 'player' || got.kind === 'clan') saveRecent({ kind: got.kind, tag: bare(got.d.tag), name: got.d.name, ...(got.kind === 'clan' ? { icon: got.d.badgeUrls.small } : { th: got.d.townHallLevel }) });
  }
  const pick = (kind: Kind, tag: string) => run(() => get(kind, tag));
  function search(e: FormEvent) {
    e.preventDefault();
    const raw = field.current!.value.trim(), q = readLookup(raw);
    if (!q.tag && !q.name) return setBad(q.badTag ? 'That isn’t a tag. Tags only use the characters 0 2 8 9 P Y L Q G R J C U V.' : raw ? 'Type at least 3 letters of the clan’s name.' : 'Type a tag that starts with #, or a clan’s name, first.');
    run(async () => {
      const r = await find(q), all: Shown[] = [...(r.player ? [{ kind: 'player' as const, d: r.player }] : []), ...[...(r.clan ? [r.clan] : []), ...r.clans.filter((c: Any) => c.tag !== r.clan?.tag)].map((d: Any) => ({ kind: 'clan' as const, d }))];
      if (!all.length) return r.err ? message('player', r.err) : q.name ? 'No clan has that name. The game only finds players by their #tag.' : 'Nobody has that tag. Check it against the one in the game.';
      if (all.length > 1) return { kind: 'list', name: raw, all };
      return r.player || r.clan ? all[0] : get('clan', all[0].d.tag); // a name's answer leaves out half of the clan
    });
  }
  function close() { turnNo.current++; setView(null); field.current!.focus({ preventScroll: true }); }

  const on: View = view || rest, chips = late.length ? late : EXAMPLES;
  return (
    <section className="cpt" aria-labelledby="cptT">
      <div className="cpt-wrap">
        <div>
          <h2 id="cptT">Player tracker</h2>
          <p className="cpt-sub">See anyone’s heroes, war record and what to upgrade next. It works for whole clans too.</p>
          <form className="cpt-find" role="search" noValidate onSubmit={search}>
            <div className="cpt-bar">
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.6-3.6" /></svg>
              <input ref={field} type="text" aria-label="Player tag, clan tag or clan name" placeholder="#tag or clan name" maxLength={90} autoComplete="off" autoCapitalize="none" spellCheck={false} enterKeyHint="search" aria-describedby="cptH" aria-invalid={!!bad} onInput={() => setBad('')} />
              <button type="submit" className="cpt-key is-red" aria-busy={view?.kind === 'wait'}>Search</button>
            </div>
            {/* our own words only, some with HTML's quote marks (core.ts MESSAGES) */}
            <p className={'cpt-hint' + (bad ? ' is-bad' : '')} id="cptH" role="status" dangerouslySetInnerHTML={{ __html: bad || HINT }} />
          </form>
          <div className="cpt-late">
            <span>{late.length ? 'Opened lately' : 'Or try one'}</span>
            {chips.map(r => <button key={r.tag} type="button" className="cpt-key" onClick={() => pick(r.kind || 'player', r.tag)}>{r.kind === 'clan' ? <img src={r.icon} alt="" /> : <Hall th={r.th || 1} />}<b dir="auto">{r.name}</b></button>)}
          </div>
        </div>
        <div className="cpt-stage" ref={stage} aria-live={view ? 'polite' : 'off'}>
          <span className="cpt-sky" /><img className="cpt-camp" src={camp} alt="" width={1640} height={1034} loading="lazy" decoding="async" /><span className="cpt-fire" />
          <Phone up={!!view}>
            <div className="cpt-page" key={on.kind + ('d' in on ? on.d.tag : '')}>
              {on.kind === 'player' ? <Player d={on.d} /> : on.kind === 'clan' ? <Clan d={on.d} /> : on.kind === 'list' ? <List name={on.name} all={on.all} pick={pick} /> : <p className="cpt-wait">Searching</p>}
              {view && view.kind !== 'wait' && <button type="button" className="cpt-x" onClick={close} aria-label="Close this result"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" /></svg></button>}
            </div>
          </Phone>
        </div>
      </div>
    </section>
  );
}
