// /call-of-duty-mobile/tools: every CODM tool. 1. The site's banner. 2. One card per tool, each showing a small real
// piece of it (real gun numbers, the live season, the HUD page's own phone). 3. The two small tools that work right on
// the page, shared with the lobby. 4. Official and useful sites. A new tool = a card here + a row in game-nav.json.
import { useEffect, useState, type ReactNode } from 'react';
import { PageBanner } from '~/shell/PageBanner';
import { useHydrated } from '~/shell/useHydrated';
import { LAYOUTS } from './HudSettings';
import { Camos, Head, Ic, pic, Roulette } from './Lobby';
import { liveSeason, type SeasonEvent } from './seasonData';
import { fill, FIELDS, START } from './sensCode';
import { current, date, daysLeft, SEASON } from './timeline';
import { ttk, withIds, type Gun } from './ttk';
import { json, u, vars } from './util';
import './tools.css';

const HOME = '/call-of-duty-mobile/';

const Card = ({ to, name, text, big, children }: { to: string; name: string; text: string; big?: boolean; children: ReactNode }) => (
  <a className={'cwt-card cw-box' + (big ? ' is-big' : '')} href={u(HOME + to)}>
    <div className="cwt-view" aria-hidden="true">{children}</div>
    <h2>{name}</h2>
    <p>{text}</p>
  </a>
);

/* ---------- what each card shows ---------- */
const DUEL = [['ak117', 'AK117', 'gun-ak117'], ['uss-9', 'USS 9', 'gun-uss9']];
const AT = 10; // metres, where Gun Stats opens
function Duel({ guns }: { guns: Gun[] | null }) {
  const ms = DUEL.map(([id]) => { const g = guns?.find(x => x.id === id); return g ? ttk(g, AT, 'chest').ms : undefined; });
  const known = ms.filter(m => m != null), slow = Math.max(...known), fast = Math.min(...known);
  const failed = guns && !known.length;
  return (
    <div className="cwt-duel">
      <p>{failed ? 'Compare up to three guns' : `Time to kill at ${AT} metres`}</p>
      {DUEL.map(([id, name, gun], i) => (
        <div key={id} className={ms[i] != null && ms[i] === fast ? 'is-fast' : ''}>
          <img src={pic(gun)} alt="" decoding="async" />
          <span><b>{name}</b>{!failed && <span className="cw-meter"><i style={{ width: ms[i] != null ? (ms[i]! / slow) * 100 + '%' : 0 }} /></span>}</span>
          <strong>{ms[i] != null && <>{ms[i]}<small>ms</small></>}</strong>
        </div>
      ))}
    </div>
  );
}

function Clock({ season, now }: { season: SeasonEvent | null; now: number | null }) {
  const ours = !now || current(season?.num, now); // the picture and name we have are this season's
  const start = season ? +season.start : SEASON.start, end = season ? +season.end : SEASON.end;
  return (
    <div className="cwt-clock">
      <img src={pic(ours ? 's11-wasteland' : 's11-end')} alt="" decoding="async" />
      <div>
        <strong>{now ? daysLeft(end - now) || 'New season' : '\u00a0'}</strong>
        <small>{ours ? SEASON.name : season?.title || season?.name}, {!season || season.est ? 'ends around' : 'ends'} {date(end, 'short')}</small>
        <span className="cw-meter"><i style={{ width: now ? Math.min(100, Math.max(0, ((now - start) / (end - start)) * 100)) + '%' : 0 }} /></span>
      </div>
    </div>
  );
}

const CAMERA = fill('mp', START).camera;
const Sliders = () => (
  <ul className="cwt-slide">
    {FIELDS.mp.camera.map((f, i) => <li key={f.name} style={vars({ '--v': CAMERA[i] / 200 })}><span>{f.name.replace(' scope', '')}</span><i /><b>{CAMERA[i]}</b></li>)}
  </ul>
);

// the HUD page's four finger layout as vector circles: its own round boxes turn oval this small (whole-pixel edges)
const Hud = () => (
  <svg className="cwt-hud" viewBox="0 0 200 90">
    <rect x="6" y="5" width="24" height="24" rx="5" />
    {LAYOUTS[4].buttons.map(b => <circle key={b.name} className={'hd-' + b.finger} cx={b.x * 2} cy={b.y * 0.9} r={b.size} />)}
  </svg>
);

