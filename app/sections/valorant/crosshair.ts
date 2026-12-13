// The crosshair engine and drawing, shared by /valorant/crosshairs (the maker) and
// /valorant/crosshair-gallery. Ported from valorant-crosshairs.js (Oct 30 2026).
// The code is the game's profile code: "0" opens the general block, then key;value pairs, with
// P = primary, A = aim down sights, S = sniper dot. Like the game, only values that differ from
// the default are written (code "0" = the default crosshair). The maker edits P only; the general
// block, A, S and any P key it doesn't know are kept exactly as pasted, so a pro's code survives.
// Key meanings: agatasmurf.com's key table + senslab.pro's defaults (Oct 30 2026). Not documented
// anywhere, inferred from pro codes: f (fade with firing error), 0g/1g (separate vertical length).
import { u } from './format';

export interface Cross { G: Array<[string, string]>; P: Record<string, string>; A: Array<[string, string]>; S: Array<[string, string]> }
type Err = { move: number; fire: number };

/* ================= CODE ENGINE ================= */
// the game's colour list (index = c), hex = the preview colour
export const COLORS: Array<[string, string]> = [
  ['White', 'FFFFFF'],
  ['Green', '00FF00'],
  ['Yellow green', '7FFF00'],
  ['Green yellow', 'DFFF00'],
  ['Yellow', 'FFFF00'],
  ['Cyan', '00FFFF'],
  ['Pink', 'FF00FF'],
  ['Red', 'FF0000'],
];
// the primary crosshair of code "0"
export const DEF: Record<string, string> = {
  c: '0', h: '1', t: '1', o: '0.5', d: '0', z: '2', a: '1', f: '1',
  '0b': '1', '0t': '2', '0l': '6', '0v': '6', '0g': '0', '0o': '3', '0a': '0.8', '0m': '0', '0s': '1', '0f': '1', '0e': '1',
  '1b': '1', '1t': '2', '1l': '2', '1v': '2', '1g': '0', '1o': '10', '1a': '0.35', '1m': '1', '1s': '1', '1f': '1', '1e': '1',
};
const LINE = ['b', 't', 'l', 'v', 'g', 'o', 'a', 'm', 's', 'f', 'e'];
const ORDER = ['c', 'u', 'h', 't', 'o', 'd', 'z', 'a', 'b', 'f', 's', 'm'].concat(
  LINE.map(k => '0' + k),
  LINE.map(k => '1' + k),
);
export const rank = (k: string) => (ORDER.includes(k) ? ORDER.indexOf(k) : 999);

export function parse(code: string): Cross {
  const tok = String(code || '').trim().split(';').map(s => s.trim());
  if (tok[tok.length - 1] === '') tok.pop();
  if (tok[0] !== '0') throw new Error('A Valorant crosshair code starts with "0;".');
  const x: Cross = { G: [], P: {}, A: [], S: [] };
  let sec: 'G' | 'P' | 'A' | 'S' = 'G';
  for (let i = 1; i < tok.length; i++) {
    const k = tok[i];
    if (k === 'P' || k === 'A' || k === 'S') {
      sec = k;
      continue;
    }
    const v = tok[++i];
    // keys and values reach the page: letters, digits, dots only
    if (v === undefined || !/^[0-9a-zA-Z]{1,3}$/.test(k) || !/^[0-9A-Fa-f.]{1,12}$/.test(v)) {
      throw new Error('That code is cut off or has a typo near "' + k.slice(0, 12) + '".');
    }
    if (sec === 'P') x.P[k] = v;
    else x[sec].push([k, v]);
  }
  return x;
}

export function ok(code: string) {
  try {
    parse(code);
    return true;
  } catch {
    return false;
  }
}

/** A copy that can be changed without touching the original. */
export const clone = (x: Cross): Cross => ({ G: x.G.slice(), P: { ...x.P }, A: x.A.slice(), S: x.S.slice() });

// a P key the code must carry: not a default (u and a used vertical length always go)
export function carries(P: Record<string, string>, k: string) {
  if (k === 'u') return true;
  if (/^[01]v$/.test(k) && P[k[0] + 'g'] === '1') return true;
  return !(k in DEF) || parseFloat(P[k]) !== parseFloat(DEF[k]);
}

export function build(x: Cross) {
  const out = ['0'];
  x.G.forEach(kv => out.push(kv[0], kv[1]));
  const p = Object.keys(x.P).filter(k => carries(x.P, k)).sort((a, b) => rank(a) - rank(b));
  if (p.length) out.push('P', ...p.flatMap(k => [k, x.P[k]]));
  (['A', 'S'] as const).forEach(s => {
    if (x[s].length) out.push(s, ...x[s].flat());
  });
  return out.join(';');
}

export const val = (x: Cross, k: string) => parseFloat(x.P[k] !== undefined ? x.P[k] : DEF[k]);
export const on = (x: Cross, k: string) => val(x, k) === 1;
export function colorOf(x: Cross) {
  const c = val(x, 'c');
  if (c === 8) return '#' + (/^[0-9A-Fa-f]{6}/.test(x.P.u || '') ? x.P.u.slice(0, 6) : 'FFFFFF');
  return '#' + (COLORS[c] || COLORS[0])[1];
}

