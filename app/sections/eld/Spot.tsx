// A place from above: a cut of the official map with every part of the puzzle on it. The numbers are the steps beside it.
import { to } from '~/sections/aaa';
import { withBase } from '~/shell/paths';
import { mapPin } from './bits';
import RAW from './data/spots.json';

interface Place { at: [x: number, y: number, n: string][]; /** The graces close by. */ g: [x: number, y: number, name: string][]; m: number }
const SPOTS = RAW as unknown as Record<string, Place>;
type Box = [left: number, top: number, right: number, bottom: number];
const W = 340, SIDES = ['', ' is-left', ' is-mid'] as const;
const over = (a: Box, b: Box) => Math.max(0, Math.min(a[2], b[2]) - Math.max(a[0], b[0])) * Math.max(0, Math.min(a[3], b[3]) - Math.max(a[1], b[1]));
/** Where each grace's name goes, in a picture about 340 pixels wide: right of the flame, left of it or under it. The first one that stays inside and off the numbers wins. */
const sides = (s: Place, graces: number, H: number) => {
  const taken = s.at.map(([x, y, n]): Box => { const X = x * W / 100, Y = y * H / 100; const w = Math.max(15, n.length * 4.4 + 7); return n ? [X - w, Y - 15, X + w, Y + 15] : [X - 17, Y - 33, X + 17, Y + 1]; });
  return s.g.slice(0, graces).map(([x, y, name]) => {
    const X = x * W / 100, Y = y * H / 100, w = name.length * 6.6 + 20;
    const all = SIDES.map((side, i) => {
      const box: Box = side === '' ? [X - 11, Y - 11, X + 17 + w, Y + 11] : side === ' is-left' ? [X - 17 - w, Y - 11, X + 11, Y + 11] : [X - w / 2, Y - 11, X + w / 2, Y + 35];
      const out = Math.max(0, 3 - box[0]) + Math.max(0, box[2] - W + 3) + Math.max(0, box[3] - H + 3);
      return { side, box, bad: out * 40 + i * 20 + (side === '' && x > 55 ? 30 : 0) + taken.reduce((n, t) => n + over(box, t), 0) };
    });
    const best = all.reduce((a, b) => (b.bad < a.bad ? b : a));
    taken.push(best.box); return best.side;
  });
};
/** `wide` is twice as wide as high, for the text of a guide. */
export function Spot({ n, name, pin, graces = 2, wide }: { n: string; name: string; pin: string; graces?: number; wide?: boolean }) {
  const s = SPOTS[n], where = sides(s, graces, wide ? 170 : 255), at = (x: number, y: number) => ({ left: x + '%', top: y + '%' });
  return (
    <a className={'eld-spot' + (wide ? ' is-wide' : '')} {...to(mapPin(pin))} aria-label={`${name}: open the map there`}>
      <img src={withBase(`/aaa/elden-ring/spots/${n}.webp`)} alt={`${name} on the map`} width={wide ? 1080 : 760} height={wide ? 540 : 570} loading="lazy" decoding="async" />
      {s.g.slice(0, graces).map(([x, y, w], i) => <span key={w} className={'eld-spot-g' + where[i]} style={at(x, y)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 1-3-1-6 1-10zM5 19h14v2H5z" /></svg><b>{w}</b></span>)}
      {s.at.map(([x, y, w], i) => (w ? <i key={i} style={at(x, y)}>{w}</i> : <svg key={i} className="eld-spot-p" viewBox="0 0 24 24" style={at(x, y)} aria-hidden="true"><path d="M12 23s-7-7.2-7-12.5a7 7 0 0 1 14 0C19 15.8 12 23 12 23Z" /><circle cx="12" cy="10" r="2.6" /></svg>))}
    </a>
  );
}
