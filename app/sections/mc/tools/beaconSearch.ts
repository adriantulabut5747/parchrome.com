// The beacon beam's colour maths (BeaconBlockEntity + ARGB in the 26.3 game files): the first glass
// sets the beam to its colour; every glass above averages the beam with its own colour, channel by
// channel, (a + b) / 2 rounded down. The same colour twice in a row changes nothing.

export const avg = (a: number, b: number) =>
  ((((a >> 16) & 255) + ((b >> 16) & 255)) >> 1) << 16 | ((((a >> 8) & 255) + ((b >> 8) & 255)) >> 1) << 8 | (((a & 255) + (b & 255)) >> 1);

/** The beam's colour after each glass, bottom to top. */
export function beam(cols: number[]) {
  const out: number[] = [];
  let c = 0;
  cols.forEach((g, i) => { c = i === 0 ? g : g !== cols[i - 1] ? avg(c, g) : c; out.push(c); });
  return out;
}

export interface Found { d: number; color: number; idx: number[] }
/** Every stack of 1..max glass with no colour twice in a row; per length, the `keep` closest by redmean distance. */
export function search(cols: number[], target: number, max: number, keep: number): Found[][] {
  const best: Found[][] = Array.from({ length: max + 1 }, () => []);
  const path: number[] = [];
  const dist = (a: number, b: number) => {
    const r1 = (a >> 16) & 255, r2 = (b >> 16) & 255, rm = (r1 + r2) >> 1;
    const dr = r1 - r2, dg = ((a >> 8) & 255) - ((b >> 8) & 255), db = (a & 255) - (b & 255);
    return (((512 + rm) * dr * dr) >> 8) + 4 * dg * dg + (((767 - rm) * db * db) >> 8);
  };
  const add = (n: number, c: number) => {
    const list = best[n], d = dist(c, target);
    if (list.length >= keep && d >= list[list.length - 1].d) return;
    for (const x of list) if (x.color === c) return; // the same colour: the shorter stack wins
    list.push({ d, color: c, idx: path.slice() });
    list.sort((a, b) => a.d - b.d);
    if (list.length > keep) list.pop();
  };
  const go = (c: number, last: number, n: number) => {
    add(n, c);
    if (n === max) return;
    for (let i = 0; i < cols.length; i++) {
      if (i === last) continue;
      path.push(i);
      go(avg(c, cols[i]), i, n + 1);
      path.pop();
    }
  };
  for (let i = 0; i < cols.length; i++) { path.push(i); go(cols[i], i, 1); path.pop(); }
  return best;
}
