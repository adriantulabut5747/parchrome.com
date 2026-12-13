// /valorant/sensitivity: bring your aim from another game. Same mouse swipe =
// same turn: every game turns `yaw` degrees per mouse count at sens 1, so
// Valorant sens = sens x yaw / 0.07, and cm/360 = 360 x 2.54 / (DPI x sens x yaw).
// Ported from valorant-sensitivity.js (Oct 30 2026). The yaws are what the
// open-source converters, KovaaK's and the commercial ones agree on; games the
// sources disagree on stay out until Adrian checks them with a 360 test in
// game. Scoped / ADS aim is not converted. The address holds
// ?from=<id>&sens=<n>&dpi=<n>.

import { Fragment, useEffect, useRef, useState } from 'react';
import { JettSays } from './Section';

interface Game { id: string; name: string; yaw: number; dp: number; sub?: string; unit?: string; def?: number }

const VAL: Game = { id: 'valorant', name: 'Valorant', yaw: 0.07, dp: 3 };
// dp = how many decimals the game's own setting takes
const GAMES: Game[] = [
  { id: 'cs2', name: 'Counter-Strike 2', yaw: 0.022, dp: 3, def: 1.25 },
  { id: 'apex', name: 'Apex Legends', yaw: 0.022, dp: 3, def: 1.5 },
  { id: 'ow2', name: 'Overwatch 2', yaw: 0.0066, dp: 2, def: 5 },
  { id: 'cod', name: 'Call of Duty', sub: 'MW, Warzone, BO6: Legacy setting', yaw: 0.0066, dp: 2, def: 5 },
  { id: 'fortnite', name: 'Fortnite', sub: 'X-axis, in %', yaw: 0.005555, dp: 1, unit: '%', def: 6.5 },
  { id: 'rivals', name: 'Marvel Rivals', yaw: 0.0175, dp: 2, def: 2 },
  // Ubisoft: hipfire yaw = input yaw x MouseSensitivityMultiplierUnit (0.02 by default) x sens
  { id: 'r6', name: 'Rainbow Six Siege', sub: 'Default multiplier 0.02, whole numbers only', yaw: 0.00572958, dp: 0, def: 10 },
  { id: 'tf2', name: 'Team Fortress 2', yaw: 0.022, dp: 3, def: 2 },
];
const CM = 360 * 2.54;
const DASH = '–';
const num = (v: string | number | null) => parseFloat(String(v).replace(',', '.'));
const fix = (n: number, dp: number) => String(+n.toFixed(dp));
export const convert = (sens: number, from: Game, to: Game) => (sens * from.yaw) / to.yaw;
export const cm360 = (sens: number, game: Game, dpi: number) => CM / (dpi * sens * game.yaw);

// The dial: a top-down turn; the cone is Valorant's 103 degree view.
const C = 120;
const R = 100;
const pt = (deg: number, r: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [(C + r * Math.cos(a)).toFixed(2), (C + r * Math.sin(a)).toFixed(2)];
};
const arc = (a0: number, a1: number, r: number) => {
  const [x0, y0] = pt(a0, r);
  const [x1, y1] = pt(a1, r);
  return `M${x0} ${y0}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1}`;
};
const TICKS = Array.from({ length: 24 }, (_, i) => {
  const big = i % 6 === 0;
  const [x1, y1] = pt(i * 15, R - (big ? 12 : 6));
  const [x2, y2] = pt(i * 15, R);
  return <line key={i} className={big ? 'sn-tick sn-tick--big' : 'sn-tick'} x1={x1} y1={y1} x2={x2} y2={y2} />;
});
const TURNS = [90, 180, 360];

/** A Copy button's text flips to "Copied" for a moment. */
function useCopy(onFail: () => void) {
  const [done, setDone] = useState<string | null>(null);
  const timer = useRef(0);
  const copy = (text: string, id: string) => {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(() => {
        setDone(id);
        clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setDone(null), 1400);
      }, onFail);
    } else onFail();
  };
  return [done, copy] as const;
}

