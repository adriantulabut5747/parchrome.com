// Crafting-table dyeing of leather, read from the 26.3 game files (DyedItemColor.applyDyes):
// add up R, G and B of the armor's current colour (if dyed) and of every dye (DyeColor
// textureDiffuseColor), and the brightest channel of each; average each with whole-number division,
// then scale every channel by (average of the brightest channels) / (brightest averaged channel), in
// floats. Undyed leather does not count as a colour, so one dye on new armor gives exactly that dye.
const f32 = Math.fround;

export function scale(r: number, g: number, b: number, mx: number, n: number) {
  const ar = Math.floor(r / n), ag = Math.floor(g / n), ab = Math.floor(b / n);
  const f = f32(f32(mx) / f32(n)), top = f32(Math.max(ar, ag, ab));
  const ch = (v: number) => { const x = f32(f32(f32(v) * f) / top); return isFinite(x) ? Math.min(255, Math.trunc(x)) : 0; };
  return (ch(ar) << 16) | (ch(ag) << 8) | ch(ab);
}

export function mix(base: number | null, dyes: number[]) {
  let r = 0, g = 0, b = 0, mx = 0, n = 0;
  const add = (c: number) => { const R = (c >> 16) & 255, G = (c >> 8) & 255, B = c & 255; mx += Math.max(R, G, B); r += R; g += G; b += B; n++; };
  if (base != null) add(base);
  dyes.forEach(add);
  return n ? scale(r, g, b, mx, n) : base;
}

/** One mix: how many of each of the 16 dyes, per craft. */
export interface Mix { d: number; color: number; steps: number[][]; n: number }

/** The best dye mixes for a colour: every mix of 1 to 8 dyes on new armor (735,000), then 1 to 3
 *  more dyes on each of the best few for a second craft. */
export function find(cols: number[], target: number, near: (a: number, b: number) => number): Mix[] {
  const best: Mix[] = [];
  const keep = (list: Mix[], item: Mix, size: number) => {
    for (let k = 0; k < list.length; k++) if (list[k].color === item.color) { if (item.n < list[k].n) list[k] = item; return; }
    if (list.length >= size && item.d >= list[list.length - 1].d) return;
    list.push(item); list.sort((a, b) => a.d - b.d);
    if (list.length > size) list.pop();
  };
  const counts: number[] = new Array(16).fill(0);
  const walk = (i: number, left: number, r: number, g: number, b: number, mx: number, n: number, min: number, hit: (c: number, n: number) => void) => {
    if (n > min) hit(scale(r, g, b, mx, n), n);
    if (i === 16 || left === 0) return;
    for (let k = 0; k <= left; k++) {
      counts[i] = k;
      const c2 = cols[i], R = (c2 >> 16) & 255, G = (c2 >> 8) & 255, B = c2 & 255, M = Math.max(R, G, B);
      walk(i + 1, left - k, r + R * k, g + G * k, b + B * k, mx + M * k, n + k, min, hit);
    }
    counts[i] = 0;
  };
  walk(0, 8, 0, 0, 0, 0, 0, 0, (c, n) => keep(best, { d: near(c, target), color: c, steps: [counts.slice()], n }, 60));
  const two = best.slice();
  for (const base of best) {
    const R0 = (base.color >> 16) & 255, G0 = (base.color >> 8) & 255, B0 = base.color & 255, M0 = Math.max(R0, G0, B0);
    walk(0, 3, R0, G0, B0, M0, 1, 1, (c, n) => keep(two, { d: near(c, target), color: c, steps: [base.steps[0], counts.slice()], n: base.n + n - 1 }, 60));
  }
  return two;
}
