// The loading skeleton, read off the page's real layout: a bar per line of text, a block per picture, button or chip, a
// faint panel per box, one shine sweeping across them all (skeleton.css). It never has to be redrawn by hand when a
// page changes. PageSkeleton.tsx puts it up; Genshin still puts up its own (~/sections/gi/skeleton.tsx).
import { loading } from './busy';

const SWEEP = 2200; // one shine pass (skeleton.css gk-shine)
const MEDIA = new Set(['img', 'svg', 'canvas', 'video', 'picture', 'iframe', 'object']);
const FIELD = new Set(['input', 'select', 'textarea', 'button']);
const SKIP = new Set(['script', 'style', 'template', 'noscript', 'link', 'meta', 'dialog', 'br', 'wbr']);

const alpha = (c: string) => {
  if (!c || c === 'transparent') return 0;
  const slash = /\/\s*([\d.]+)(%?)\s*\)$/.exec(c);
  if (slash) return slash[2] ? +slash[1] / 100 : +slash[1];
  const m = /^rgba?\(([^)]*)\)$/.exec(c);
  if (!m) return 1;
  const p = m[1].split(/[\s,]+/).filter(Boolean);
  return p.length > 3 ? parseFloat(p[3]) : 1;
};
// Has a box of its own on screen: a fill, a picture or a border all round.
const painted = (cs: CSSStyleDeclaration) => {
  if (alpha(cs.backgroundColor) > 0.04) return true;
  if (cs.backgroundImage !== 'none' && !/text/.test(cs.backgroundClip + ' ' + ((cs as unknown as Record<string, string>).webkitBackgroundClip || ''))) return true;
  return (['Top', 'Right', 'Bottom', 'Left'] as const).every(s =>
    parseFloat(cs[`border${s}Width`]) > 0 && cs[`border${s}Style`] !== 'none' && alpha(cs[`border${s}Color`]) > 0.04);
};
const radius = (cs: CSSStyleDeclaration, w: number, h: number) => {
  const v = cs.borderTopLeftRadius;
  const n = parseFloat(v) || 0;
  return /%/.test(v) ? (Math.min(w, h) * n) / 100 : Math.min(n, Math.min(w, h) / 2);
};
interface Clip { l: number; r: number; t: number; b: number }
interface Box { x: number; y: number; w: number; h: number; r: number }
interface Line { x: number; y: number; w: number; h: number; fs: number; clip: Clip }