const PAINTS = ['FF4B4B', 'FF8000', 'FFD700', '7FFF00', '00FFFF', 'EE82EE'];
const Paint = () => (
  <div className="cwt-paint" style={vars({ '--c': '#' + PAINTS[2] })}>
    <b>Ghost</b><code>[{PAINTS[2]}]Ghost</code>
    <span>{PAINTS.map(c => <i key={c} className={c === PAINTS[2] ? 'is-on' : ''} style={{ background: '#' + c }} />)}</span>
  </div>
);

const Robot = () => (
  <div className="cwt-bot"><Ic n="bot-checker" /><span>Player name<svg viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.500" /><path d="M15.300 15.300l5.200 5.200" /></svg></span></div>
);

/* ---------- other people's sites ---------- */
const SITES = [
  { href: 'https://www.callofduty.com/redemption', icon: 'site-cod', name: 'Redeem a code, Global', text: 'For the Activision version.', at: 'callofduty.com' },
  { href: 'https://redeem.codm.garena.com/', icon: 'site-garena', name: 'Redeem a code, Garena', text: 'For the Garena version.', at: 'redeem.codm.garena.com' },
  { href: 'https://www.callofduty.com/blog/mobile', icon: 'site-cod', name: 'Official news', text: 'Events and patch notes.', at: 'callofduty.com' },
  { href: 'https://www.gameloop.com/game/action/call-of-duty-mobile-on-pc', icon: 'site-gameloop', name: 'GameLoop', text: 'The official PC emulator.', at: 'gameloop.com' },
  { href: 'https://callofduty.fandom.com/wiki/Call_of_Duty:_Mobile', icon: 'site-wiki', name: 'Call of Duty Wiki', text: 'Every weapon, map and mode.', at: 'callofduty.fandom.com' },
  { href: 'https://liquipedia.net/callofduty/Call_of_Duty_Mobile_World_Championship/2026', icon: 'site-liquipedia', name: 'Liquipedia', text: 'World Championship results.', at: 'liquipedia.net' },
];

export function Tools() {
  // null = still loading; a file that fails reads as empty
  const [guns, setGuns] = useState<Gun[] | null>(null), [season, setSeason] = useState<SeasonEvent | null>(null);
  const now = useHydrated() ? Date.now() : null;
  useEffect(() => {
    let on = true;
    json<{ guns?: Omit<Gun, 'id'>[] }>('/codm-weapons.json').then(w => on && setGuns(withIds(w?.guns || [])));
    liveSeason().then(s => on && setSeason(s));
    return () => { on = false; };
  }, []);
  return (
    <div className="cw cwt">
      <PageBanner title="CODM tools" icon="/icons/codm-nav/tools.webp" art={<img className="pb-art cwt-ghost" src={u('/images/codm/codm-hero-ghost-red.webp')} alt="" decoding="async" fetchPriority="high" />}>Compare guns, tune your controls, track the season.</PageBanner>
      <section className="cwt-tools" aria-label="Tools">
        <Card big to={`gun-stats?vs=${DUEL.map(d => d[0]).join(',')}`} name="Gun Stats" text="Damage, fire rate and time to kill for every gun."><Duel guns={guns} /></Card>
        <Card big to="season" name="Season Countdown" text="When it ends, its dates and what is in it."><Clock season={season} now={now} /></Card>
        <Card to="sensitivity" name="Sensitivity" text="Tune every scope and share it as a code."><Sliders /></Card>
        <Card to="hud-settings" name="HUD Settings" text="Layouts for 2, 3 and 4 fingers."><Hud /></Card>
        <Card to="color-codes" name="Color Codes" text="Colour your name. Not tested yet."><Paint /></Card>
        <Card to="bot-checker" name="Bot Checker" text="Check a name, spot the signs."><Robot /></Card>
      </section>
      <section className="cw-sec" aria-labelledby="cwtQuick">
        <Head id="cwtQuick" title="Quick tools." sub="Roll a random class or track your camos." />
        <div className="cw-try"><Roulette guns={guns} /><Camos /></div>
      </section>
      <section className="cw-sec" aria-labelledby="cwtSites">
        <Head id="cwtSites" title="Useful sites." sub="Run by others. Each opens in a new tab." />
        <ul className="cwt-sites cw-box">
          {SITES.map(s => (
            <li key={s.href}>
              <a href={s.href} target="_blank" rel="noopener">
                <img src={pic(s.icon)} alt="" width="36" height="36" loading="lazy" decoding="async" />
                <b>{s.name}</b><span>{s.text}</span><small>{s.at}</small>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" /></svg>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
