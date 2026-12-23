// The chat art engine and drawing, shared by /valorant/chat-art (the maker) and
// /valorant/chat-art-gallery. Ported from valorant-chatart.js (Oct 30 2026).
// The trick every chat-art site uses: chat wraps a message at the box's edge, so a drawing is ONE line made of
// rows of exactly W glyphs, and the wrap stacks the rows. No spaces (chat can trim them or break the line at
// them): an empty cell is the background glyph (░ by default). W = 26 is valorantscout.com's width and is NOT
// checked in game yet (Adrian): the pages say "Unverified" and let the player change it.
import { u } from './format';

export { store } from './crosshair';

export interface Art { w: number; bg: number; g: number[] }

/* ================= ENGINE ================= */
export const GLYPHS = ['█', '▓', '▒', '░', '▀', '▄', '▌', '▐', '■'];
export const NAMES = ['Full block', 'Dark shade', 'Mid shade', 'Light shade', 'Top half', 'Bottom half', 'Left half', 'Right half', 'Square'];
export const MIN_W = 12;
export const MAX_W = 40;
export const DEF_W = 26;
export const MAX_ROWS = 20;
export const LIGHT = 3; // ░

// art = { w, bg, g: [glyph index per cell, row after row] }
export const blank = (w: number, rows: number, bg: number): Art => ({ w, bg, g: new Array(w * rows).fill(bg) });
export const rowsOf = (a: Art) => a.g.length / a.w;
export const line = (a: Art) => a.g.map(i => GLYPHS[i]).join('');
export const chars = (a: Art) => a.g.length + ' characters';

// share code "<w><bg>.<runs>": a = █, b = ▓ ... and a run is its letter + the count when > 1
export function encode(a: Art) {
  let s = '';
  for (let i = 0; i < a.g.length; ) {
    let n = 1;
    while (a.g[i + n] === a.g[i]) n++;
    s += String.fromCharCode(97 + a.g[i]) + (n > 1 ? n : '');
    i += n;
  }
  return a.w + String.fromCharCode(97 + a.bg) + '.' + s;
}
// the code comes from the address: anything off = null, never a half-built drawing
export function decode(code: string | null | undefined): Art | null {
  const m = /^(\d{2})([a-i])\.((?:[a-i]\d{0,3})+)$/.exec(String(code || '').trim());
  if (!m) return null;
  const w = +m[1];
  const bg = m[2].charCodeAt(0) - 97;
  const g: number[] = [];
  if (w < MIN_W || w > MAX_W) return null;
  for (const r of m[3].matchAll(/([a-i])(\d*)/g)) {
    const n = r[2] ? +r[2] : 1;
    if (g.length + n > w * MAX_ROWS) return null;
    for (let k = 0; k < n; k++) g.push(r[1].charCodeAt(0) - 97);
  }
  return g.length % w === 0 ? { w, bg, g } : null;
}

// a new width keeps the drawing centred (cropped or padded on both sides)
export function setWidth(a: Art, w: number): Art {
  const off = Math.floor((w - a.w) / 2);
  const g: number[] = [];
  for (let y = 0; y < rowsOf(a); y++) {
    for (let x = 0; x < w; x++) g.push(x - off >= 0 && x - off < a.w ? a.g[y * a.w + x - off] : a.bg);
  }
  return { w, bg: a.bg, g };
}
/** Another background shade. A shade the drawing already uses changes places with the old one, so nothing melts into it. */
export const setBg = (a: Art, bg: number): Art => ({ w: a.w, bg, g: a.g.map(v => (v === a.bg ? bg : v === bg ? a.bg : v)) });
export function setRows(a: Art, rows: number): Art {
  const g = a.g.slice(0, a.w * rows);
  while (g.length < a.w * rows) g.push(a.bg);
  return { w: a.w, bg: a.bg, g };
}

// pixel rows (# + - ^ _, see valorant-chatart.json) centred into a w-wide drawing, each pixel sx glyphs wide
const PX: Record<string, number> = { '#': 0, '+': 1, '-': 2, '^': 4, _: 5 };
export function fromPixels(rows: string[], w: number, bg: number, sx: number): Art {
  rows = rows.slice(0, MAX_ROWS);
  const pw = Math.max(...rows.map(r => r.length)) * sx;
  const off = Math.floor((w - pw) / 2);
  const a = blank(w, rows.length, bg);
  rows.forEach((r, y) => {
    for (let x = 0; x < r.length * sx; x++) {
      const p = PX[r[Math.floor(x / sx)]];
      if (p !== undefined && x + off >= 0 && x + off < w) a.g[y * w + x + off] = p;
    }
  });
  return a;
}

