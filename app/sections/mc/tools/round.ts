// Which blocks a circle, ellipse, sphere or dome is made of (Circle.tsx). A block is in the shape when its centre is inside
// (x/rx)^2 + (y/ry)^2 (+ (z/rz)^2) <= 1, with r = size / 2.
//   thin     shape blocks with a side (4-way) neighbour outside: fewest blocks
//   thick    shape blocks with any (8-way) neighbour outside: no diagonal gaps
//   hollow   (3D) shape blocks with a face (6-way) neighbour outside
export type Grid = number[][];
const inside2 = (x: number, y: number, w: number, h: number) => {
  const dx = (x - (w - 1) / 2) / (w / 2), dy = (y - (h - 1) / 2) / (h / 2);
  return dx * dx + dy * dy <= 1;
};
const inside3 = (x: number, y: number, z: number, d: number) => {
  const c = (d - 1) / 2, r = d / 2, a = (x - c) / r, b = (y - c) / r, e = (z - c) / r;
  return a * a + b * b + e * e <= 1;
};
/** 2D: h rows of w blocks. */
export function flat(w: number, h: number, style: string): Grid {
  const out = (a: number, b: number) => a < 0 || b < 0 || a >= w || b >= h || !inside2(a, b, w, h);
  return Array.from({ length: h }, (_, y) => Array.from({ length: w }, (_, x) => {
    let on = inside2(x, y, w, h);
    if (on && style !== 'filled') {
      let edge = out(x - 1, y) || out(x + 1, y) || out(x, y - 1) || out(x, y + 1);
      if (style === 'thick') edge = edge || out(x - 1, y - 1) || out(x + 1, y - 1) || out(x - 1, y + 1) || out(x + 1, y + 1);
      on = edge;
    }
    return on ? 1 : 0;
  }));
}
/** 3D: layer y (0 = the bottom) of a d-wide sphere, as a d x d grid. */
export function layer(d: number, y: number, filled: boolean): Grid {
  const out = (a: number, b: number, c: number) => a < 0 || b < 0 || c < 0 || a >= d || b >= d || c >= d || !inside3(a, b, c, d);
  return Array.from({ length: d }, (_, z) => Array.from({ length: d }, (_, x) => {
    let on = inside3(x, y, z, d);
    if (on && !filled) on = out(x - 1, y, z) || out(x + 1, y, z) || out(x, y - 1, z) || out(x, y + 1, z) || out(x, y, z - 1) || out(x, y, z + 1);
    return on ? 1 : 0;
  }));
}
export const count = (g: Grid) => g.reduce((n, r) => n + r.reduce((a, b) => a + b, 0), 0);

/** The sphere row by row: where each row's first block is (d = an empty row), and what that adds up to. A 255-wide sphere
 *  has 16 million places, too many to look at one by one while a slider moves. */
export function ball(d: number, from: number, filled: boolean) {
  const mid = Math.ceil(d / 2), at = Array.from({ length: d }, (_, y) => {
    const row = new Int16Array(d);
    for (let z = 0, a = mid; z < mid; z++) { while (a > 0 && inside3(a - 1, y, z, d)) a--; row[z] = row[d - 1 - z] = a < mid ? a : d; }
    return row;
  });
  const start = (y: number, z: number) => at[y]?.[z] ?? d, size = (a: number) => Math.max(0, d - 2 * a);
  let total = 0;
  const wide: number[] = [];
  for (let y = from; y < d; y++) {
    for (let z = 0; z < d; z++) {
      const a = start(y, z);
      total += size(a) - (filled ? 0 : size(Math.max(a + 1, start(y - 1, z), start(y + 1, z), start(y, z - 1), start(y, z + 1))));
    }
    wide.push(size(start(y, mid - 1))); // the layer's widest row: the side view
  }
  return { total, wide };
}
