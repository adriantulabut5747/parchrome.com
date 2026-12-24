// "Your day". PCs: a 24-hour dial with the daily resets pinned on it in the visitor's own time, five quick
// jobs to tick off (saved in this browser), and tickets for what ends next in each game. Phones: the same jobs and
// events as one list in time order (Timeline). The dates come
// from Supercell's calendar (events.ts), the Genshin feed and the live CODM season; a game whose data
// doesn't arrive just has no ticket. Nothing time-based is in the built HTML: it draws once the page is in the browser.

import { memo, useEffect, useState } from 'react';
import sidebar from '~/data/sidebar.json';
import { withBase as u } from '~/shell/paths';
import { liveSeason, type SeasonEvent } from '../codm/seasonData';
import { feed as giFeed, nextReset, srvEnd, type Feed } from '../gi/core';
import { change, hms, isDone, left, nextDaily, supercell, upcoming, VALORANT, weekAndLater, type GameEvent, type Ticks } from './events';
import { Check, Next } from './icons';
import battlePass from './art/battle-pass.webp';
import clanGames from './art/clan-games.webp';
import clashRoyale from './art/clash-royale.webp';
import codm from './art/codm.webp';
import raid from './art/raid.webp';
import valorant from './art/valorant.webp';
import warLeague from './art/war-league.webp';

const ART: Record<string, string> = { 'battle-pass': battlePass, 'clan-games': clanGames, 'clash-royale': clashRoyale, codm, raid, valorant, 'war-league': warLeague };
const icon = (game: string) => u(sidebar.games.find(g => g.name === game)?.icon || '');
const ICON_OF: Record<string, string> = { 'Call of Duty: Mobile': 'Call of Duty' }; // the season's full name, the sidebar's short one
const COC = 'Clash of Clans', CR = 'Clash Royale', GI = 'Genshin Impact';
const clock = (t: number) => new Date(t).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
const HOURS = [0, 6, 12, 18].map(h => (h % 12 || 12) + (h < 12 ? ' AM' : ' PM'));

const KEY = 'pc-home-day';
const readTicks = (): Ticks => { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch { return {}; } };

interface Job { id: string; name: string; line: string; game: string; link: string; key: string; until: number; reset?: boolean; short?: string; codes?: string[]; event?: string }

function jobs(now: number, list: GameEvent[], codes: Feed['codes'] | null): Job[] {
  const farm = nextReset() * 1000;
  const primos = (codes || []).reduce((n, c) => n + (c.primos || 0), 0);
  const on = (id: string) => list.find(e => e.id === id && e.start <= now);
  const out: Job[] = [
    { id: 'trader', name: 'Check the Trader', short: 'Trader', line: 'New stock every day', game: COC, link: '/coc/', key: 'Timers', until: nextDaily(now, 8), reset: true },
    { id: 'decks', name: 'Play your war decks', short: 'War decks', line: 'Unused ones are lost', game: CR, link: '/clash-royale/decks', key: 'Decks', until: nextDaily(now, 10), reset: true },
    { id: 'farm', name: "Farm today's domains", short: 'Domains', line: 'Books change daily', game: GI, link: '/genshin-impact/farm', key: 'Domains', until: farm, reset: true },
    codes?.length
      ? { id: 'codes', name: codes.length === 1 ? 'Redeem 1 code' : `Redeem ${codes.length} codes`, line: primos ? `Worth ${primos.toLocaleString('en-US')} Primogems` : 'Free rewards', game: GI, link: '/genshin-impact/codes', key: 'Codes', until: farm, codes: codes.map(c => c.code) }
      : { id: 'codes', name: 'Redeem new codes', line: 'Free Primogems', game: GI, link: '/genshin-impact/codes', key: 'Codes', until: farm },
  ];
  // The fifth job is whichever Clash event is on; most days one is.
  const games = on('clan-games'), raids = on('raid'), league = on('war-league');
  if (games) out.push({ id: 'games', name: 'Play Clan Games', line: '4,000 points fills the bar', game: COC, link: games.link, key: 'Read how', until: games.end, event: games.id });
  else if (raids) out.push({ id: 'raid', name: 'Use your raid attacks', line: 'The Clan Capital is open', game: COC, link: raids.link, key: 'Timers', until: raids.end, event: raids.id });
  else if (league) out.push({ id: 'league', name: 'Check your League war', line: 'One attack a war', game: COC, link: league.link, key: 'Timers', until: nextDaily(now, 8), event: league.id });
  return out;
}

