// /valorant/sensitivity: bring your aim from another game (Dec 22 2026 redesign; styles: crosshairs.css, tools.css).
// Same mouse swipe = same turn: every game turns `yaw` degrees per mouse count at sens 1, so Valorant sens =
// sens x yaw / 0.07, and cm/360 = 360 x 2.54 / (DPI x sens x yaw). The yaws are what the open-source converters,
// KovaaK's and the commercial ones agree on; games the sources disagree on stay out until Adrian checks them with a
// 360 test in game. Scoped / ADS aim is not converted. The address holds ?from=<id>&sens=<n>&dpi=<n>.
import { useEffect, useState } from 'react';
import { Banner } from './Banner';
import { useToast } from './Bench';
import { u, vars } from './format';
import { mapPic } from './maps';
import { Section } from './Section';

interface Game { id: string; name: string; yaw: number; dp: number; sub?: string; unit?: string; def?: number }

const VAL: Game = { id: 'valorant', name: 'Valorant', yaw: 0.07, dp: 3 };
// dp = how many decimals the game's own setting takes
const GAMES: Game[] = [
  { id: 'cs2', name: 'Counter-Strike 2', yaw: 0.022, dp: 3, def: 1.25 },
  { id: 'apex', name: 'Apex Legends', yaw: 0.022, dp: 3, def: 1.5 },
  { id: 'ow2', name: 'Overwatch 2', yaw: 0.0066, dp: 2, def: 5 },
  { id: 'cod', name: 'Call of Duty', sub: 'Legacy setting: MW, Warzone, BO6', yaw: 0.0066, dp: 2, def: 5 },
  { id: 'fortnite', name: 'Fortnite', sub: 'X-axis, in %', yaw: 0.005555, dp: 1, unit: '%', def: 6.5 },
  { id: 'rivals', name: 'Marvel Rivals', yaw: 0.0175, dp: 2, def: 2 },
  // Ubisoft: hipfire yaw = input yaw x MouseSensitivityMultiplierUnit (0.02 by default) x sens
  { id: 'r6', name: 'Rainbow Six Siege', sub: 'Whole numbers, default multiplier 0.02', yaw: 0.00572958, dp: 0, def: 10 },
  { id: 'tf2', name: 'Team Fortress 2', yaw: 0.022, dp: 3, def: 2 },
];
const CM = 360 * 2.54;
const DASH = '–';
const TURNS = [[90, 'Quarter turn'], [180, 'Turn around'], [360, 'Full turn']] as const;
const FAIL = 'Copy failed. Select the number and copy it by hand.';
const num = (v: string | null) => parseFloat(String(v).replace(',', '.'));
const fix = (n: number, dp: number) => String(+n.toFixed(dp));
export const convert = (sens: number, from: Game, to: Game) => (sens * from.yaw) / to.yaw;
export const cm360 = (sens: number, game: Game, dpi: number) => CM / (dpi * sens * game.yaw);

// The dial, seen from above: the cone is Valorant's 103 degree view, turned in CSS so it sweeps
const xy = (deg: number, r: number) => [Math.sin((deg * Math.PI) / 180) * r, -Math.cos((deg * Math.PI) / 180) * r].map(n => n.toFixed(2)).join(' ');
const CONE = `M0 0L${xy(-51.5, 80)}A80 80 0 0 1 ${xy(51.5, 80)}Z`;

