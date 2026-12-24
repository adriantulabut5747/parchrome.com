// /call-of-duty-mobile/ = the CODM lobby, "Task Force" (Dec 23 2026, Adrian's pick of three designs, with the season
// line from another one, "Face-off"). Order: 1. banner, popular builds, clock and downloads. 2. Every CODM page.
// 3. Fastest guns. 4. This season (./timeline.ts, swapped by hand). 5. Three small tools. 6. Official videos.
// Data: codm-weapons.json (the wiki's gun stats, daily), ./builds.ts (the gun builds), codm-feed.json (App Store and
// YouTube), ggseason.com (the live season). Real numbers only: a source that fails says so or hides its part.
// Until they load, every box keeps its size, so nothing below it moves.
import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { useHydrated } from '~/shell/useHydrated';
import { GUNS } from './builds';
import { liveSeason, type SeasonEvent } from './seasonData';
import { current, date, daysLeft, EVENTS, LAST, reached, SEASON, videoName, when } from './timeline';
import { ttk, why, withIds, type Gun } from './ttk';
import { DAY, json, u, slug } from './util';
import './lobby.css';

interface Video { id: string; title: string; published: string; short?: boolean }
interface Feed { apps?: Record<string, { rating: number; ratings: number; url: string }>; videos?: Video[] }

const HOME = '/call-of-duty-mobile/';
const art = import.meta.glob<string>('./art/*.webp', { eager: true, query: '?url', import: 'default' });
export const pic = (n: string) => art[`./art/${n}.webp`];

// art/icons.webp: one row of 96px pictures, in this order
const ICONS = 'loadouts mp attachments pistol br tier ar smg sniper lmg shotgun marksman gun-stats season sensitivity hud bot-checker color-codes maker draw rank map perk streak ttk dice camo'.split(' ');
export const Ic = ({ n }: { n: string }) => <span className="cw-ic" aria-hidden="true" style={{ backgroundImage: `url(${pic('icons')})`, backgroundSize: ICONS.length * 100 + '% 100%', backgroundPosition: (ICONS.indexOf(n) / (ICONS.length - 1)) * 100 + '% 0' }} />;
export const Arrow = () => <svg className="cw-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;

export const Head = ({ id, title, sub, action }: { id: string; title: string; sub: ReactNode; action?: ReactNode }) => (
  <header className="cw-head"><div><h2 id={id}>{title}</h2><p className="cw-sub">{sub}</p></div>{action}</header>
);
export const Tabs = <T extends string | number | boolean>({ label, items, value, on }: { label: string; items: readonly (readonly [T, string])[]; value: T; on: (v: T) => void }) => (
  <div className="cw-tabs" role="group" aria-label={label}>{items.map(([v, name]) => <button key={name} type="button" aria-pressed={v === value} onClick={() => on(v)}>{name}</button>)}</div>
);

/* ---------- 1. the banner ---------- */
// name = the gun's name in ./builds.ts, which Attachments opens on
const BUILDS = [
  { name: 'AK117', show: 'AK117', kind: 'Assault rifle', pic: 'gun-ak117', w: 620, h: 204 },
  { name: 'USS 9', show: 'USS 9', kind: 'SMG', pic: 'gun-uss9', w: 620, h: 190 },
  { name: 'KRM-262', show: 'KRM 262', kind: 'Shotgun', pic: 'gun-krm262', w: 620, h: 122 },
  { name: 'LW3-Tundra', show: 'Tundra', kind: 'Sniper', pic: 'gun-tundra', w: 620, h: 117 },
];
const STORES = [
  { key: 'global', name: 'Get Global', ios: 'https://apps.apple.com/us/app/call-of-duty-mobile/id1287282214', play: 'com.activision.callofduty.shooter' },
  { key: 'garena', name: 'Get Garena', ios: 'https://apps.apple.com/ph/app/call-of-duty-mobile-garena/id1465688043', play: 'com.garena.game.codm' },
];
const short = (n: number) => (n >= 1e6 ? (n / 1e6).toFixed(1).replace(/\.0$/, '') + 'M' : n >= 1e3 ? Math.round(n / 1e3) + 'K' : String(n));
const PHONE = <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.500" y="2.500" width="11" height="19" rx="2.500" /><path d="M10.500 18.500h3" /></svg>;