/** Draws `root`'s skeleton into `layer`, which sits in the same scrolling box. */
export function draw(root: HTMLElement, layer: HTMLElement) {
  const range = document.createRange();
  const vh = window.innerHeight;
  const minY = -vh * 0.5;
  const maxY = vh * 1.5; // drawn again on scroll
  const out = { s: [] as Box[], b: [] as Box[], t: [] as Line[] };
  const push = (kind: 's' | 'b', r: { left: number; right: number; top: number; bottom: number }, rad: number, clip: Clip) => {
    const x1 = Math.max(r.left, clip.l), x2 = Math.min(r.right, clip.r), y1 = Math.max(r.top, clip.t), y2 = Math.min(r.bottom, clip.b);
    if (x2 - x1 >= 1 && y2 - y1 >= 1) out[kind].push({ x: x1, y: y1, w: x2 - x1, h: y2 - y1, r: rad });
  };
  const text = (node: Node, cs: CSSStyleDeclaration, clip: Clip) => {
    range.selectNodeContents(node);
    const fs = parseFloat(cs.fontSize) || 14;
    const h = Math.max(6, Math.round(fs * 0.68));
    for (const r of range.getClientRects()) {
      if (r.width < 2 || r.bottom < minY || r.top > maxY) continue;
      out.t.push({ x: r.left, y: r.top + (r.height - h) / 2, w: r.width, h, fs, clip });
    }
  };
  const visit = (el: Element, clip: Clip, top: boolean): void => {
    const tag = el.localName;
    if (SKIP.has(tag) || el === layer) return;
    // decoration is left out, a page's own blank cards (.sk) are not
    if (el.getAttribute('aria-hidden') === 'true' && !el.classList.contains('pb-icon') && !el.querySelector('.sk')) return;
    if (el.classList.contains('gi-vh') || el.classList.contains('pb-art') || el.classList.contains('pf-footer')) return;
    const cs = getComputedStyle(el);
    if (cs.display === 'none') return;
    if (cs.display !== 'contents') {
      if (cs.visibility === 'hidden') return;
      if (!top && cs.opacity === '0' && !(el.getAnimations && el.getAnimations().length)) return;
      const r = el.getBoundingClientRect();
      if (r.top > maxY || r.bottom < minY) return;
      if (r.width >= 1 && r.height >= 1) {
        const big = r.height > 64 || r.width > 420;
        const rad = radius(cs, r.width, r.height);
        if (MEDIA.has(tag)) {
          if (cs.position === 'absolute' && r.width > 300 && r.height > 300) return; // art behind the words
          const p = el.parentElement;
          let pr = rad;
          if (!pr && p) {
            const pc = getComputedStyle(p);
            const b = p.getBoundingClientRect();
            if (pc.overflow !== 'visible' && Math.abs(b.width - r.width) < 3 && Math.abs(b.height - r.height) < 3) pr = radius(pc, b.width, b.height);
          }
          return push('b', r, pr, clip);
        }
        if (FIELD.has(tag) && !big && (tag !== 'button' || (el.childElementCount <= 2 && r.width <= 320))) return push('b', r, rad, clip);
        if (painted(cs)) {
          if (!big && r.height <= 44 && r.width <= 320 && !el.classList.contains('gi-tray')) return push('b', r, rad, clip);
          push('s', r, rad, clip);
        }
        if (cs.overflowX !== 'visible' || cs.overflowY !== 'visible')
          clip = { l: Math.max(clip.l, r.left), r: Math.min(clip.r, r.right), t: Math.max(clip.t, r.top), b: Math.min(clip.b, r.bottom) };
      } else if (cs.overflow !== 'visible') return;
    }
    for (let n = el.firstChild; n; n = n.nextSibling) {
      if (n.nodeType === 1) visit(n as Element, clip, top && cs.display === 'contents');
      else if (n.nodeType === 3 && /\S/.test((n as Text).data)) text(n, cs, clip);
    }
  };
  const rr = root.getBoundingClientRect();
  const clip0 = { l: rr.left, r: rr.right, t: -Infinity, b: Infinity };
  for (let n = root.firstElementChild; n; n = n.nextElementSibling) visit(n, clip0, true);
  // one bar per run of text on a line, however many tags it crosses
  out.t.sort((a, b) => a.y - b.y || a.x - b.x);
  let last: Line | null = null;
  const bar = (l: Line) => push('b', { left: l.x, right: l.x + l.w, top: l.y, bottom: l.y + l.h }, Math.min(6, l.h * 0.3), l.clip);
  for (const t of out.t) {
    if (last && Math.abs(t.y - last.y) < 1.5 && Math.abs(t.h - last.h) < 2 && t.clip === last.clip && t.x - (last.x + last.w) < t.fs * 0.6 && t.x >= last.x) {
      last.w = Math.max(last.w, t.x + t.w - last.x);
      continue;
    }
    if (last) bar(last);
    last = { ...t };
  }
  if (last) bar(last);
  const px = (v: number) => Math.round(v * 10) / 10 + 'px';
  const lr = layer.getBoundingClientRect();
  const at = (o: Box) => `left:${px(o.x - lr.left)};top:${px(o.y - lr.top)};width:${px(o.w)};height:${px(o.h)};border-radius:${px(o.r)}`;
  let html = '';
  for (const o of out.s) html += `<i class="gk-s" style="${at(o)}"></i>`;
  for (const o of out.b) html += `<i class="gk-b" style="${at(o)};--l:${px(o.x - lr.left)}"></i>`;
  layer.style.setProperty('--gk-w', px(rr.width));
  layer.style.setProperty('--gk-d', -Math.round(performance.now() % SWEEP) + 'ms');
  layer.innerHTML = html;
}

/** The pictures on screen have all drawn. */
function picturesIn(root: HTMLElement) {
  for (const img of root.getElementsByTagName('img')) {
    if (img.complete) continue;
    const r = img.getBoundingClientRect();
    if (r.width && r.bottom > 0 && r.top < window.innerHeight) return false;
  }
  return true;
}

/**
 * Calls `done` once the page has come: its code has run, its files are read, its fonts are in and the pictures on
 * screen have drawn (0.6 s at most for those, 7 s for everything). The `first` page of a visit waits no longer than its
 * own `load`: lists still coming in then show the page's blank cards. Returns a way to stop waiting.
 */
export function whenSettled(root: HTMLElement, done: () => void, first = false) {
  const t0 = performance.now();
  let quietAt = 0, timer = 0, fonts = false;
  document.fonts.ready.then(() => (fonts = true));
  const check = () => {
    if (first && document.readyState === 'complete') return done();
    const t = performance.now(), { pending, lastBusy } = loading();
    if (!fonts || pending > 0 || t - lastBusy < 40) quietAt = 0; // 40 ms: what a file says may ask for the next one
    else quietAt ||= t;
    if (t - t0 > 7000 || (quietAt && (t - quietAt > 600 || picturesIn(root)))) return done();
    timer = window.setTimeout(check, 30);
  };
  check();
  return () => clearTimeout(timer);
}