/* ================= DRAWING ================= */
// Crosshair at (cx, cy), `px` device pixels per game pixel. err = { move, fire } from 0 to 1.
export function drawCross(ctx: CanvasRenderingContext2D, x: Cross, cx: number, cy: number, px: number, err: Err) {
  const col = colorOf(x);
  const outline = on(x, 'h');
  const ot = val(x, 't');
  const oa = val(x, 'o');
  const fade = on(x, 'f');
  const fills: Array<[number[], number]> = [];
  const outs: Array<[number[], number]> = [];
  const R = (gx: number, gy: number, gw: number, gh: number) => {
    const x0 = Math.round(cx + gx * px);
    const y0 = Math.round(cy + gy * px);
    return [x0, y0, Math.max(1, Math.round(cx + (gx + gw) * px) - x0), Math.max(1, Math.round(cy + (gy + gh) * px) - y0)];
  };
  // the outline is a frame, not a block behind: a line at 0 opacity still shows its outline
  // (trick crosshairs like hollow boxes are built that way)
  const piece = (gx: number, gy: number, gw: number, gh: number, alpha: number) => {
    if (alpha > 0) fills.push([R(gx, gy, gw, gh), alpha]);
    if (!outline || ot <= 0) return;
    ([
      [gx - ot, gy - ot, gw + ot * 2, ot],
      [gx - ot, gy + gh, gw + ot * 2, ot],
      [gx - ot, gy, ot, gh],
      [gx + gw, gy, ot, gh],
    ] as const).forEach(r => outs.push([R(...r), oa]));
  };

  ['0', '1'].forEach(p => {
    if (!on(x, p + 'b')) return;
    const t = val(x, p + 't');
    const l = val(x, p + 'l');
    const lv = on(x, p + 'g') ? val(x, p + 'v') : l;
    let a = val(x, p + 'a');
    // movement / firing error push the lines out (preview numbers, not the game's exact curve)
    let o = val(x, p + 'o');
    if (on(x, p + 'm')) o += err.move * 7 * val(x, p + 's');
    if (on(x, p + 'f')) {
      o += err.fire * 10 * val(x, p + 'e');
      if (fade) a *= 1 - 0.65 * err.fire;
    }
    if (t <= 0) return;
    if (l > 0) {
      piece(o, -t / 2, l, t, a);
      piece(-o - l, -t / 2, l, t, a);
    }
    if (lv > 0) {
      piece(-t / 2, o, t, lv, a);
      piece(-t / 2, -o - lv, t, lv, a);
    }
  });
  if (on(x, 'd')) {
    const z = val(x, 'z');
    piece(-z / 2, -z / 2, z, z, val(x, 'a'));
  }
  const rect = (r: number[]) => ctx.fillRect(r[0], r[1], r[2], r[3]);
  ctx.fillStyle = '#000';
  outs.forEach(([r, al]) => {
    ctx.globalAlpha = al;
    rect(r);
  });
  ctx.fillStyle = col;
  fills.forEach(([r, al]) => {
    ctx.globalAlpha = al;
    rect(r);
  });
  ctx.globalAlpha = 1;
}

// how far the crosshair reaches from its centre, in game px (cards shrink big ones to fit)
export function reach(x: Cross) {
  let r = on(x, 'd') ? val(x, 'z') / 2 : 0;
  ['0', '1'].forEach(p => {
    if (!on(x, p + 'b')) return;
    const l = val(x, p + 'l');
    r = Math.max(r, val(x, p + 'o') + Math.max(l, on(x, p + 'g') ? val(x, p + 'v') : l), val(x, p + 't') / 2);
  });
  return Math.max(1, r + (on(x, 'h') ? val(x, 't') : 0));
}

export interface Bg { id: string; name: string; group: 'tex' | 'map'; tex?: boolean; flat?: string; src?: string; tile?: string; card?: string }

// background: a flat colour, a texture tile repeated at `ts` device px per texture px, or a map
// shot (cover, at least `ih` device px tall, centred)
export function drawBg(ctx: CanvasRenderingContext2D, bg: Pick<Bg, 'flat' | 'src' | 'tex'>, W: number, H: number, ih: number, ts: number) {
  ctx.fillStyle = bg.flat || '#0b0c0e';
  ctx.fillRect(0, 0, W, H);
  const im = bg.flat || !bg.src ? null : picture(bg.src);
  if (!im || !im.naturalWidth) return;
  if (bg.tex) {
    const pat = ctx.createPattern(im, 'repeat')!;
    // this texture spot sits under the crosshair: inside a block / plank on every tile, never on a seam
    pat.setTransform(new DOMMatrix().translateSelf(W / 2 - 154 * ts, H / 2 - 215 * ts).scaleSelf(ts));
    ctx.fillStyle = pat;
    ctx.fillRect(0, 0, W, H);
    return;
  }
  const s = Math.max(W / im.naturalWidth, H / im.naturalHeight, ih / im.naturalHeight);
  const w = im.naturalWidth * s;
  const h = im.naturalHeight * s;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(im, (W - w) / 2, (H - h) / 2, w, h);
}

