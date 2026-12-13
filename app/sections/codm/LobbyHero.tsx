// The lobby hero (Oct 2026), laid out like Valorant's agent select: the battle pass card top left (where the
// map card sits), the title panel on the right (the agent panel), and the popular builds as a row of cards
// along the bottom (the agent row). Background: MW3 key art, title erased, mirrored so Ghost and Price are on
// the right. The empty space under the battle pass card is deliberate for now.
import { useEffect, useState } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import { GGS, liveSeason, officialUrl, type SeasonEvent } from './season';
import { pad, u } from './util';

export interface Feed {
  apps?: Record<string, { version: string; rating: number; ratings: number; url: string }>;
  esports?: { start?: string; end?: string; prizeUsd?: number; teams?: number; city?: string; url?: string };
  videos?: Array<{ id: string; title: string; published: string; short?: boolean }>;
}

// the drifting specks (li-fx): x, delay, duration, sideways drift, size
const SPECKS: Array<[string, string, string, string, string]> = [
  ['43%', '-8.5s', '8.0s', '-54px', '3px'], ['70%', '-0.8s', '8.9s', '56px', '6px'], ['13%', '-5.0s', '6.3s', '12px', '3px'],
  ['30%', '-5.7s', '8.9s', '-53px', '6px'], ['19%', '-2.6s', '6.7s', '-45px', '6px'], ['41%', '-5.0s', '9.4s', '-47px', '6px'],
  ['74%', '-0.5s', '7.0s', '27px', '6px'], ['56%', '-7.0s', '8.3s', '58px', '6px'], ['12%', '-5.2s', '8.6s', '52px', '3px'],
  ['95%', '-4.0s', '9.0s', '-51px', '3px'], ['55%', '-0.4s', '9.3s', '37px', '6px'],
];
const speck = ([x, t, d, dx, h]: typeof SPECKS[number]) => ({ '--x': x, '--t': t, '--d': d, '--dx': dx, '--h': h }) as CSSProperties;

