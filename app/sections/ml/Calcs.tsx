// What a tool is set with: a number to type, a bar to drag, a rank to pick.
import { useState, type CSSProperties } from 'react';
import { stepOf, STEPS } from './calc';
import './calcs.css';

/** A number you can type. It takes effect while you type; leaving the box puts a number that is out of range back in it. */
export function Num({ label, value, min, max, dec, unit, on }: { label: string; value: number; min: number; max: number; dec?: boolean; unit?: string; on: (n: number) => void }) {
  const [draft, setDraft] = useState<string | null>(null);
  const tidy = (n: number) => { const c = Math.min(max, Math.max(min, n)); return dec ? Math.round(c * 100) / 100 : Math.round(c); };
  return (
    <span className="cx-num"><input type="text" inputMode={dec ? 'decimal' : 'numeric'} aria-label={label} autoComplete="off" value={draft ?? value} size={Math.max(3, String(max).length)}
      onFocus={e => e.target.select()} onKeyDown={e => e.key === 'Enter' && e.currentTarget.blur()}
      onChange={e => { const s = e.target.value.replace(',', '.').replace(/[^\d.]/g, ''), n = parseFloat(s); setDraft(s); if (n >= min && n <= max) on(tidy(n)); }}
      onBlur={() => { const n = parseFloat(draft ?? ''); if (!Number.isNaN(n)) on(tidy(n)); setDraft(null); }} />{unit}</span>
  );
}
/** Drag it or type it. `lo` and `hi` are what can be typed when that is more than the bar shows. */
export const Slide = ({ label, value, min, max, lo = min, hi = max, step = 1, unit, dec, on }: { label: string; value: number; min: number; max: number; lo?: number; hi?: number; step?: number; unit?: string; dec?: boolean; on: (n: number) => void }) => (
  <div className="cx-slide"><span>{label}<Num label={label} value={value} min={lo} max={hi} dec={dec} unit={unit} on={on} /></span><Bar label={label} value={value} min={min} max={max} step={step} text={value + (unit ?? '')} on={on} /></div>
);
export const Bar = ({ label, value, min, max, step = 1, text, on }: { label: string; value: number; min: number; max: number; step?: number; text: string; on: (n: number) => void }) => (
  <input type="range" className="cx-bar" min={min} max={max} step={step} value={value} aria-label={label} aria-valuetext={text} onChange={e => on(+e.target.value)} style={{ '--p': Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100)) + '%' } as CSSProperties} />
);
/** A rank and the stars in it. In Mythic the stars count on from 0, as in the game. */
export function RankPick({ label, value, on }: { label: string; value: number; on: (star: number) => void }) {
  const s = stepOf(value), low = s.at - s.from;
  return (
    <div className="cx-rank"><select aria-label={label} value={s.at} onChange={e => { const n = stepOf(+e.target.value); on(n.at + Math.min(value - s.at, n.from === n.at ? n.size - 1 : 0)); }}>{STEPS.map(d => <option key={d.at} value={d.at}>{d.name}</option>)}</select>
      <Num label={label + ', stars'} value={value - s.from} min={low} max={low + s.size - 1} unit={value - s.from === 1 ? ' star' : ' stars'} on={n => on(s.from + n)} />
    </div>
  );
}
