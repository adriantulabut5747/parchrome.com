// From a place on the ground (plan.ts, 0 to 100) to a place on the game's own map picture, and back. Both views show the same
// picture: PC as it is, a phone closer in and 1.6 times as tall, which only takes some of the tilt away. The numbers come from the
// eighteen turrets, whose places mirror each other (scripts/ml-map/fit.py), so distances on the ground stay true.
import { along, length, smooth, type Ink, type Pt } from './plan';

/** `fat` makes what is drawn wider where the whole map is small. */
export interface View { aspect: number; fat: number; m: number[]; back: number[] }
/** The whole picture in its own pixels, and where it lies round the PC view, in shares of that view (plan.css .pl-land has both in %). */
export const ART = { w: 3082, h: 1876 }, BOX = { l: -0.25182, t: -0.36975, w: 1.40091, h: 1.57647 };
export const PC: View = { aspect: 1.8487, fat: 1, m: [0.00917172, 0.00191535, 0.0537099, -0.00014344, -0.00855543, 0.958061, 0.00014687, 0.00398327, 1], back: [158.219, 21.7591, -29.3445, -3.63396, -117.195, 112.475, -0.00876259, 0.463623, 1] };
export const PHONE: View = { aspect: 1.0904, fat: 1.6, m: [0.00983637, 0.00188063, 0.0137375, -0.000146521, -0.00869854, 0.961781, 0.00014687, 0.00398327, 1], back: [146.912, 21.4091, -22.609, -3.37425, -115.31, 110.949, -0.00813636, 0.456165, 1] };

const by = (m: number[], x: number, y: number) => { const w = m[6] * x + m[7] * y + m[8]; return [(m[0] * x + m[1] * y + m[2]) / w, (m[3] * x + m[4] * y + m[5]) / w, w]; };
/** Shares of the picture's width and height, and how big a thing there looks: 1 in the middle, more up close. */
export const see = (v: View, [x, y]: Pt) => { const [a, b, w] = by(v.m, x, y); return { x: a, y: b, s: ((v.m[7] * 50 + 1) / w) ** 0.7 }; };
const inside = (n: number) => Math.min(98, Math.max(2, n));
/** The place on the ground under a point of the picture, kept inside the walls. */
export const ground = (v: View, x: number, y: number): Pt => { const [a, b] = by(v.back, x, y); return [inside(a), inside(b)]; };

/** The drawing on top of the picture is 1000 wide. */
export const WIDE = 1000;
const spot = (v: View, p: Pt) => { const q = see(v, p); return `${(q.x * WIDE).toFixed(1)} ${((q.y * WIDE) / v.aspect).toFixed(1)}`; };
/** A closed outline. It is smoothed a point past both ends, or it would have a corner where it closes. */
export const shape = (v: View, p: Pt[]) => 'M' + smooth(p.length > 2 ? [p[p.length - 1], ...p, p[0], p[1]] : p).slice(p.length > 2 ? 8 : 0, p.length > 2 ? -8 : undefined).map(q => spot(v, q)).join('L') + 'Z';

/** A band painted on the ground: `from` to `to` units wide, with a head when it is an arrow. It gets narrower far away, as the ground does. */
export function band(v: View, points: Pt[], from: number, to: number, head = 0): string {
  let p = smooth(points); from *= v.fat; to *= v.fat; head *= v.fat;
  if (p.length < 2) return '';
  let tip = '';
  if (head) {
    const end = p[p.length - 1];
    while (p.length > 2 && Math.hypot(p[p.length - 2][0] - end[0], p[p.length - 2][1] - end[1]) < head) p = [...p.slice(0, -2), end];
    const a = p[p.length - 2], d = Math.hypot(end[0] - a[0], end[1] - a[1]) || 1, ux = (end[0] - a[0]) / d, uy = (end[1] - a[1]) / d, neck: Pt = [end[0] - ux * Math.min(head, d), end[1] - uy * Math.min(head, d)];
    p = [...p.slice(0, -1), neck];
    tip = 'M' + [[neck[0] - uy * head * 0.62, neck[1] + ux * head * 0.62], end, [neck[0] + uy * head * 0.62, neck[1] - ux * head * 0.62]].map(q => spot(v, q as Pt)).join('L') + 'Z';
  }
  const left: string[] = [], right: string[] = [];
  p.forEach((q, i) => {
    const a = p[i - 1] ?? q, b = p[i + 1] ?? q, d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, w = (from + ((to - from) * i) / (p.length - 1)) / 2, nx = (-(b[1] - a[1]) / d) * w, ny = ((b[0] - a[0]) / d) * w;
    left.push(spot(v, [q[0] + nx, q[1] + ny])); right.unshift(spot(v, [q[0] - nx, q[1] - ny]));
  });
  return 'M' + [...left, ...right].join('L') + 'Z' + tip;
}

/** Any drawing as one outline: an area, a line, an arrow, or an arrow in pieces for a walk that isn't sure. */
export function inkPath(v: View, x: Ink): string {
  if (x.k === 'zone') return shape(v, x.p);
  if (x.k !== 'dash') return band(v, x.p, 0.7, 0.7, x.k === 'arrow' ? 3.4 : 0);
  const p = smooth(x.p), l = length(p), n = Math.max(1, Math.round(l / (3.4 * v.fat))), one = l / n; let d = '';
  for (let i = 0; i < n; i++) d += band(v, [along(p, i / n), along(p, (i * one + one * (i === n - 1 ? 1 : 0.6)) / l)], 0.7, 0.7, i === n - 1 ? 3.4 : 0);
  return d;
}