// block font for banners: 5 rows, 3 wide (N 4, M and W 5, or they read as other letters)
const FONT: Record<string, string> = {
  A: '.#.,#.#,###,#.#,#.#', B: '##.,#.#,##.,#.#,##.', C: '.##,#..,#..,#..,.##', D: '##.,#.#,#.#,#.#,##.',
  E: '###,#..,##.,#..,###', F: '###,#..,##.,#..,#..', G: '.##,#..,#.#,#.#,.##', H: '#.#,#.#,###,#.#,#.#',
  I: '###,.#.,.#.,.#.,###', J: '..#,..#,..#,#.#,.#.', K: '#.#,#.#,##.,#.#,#.#', L: '#..,#..,#..,#..,###',
  M: '#...#,##.##,#.#.#,#...#,#...#', N: '#..#,##.#,#.##,#..#,#..#', O: '###,#.#,#.#,#.#,###', P: '##.,#.#,##.,#..,#..',
  Q: '###,#.#,#.#,###,..#', R: '##.,#.#,##.,#.#,#.#', S: '###,#..,###,..#,###', T: '###,.#.,.#.,.#.,.#.',
  U: '#.#,#.#,#.#,#.#,###', V: '#.#,#.#,#.#,#.#,.#.', W: '#...#,#...#,#.#.#,##.##,#...#', X: '#.#,#.#,.#.,#.#,#.#',
  Y: '#.#,#.#,.#.,.#.,.#.', Z: '###,..#,.#.,#..,###',
  0: '###,#.#,#.#,#.#,###', 1: '.#.,##.,.#.,.#.,###', 2: '##.,..#,.#.,#..,###', 3: '##.,..#,.#.,..#,##.',
  4: '#.#,#.#,###,..#,..#', 5: '###,#..,##.,..#,##.', 6: '.##,#..,###,#.#,###', 7: '###,..#,.#.,.#.,.#.',
  8: '###,#.#,###,#.#,###', 9: '###,#.#,###,..#,##.',
  '!': '.#.,.#.,.#.,...,.#.', '?': '##.,..#,.#.,...,.#.', '.': '...,...,...,...,.#.', ':': '...,.#.,...,.#.,...',
  '-': '...,...,###,...,...', ' ': '...,...,...,...,...',
};
const wide = (s: string) => [...s].reduce((n, c) => n + FONT[c].indexOf(',') + 1, -1); // in pixels, a 1 gap between letters
// text -> { art, cut, split } (cut = lines that didn't fit MAX_ROWS, split = a word broke over two lines), or null when nothing drawable is left
export function banner(text: string, w: number, bg: number, ink: number, sx: number) {
  const max = Math.floor(w / sx);
  const words = String(text).toUpperCase().replace(/[^A-Z0-9!?.:\- ]/g, '').split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let cur = '';
  let split = false;
  words.forEach(wd => {
    while (wide(wd) > max) {
      split = true;
      if (cur) {
        lines.push(cur);
        cur = '';
      }
      let n = wd.length - 1;
      while (wide(wd.slice(0, n)) > max) n--;
      lines.push(wd.slice(0, n));
      wd = wd.slice(n);
    }
    if (cur && wide(cur + ' ' + wd) <= max) cur += ' ' + wd;
    else {
      if (cur) lines.push(cur);
      cur = wd;
    }
  });
  if (cur) lines.push(cur);
  const keep = lines.slice(0, Math.floor((MAX_ROWS + 1) / 6));
  if (!keep.length) return null;
  let px: string[] = [];
  keep.forEach((ln, i) => {
    if (i) px.push('');
    for (let r = 0; r < 5; r++) px.push([...ln].map(c => FONT[c].split(',')[r]).join('.'));
  });
  const L = Math.max(...px.map(r => r.length));
  px = px.map(r => '.'.repeat(Math.floor((L - r.length) / 2)) + r); // centre each line
  const art = fromPixels(px, w, -1, sx); // -1 = empty, so a █ background can't be mistaken for ink
  art.bg = bg;
  art.g = art.g.map(v => (v === -1 ? bg : v === 0 ? ink : v));
  return { art, cut: lines.length > keep.length, split };
}