/** Live Genshin and CODM events, once their data is in. */
function useGameData() {
  const [gi, setGi] = useState<Feed | null | undefined>(); // undefined: still loading, null: didn't arrive
  const [cod, setCod] = useState<SeasonEvent | null | undefined>();
  useEffect(() => {
    let on = true;
    giFeed().then(f => on && setGi(f), () => on && setGi(null));
    liveSeason().then(s => on && setCod(s));
    // ggseason is someone else's site: don't hold a place for it for long
    const t = setTimeout(() => on && setCod(s => s ?? null), 6000);
    return () => { on = false; clearTimeout(t); };
  }, []);
  return { gi, cod };
}

export function genshin(f: Feed, now: number): GameEvent[] {
  const out: GameEvent[] = [];
  const ms = (t: number) => srvEnd(t) * 1000;
  const show = f.challenges?.find(c => c.type === 'ActTypeRoleCombat' && ms(c.end) > now);
  if (show) out.push({ id: 'theater', name: show.name, game: GI, link: '/genshin-impact/abyss', start: show.start * 1000, end: ms(show.end), pics: [u('/images/genshin/endgame/theater.webp')] });
  // the character wishes that end first, by their five-stars
  const wishes = (f.banners || []).filter(b => ms(b.end) > now && (b.characters || []).some((c: { rarity: number }) => c.rarity === 5));
  const end = Math.min(...wishes.map(b => b.end));
  type Star = { name: string; rarity: number; splash?: string };
  const stars = wishes.filter(b => b.end === end).flatMap(b => b.characters as Star[]).filter(c => c.rarity === 5).slice(0, 2);
  if (stars.length) out.push({
    id: 'wish', name: stars.map(c => c.name).join(' and '), game: GI, link: '/genshin-impact/banners', start: Math.min(...wishes.map(b => b.start)) * 1000, end: ms(end),
    // every splash has a small upright cut beside it (images/genshin/strip); the feed's splash is 350 KB
    pics: stars.filter(c => c.splash).map(c => u(c.splash!.replace('/splash/', '/strip/'))),
  });
  return out;
}

export function Day() {
  const [now, setNow] = useState(0); // 0 until the page is in the browser
  const [ticks, setTicks] = useState<Ticks>({});
  const [wide, setWide] = useState<boolean>(); // the built page holds both sides and home.css shows the right one
  const { gi, cod } = useGameData();
  useEffect(() => {
    const q = window.matchMedia('(min-width: 971px)'), on = () => setWide(q.matches);
    on();
    q.addEventListener('change', on);
    return () => q.removeEventListener('change', on);
  }, []);
  useEffect(() => {
    setTicks(readTicks());
    setNow(Date.now());
    const t = setInterval(() => { if (!document.hidden) setNow(Date.now()); }, 1000);
    const back = () => setNow(Date.now());
    document.addEventListener('visibilitychange', back);
    return () => { clearInterval(t); document.removeEventListener('visibilitychange', back); };
  }, []);

  const list: GameEvent[] = now ? [
    ...supercell(now), VALORANT, ...(gi ? genshin(gi, now) : []),
    ...(cod ? [{ id: 'codm', name: cod.title || cod.name, game: 'Call of Duty: Mobile', link: '/call-of-duty-mobile/season', start: +cod.start, end: +cod.end, est: cod.est }] : []),
  ] : [];
  const todo = now ? jobs(now, list, gi ? gi.codes : null) : [];
  const done = todo.map(j => isDone(ticks[j.id], now, j.codes));
  const count = done.filter(Boolean).length;
  const tick = (j: Job, was: boolean) => {
    const next = { ...readTicks(), [j.id]: was ? 0 : j.codes || j.until };
    setTicks(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* private mode: the tick lasts for this visit */ }
  };
  const waiting = (gi === undefined ? 2 : 0) + (cod === undefined ? 1 : 0);

  return (
    <section className="hh-col hh-day" aria-label="Your day">
      {!wide && <Timeline now={now} list={list} todo={todo} done={done} tick={tick} waiting={waiting} />}
      {wide !== false && <><div className="hh-head">
        <div>
          <span className="hh-kick">{now ? new Date(now).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }) : '\u00a0'}</span>
          <h2 className="hh-h">Your day</h2>
        </div>
        <p aria-live="polite">{!now ? '' : count === todo.length ? 'All done. See you tomorrow.' : count ? `${count} of ${todo.length} done` : `${todo.length === 5 ? 'Five' : 'Four'} quick jobs for today.`}</p>
      </div>
      <div className="hh-today">
        <Dial now={now} todo={todo} done={done} />
        <ul className="hh-jobs">
          {todo.map((j, i) => (
            <li key={j.id} className={done[i] ? 'is-done' : ''}>
              <button type="button" className="hh-tick" role="checkbox" aria-checked={done[i]} aria-label={j.name} onClick={() => tick(j, done[i])}><i><Check /></i></button>
              <img className="hh-gi" src={icon(j.game)} alt="" width={38} height={38} />
              <span className="hh-job"><b>{j.name}</b><small>{j.line}{j.reset && <span className="hh-at">resets at {clock(j.until)}</span>}</small></span>
              <span className="hh-num hh-in">{j.reset && hms(j.until - now)}</span>
              <a className="hh-key" href={u(j.link)} aria-label={j.key + ': ' + j.name}>{j.key}</a>
            </li>
          ))}
        </ul>
      </div>
      <h3 className="hh-h hh-h--s">Next up</h3>
      <ul className="hh-tickets">
        {/* keyed by place: with a ticket's own key, the phone row's snapping follows the ticket when data adds one before it */}
        {[...upcoming(list, now), ...Array<null>(now ? waiting : 9).fill(null)].map((e, i) => e ? <Ticket key={i} e={e} now={now} /> : <li key={i} className="hh-ticket is-wait" aria-hidden="true" />)}
      </ul></>}
    </section>
  );
}

