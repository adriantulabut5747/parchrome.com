// The 3D phone on /coc/ (TrackerSection.tsx): two rendered pictures of our own brandless phone, one leaning and one
// facing you, with a live screen laid on the glass. Both pictures and the screen follow the same four corners, so
// they stay one phone while it swings from one to the other.

type Corners = number[][];
/** The pictures' size, and where the screen's corners are in each (from the top left, clockwise). */
const BOX = [780, 1385];
const TURN: Corners = [[175.55, 24.1], [718.27, 30.82], [588.03, 1365.25], [44.85, 1287.42]];
const FRONT: Corners = [[89.26, 21.5], [690.74, 21.5], [690.74, 1328.5], [89.26, 1328.5]];
/** The screen's own size in CSS pixels, as in tracker-section.css. */
const SCREEN = [300, 652];

type M = number[]; // 3 x 3, row by row
/** Carries the unit square onto four corners. */
function onto([[x0, y0], [x1, y1], [x2, y2], [x3, y3]]: Corners): M {
  const a = x1 - x2, b = x3 - x2, c = y1 - y2, d = y3 - y2, sx = x0 - x1 + x2 - x3, sy = y0 - y1 + y2 - y3;
  const n = a * d - b * c, g = (sx * d - b * sy) / n, h = (a * sy - sx * c) / n;
  return [x1 - x0 + g * x1, x3 - x0 + h * x3, x0, y1 - y0 + g * y1, y3 - y0 + h * y3, y0, g, h, 1];
}
const times = (a: M, b: M): M => a.map((_, i) => [0, 1, 2].reduce((s, k) => s + a[Math.floor(i / 3) * 3 + k] * b[k * 3 + (i % 3)], 0));
function inverse([a, b, c, d, e, f, g, h, i]: M): M {
  const A = e * i - f * h, B = f * g - d * i, D = d * h - e * g, n = a * A + b * B + c * D;
  return [A, c * h - b * i, b * f - c * e, B, a * i - c * g, c * d - a * f, D, b * g - a * h, a * e - b * d].map(x => x / n);
}
const css = (m: M) => `matrix3d(${[m[0], m[3], 0, m[6], m[1], m[4], 0, m[7], 0, 0, 1, 0, m[2], m[5], 0, m[8]].map(x => +x.toPrecision(9)).join()})`;

/** Where everything goes on a phone `width` wide. t = 0 leans, 1 faces you, in between it is swinging. */
export function pose(width: number, t: number) {
  const k = width / BOX[0], scaled = (c: Corners) => c.map(p => p.map(v => v * k));
  const to = onto(scaled(TURN.map((p, i) => p.map((v, j) => v + (FRONT[i][j] - v) * t))));
  return {
    turn: css(times(to, inverse(onto(scaled(TURN))))),
    front: css(times(to, inverse(onto(scaled(FRONT))))),
    screen: css(times(to, [1 / SCREEN[0], 0, 0, 0, 1 / SCREEN[1], 0, 0, 0, 1])),
  };
}

/** Puts a drawn phone in place at t. */
export function put(phone: HTMLElement, t: number) {
  const at = pose(phone.clientWidth, t), [turn, front, screen] = phone.children as unknown as HTMLElement[];
  turn.style.transform = at.turn;
  front.style.transform = at.front;
  screen.style.transform = at.screen;
  turn.style.opacity = String(1 - t ** 3);
  front.style.opacity = String(t);
  phone.style.setProperty('--glare', String(1 - t));
}

/** Swings it from one place to another; `each` hears every step. Returns what stops it. */
export function swing(phone: HTMLElement, from: number, to: number, each: (t: number) => void) {
  const ms = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 560;
  let last = performance.now(), gone = 0;
  let frame = requestAnimationFrame(function step(now) {
    gone += Math.min(34, Math.max(0, now - last)); // a browser that stalls (its first swing) waits, it doesn't jump ahead
    last = now;
    const p = ms ? Math.min(1, gone / ms) : 1, e = p < 0.5 ? 4 * p ** 3 : 1 - (2 - 2 * p) ** 3 / 2;
    const t = from + (to - from) * e;
    put(phone, t);
    each(t);
    if (p < 1) frame = requestAnimationFrame(step);
  });
  return () => cancelAnimationFrame(frame);
}
