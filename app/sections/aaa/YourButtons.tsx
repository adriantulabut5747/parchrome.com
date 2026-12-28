// Your buttons: pick PlayStation, Xbox or keyboard once and every key on every Triple A page is drawn as yours.
//   <Btn ps="cross" pc="Space" />            one button; the Xbox one follows from the PlayStation one
//   <Btn ps="L1+R1" pc="Q" />                pressed together
//   <Btn ps="up up cross" pc="W W E" />      one after the other
//   <Controls rows={[['Sprint', 'cross', 'Shift'], ...]} />   a table of them
import { Fragment, type ReactNode } from 'react';
import { usePad, type Pad } from './store';

const SHAPES = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5 15 8H9z" /><circle cx="19" cy="12" r="2.7" /><path d="m9.8 17 4.4 4.4m0-4.4-4.4 4.4" /><path d="M2.8 9.8h4.4v4.4H2.8z" /></svg>;
const ABXY = <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5" r="2.8" /><circle cx="19" cy="12" r="2.8" /><circle cx="12" cy="19" r="2.8" /><circle cx="5" cy="12" r="2.8" /></svg>;
const KEYS = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 6.5h19v11h-19zM6 10v.01M9 10v.01M12 10v.01M15 10v.01M18 10v.01M8 14h8" /></svg>;
const PADS: [Pad, string, ReactNode][] = [['ps', 'PlayStation', SHAPES], ['xbox', 'Xbox', ABXY], ['pc', 'Keyboard', KEYS]];

/** `xbox` renames the middle key for a game with no Xbox version: "Xbox controller on PC". */
export function YourButtons({ xbox }: { xbox?: string } = {}) {
  const [pad, set] = usePad();
  return (
    <div className="aa-pads" role="group" aria-label="Your buttons">
      {PADS.map(([k, name, pic]) => { const n = k === 'xbox' && xbox ? xbox : name; return <button key={k} type="button" aria-pressed={pad === k} aria-label={n} onClick={() => set(k)}>{pic}<span>{n}</span></button>; })}
    </div>
  );
}

const XBOX: Record<string, string> = { cross: 'A', circle: 'B', square: 'X', triangle: 'Y', l1: 'LB', r1: 'RB', l2: 'LT', r2: 'RT', l3: 'LS', r3: 'RS', ls: 'LS', rs: 'RS', options: 'Menu', touchpad: 'View', share: 'View' };
const SAY: Record<string, string> = { ls: 'left stick', rs: 'right stick', l3: 'L3', r3: 'R3', up: 'up', down: 'down', left: 'left', right: 'right' };
const ARROW: Record<string, number> = { up: 0, right: 90, down: 180, left: 270 };
const SHAPE: Record<string, ReactNode> = {
  cross: <path d="m6 6 12 12M18 6 6 18" />, circle: <circle cx="12" cy="12" r="7" />, square: <path d="M5.5 5.5h13v13h-13z" />, triangle: <path d="M12 4.5 20 18.5H4z" />,
};

export function Cap({ t, pad }: { t: string; pad: Pad }) {
  const k = t.toLowerCase();
  if (pad !== 'pc' && k in ARROW) return <kbd className="aa-cap is-dir" aria-label={'D-pad ' + k}><svg viewBox="0 0 24 24" aria-hidden="true" style={{ transform: `rotate(${ARROW[k]}deg)` }}><path d="M12 5 19 16H5z" /></svg></kbd>;
  if (pad === 'ps' && SHAPE[k]) return <kbd className={'aa-cap is-round is-' + k} aria-label={k}><svg viewBox="0 0 24 24" aria-hidden="true">{SHAPE[k]}</svg></kbd>;
  const x = pad === 'xbox' ? XBOX[k] ?? t : t;
  if (pad === 'xbox' && /^[ABXY]$/.test(x)) return <kbd className={'aa-cap is-round is-' + x.toLowerCase()}>{x}</kbd>;
  return <kbd className="aa-cap" aria-label={SAY[k] && pad !== 'pc' ? SAY[k] : undefined}>{pad === 'ps' && k in XBOX ? k.length < 3 ? t.toUpperCase() : t[0].toUpperCase() + t.slice(1) : x}</kbd>;
}

/** `ps`: cross circle square triangle L1 R1 L2 R2 L3 R3 LS RS up down left right options touchpad. "+" = together, a space = then.
 *  `xbox` only where it is not the same button. `pc`: the keyboard, with "_" for a space inside a key's name ("Left_Mouse"). */
export function Btn({ ps, xbox, pc }: { ps: string; xbox?: string; pc?: string }) {
  const [pad] = usePad(), keys = pad === 'ps' ? ps : pad === 'xbox' ? xbox ?? ps : pc;
  if (!keys) return <span className="aa-btn is-none">no key by default</span>;
  if (keys === 'Shown_in_game') return <span className="aa-btn is-none">shown in the game</span>;
  return (
    <span className="aa-btn">
      {keys.trim().split(/\s+/).map((step, i) => <Fragment key={i}>{step.split('+').map((t, j) => <Fragment key={j}>{j > 0 && <i>+</i>}<Cap t={t.replace(/_/g, ' ')} pad={pad} /></Fragment>)}</Fragment>)}
    </span>
  );
}

export type Control = readonly [does: ReactNode, ps: string, pc?: string, xbox?: string];
export const Controls = ({ rows }: { rows: readonly Control[] }) => (
  <dl className="aa-ctrl">{rows.map(([does, ps, pc, xbox], i) => <div key={i}><dt>{does}</dt><dd><Btn ps={ps} pc={pc} xbox={xbox} /></dd></div>)}</dl>
);