export function Sensitivity() {
  const [from, setFrom] = useState(GAMES[0]);
  const [sensText, setSens] = useState(String(GAMES[0].def));
  const [dpiText, setDpi] = useState('800');
  const [turn, setTurn] = useState(90);
  const { toast, copy, done } = useToast();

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
  const dpiOk = dpi >= 50 && dpi <= 64000;
  const ok = sensOk && dpiOk;
  const val = ok ? convert(s, from, VAL) : 0;
  const full = ok ? cm360(s, from, dpi) : 0; // cm per 360 at these settings
  const out = ok ? fix(val, VAL.dp) : DASH;

  // The address follows the settings, a moment after typing stops.
  useEffect(() => {
    if (!ok) return;
    const t = window.setTimeout(() => history.replaceState(history.state, '', `?from=${from.id}&sens=${s}&dpi=${dpi}`), 250);
    return () => clearTimeout(t);
  }, [ok, from, s, dpi]);

  return (
    <>
      <Banner agent="neon" color="#413476" title="Sensitivity Converter">Keep your aim from another game: same swipe, same turn.</Banner>

      <div className="xm">
        <div className="xm-bench">
          <section className="xm-view" aria-label="Your Valorant sensitivity">
            <div className="xm-stage xs-stage" style={vars({ '--map': `url('${u(mapPic('ascent-minimap.webp'))}')` })}>
              <svg className="xs-dial" viewBox="-112 -112 224 224" aria-hidden="true" style={vars({ '--deg': ok ? turn : 0 })}>
                <circle className="xs-ring" r="100" />
                {Array.from({ length: 12 }, (_, i) => <path key={i} className="xs-tick" d={`M${xy(i * 30, i % 3 ? 94 : 88)}L${xy(i * 30, 100)}`} />)}
                <path className="xs-cone" d={CONE} />
                <circle className="xs-arc" r="106" pathLength="360" />
                <circle className="xs-me" r="7" />
              </svg>
              <div className="xs-turns" role="group" aria-label="How far to move your mouse">
                <p>Move your mouse</p>
                {TURNS.map(([deg, name]) => (
                  <button key={deg} type="button" aria-pressed={turn === deg} onClick={() => setTurn(deg)}>
                    <span>{name}</span><b>{ok ? fix((full * deg) / 360, 1) + ' cm' : DASH}</b><small>{ok ? fix((full * deg) / 360 / 2.54, 1) + ' in' : DASH}</small>
                  </button>
                ))}
              </div>
            </div>
            <div className="xm-code">
              <div className="xm-codebox xs-out" role="status">
                <span>Your Valorant sensitivity</span>
                <output className="xs-val">{out}</output>
                {ok && <em>eDPI {fix(val * dpi, 0)}</em>}
              </div>
              <button type="button" className={'xm-copy' + (done === 'main' ? ' is-done' : '')} disabled={!ok}
                onClick={() => copy(out, 'main', 'Copied. In Valorant: Settings, General, Sensitivity: Aim.', FAIL)}>{done === 'main' ? 'Copied' : 'Copy'}</button>
            </div>
          </section>

          <section className="xm-panel" aria-label="Your old settings">
            <h2 className="xt-h">Which game are you coming from?</h2>
            <div className="xt-tiles" role="group" aria-label="Your old game">
              {GAMES.map(g => <button key={g.id} type="button" aria-pressed={g === from} onClick={() => setFrom(g)}>{g.name}</button>)}
            </div>
            <label className="xs-field">
              <span>Sensitivity there<small>{from.sub || 'As its settings show it'}</small></span>
              <input type="text" inputMode="decimal" maxLength={10} spellCheck="false" autoComplete="off" aria-invalid={!sensOk} value={sensText} onChange={e => setSens(e.target.value)} />
            </label>
            <label className="xs-field">
              <span>Mouse DPI<small>Keep it the same in Valorant</small></span>
              <input type="text" inputMode="numeric" maxLength={6} spellCheck="false" autoComplete="off" aria-invalid={!dpiOk} value={dpiText} onChange={e => setDpi(e.target.value)} />
            </label>
            <p className="xt-err" role="alert">{!sensOk ? 'Type a sensitivity above 0.' : !dpiOk ? 'Type a DPI between 50 and 64000.' : ''}</p>
          </section>
        </div>
      </div>

      <section className="ct-sec xm-starts" aria-labelledby="snAllTitle">
        <div className="xm-bar"><h2 className="ct-title" id="snAllTitle">Same aim elsewhere</h2></div>
        <ul className="xt-list">
          {GAMES.map(g => {
            const v = ok ? fix(convert(val, VAL, g), g.dp) : '';
            return (
              <li key={g.id}>
                <span>{g.name}{(g === from || g.sub) && <small>{g === from ? 'Your game' : g.sub}</small>}</span>
                <b>{v ? v + (g.unit || '') : DASH}</b>
                <button type="button" className={done === g.id ? 'is-done' : undefined} aria-label={`Copy the ${g.name} sensitivity`} disabled={!ok} onClick={() => copy(v, g.id, `${g.name} sensitivity copied.`, FAIL)}>{done === g.id ? 'Copied' : 'Copy'}</button>
              </li>
            );
          })}
        </ul>
      </section>

      {toast}

      <Section id="snHowTitle" title="Put it in your game" last jett="Set it in a few steps, then warm up in the Range before you queue. I'll wait. Not for long.">
        <ol className="ct-steps">
          <li>Press <b>Copy</b> next to your Valorant sensitivity.</li>
          <li>In Valorant, open <b>Settings</b>, go to <b>General</b> and paste it into <b>Sensitivity: Aim</b>.</li>
          <li>Scoped aim isn't converted here. Start <b>Scoped Sensitivity Multiplier</b> at 1 and adjust it in the Range.</li>
        </ol>
      </Section>
    </>
  );
}