const date = (t: number) => new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
function Ticket({ e, now }: { e: GameEvent; now: number }) {
  const soon = e.start > now;
  return (
    <li className={'hh-ticket' + (soon ? ' is-soon' : '')}>
      <a href={u(e.link)}>
        <span className={'hh-art' + (e.id === 'wish' ? ' is-wish' : '')} aria-hidden="true">
          {(e.pics || [ART[e.id]]).map(p => <img key={p} src={p} alt="" loading="lazy" decoding="async" />)}
        </span>
        <span className="hh-body"><small>{e.game}</small><b>{e.name}</b><span>{soon ? 'Starts ' + date(e.start) : (e.est ? 'Ends around ' : 'Ends ') + date(e.end)}</span></span>
        <span className="hh-stub"><b className="hh-num">{left((soon ? e.start : e.end) - now, e.est && !soon)}</b><small>{soon ? 'until it starts' : 'left'}</small></span>
      </a>
    </li>
  );
}

/** Phones: today's jobs by the time left, then this week's events, then the rest. A whole row opens its page; the box ticks it off. */
function Timeline({ now, list, todo, done, tick, waiting }: { now: number; list: GameEvent[]; todo: Job[]; done: boolean[]; tick: (j: Job, was: boolean) => void; waiting: number }) {
  const { week, later } = weekAndLater(list, now, todo.map(j => j.event));
  const rows = todo.map((j, i) => {
    const e = list.find(x => x.id === j.event);
    return { j, done: done[i], end: e ? e.end : j.reset ? j.until : Infinity, line: e ? 'Ends ' + date(e.end) : j.reset ? 'Resets at ' + clock(j.until) : j.line };
  }).sort((a, b) => a.end - b.end);
  const next = rows.find(r => !r.done && r.end < Infinity), count = done.filter(Boolean).length;
  const when = (e: GameEvent) => (e.start > now ? 'Starts ' : e.est ? 'Ends ~' : 'Ends ') + date(change(e, now));
  return (
    <div className={'hh-tl' + (now ? '' : ' is-wait')}>
      <div className="hh-head"><h2 className="hh-h">What's next</h2><span>{now ? new Date(now).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }) : ''}</span></div>
      <div>
        <h3>Today<small aria-live="polite">{now && count ? (count === todo.length ? 'All done' : `${count} of ${todo.length} done`) : ''}</small></h3>
        <ul>
          {rows.map(r => (
            <li key={r.j.id} className={'hh-ev' + (r.done ? ' is-done' : r === next ? ' is-next' : '')}>
              <span className="hh-num">{r.end < Infinity ? left(r.end - now) : 'Any time'}</span>
              <img className="hh-gi" src={icon(r.j.game)} alt={r.j.game} width={34} height={34} />
              <a href={u(r.j.link)}><b>{r.j.name}<Next /></b><small>{r.line}</small></a>
              <button type="button" className="hh-tick" role="checkbox" aria-checked={r.done} aria-label={r.j.name} onClick={() => tick(r.j, r.done)}><i><Check /></i></button>
            </li>
          ))}
        </ul>
      </div>
      <div>
        {!!week.length && <><h3>This week</h3>
          <ul>
            {week.map(e => (
              <li key={e.id} className="hh-ev">
                <span className="hh-num">{left(change(e, now) - now, e.est).replace('about ', '~')}</span>
                <img className="hh-gi" src={icon(ICON_OF[e.game] || e.game)} alt={e.game} width={34} height={34} />
                <a href={u(e.link)}><b>{e.name}<Next /></b><small>{when(e)}</small></a>
              </li>
            ))}
          </ul></>}
        {!!(later.length + waiting) && <><h3>Later</h3>
          <ul className="hh-far">
            {later.map(e => <li key={e.id}><a href={u(e.link)}><img className="hh-gi" src={icon(ICON_OF[e.game] || e.game)} alt={e.game} width={30} height={30} /><span><b>{e.name}</b><small>{when(e)}</small></span></a></li>)}
            {Array.from({ length: now ? waiting : 0 }, (_, i) => <li key={i} className="is-wait" aria-hidden="true" />)}
          </ul></>}
      </div>
    </div>
  );
}

