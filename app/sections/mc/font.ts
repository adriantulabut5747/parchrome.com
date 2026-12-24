// Minecraft's own font, drawn in a canvas. Shared by the MOTD, Colour Codes, Sign, Book, Tellraw and
// Mob tools. mc-font.json was built from the 26.3 game files: font/include/default.json (ascii.png,
// accented.png, nonlatin_european.png) with each glyph's width measured from its pixels the way the
// game does (advance = width + 1, a space is 4). Rules copied from the game's Font:
//   shadow      1 px down-right, the text colour x 0.25
//   bold        the glyph drawn twice, 1 px apart, advance + 1
//   italic      top of the glyph leans 1 px right
//   strike / underline   1 px lines, the underline one row under the glyphs
//   obfuscated  a random glyph of the same width, redrawn every frame
import { u } from './core';

export interface Run { text: string; color?: string; bold?: boolean; italic?: boolean; underlined?: boolean; strikethrough?: boolean; obfuscated?: boolean }
interface Sheet { src: string; cw: number; ch: number; scale: number; yoff: number }
interface Data { sheets: Sheet[]; g: Record<string, [number, number, number, number, number]> }

export const CODES: Record<string, [string, string]> = {
  0: ['black', '000000'], 1: ['dark_blue', '0000aa'], 2: ['dark_green', '00aa00'], 3: ['dark_aqua', '00aaaa'],
  4: ['dark_red', 'aa0000'], 5: ['dark_purple', 'aa00aa'], 6: ['gold', 'ffaa00'], 7: ['gray', 'aaaaaa'],
  8: ['dark_gray', '555555'], 9: ['blue', '5555ff'], a: ['green', '55ff55'], b: ['aqua', '55ffff'],
  c: ['red', 'ff5555'], d: ['light_purple', 'ff55ff'], e: ['yellow', 'ffff55'], f: ['white', 'ffffff'],
};
export const NAMED: Record<string, string> = Object.fromEntries(Object.values(CODES));
export const STYLES: Record<string, keyof Run> = { k: 'obfuscated', l: 'bold', m: 'strikethrough', n: 'underlined', o: 'italic' };

let data: Data | null = null;
const sheets: HTMLImageElement[] = [], waiting: (() => void)[] = [], tintCache: Record<string, HTMLCanvasElement> = {};

/** Runs `cb` once the font's data and pictures are in. */
export function load(cb: () => void) {
  if (data) { cb(); return; }
  waiting.push(cb);
  if (waiting.length > 1) return;
  fetch(u('/mc-font.json')).then(r => r.json()).then((d: Data) => {
    let left = d.sheets.length;
    d.sheets.forEach((sh, i) => {
      const im = new Image();
      im.onload = im.onerror = () => { if (--left === 0) { data = d; waiting.splice(0).forEach(f => f()); } };
      im.src = u(sh.src);
      sheets[i] = im;
    });
  });
}
export const ready = () => !!data;

