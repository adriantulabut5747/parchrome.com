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

/** The colour new leather comes out in, from the dyes put in with it. */
export function mix(dyes: number[]) {
  let r = 0, g = 0, b = 0, mx = 0;
  for (const c of dyes) { const R = (c >> 16) & 255, G = (c >> 8) & 255, B = c & 255; mx += Math.max(R, G, B); r += R; g += G; b += B; }
  return scale(r, g, b, mx, dyes.length);
}

/** One craft: how many of each of the 16 dyes (n in all) and the colour it gives. */
export interface Mix { d: number; color: number; dyes: number[]; n: number }

const KEEP = 12; // per list, for the caller to rank by a better colour distance
/** The closest mixes for a colour, by number of dyes: [n] = n dyes on new armor, 1 to 8 (all 735,000 tried).
 *  A second craft on top was measured too: it never came closer than one craft with the right dyes. */
export function find(cols: number[], target: number, near: (a: number, b: number) => number): Mix[][] {
  const out: Mix[][] = Array.from({ length: 9 }, () => []);
  const dyes: number[] = new Array(16).fill(0);
  const hit = (color: number, n: number) => {
    const list = out[n], d = near(color, target);
    if ((list.length >= KEEP && d >= list[KEEP - 1].d) || list.some(x => x.color === color)) return;
    list.push({ d, color, dyes: dyes.slice(), n });
    list.sort((a, b) => a.d - b.d);
    if (list.length > KEEP) list.pop();
  };
  const walk = (i: number, left: number, r: number, g: number, b: number, mx: number, n: number) => {
    if (i === 16 || left === 0) { if (n) hit(scale(r, g, b, mx, n), n); return; }
    const c = cols[i], R = (c >> 16) & 255, G = (c >> 8) & 255, B = c & 255, M = Math.max(R, G, B);
    for (let k = 0; k <= left; k++) {
      dyes[i] = k;
      walk(i + 1, left - k, r + R * k, g + G * k, b + B * k, mx + M * k, n + k);
    }
    dyes[i] = 0;
  };
  walk(0, 8, 0, 0, 0, 0, 0);
  return out;
}