/** The ring's colour from midnight (0) to now (1): out of the dark into the site's red. */
const heat = (t: number) => {
  const mix = (a: number[], b: number[], k: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * k)).join(' ')})`;
  return t < 0.57 ? mix([17, 12, 13], [102, 35, 35], t / 0.57) : mix([102, 35, 35], [210, 72, 47], (t - 0.57) / 0.43);
};
/** Ring, ticks and hand; `deg` moves a quarter degree a minute. Plain arcs, not a conic gradient: that took the
    graphics card 0.4 s to prepare the first time the page was scrolled. */
const Face = memo(function Face({ deg }: { deg: number | null }) {
  const n = (deg || 0) / 7.5; // half hours gone
  return (
    <svg viewBox="0 0 440 440" aria-hidden="true">
      <circle cx="220" cy="220" r="176" fill="none" stroke="#17181c" strokeWidth="36" />
      <g fill="none" strokeWidth="36" transform="rotate(-90 220 220)">
        {Array.from({ length: Math.ceil(n) }, (_, i) => <circle key={i} cx="220" cy="220" r="176" pathLength="48" stroke={heat((i + 0.5) / n)} strokeDasharray={`${i + 1 < n ? 1.05 : n - i} 48`} strokeDashoffset={-i} />)}
      </g>
      <g fill="none" stroke="#060708" strokeWidth="2"><circle cx="220" cy="220" r="194" /><circle cx="220" cy="220" r="158" /></g>
      {Array.from({ length: 48 }, (_, i) => <path key={i} d={i % 2 ? 'M220 30V34' : 'M220 33V39'} transform={`rotate(${i * 7.5} 220 220)`} stroke={i % 12 ? '#50555f' : '#e8dcd6'} strokeWidth="2" />)}
      {deg !== null && <g transform={`rotate(${deg} 220 220)`} strokeLinecap="round"><path d="M220 66V22" stroke="#060708" strokeWidth="8" /><path d="M220 66V22" stroke="#fff" strokeWidth="4" /></g>}
    </svg>
  );
});

const TURN = 2 * Math.PI;
const dayPart = (t: number) => { const d = new Date(t); return (d.getHours() * 60 + d.getMinutes()) / 1440; };
function Dial({ now, todo, done }: { now: number; todo: Job[]; done: boolean[] }) {
  const pins = todo.map((j, i) => ({ ...j, done: done[i], at: dayPart(j.until) })).filter(j => j.reset);
  const open = pins.filter(p => !p.done);
  const next = [...(open.length ? open : pins)].sort((a, b) => a.until - b.until)[0];
  // Two resets close together (Trader and domains on America's server): the later one steps out off the ring.
  const placed: { at: number; out: boolean }[] = [];
  const spots = [...pins].sort((a, b) => a.at - b.at).map(p => {
    const last = placed[placed.length - 1];
    const out = !!last && !last.out && p.at - last.at < 0.066;
    placed.push({ at: p.at, out });
    const r = out ? 51 : 40, a = p.at * TURN;
    return { ...p, left: (50 + r * Math.sin(a)).toFixed(2) + '%', top: (50 - r * Math.cos(a)).toFixed(2) + '%' };
  });
  return (
    <div className="hh-dial">
      <Face deg={now ? Math.round(dayPart(now) * 1440) / 4 : null} />
      {HOURS.map((h, i) => <span key={h} className={'hh-hour hh-hour--' + i}>{h}</span>)}
      {spots.map(p => <span key={p.id} className={'hh-pin' + (p.done ? ' is-done' : p.id === next?.id ? ' is-next' : '')} style={{ left: p.left, top: p.top }}><img src={icon(p.game)} alt="" width={40} height={40} /></span>)}
      {next && <div className="hh-now"><small>Next reset</small><b>{next.short}</b><span className="hh-num" role="timer">{hms(next.until - now)}</span><em>at {clock(next.until)} your time</em></div>}
    </div>
  );
}