// Pictures load once per visit; when one arrives the page on screen draws again.
const pics: Record<string, HTMLImageElement> = {};
let onPicture: (() => void) | null = null;
export const whenPictureLoads = (f: (() => void) | null) => {
  onPicture = f;
};
function picture(src: string) {
  if (!pics[src]) {
    pics[src] = new Image();
    pics[src].decoding = 'async';
    pics[src].onload = () => onPicture?.();
    pics[src].src = src;
  }
  return pics[src];
}

export const dpr = () => Math.min(window.devicePixelRatio || 1, 3);

/** The banner well: the crosshair as big as fits. */
export function drawIcon(c: HTMLCanvasElement, x: Cross) {
  const k = dpr();
  if (c.width !== 104 * k) {
    c.width = c.height = 104 * k;
  }
  const g = c.getContext('2d')!;
  g.clearRect(0, 0, c.width, c.height);
  drawCross(g, x, c.width / 2, c.height / 2, Math.min(3 * k, (c.width * 0.42) / reach(x)), { move: 0, fire: 0 });
}

// one canvas per card: the card's code on the picked background
export function drawCard(c: HTMLCanvasElement, bg: Bg) {
  const k = dpr();
  const r = c.getBoundingClientRect();
  if (!r.width) return;
  c.width = Math.round(r.width * k);
  c.height = Math.round(r.height * k);
  const g = c.getContext('2d')!;
  drawBg(g, bg.group === 'map' ? { src: bg.card } : bg, c.width, c.height, c.height * 1.6, c.height / 288);
  const cx = parse(c.dataset.code!);
  drawCross(g, cx, Math.floor(c.width / 2), Math.floor(c.height / 2), Math.min(Math.max(1, Math.round(1.6 * k)), (c.height * 0.42) / reach(cx)), { move: 0, fire: 0 });
}
export const drawCards = (root: ParentNode | null, bg: Bg) => root?.querySelectorAll<HTMLCanvasElement>('canvas[data-code]').forEach(c => drawCard(c, bg));

/* ================= DATA ================= */
const MAPS = [
  ['summit', 'Summit'], ['corrode', 'Corrode'], ['abyss', 'Abyss'], ['sunset', 'Sunset'], ['lotus', 'Lotus'],
  ['pearl', 'Pearl'], ['fracture', 'Fracture'], ['breeze', 'Breeze'], ['icebox', 'Icebox'], ['ascent', 'Ascent'],
  ['split', 'Split'], ['haven', 'Haven'], ['bind', 'Bind'], ['glitch', 'Glitch'], ['drift', 'Drift'],
  ['district', 'District'], ['kasbah', 'Kasbah'], ['piazza', 'Piazza'], ['gauntlet', 'Gauntlet'], ['skirmish', 'Skirmish'],
  ['basic-training', 'Basic Training'], ['the-range', 'The Range'],
];
// our own seamless surfaces, baked by scripts/valorant-crosshair-backgrounds.py in parcore.com (same ids there)
const TEXTURES = [
  ['sandstone', 'Sandstone'], ['stone-floor', 'Stone floor'], ['brick', 'Brick'], ['crate', 'Crate'], ['metal', 'Container'],
  ['concrete', 'Concrete'], ['tile-floor', 'Tiles'], ['snow', 'Snow'], ['foliage', 'Foliage'], ['sky', 'Sky'],
];
const T = '/images/valorant/crosshairs/';
export const BGS: Bg[] = TEXTURES.map(([id, name]): Bg => ({
  id,
  name,
  group: 'tex',
  tex: true,
  src: u(T + 'tex-' + id + '.webp'),
  tile: u(T + 'tex-' + id + '-tile.webp'),
}))
  .concat([
    { id: 'flat-dark', name: 'Dark', group: 'tex', flat: '#0b0c0e' },
    { id: 'flat-light', name: 'Bright', group: 'tex', flat: '#ecebe6' },
  ])
  .concat(
    MAPS.map(([slug, name]): Bg => ({
      id: slug,
      name,
      group: 'map',
      src: u('/images/valorant/maps/' + slug + '.webp'),
      card: u('/images/valorant/maps/' + slug + '-card.webp'),
      tile: u(T + slug + '.webp'),
    })),
  );

/** The device keeps the picked background and the saved crosshairs. */
export const store = {
  get<V>(k: string, d: V): V {
    try {
      const v = localStorage.getItem(k);
      return v === null ? d : JSON.parse(v);
    } catch {
      return d;
    }
  },
  set(k: string, v: unknown) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch {
      /* private window: fine */
    }
  },
};
export const savedBg = () => BGS.find(b => b.id === store.get('vl-xh-bg', 'sandstone')) || BGS[0];

/** A Copy button says "Copied" for a moment; a failed copy says so in the message line. */
export function copyText(text: string, flash: () => void, fail: () => void) {
  if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(flash, fail);
  else fail();
}
export const COPY_FAIL = 'Copy failed: select the code and copy it by hand.';