function Banner({ feed, season, now }: { feed: Feed | null; season: SeasonEvent | null; now: number | null }) {
  const android = useHydrated() && /Android/i.test(navigator.userAgent);
  const left = season && now ? (+season.end - now) / DAY : 0;
  // the picture comes alive once the page is up (./scene.ts)
  const still = useRef<HTMLImageElement>(null), live = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let stop: (() => void) | undefined, gone = false;
    import('./scene').then(m => { if (!gone) stop = m.startScene(still.current!, live.current!, pic('hero-mask')); }).catch(() => {}); // the still picture stays
    return () => { gone = true; stop?.(); };
  }, []);
  return (
    <section className="cw-he" aria-labelledby="cwT">
      <img ref={still} className="cw-he-art" src={u('/images/codm/codm-hero-mw.webp')} alt="" width="2560" height="1440" fetchPriority="high" decoding="async" />
      <canvas ref={live} className="cw-he-live" aria-hidden="true" />
      <div className="cw-he-in">
        <h1 id="cwT">Call of Duty<br /><em>Mobile.</em></h1>
        <p className="cw-lead">Real Gunsmith builds, gun stats and tools for every match you play.</p>
        <div className="cw-keys"><a className="cw-key cw-key--red" href={u(HOME + 'attachments')}>See gun builds</a><a className="cw-key" href={u(HOME + 'tools')}>All tools</a></div>
      </div>
      <div className="cw-row">
        <header><h2>Popular builds</h2><a href={u(HOME + 'attachments')}>All builds<Arrow /></a></header>
        <ul className="cw-guns">
          {BUILDS.map(b => {
            const n = Object.keys(GUNS.find(g => g.name === b.name)?.multiplayer?.parts || {}).length;
            return <li key={b.name}><a className="cw-box" href={u(`${HOME}attachments?gun=${slug(b.name)}`)}><img src={pic(b.pic)} alt="" width={b.w} height={b.h} decoding="async" /><b>{b.show}</b><small>{b.kind}{n > 0 && <span>, {n} attachments</span>}</small></a></li>;
          })}
        </ul>
        <div className="cw-strip cw-box">
          <a className="is-hot" href={u(HOME + 'season')}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.500 2" /></svg>
            <span><b>{daysLeft(left * DAY) || 'Season clock'}</b><small>{left > 0 ? `Ends ${season!.est ? 'around ' : ''}${date(+season!.end, 'short')}` : 'See when it ends'}</small></span>
          </a>
          {STORES.map(s => {
            const app = feed?.apps?.[s.key];
            return <a key={s.key} href={android ? 'https://play.google.com/store/apps/details?id=' + s.play : app?.url || s.ios} target="_blank" rel="noopener">{PHONE}<span><b>{s.name}</b><small>{android ? 'On Google Play' : app ? <>{app.rating} stars<span>, {short(app.ratings)} ratings</span></> : 'On the App Store'}</small></span></a>;
          })}
          <a href="https://www.gameloop.com/game/action/call-of-duty-mobile-on-pc" target="_blank" rel="noopener">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></svg>
            <span><b>Play on PC</b><small>With GameLoop</small></span>
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- 2. every page ---------- */
type Page = [icon: string, name: string, to?: string]; // no address = not built yet
const PAGES: { name: string; list: Page[] }[] = [
  { name: 'Builds', list: [['loadouts', 'Loadouts', 'loadouts'], ['mp', 'Multiplayer', 'loadouts?mode=mp'], ['attachments', 'Attachments', 'attachments'], ['pistol', 'Pistols', 'attachments?type=pistol'], ['br', 'Battle Royale', 'loadouts?mode=br'], ['tier', 'Tier List']] },
  { name: 'Guns', list: [['ar', 'Assault Rifles', 'attachments?type=ar'], ['smg', 'SMGs', 'attachments?type=smg'], ['sniper', 'Snipers', 'attachments?type=sr'], ['lmg', 'LMGs', 'attachments?type=lmg'], ['shotgun', 'Shotguns', 'attachments?type=sg'], ['marksman', 'Marksman', 'attachments?type=marksman']] },
  { name: 'Tools', list: [['gun-stats', 'Gun Stats', 'gun-stats'], ['season', 'Season', 'season'], ['sensitivity', 'Sensitivity', 'sensitivity'], ['hud', 'HUD Settings', 'hud-settings'], ['bot-checker', 'Bot Checker', 'bot-checker'], ['color-codes', 'Color Codes', 'color-codes']] },
  { name: 'Coming next', list: [['maker', 'Loadout Maker'], ['draw', 'Draw Calculator'], ['rank', 'Rank Goal'], ['map', 'Map Callouts'], ['perk', 'Perks'], ['streak', 'Scorestreaks']] },
];
const Every = () => {
  const big: [string, string, string, string][] = [
    [pic('attachments'), 'Attachments', 'attachments', `Builds for ${GUNS.length} guns`],
    [pic('gun-stats'), 'Gun Stats', 'gun-stats', 'Compare any two guns'],
    [pic('loadouts'), 'Loadouts', 'loadouts', 'Multiplayer and Battle Royale'],
  ];
  return (
    <section className="cw-sec" id="pages" aria-labelledby="cwPages">
      <Head id="cwPages" title="Every CODM page." sub="Everything we have for the game, and what we are building next." />
      <div className="cw-dir">
        <a className="cw-shot cw-shot--tall cw-box" href={u(HOME + 'bot-checker')}><img src={u('/images/codm/codm-hero-ghost.webp')} alt="" width="1920" height="1080" loading="lazy" decoding="async" /><span><b>Bot Checker</b><small>Is that player a bot?</small></span></a>
        {big.map(([src, name, to, text]) => <a key={name} className="cw-shot cw-box" href={u(HOME + to)}><img src={src} alt="" loading="lazy" decoding="async" /><span><b>{name}</b><small>{text}</small></span></a>)}
        <div className="cw-cols cw-box">
          {PAGES.map(g => (
            <div key={g.name}>
              <h3>{g.name}</h3>
              <ul>{g.list.map(([icon, name, to]) => <li key={name}>{to ? <a href={u(HOME + to)}><Ic n={icon} /><b>{name}</b></a> : <span><Ic n={icon} /><b>{name}</b>{g.name !== 'Coming next' && <small>Soon</small>}</span>}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* ---------- 3. fastest guns ---------- */
const KIND: Record<string, [icon: string, one: string, many: string]> = {
  ar: ['ar', 'Assault rifle', 'Assault rifles'], smg: ['smg', 'SMG', 'SMGs'], sr: ['sniper', 'Sniper', 'Snipers'],
  lmg: ['lmg', 'LMG', 'LMGs'], sg: ['shotgun', 'Shotgun', 'Shotguns'], marksman: ['marksman', 'Marksman', 'Marksman rifles'],
};
const RANGES = [5, 10, 20, 35, 50].map(m => [m, String(m)] as const);
const RANGES_M = RANGES.map(([m]) => [m, m + ' m'] as const);
const HITS = [['chest', 'Chest'], ['head', 'Head']] as const;
type Hit = 'chest' | 'head';
const ROWS = Array.from({ length: 8 }, (_, i) => i);

function Fastest({ guns }: { guns: Gun[] | null }) {
  const [m, setM] = useState(10), [hit, setHit] = useState<Hit>('chest');
  const list = useMemo(() => (guns || []).map(g => ({ g, t: ttk(g, m, hit) })).filter(x => x.t.shots! > 1).sort((a, b) => a.t.ms! - b.t.ms! || a.g.name.localeCompare(b.g.name)).slice(0, ROWS.length), [guns, m, hit]);
  const slowest = list[list.length - 1]?.t.ms || 1;
  return (
    <section className="cw-sec" id="fastest" aria-labelledby="cwFast">
      <Head id="cwFast" title="Fastest guns." sub="How long each gun needs to drop a player with 100 health, with no attachments."
        action={<div className="cw-ctl"><Tabs label="Distance" items={RANGES_M} value={m} on={setM} /><Tabs label="Where you hit" items={HITS} value={hit} on={setHit} /></div>} />
      {guns && !guns.length ? <p className="cw-fail">The gun numbers did not load. Refresh the page to try again.</p> : (
        <ol className="cw-fast cw-box">
          {ROWS.map(i => {
            const x = list[i];
            return <li key={i}>{x && (
              <a href={u(`${HOME}gun-stats?vs=${x.g.id}`)}>
                <span>{i + 1}</span><Ic n={KIND[x.g.cls][0]} />
                <span className="cw-nm"><b>{x.g.name}</b><small>{KIND[x.g.cls][1]}, {x.g.rpm} rpm</small></span>
                <span className="cw-shots" role="img" aria-label={x.t.shots + ' shots'}>{Array.from({ length: x.t.shots! }, (_, k) => <i key={k} />)}</span>
                <span className="cw-meter" aria-hidden="true"><i style={{ width: (x.t.ms! / slowest) * 100 + '%' }} /></span>
                <strong>{x.t.ms}<small>ms</small></strong>
              </a>
            )}</li>;
          })}
        </ol>
      )}
      <p className="cw-note">Shotguns, burst guns and one-shot snipers are left out. Numbers come from the Call of Duty Wiki.</p>
    </section>
  );
}

/* ---------- 4. this season ---------- */
function Season({ season, now }: { season: SeasonEvent | null; now: number | null }) {
  if (now && !current(season?.num, now)) return null;
  const end = season ? +season.end : SEASON.end, about = !season || season.est;
  const days = [...EVENTS.map(e => e.at), end], at = now ? reached(days, now) : 0;
  const list = [
    ...EVENTS.map(e => ({ ...e, day: when(e.at, now) })),
    { ...LAST, at: end, day: (about ? 'Around ' : '') + (about ? date(end) : when(end, now)) },
  ];
  return (
    <section className="cw-sec" id="season" aria-labelledby="cwSeason">
      <Head id="cwSeason" title="This season." sub={`${SEASON.name} runs from ${date(SEASON.start)} to ${about ? 'about ' : ''}${date(end)}.`} action={<a className="cw-key" href={u(HOME + 'season')}>Season page<Arrow /></a>} />
      <ol className="cw-line" style={{ '--at': at / days.length } as CSSProperties}>
        {list.map(e => (
          <li key={e.name} className={'cw-box' + (now && e.at <= now ? ' is-past' : '')}>
            <span className="cw-pic"><img src={pic(e.pic)} alt="" loading="lazy" decoding="async" /></span>
            <small>{e.day}</small><h3>{e.name}</h3><p>{e.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ---------- 5. three small tools ---------- */
function Duel({ guns }: { guns: Gun[] | null }) {
  const [ids, setIds] = useState(['ak117', 'uss-9']), [m, setM] = useState(10), [hit, setHit] = useState<Hit>('chest');
  const can = useMemo(() => (guns || []).filter(g => !why(g)).sort((a, b) => a.name.localeCompare(b.name)), [guns]);
  const two = ids.map(id => can.find(g => g.id === id)), t = two.map(g => (g ? ttk(g, m, hit) : null));
  const gap = t[0]?.ms != null && t[1]?.ms != null ? t[0].ms - t[1].ms : null;
  const say = !guns ? '\u00a0' : !can.length ? 'The gun numbers did not load. Refresh the page to try again.'
    : gap == null ? 'The wiki has no number for one of these guns here.'
      : gap === 0 ? `A tie at ${m} m. Whoever aims first wins.` : `${two[gap > 0 ? 1 : 0]!.name} wins by ${Math.abs(gap)} ms at ${m} m.`;
  return (
    <div className="cw-box">
      <h3><Ic n="ttk" />Time to Kill</h3>
      <div className="cw-duel">
        {[0, 1].map(i => (
          <div key={i}>
            <select aria-label={i ? 'Second gun' : 'First gun'} value={ids[i]} onChange={e => setIds(i ? [ids[0], e.target.value] : [e.target.value, ids[1]])}>
              {can.length ? Object.entries(KIND).map(([k, [, , many]]) => { const own = can.filter(g => g.cls === k); return own.length > 0 && <optgroup key={k} label={many}>{own.map(g => <option key={g.id} value={g.id}>{g.name}</option>)}</optgroup>; }) : <option value={ids[i]}>{i ? 'USS 9' : 'AK117'}</option>}
            </select>
            <strong>{t[i]?.ms == null ? <small className="is-alone">{guns ? 'No number' : '\u00a0'}</small> : t[i]!.shots === 1 ? <>1<small>shot</small></> : <>{t[i]!.ms}<small>ms</small></>}</strong>
          </div>
        ))}
      </div>
      <p className="cw-say" aria-live="polite">{say}</p>
      <Tabs label="Distance in metres" items={RANGES} value={m} on={setM} />
      <Tabs label="Where you hit" items={HITS} value={hit} on={setHit} />
    </div>
  );
}

// the perks and secondaries our own Loadouts page uses
const PERKS = [['Lightweight', 'Cold-Blooded', 'Overkill'], ['Persistent', 'Toughness'], ['Dead Silence', 'Tracker']];
const SECOND = ['MW11', 'Renetti', 'NA-45'], LETHAL = ['Frag Grenade', 'Semtex', 'Combat Axe', 'Throwing Knife'];
const one = <T,>(l: T[]) => l[Math.floor(Math.random() * l.length)];
export function Roulette({ guns }: { guns: Gun[] | null }) {
  const [roll, setRoll] = useState(['AK117', 'Renetti', 'Lightweight', 'Toughness', 'Dead Silence', 'Semtex']);
  return (
    <div className="cw-box">
      <h3><Ic n="dice" />Loadout Roulette</h3>
      <dl className="cw-roll" aria-live="polite">{['Primary', 'Secondary', 'Perk 1', 'Perk 2', 'Perk 3', 'Lethal'].map((k, i) => <div key={k}><dt>{k}</dt><dd>{roll[i]}</dd></div>)}</dl>
      <button type="button" className="cw-key cw-key--red" disabled={!guns?.length} onClick={() => setRoll([one(guns!).name, one(SECOND), ...PERKS.map(one), one(LETHAL)])}>Roll a class</button>
    </div>
  );
}

const CAMOS = [['ar', 'Rifles'], ['smg', 'SMGs'], ['sniper', 'Snipers'], ['lmg', 'LMGs'], ['shotgun', 'Shotguns'], ['marksman', 'Marksman'], ['pistol', 'Pistols'], ['streak', 'Launchers']];
const SAVED = 'codm-camos';
export function Camos() {
  const [done, setDone] = useState<string[]>([]);
  useEffect(() => {
    try { const s: unknown = JSON.parse(localStorage.getItem(SAVED) || '[]'); if (Array.isArray(s)) setDone(CAMOS.map(c => c[0]).filter(k => s.includes(k))); } catch { /* nothing saved, or it can't be read */ }
  }, []);
  const save = (list: string[]) => { setDone(list); try { localStorage.setItem(SAVED, JSON.stringify(list)); } catch { /* private window: it lasts until the page closes */ } };
  return (
    <div className="cw-box">
      <h3><Ic n="camo" />Camo Tracker</h3>
      <ul className="cw-camos">{CAMOS.map(([k, name]) => { const on = done.includes(k); return <li key={k}><button type="button" aria-pressed={on} onClick={() => save(on ? done.filter(x => x !== k) : [...done, k])}><Ic n={k} />{name}</button></li>; })}</ul>
      <p>{!done.length ? 'Tap a class once you finish it' : done.length === CAMOS.length ? 'All 8 classes finished' : `${done.length} of ${CAMOS.length} classes finished`}</p>
      <span className="cw-meter" aria-hidden="true"><i style={{ width: (done.length / CAMOS.length) * 100 + '%' }} /></span>
      <button type="button" className="cw-key" disabled={!done.length} onClick={() => save([])}>Start over</button>
    </div>
  );
}

/* ---------- 6. official videos ---------- */
const watch = (v: Video) => `https://www.youtube.com/${v.short ? 'shorts/' : 'watch?v='}${encodeURIComponent(v.id)}`;
const thumb = (v: Video, size: string) => `https://i.ytimg.com/vi/${encodeURIComponent(v.id)}/${size}.jpg`;
function Videos({ feed }: { feed: Feed | null | undefined }) {
  const [small, setSmall] = useState(false);
  const all = feed?.videos || [], list = [...all.filter(v => !v.short), ...all.filter(v => v.short)].slice(0, 4), v = list[0];
  if (feed !== undefined && !v) return null;
  const day = (x: Video) => new Date(x.published).toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
  return (
    <section className="cw-sec" id="videos" aria-labelledby="cwVideos">
      <Head id="cwVideos" title="Watch." sub="The newest trailers from the official channel." action={<a className="cw-key" href="https://www.youtube.com/@CallofDutyMobile" target="_blank" rel="noopener">Channel<Arrow /></a>} />
      <div className="cw-vids">
        <a className="cw-box" href={v && watch(v)} target="_blank" rel="noopener">
          <span className="cw-pic">{v && <><img src={thumb(v, small ? 'mqdefault' : 'maxresdefault')} alt="" loading="lazy" decoding="async" onError={() => setSmall(true)} /><i aria-hidden="true" /></>}</span>
          <span><b>{v ? videoName(v.title) : '\u00a0'}</b><small>{v ? day(v) : '\u00a0'}</small></span>
        </a>
        <ul>
          {(v ? list.slice(1) : [0, 1, 2]).map((x, i) => (
            <li key={i}>{typeof x === 'number' ? <span className="cw-box"><span className="cw-pic" /></span> : (
              <a className="cw-box" href={watch(x)} target="_blank" rel="noopener">
                <span className="cw-pic"><img src={thumb(x, 'mqdefault')} alt="" loading="lazy" decoding="async" /><i aria-hidden="true" /></span>
                <span><b>{videoName(x.title)}</b><small>{day(x)}</small></span>
              </a>
            )}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Lobby() {
  // null = still loading; a file that fails reads as empty
  const [guns, setGuns] = useState<Gun[] | null>(null);
  const [feed, setFeed] = useState<Feed | null>(), [season, setSeason] = useState<SeasonEvent | null>(null);
  const now = useHydrated() ? Date.now() : null;
  useEffect(() => {
    let on = true;
    json<{ guns?: Omit<Gun, 'id'>[] }>('/codm-weapons.json').then(w => on && setGuns(withIds(w?.guns || []).filter(g => KIND[g.cls])));
    json<Feed>('/codm-feed.json').then(f => on && setFeed(f));
    liveSeason().then(s => on && setSeason(s));
    return () => { on = false; };
  }, []);
  return (
    <div className="cw">
      <Banner feed={feed ?? null} season={season} now={now} />
      <Every />
      <Fastest guns={guns} />
      <Season season={season} now={now} />
      <section className="cw-sec" id="try" aria-labelledby="cwTry">
        <Head id="cwTry" title="Try three right here." sub="Compare two guns, roll a random class, or tick off your finished camos." />
        <div className="cw-try"><Duel guns={guns} /><Roulette guns={guns} /><Camos /></div>
      </section>
      <Videos feed={feed} />
    </div>
  );
}