export function Sensitivity() {
  const [from, setFrom] = useState(GAMES[0]);
  const [sensText, setSens] = useState(String(GAMES[0].def));
  const [dpiText, setDpi] = useState('800');
  const [move, setMove] = useState('10');
  const [copyFail, setCopyFail] = useState(false);
  const [done, copy] = useCopy(() => setCopyFail(true));

  // The address can bring a game, sens and DPI (read once React has the page).
  useEffect(() => {
    const q = new URLSearchParams(location.search);
    const f = GAMES.find(g => g.id === q.get('from')) || GAMES[0];
    setFrom(f);
    setSens(num(q.get('sens')) > 0 ? q.get('sens')! : String(f.def));
    if (num(q.get('dpi')) > 0) setDpi(q.get('dpi')!);
  }, []);

  const s = num(sensText);
  const dpi = num(dpiText);
  const sensOk = s > 0 && s < 10000;
  const ok = sensOk && dpi >= 50 && dpi <= 64000;
  const msg = ok ? (copyFail ? 'Copy failed: select the number and copy it by hand.' : '') : !sensOk ? 'Type a sensitivity above 0.' : 'Type a DPI between 50 and 64000.';
  const valSens = ok ? convert(s, from, VAL) : 0;
  const full = ok ? cm360(s, from, dpi) : 0; // cm per 360 at these settings

  // The slider reaches past a full turn, rounded to 10 cm.
  const autoMax = ok ? Math.min(Math.max(Math.ceil((full * 1.25) / 10) * 10, 20), 300) : 60;
  const [maxOverride, setMaxOverride] = useState<number | null>(null);
  const max = maxOverride ?? autoMax;
  const cm = Math.min(num(move), max);
  // A shorter slider takes the handle with it.
  useEffect(() => { if (num(move) > max) setMove(String(max)); }, [move, max]);

  const edit = (set: (v: string) => void) => (e: React.ChangeEvent<HTMLInputElement>) => {
    set(e.target.value);
    setCopyFail(false);
    setMaxOverride(null);
  };
  const pick = (g: Game) => { setFrom(g); setCopyFail(false); setMaxOverride(null); };

  // The address follows the settings, a moment after typing stops.
  useEffect(() => {
    if (!ok) return;
    const t = window.setTimeout(() => history.replaceState(history.state, '', `?from=${from.id}&sens=${s}&dpi=${dpi}`), 250);
    return () => clearTimeout(t);
  }, [ok, from, s, dpi]);

  // Dial.
  const deg = full ? (cm / full) * 360 : 0;
  const shown = deg % 360;
  const turns = Math.floor(deg / 360);
  const [cx0, cy0] = pt(shown - 51.5, 78);
  const [cx1, cy1] = pt(shown + 51.5, 78);
  const say = full
    ? `A ${fix(cm, 1)} cm swipe turns you ${Math.round(deg)}°` + (turns ? ` (${turns} full turn${turns > 1 ? 's' : ''} and ${Math.round(shown)}°)` : '') + '.'
    : 'Type your sensitivity and DPI to see your turn.';
  const jump = (turn: number) => {
    if (!full) return;
    const to = (full * turn) / 360;
    const top = to > max ? Math.ceil(to / 10) * 10 : max;
    if (to > max) setMaxOverride(top);
    setMove(String(Math.min(Math.round(to * 2) / 2, top))); // the slider moves in 0.5 cm steps

  };

  return (
    <>
      <header className="cb" aria-labelledby="cbTitle">
        <span className="cb-art" aria-hidden="true" />
        {' '}
        <span className="cb-ico" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none"><path d="M4 7h10M18 7h2M4 17h2M10 17h10" /><circle cx="16" cy="7" r="2" /><circle cx="8" cy="17" r="2" /></svg>
        </span>
        {' '}
        <div className="cb-copy">
          <p className="cb-kicker">Valorant</p>
          <h1 className="cb-title" id="cbTitle">Sensitivity Converter</h1>
          <p className="cb-text">Bring your aim from another game: same mouse swipe, same turn, now in Valorant.</p>
          <div className="cb-strip">
            <span className="cb-fact"><small>Games</small><b id="cbGames">{GAMES.length}</b><em>Convert from</em></span>
            {' '}
            <span className="cb-fact"><small>Valorant</small><b>0.07°</b><em>Turn per mouse count</em></span>
            {' '}
            <span className="cb-fact"><small>Your 360</small><b id="cbCm">{ok ? fix(full, 1) + ' cm' : DASH}</b><em>Mouse distance</em></span>
          </div>
        </div>
      </header>

      <section className="ct-sec" aria-labelledby="snTitle">
        <header className="ct-head">
          <h2 className="ct-title" id="snTitle">Convert to Valorant</h2>
          <JettSays>Pick your old game, type its sens and DPI, and get the Valorant sens that turns you just as far. Same flicks, better game.</JettSays>
        </header>
        <div className="sn-grid">
          <form className="sn-panel" id="snForm" autoComplete="off" noValidate onSubmit={e => e.preventDefault()}>
            <p className="sn-head" id="snFromLab">From</p>
            <div className="gs-seg sn-games" id="snGames" role="group" aria-labelledby="snFromLab">
              {GAMES.map(g => <button key={g.id} type="button" data-id={g.id} aria-pressed={g === from} onClick={() => pick(g)}>{g.name}</button>)}
            </div>
            <div className="sn-fields">
              <label className="sn-field">
                <span id="snSensLab">{from.unit ? `Sensitivity (${from.unit})` : 'Sensitivity'}</span>
                <input className="sn-input" id="snSens" type="text" inputMode="decimal" maxLength={10} spellCheck="false" value={sensText} onChange={edit(setSens)} />
              </label>
              {' '}
              <label className="sn-field">
                <span>Mouse DPI</span>
                <input className="sn-input" id="snDpi" type="text" inputMode="numeric" maxLength={6} spellCheck="false" value={dpiText} onChange={edit(setDpi)} />
              </label>
            </div>
            <p className="sn-note" id="snNote">{from.sub || ''}</p>
            <div className="sn-out">
              <div className="sn-res">
                <small>Valorant sensitivity</small>
                {' '}
                <output className="sn-val" id="snVal" htmlFor="snSens snDpi">{ok ? fix(valSens, VAL.dp) : DASH}</output>
              </div>
              {' '}
              <button type="button" className={'ct-key' + (done === 'main' ? ' is-done' : '')} id="snCopy" onClick={() => valSens && copy(fix(valSens, VAL.dp), 'main')}>
                {done === 'main' ? 'Copied' : 'Copy'}
              </button>
            </div>
            <div className="sn-facts">
              <span><small>cm / 360°</small><b id="snCm">{ok ? fix(full, 1) : DASH}</b></span>
              {' '}
              <span><small>in / 360°</small><b id="snIn">{ok ? fix(full / 2.54, 1) : DASH}</b></span>
              {' '}
              <span><small>Valorant eDPI</small><b id="snEdpi">{ok ? fix(valSens * dpi, 0) : DASH}</b></span>
            </div>
            <p className="xh-msg" id="snMsg" role="status">{msg}</p>
          </form>

          <div className="sn-dialbox">
            <svg className="sn-dial" id="snDial" viewBox="0 0 240 240" role="img" aria-labelledby="snDialSay">
              <circle className="sn-ring" cx="120" cy="120" r="100" />
              <g id="snTicks">{TICKS}</g>
              <path className="sn-cone" id="snCone" d={`M${C} ${C}L${cx0} ${cy0}A78 78 0 0 1 ${cx1} ${cy1}Z`} />
              {/* a full turn or more = the whole ring lit */}
              <path className="sn-arc" id="snArc" d={deg >= 360 ? arc(0, 359.99, R + 8) : deg > 0.5 ? arc(0, deg, R + 8) : ''} />
              <circle className="sn-me" cx="120" cy="120" r="7" />
              <text className="sn-deg" id="snDeg" x="120" y="166" textAnchor="middle">{Math.round(deg)}°</text>
            </svg>
            {' '}
            <p className="sn-say" id="snDialSay">{say}</p>
            <div className="gs-dist sn-dist">
              <label htmlFor="snMove">Mouse</label>
              {' '}
              <input type="range" id="snMove" min="0" max={max} step="0.5" value={cm}
                style={{ '--fill': (cm / max) * 100 + '%' } as React.CSSProperties} onChange={e => setMove(e.target.value)} />
              {' '}
              <output id="snMoveOut" htmlFor="snMove">{fix(cm, 1) + ' cm'}</output>
            </div>
            <div className="gs-seg sn-quick" id="snQuick" role="group" aria-label="Jump to a turn">
              {TURNS.map((t, i) => (
                <Fragment key={t}>
                  {i > 0 && ' '}
                  <button type="button" data-turn={t} aria-pressed={full > 0 && Math.abs(deg - t) < 1} onClick={() => jump(t)}>{t}°</button>
                </Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="ct-sec" aria-labelledby="snAllTitle">
        <header className="ct-head">
          <h2 className="ct-title" id="snAllTitle">Every game</h2>
          <JettSays>The same aim in every game we support, ready to copy. Same feel everywhere, so no excuses when you miss.</JettSays>
        </header>
        <div className="sn-list" id="snList">
          {[VAL, ...GAMES].map(g => {
            const v = ok ? fix(convert(valSens, VAL, g), g.dp) + (g.unit || '') : DASH;
            return (
              <div key={g.id} className={'sn-row' + (g === VAL ? ' sn-row--val' : '')}>
                <span className="sn-name">{g.name}{g === from && <em className="sn-you">Yours</em>}{g.sub && <small>{g.sub}</small>}</span>
                <b className="sn-num">{v}</b>
                <button type="button" className={'xh-key' + (done === g.id ? ' is-done' : '')} data-copy={ok ? v.replace('%', '') : ''} disabled={!ok}
                  onClick={() => ok && copy(v.replace('%', ''), g.id)}>{done === g.id ? 'Copied' : 'Copy'}</button>
              </div>
            );
          })}
        </div>
      </section>

      <section className="ct-sec ct-sec--last" aria-labelledby="snHowTitle">
        <header className="ct-head">
          <h2 className="ct-title" id="snHowTitle">Put it in your game</h2>
          <JettSays>Set it in a few steps, then warm up in the Range before you queue. I'll wait. Not for long.</JettSays>
        </header>
        <ol className="ct-steps">
          <li>Press <b>Copy</b> next to your Valorant sensitivity.</li>
          <li>In Valorant, open <b>Settings</b>, go to <b>General</b> and paste it into <b>Sensitivity: Aim</b> under Mouse. Keep the DPI you typed here: another DPI changes your turn.</li>
          <li>Scoped aim isn't converted here: start <b>Scoped Sensitivity Multiplier</b> at 1 and adjust it in the Range.</li>
        </ol>
      </section>
    </>
  );
}
