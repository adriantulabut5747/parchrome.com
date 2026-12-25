// One number to set: typed, or with the two keys beside it. The stats, the levels and the upgrade stones use it.
import { Icon } from '~/sections/aaa';

const num = (v: number, a: number, b: number) => Math.min(b, Math.max(a, Math.round(v) || a));
/** One number in a well, with a key on each side. */
export function Stepper({ name, value, set, min, max, say }: { name: string; value: number; set: (v: number) => void; min: number; max: number; say?: string }) {
  return (
    <div className="eld-num">
      <label><span>{name}</span><input type="number" inputMode="numeric" min={min} max={max} value={value} onFocus={e => e.target.select()} onChange={e => set(num(+e.target.value, 0, max))} onBlur={() => set(num(value, min, max))} />{say && <small>{say}</small>}</label>
      <button type="button" aria-label={'Less ' + name} disabled={value <= min} onClick={() => set(num(value - 1, min, max))}><Icon n="minus" /></button>
      <button type="button" aria-label={'More ' + name} disabled={value >= max} onClick={() => set(num(value + 1, min, max))}><Icon n="plus" /></button>
    </div>
  );
}