/** A sheet tinted to one colour, cached (glyphs are white in the textures). */
function tinted(si: number, hex: string) {
  const key = si + hex;
  if (tintCache[key]) return tintCache[key];
  const im = sheets[si], c = document.createElement('canvas');
  c.width = im.naturalWidth; c.height = im.naturalHeight;
  const x = c.getContext('2d')!;
  x.drawImage(im, 0, 0);
  x.globalCompositeOperation = 'source-in';
  x.fillStyle = '#' + hex;
  x.fillRect(0, 0, c.width, c.height);
  return (tintCache[key] = c);
}
const glyph = (ch: string) => data!.g[ch];
function adv(ch: string, bold?: boolean) {
  if (ch === ' ') return 4 + (bold ? 1 : 0);
  const g = glyph(ch);
  return (g ? g[4] : 6) + (bold ? 1 : 0);
}
export function width(runs: Run[]) {
  if (!data) return 0;
  let w = 0;
  for (const r of runs) for (let i = 0; i < r.text.length; i++) w += adv(r.text[i], r.bold);
  return w;
}
// obfuscated: a glyph of the same advance, picked at random
let byAdv: Record<number, string[]> | null = null;
function randomLike(ch: string) {
  if (!byAdv) {
    byAdv = {};
    for (let c = 33; c < 127; c++) { const s = String.fromCharCode(c), g = glyph(s); if (g) (byAdv[g[4]] = byAdv[g[4]] || []).push(s); }
  }
  const g = glyph(ch), list = g && byAdv[g[4]];
  return list ? list[Math.floor(Math.random() * list.length)] : ch;
}
export function shade(hex: string, f: number) {
  const n = parseInt(hex, 16);
  return ('00000' + (((((n >> 16) & 255) * f) | 0) << 16 | ((((n >> 8) & 255) * f) | 0) << 8 | (((n & 255) * f) | 0)).toString(16)).slice(-6);
}
function drawGlyph(ctx: CanvasRenderingContext2D, ch: string, x: number, y: number, s: number, hex: string, r: Run) {
  const g = glyph(ch);
  if (!g) {
    if (ch === ' ') return;
    // not in the bitmap fonts: the browser's font, close enough for rare characters
    ctx.fillStyle = '#' + hex;
    ctx.font = 8 * s + 'px monospace';
    ctx.textBaseline = 'top';
    ctx.fillText(ch, x, y);
    return;
  }
  const sh = data!.sheets[g[0]], img = tinted(g[0], hex);
  const sw = g[3], h = sh.ch, dy = y + sh.yoff * s, k = sh.scale * s;
  for (let b = 0; b < (r.bold ? 2 : 1); b++) {
    if (r.italic) {
      // lean: draw in 1 px strips, each shifted by its height above the baseline
      for (let row = 0; row < h; row++) {
        const off = (1 - ((row + 0.5) / h) * 1) * s * 1;
        ctx.drawImage(img, g[1] * sh.cw, g[2] * h + row, sw, 1, x + off + b * s, dy + row * k, sw * k, k);
      }
    } else ctx.drawImage(img, g[1] * sh.cw, g[2] * h, sw, h, x + b * s, dy, sw * k, h * k);
  }
}
export interface DrawOpts { scale?: number; shadow?: boolean; color?: string; shadowColor?: string }
/** Draws runs at (x, y) top-left. Returns the width drawn, in canvas px. */
export function draw(ctx: CanvasRenderingContext2D, runs: Run[], x: number, y: number, opts: DrawOpts = {}) {
  if (!data) return 0;
  const s = opts.scale || 1, shadow = opts.shadow !== false;
  ctx.imageSmoothingEnabled = false;
  let w = 0;
  for (const isShadow of shadow ? [true, false] : [false]) {
    let cx = x;
    for (const r of runs) {
      let hex = (r.color || opts.color || 'ffffff').replace('#', '');
      if (isShadow) hex = opts.shadowColor || shade(hex, 0.25);
      const o = isShadow ? s : 0, start = cx;
      for (let i = 0; i < r.text.length; i++) {
        let ch = r.text[i];
        if (r.obfuscated && ch !== ' ') ch = randomLike(ch);
        drawGlyph(ctx, ch, cx + o, y + o, s, hex, r);
        cx += adv(r.text[i], r.bold) * s;
      }
      ctx.fillStyle = '#' + hex;
      if (r.strikethrough) ctx.fillRect(start + o - s, y + o + 3.5 * s, cx - start + s, s);
      if (r.underlined) ctx.fillRect(start + o - s, y + o + 8 * s, cx - start + s, s);
    }
    w = cx - x;
  }
  return w;
}
/** "&cRed &lbold" / "§c..." / "&#ff8800hex" -> runs. A colour code resets styles, as in game. */
export function parse(str: string, opts: { mark?: string; color?: string } = {}) {
  const mark = opts.mark || '&', runs: Run[] = [];
  let cur: Run = { text: '', color: opts.color || 'ffffff' };
  const push = () => { if (cur.text) runs.push(cur); cur = { ...cur, text: '' }; };
  for (let i = 0; i < str.length; i++) {
    const ch = str[i];
    if ((ch === mark || ch === '§') && i + 1 < str.length) {
      if (str[i + 1] === '#' && /^[0-9a-f]{6}$/i.test(str.substr(i + 2, 6))) { push(); cur = { text: '', color: str.substr(i + 2, 6).toLowerCase() }; i += 7; continue; }
      const c = str[i + 1].toLowerCase();
      if (CODES[c]) { push(); cur = { text: '', color: CODES[c][1] }; i++; continue; }
      if (STYLES[c]) { push(); (cur as unknown as Record<string, boolean>)[STYLES[c]] = true; i++; continue; }
      if (c === 'r') { push(); cur = { text: '', color: opts.color || 'ffffff' }; i++; continue; }
      if (ch === mark && str[i + 1] === mark) { cur.text += mark; i++; continue; }
    }
    cur.text += ch;
  }
  push();
  return runs;
}
/** Wraps runs to lines no wider than max px (word wrap, like books and chat). */
export function wrap<R extends Run>(runs: R[], max: number) {
  const lines: R[][] = [[]];
  let w = 0;
  for (const r of runs) {
    for (const p of r.text.split(/(\n| )/)) {
      if (p === '\n') { lines.push([]); w = 0; continue; }
      if (!p) continue;
      const pw = width([{ text: p, bold: r.bold }]);
      if (w + pw > max && w > 0 && p !== ' ') { const l = lines[lines.length - 1]; if (l[l.length - 1]?.text === ' ') l.pop(); lines.push([]); w = 0; } // the game drops the space it breaks at
      if (p === ' ' && w === 0 && lines[lines.length - 1].length) continue;
      lines[lines.length - 1].push({ ...r, text: p });
      w += pw;
    }
  }
  return lines;
}
export const hasObf = (runs: Run[]) => runs.some(r => r.obfuscated);