export function fill(a: Art, x0: number, y0: number, v: number) {
  const rows = rowsOf(a);
  const from = a.g[y0 * a.w + x0];
  if (from === v) return;
  const st = [[x0, y0]];
  while (st.length) {
    const [x, y] = st.pop()!;
    if (x < 0 || y < 0 || x >= a.w || y >= rows || a.g[y * a.w + x] !== from) continue;
    a.g[y * a.w + x] = v;
    st.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
  }
}

/* ================= DRAWING ================= */
// shortcut: a chat glyph is drawn 2x as tall as wide; measure Valorant's chat font in game and adjust
export const CELL = 2;
const ALPHA = [1, 0.72, 0.46, 0.2];
// the drawing as blocks (no font: Windows fonts draw ▀▄▌▐ at different widths), cw px per glyph
export function paint(cv: HTMLCanvasElement, a: Art, cw: number, opt: { ground?: string; grid?: boolean; ink?: string } = {}) {
  const rows = rowsOf(a);
  const ch = cw * CELL;
  const W = a.w * cw;
  const H = rows * ch;
  const dpr = window.devicePixelRatio || 1;
  cv.width = Math.round(W * dpr);
  cv.height = Math.round(H * dpr);
  cv.style.width = cv.width / dpr + 'px';
  cv.style.height = cv.height / dpr + 'px';
  const c = cv.getContext('2d')!;
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  c.clearRect(0, 0, W, H);
  if (opt.ground) {
    c.fillStyle = opt.ground;
    c.fillRect(0, 0, W, H);
  }
  c.fillStyle = opt.ink || '#f2f3f5';
  const px = (n: number) => Math.round(n * dpr) / dpr; // whole screen pixels, or thin seams show between blocks
  a.g.forEach((v, i) => {
    const x = px((i % a.w) * cw);
    const y = px(Math.floor(i / a.w) * ch);
    const w = px(((i % a.w) + 1) * cw) - x;
    const h = px((Math.floor(i / a.w) + 1) * ch) - y;
    c.globalAlpha = v < 4 ? ALPHA[v] : 1;
    if (v < 4) c.fillRect(x, y, w, h);
    else if (v === 4) c.fillRect(x, y, w, h / 2);
    else if (v === 5) c.fillRect(x, y + h / 2, w, h / 2);
    else if (v === 6) c.fillRect(x, y, w / 2, h);
    else if (v === 7) c.fillRect(x + w / 2, y, w / 2, h);
    else {
      const s = cw * 0.7;
      c.fillRect(x + (cw - s) / 2, y + (ch - s) / 2, s, s);
    }
  });
  c.globalAlpha = 1;
  if (opt.grid) {
    c.strokeStyle = 'rgba(128, 134, 146, 0.3)';
    c.lineWidth = 1;
    c.beginPath();
    for (let x = 1; x < a.w; x++) {
      c.moveTo(x * cw + 0.5, 0);
      c.lineTo(x * cw + 0.5, H);
    }
    for (let y = 1; y < rows; y++) {
      c.moveTo(0, y * ch + 0.5);
      c.lineTo(W, y * ch + 0.5);
    }
    c.stroke();
  }
}
// the biggest whole glyph size that fits a box
export const fit = (a: Art, w: number, h: number) => Math.max(1, Math.floor(Math.min(w / a.w, h / (rowsOf(a) * CELL))));

// every card's drawing, sized to its well
export function paintCards(root: ParentNode | null) {
  root?.querySelectorAll<HTMLCanvasElement>('canvas[data-a]').forEach(cv => {
    const a = decode(cv.dataset.a);
    const box = cv.parentElement!;
    if (a) paint(cv, a, fit(a, box.clientWidth - 16, box.clientHeight - 16));
  });
}

/* ================= DATA ================= */
export interface Piece { id: string; name: string; cat: string; text?: string; big?: boolean; px?: string[]; code?: string; a: Art }
// gallery pieces built at 26 wide
export const loadGallery = () =>
  fetch(u('/valorant-chatart.json?v=20261101pixelgun'))
    .then(r => r.json())
    .then((d: { cats: string[]; art: Array<Omit<Piece, 'a'>> }) => ({
      cats: d.cats,
      art: d.art.map((p): Piece => ({
        ...p,
        a: p.code ? decode(p.code)! : p.text ? banner(p.text, DEF_W, LIGHT, 0, p.big ? 2 : 1)!.art : fromPixels(p.px!, DEF_W, LIGHT, 2),
      })),
    }));

export const MAKER = '/valorant/chat-art';
export const COPY_FAIL = 'Copy failed: select the line and copy it by hand.';
