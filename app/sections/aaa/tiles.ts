// A map too large for one picture (Hollow Knight's real rooms): many rooms, each cut into tiles in three sizes.
// Far out the sheet's own picture is enough. Closer, each room comes in the size the screen can show, and until a tile is
// there the next smaller picture stands in for it. Rooms may lie over each other: "lighten" keeps black edges from hiding anything.
import { withBase } from '~/shell/paths';

/** One room: its folder, where its top left corner is and its size, all in the game's units, and which of its 16-unit tiles are not empty, four to a hex digit, row by row. */
export type Room = readonly [name: string, x: number, y: number, w: number, h: number, tiles: string];
export interface RoomSet { /** Picture pixels of the sheet for one unit. */ ppu: number; rooms: readonly Room[]; /** Where each place (by its pin's id) and each name stands, 0 to 1. */ at: Record<string, readonly [number, number]>; /** From a door to the room behind it, in units. */ lines: readonly (readonly [number, number, number, number])[] }
/** Pixels for one unit in the sharpest tiles. */
export const SHARP = 64;
const TILE = 1024, KEEP = 160;

const tiles = new Map<string, HTMLImageElement | null>(); // null: on its way. The oldest go first
let wanted: string[] = [], timer = 0;
const take = (src: string) => { const i = tiles.get(src); if (i) { tiles.delete(src); tiles.set(src, i); } return i; };
function fetchWanted(again: () => void) {
  timer = 0;
  for (const src of wanted) {
    if (tiles.has(src)) continue;
    tiles.set(src, null); const i = new Image(); i.src = withBase(src);
    i.decode().then(() => { tiles.set(src, i); for (const k of tiles.keys()) { if (tiles.size <= KEEP) break; if (!wanted.includes(k)) tiles.delete(k); } again(); }, () => setTimeout(() => tiles.delete(src), 3000)); // lost on the way: the next look asks again
  }
}
export const has = (r: Room, x: number, y: number) => { const n = y * Math.ceil(r[3] / 16) + x; return !!((parseInt(r[5][n >> 2] ?? '0', 16) >> (n & 3)) & 1); };

/** Draws what the box shows. `v` and the box are in screen pixels; `whole` is the sheet's own picture, `sheetW` how wide the sheet says it is. */
export function drawRooms(g: CanvasRenderingContext2D, set: RoomSet, dir: string, v: { x: number; y: number; z: number }, box: { w: number; h: number }, dpr: number, whole: HTMLImageElement | undefined, sheetW: number, again: () => void) {
  const u = v.z * set.ppu * dpr, ox = v.x * dpr, oy = v.y * dpr, W = box.w * dpr, H = box.h * dpr, size = u <= 11 ? 8 : u <= 40 ? 32 : SHARP;
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = 'lighten'; wanted = [];
  const ask = (src: string) => { const i = take(src); if (!i) wanted.push(src); return i; };
  for (const r of set.rooms) {
    const [name, x, y, w, h] = r;
    if (ox + (x + w) * u < 0 || oy + (y + h) * u < 0 || ox + x * u > W || oy + y * u > H) continue;
    /** One part of the room (in units from its corner) out of a picture that shows it from (px, py) on at `k` pixels a unit. Whole screen pixels, so no seam shows. */
    const part = (i: HTMLImageElement, k: number, px: number, py: number, a: number, b: number, c: number, d: number) => { const X = Math.round(ox + (x + a) * u), Y = Math.round(oy + (y + b) * u); g.drawImage(i, (a - px) * k, (b - py) * k, (c - a) * k, (d - b) * k, X, Y, Math.round(ox + (x + c) * u) - X, Math.round(oy + (y + d) * u) - Y); };
    const small = ask(`${dir}/${name}.avif`), rest = (a: number, b: number, c: number, d: number) => { if (small) part(small, 8, 0, 0, a, b, c, d); else if (whole) part(whole, (whole.naturalWidth / sheetW) * set.ppu, -x, -y, a, b, c, d); };
    if (size === 8) { rest(0, 0, w, h); continue; }
    const t = TILE / size, n = t / 16, x0 = Math.max(0, Math.floor((-ox / u - x) / t)), y0 = Math.max(0, Math.floor((-oy / u - y) / t));
    for (let j = y0; j * t < h && oy + (y + j * t) * u < H; j++) for (let i = x0; i * t < w && ox + (x + i * t) * u < W; i++) {
      let any = false; for (let q = 0; q < n * n; q++) { const X = i * n + (q % n), Y = j * n + Math.floor(q / n); any ||= X * 16 < w && Y * 16 < h && has(r, X, Y); }
      if (!any) continue;
      const a = i * t, b = j * t, c = Math.min(w, a + t), d = Math.min(h, b + t), sharp = ask(`${dir}/${name}/${size}-${i}-${j}.avif`);
      if (sharp) { part(sharp, size, a, b, a, b, c, d); continue; }
      const I = i >> 1, J = j >> 1, half = size === SHARP && take(`${dir}/${name}/32-${I}-${J}.avif`);
      if (half) part(half, 32, I * 32, J * 32, a, b, c, d); else rest(a, b, c, d);
    }
  }
  g.restore();
  if (wanted.length) timer ||= window.setTimeout(fetchWanted, 90, again); // not for every step of a quick zoom
}