// guide links, Valorant objectives-list style. Sensitivity and HUD settings land on the 404 page until they exist.
const LINKS: Array<[string, string, ReactNode]> = [
  ['/call-of-duty-mobile/color-codes', 'Color codes', <><path d="M12 3a9 9 0 1 0 0 18c1 0 1.5-.7 1.5-1.5 0-.9-.7-1.3-.7-2.2 0-.9.7-1.6 1.6-1.6H16a5 5 0 0 0 5-5C21 6.6 17 3 12 3z" /><path d="M7.5 11h.01M10 7h.01M15 7.5h.01" /></>],
  ['/call-of-duty-mobile/sensitivity', 'Sensitivity codes', <><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12" /><circle cx="16" cy="6" r="2" /><circle cx="10" cy="12" r="2" /><circle cx="18" cy="18" r="2" /></>],
  ['/call-of-duty-mobile/hud-settings', 'HUD settings', <><rect x="2.5" y="6" width="19" height="12" rx="2.5" /><circle cx="7.5" cy="12" r="2" /><circle cx="16" cy="10.5" r="1.2" /><circle cx="18.2" cy="13.5" r="1.2" /></>],
  ['/call-of-duty-mobile/bot-checker', 'Bot checker', <><rect x="4" y="8" width="16" height="11" rx="2" /><path d="M12 4v4M9 13h.01M15 13h.01" /></>],
  ['/call-of-duty-mobile/loadouts', 'Loadouts', <><path d="M12 3l9 5-9 5-9-5 9-5z" /><path d="M3 13l9 5 9-5" /></>],
];

// popular builds; each opens Attachments with that gun searched. Pictures are crops of the real Gunsmith
// screenshots. The last USS-9 is a placeholder until a fifth build.
const DOORS: Array<[string, string, string]> = [
  ['KRM-262', 'Shotgun', 'krm262'], ['USS-9', 'SMG', 'uss9'], ['Tundra', 'Sniper', 'tundra'], ['AK117', 'Assault rifle', 'ak117'], ['USS-9', 'SMG', 'uss9'],
];

export function LobbyHero({ feed }: { feed: Feed | null }) {
  return (
    <section className="li" aria-labelledby="liTitle">
      <div className="li-bg" aria-hidden="true"></div>
      <div className="li-fx" aria-hidden="true">{SPECKS.map((s, i) => <i key={i} style={speck(s)}></i>)}</div>

      <div className="li-side">
        <BattlePass />
        <nav className="li-links" aria-label="Guides">
          {LINKS.map(([href, name, art]) => <a key={href} href={u(href)}><i><svg viewBox="0 0 24 24">{art}</svg></i>{name}</a>)}
        </nav>
      </div>

      <div className="li-copy">
        <h1 className="li-title" id="liTitle">Call of Duty: <em>Mobile</em></h1>
        <p className="li-desc">Gun builds copied from our own Gunsmith, plus the ranked, perk, mode and map basics you need to climb.</p>
        <Stores feed={feed} />
        {/* GameLoop is Tencent's emulator and the official way to play CODM on PC */}
        <a className="li-pc" href="https://www.gameloop.com/game/action/call-of-duty-mobile-on-pc" target="_blank" rel="noopener">
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></svg>
          <span><b>Play on PC</b><small>GameLoop, the official CODM emulator</small></span>
        </a>
      </div>

      <div className="li-row">
        <div className="li-row-head">
          <h2 className="li-row-title" id="liRowTitle">Popular builds <span>from real Gunsmith screenshots</span></h2>
          <a href={u('/call-of-duty-mobile/attachments')}>All builds <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg></a>
        </div>
        <nav className="li-doors" aria-labelledby="liRowTitle">
          {DOORS.map(([name, kind, pic], i) => (
            <a key={i} className="li-door li-door--gun" href={u('/call-of-duty-mobile/attachments?q=' + name)}>
              <span className="li-door-top"><span className="li-door-slot" aria-hidden="true">{pad(i + 1)}</span><span className="li-door-k">{kind}</span></span>
              <span className="li-door-well"><img src={u(`/images/codm/guns/${pic}.webp`)} alt="" decoding="async" /></span>
              <span className="li-door-n">{name}</span>
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}

/**
 * The battle pass card: the live season from ggseason (name, estimated end, its one-line summary and
 * Activision's patch notes). Match-HUD look: the clock is a scoreboard, the ring (season gone by) sits in a
 * round well with the season number. Hidden while the season is unknown or over.
 */
function BattlePass() {
  const [s, setS] = useState<SeasonEvent | null>(null);
  const [now, setNow] = useState(0);
  useEffect(() => {
    let live = true;
    liveSeason().then(x => live && setS(x));
    return () => { live = false; };
  }, []);
  useEffect(() => {
    if (!s) return;
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [s]);
  const diff = s && now ? +s.end - now : 0;
  const on = diff > 0;
  const went = s && on && !isNaN(+s.start) ? Math.min(100, Math.max(0, ((now - +s.start) / (+s.end - +s.start)) * 100)).toFixed(1) + ' 100' : null;
  const notes = s && officialUrl(s.notes);
  const clock = on ? [diff / 864e5, (diff / 36e5) % 24, (diff / 6e4) % 60, (diff / 1e3) % 60].map(v => pad(Math.floor(v))) : ['--', '--', '--', '--'];
  return (
    <div className="li-bp" id="bp-widget" hidden={!on}>
      <div className="li-bp-ring" aria-hidden="true">
        <svg viewBox="0 0 64 64"><circle className="li-bp-track" cx="32" cy="32" r="27" /><circle className="li-bp-fill" id="bpRing" cx="32" cy="32" r="27" pathLength="100" style={went ? { strokeDasharray: went } : undefined} /></svg>
        <b id="bp-num">{s?.num ? 'S' + s.num : ''}</b>
      </div>
      <div className="li-bp-text">
        <p className="li-bp-k">Battle pass ends in</p>
        <p className="li-bp-name" id="bp-season-name">{s ? s.name.replace(':', ' —') : ''}</p>
      </div>
      <p className="li-bp-clock">
        <span><b id="bp-days">{clock[0]}</b>Days</span><span><b id="bp-hours">{clock[1]}</b>Hrs</span><span><b id="bp-mins">{clock[2]}</b>Min</span><span className="li-bp-sec"><b id="bp-secs">{clock[3]}</b>Sec</span>
      </p>
      <p className="li-bp-sub" id="bp-sub">
        {s && <>
          {s.summary ? s.summary.replace(/[<>&]/g, '') + ' ' : ''}
          {notes && <><a href={notes} target="_blank" rel="noopener">Patch notes</a> · </>}
          {`Ends ${s.est ? 'around ' : ''}${s.end.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}${s.num ? `, when Season ${s.num + 1} begins` : ''} · `}
          <a href={GGS} target="_blank" rel="noopener">GGS</a>
        </>}
      </p>
    </div>
  );
}

const fmt = (n: number) => (n >= 1e6 ? (n / 1e6).toFixed(1).replace(/\.0$/, '') + 'M' : n >= 1e3 ? Math.round(n / 1e3) + 'K' : String(n));
// Android phones get the Google Play listing (fixed package ids), without the App Store rating
const PLAY: Record<string, string> = { global: 'com.activision.callofduty.shooter', garena: 'com.garena.game.codm' };
const PLAY_MARK = <svg className="li-brand" viewBox="0 0 24 24" aria-hidden="true"><path fill="#00c3ff" d="M4 2.5v19l9.5-9.5z" /><path fill="#00e676" d="M4 2.5l12.8 7.4-3.3 2.1z" /><path fill="#ffd500" d="M16.8 9.9l3.7 2.1-3.7 2.1-3.3-2.1z" /><path fill="#ff3a44" d="M4 21.5l9.5-9.5 3.3 2.1z" /></svg>;
const IOS_MARK = <svg className="li-brand li-brand--ios" viewBox="0 0 24 24" aria-hidden="true"><path d="M14.4 3.2 6.2 18.2M9.6 3.2l8.2 15M3.6 14.6h11.6M18.2 14.6h2.2M3.4 20.2l1.5-2.6" /></svg>;

/** The store buttons, from /codm-feed.json's App Store data. */
function Stores({ feed }: { feed: Feed | null }) {
  const [android, setAndroid] = useState<boolean | null>(null);
  useEffect(() => setAndroid(/Android/i.test(navigator.userAgent)), []);
  const a = (feed && android != null && feed.apps) || {};
  const ver = ([['Global', 'global'], ['Garena', 'garena']] as const).filter(([, k]) => a[k]);
  return (
    <div className="li-store" id="liVer" hidden={!ver.length}>
      {ver.map(([label, k]) => {
        const v = a[k];
        return (
          <a key={k} href={android ? 'https://play.google.com/store/apps/details?id=' + PLAY[k] : v.url} target="_blank" rel="noopener">
            {android ? PLAY_MARK : IOS_MARK}
            <span><b>Get {label}</b><small>{'v' + v.version}{!android && <>{' · '}<span className="star">★</span>{` ${v.rating} (${fmt(v.ratings)}) App Store`}</>}</small></span>
          </a>
        );
      })}
    </div>
  );
}
