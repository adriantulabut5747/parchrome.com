// Your own stats, typed once and kept on this device: the item list and the weapon list both read them, and the save check fills them in.
import { Icon, Seg, useStored } from '~/sections/aaa';
import { STAT_NAMES } from './gear';
import { carry, near, price, TOP, total, up } from './level';
import { somber, type Mine as Stats } from './power';

export const FRESH = [24, 18, 10, 10, 10];
export const useMine = () => useStored<Stats>('pc-aaa-elden-ring-stats', { v: FRESH, two: false, up: 6 });
const num = (v: number, a: number, b: number) => Math.min(b, Math.max(a, Math.round(v) || a));

export const useLevel = () => useStored('pc-aaa-elden-ring-level', { now: 30, want: 60, end: 20 });
/** One number in a well, with a key on each side. */
function Stepper({ name, value, set, min, max, say }: { name: string; value: number; set: (v: number) => void; min: number; max: number; say?: string }) {
  return (
    <div className="eld-num">
      <label><span>{name}</span><input type="number" inputMode="numeric" min={min} max={max} value={value} onFocus={e => e.target.select()} onChange={e => set(num(+e.target.value, 0, max))} onBlur={() => set(num(value, min, max))} />{say && <small>{say}</small>}</label>
      <button type="button" aria-label={'Less ' + name} disabled={value <= min} onClick={() => set(num(value - 1, min, max))}><Icon n="minus" /></button>
      <button type="button" aria-label={'More ' + name} disabled={value >= max} onClick={() => set(num(value + 1, min, max))}><Icon n="plus" /></button>
    </div>
  );
}
export function Mine({ level }: { level?: boolean }) {
  const [m, set] = useMine();
  return (
    <div className={level ? 'eld-mine is-seven' : 'eld-mine'}>
      {STAT_NAMES.map((n, i) => <Stepper key={n} name={n} value={m.v[i]} min={1} max={99} set={x => set(o => ({ ...o, v: o.v.map((y, j) => (j === i ? x : y)) }))} />)}
      {level && <Stepper name="Weapon level" value={m.up} min={0} max={25} set={up => set(o => ({ ...o, up }))} say={'Somber +' + somber(m.up)} />}
      <Seg label="How you hold it" items={[['1', 'One hand'], ['2', 'Two hands']]} value={m.two ? '2' : '1'} pick={v => set(o => ({ ...o, two: v === '2' }))} />
    </div>
  );
}

const n = (v: number) => v.toLocaleString('en-US');
const YourLevel = () => {
  const [l, set] = useLevel();
  return <Stepper name="Your level" value={l.now} min={1} max={TOP - 1} set={now => set(o => ({ ...o, now, want: Math.max(now + 1, o.want) }))} />;
};
/** How many runes there are between two levels. */
export function RuneCount() {
  const [l, set] = useLevel(), now = Math.max(1, l.now), want = Math.max(now + 1, l.want);
  return (
    <div className="eld-calc">
      <div className="eld-mine"><YourLevel /><Stepper name="The level you want" value={l.want} min={now + 1} max={TOP} set={v => set(o => ({ ...o, want: v }))} /></div>
      <div className="aa-box eld-mine-bless" role="status"><p><small>Runes for all of it</small><b>{n(total(now, want))}</b></p><p><small>The next level</small><b>{n(price(now))}</b></p><p><small>The last one</small><b>{n(price(want - 1))}</b></p></div>
    </div>
  );
}
/** How much weight still lets you roll: under 70% of your limit, and under 30% for the long roll. */
export function Weight() {
  const [l, set] = useLevel(), end = Math.max(1, l.end ?? 20), max = carry(end), part = (p: number) => (Math.floor(max * p + 0.001) / 10).toFixed(1);
  return (
    <div className="eld-calc is-one">
      <div className="eld-mine"><Stepper name="Your Endurance" value={l.end ?? 20} min={1} max={99} set={v => set(o => ({ ...o, end: v }))} /></div>
      <div className="aa-box eld-mine-bless" role="status"><p><small>Good roll, under</small><b>{part(7)}</b></p><p><small>Long roll, under</small><b>{part(3)}</b></p><p><small>Your limit</small><b>{max.toFixed(1)}</b></p></div>
    </div>
  );
}
/** Who the game lets you meet when neither of you has set a password. */
export function Together() {
  const [l] = useLevel(), [m, set] = useMine(), [a, b] = near(Math.max(1, l.now)), [c, d] = up(m.up);
  return (
    <div className="eld-calc">
      <div className="eld-mine"><YourLevel /><Stepper name="Your best weapon" value={m.up} min={0} max={25} set={x => set(o => ({ ...o, up: x }))} say={'Somber +' + somber(m.up)} /></div>
      <div className="aa-box eld-mine-bless" role="status"><p><small>Your friend’s level</small><b>{a} to {b}</b></p><p><small>Their best weapon</small><b>+{c} to +{d}</b></p><p><small>With a password</small><b>Any</b></p></div>
    </div>
  );
}
