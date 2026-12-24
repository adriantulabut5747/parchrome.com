// How a 64 x 64 skin is laid out (SkinEditor.tsx): parts -> faces [x, y, w, h]. No imports, so node --test can load it.
export type Rect = [x: number, y: number, w: number, h: number];
export type Faces = Record<string, Rect>;
export interface Part { over: boolean; f: Faces; mate: string }
export const box = (x: number, y: number, w: number, h: number, d: number): Faces => ({
  top: [x + d, y, w, d], bottom: [x + d + w, y, w, d], right: [x, y + d, d, h], front: [x + d, y + d, w, h], left: [x + d + w, y + d, d, h], back: [x + 2 * d + w, y + d, w, h],
});
/** over = the outer layer; mate = the part Mirror paints onto. Slim skins have 3 pixel arms. */
export function parts(slim: boolean): Record<string, Part> {
  const arm = (x: number, y: number) => box(x, y, slim ? 3 : 4, 12, 4), leg = (x: number, y: number) => box(x, y, 4, 12, 4), p = (f: Faces, mate: string, over = false): Part => ({ f, mate, over });
  return {
    head: p(box(0, 0, 8, 8, 8), 'head'), hat: p(box(32, 0, 8, 8, 8), 'hat', true), body: p(box(16, 16, 8, 12, 4), 'body'), jacket: p(box(16, 32, 8, 12, 4), 'jacket', true),
    rarm: p(arm(40, 16), 'larm'), larm: p(arm(32, 48), 'rarm'), rsleeve: p(arm(40, 32), 'lsleeve', true), lsleeve: p(arm(48, 48), 'rsleeve', true),
    rleg: p(leg(0, 16), 'lleg'), lleg: p(leg(16, 48), 'rleg'), rpants: p(leg(0, 32), 'lpants', true), lpants: p(leg(0, 48), 'rpants', true),
  };
}
/** The outer layer over each part. */
export const OUTER: Record<string, string> = { head: 'hat', body: 'jacket', rarm: 'rsleeve', larm: 'lsleeve', rleg: 'rpants', lleg: 'lpants' };
export const SWAP: Record<string, string> = { left: 'right', right: 'left' };
/** The smallest box round a part's faces: they are drawn unfolded there. */
export function around(f: Faces): Rect {
  const r = Object.values(f), x = Math.min(...r.map(a => a[0])), y = Math.min(...r.map(a => a[1]));
  return [x, y, Math.max(...r.map(a => a[0] + a[2])) - x, Math.max(...r.map(a => a[1] + a[3])) - y];
}
export function where(P: Record<string, Part>, x: number, y: number) {
  for (const part in P) for (const face in P[part].f) { const r = P[part].f[face]; if (x >= r[0] && y >= r[1] && x < r[0] + r[2] && y < r[1] + r[3]) return { part, face, u: x - r[0], v: y - r[1], r }; }
  return null;
}
/** The same spot on the other side of the player: front and back flip across the middle, and the right side of one limb
 *  is the left side of the other. */
export function mirrorOf(P: Record<string, Part>, x: number, y: number): [number, number] | null {
  const w = where(P, x, y);
  if (!w) return null;
  const r = P[P[w.part].mate].f[SWAP[w.face] || w.face];
  return [r[0] + r[2] - 1 - w.u, r[1] + w.v];
}
