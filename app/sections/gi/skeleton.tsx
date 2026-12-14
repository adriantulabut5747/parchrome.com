// The loading skeleton (ported from genshin-skeleton.js): every Genshin page but the Lobby opens with
// <body class="gk">, which hides the content (genshin.css "SKELETON"), and this draws its skeleton over
// it, read off the page's real layout: a bar per line of text, a block per picture, button or chip, a
// faint panel per box, one shine sweeping across them all. Lists still waiting for their data show
// blank cards (data-gk) while they wait. The page shows once it has settled: nothing being read, fonts
// in, the pictures on screen drawn (7 s at most). A page opened from another Genshin page only shows
// the skeleton when it still has data to read. ?skeleton in the address keeps it up, for checking.
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { loading } from './core';

const CAP = 7000; // ms: show whatever has come by then
const SWEEP = 2200; // one shine pass (genshin.css gk-shine)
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

function draw(root: HTMLElement, layer: HTMLElement) {
  const range = document.createRange();
  const vh = window.innerHeight;
  const minY = -vh * 0.5;
  const maxY = vh * 2.5;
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
    if (el.getAttribute('aria-hidden') === 'true' && !el.classList.contains('gi-tb-icon')) return;
    if (el.classList.contains('gi-vh') || el.classList.contains('gi-tb-art')) return;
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
      if (n.nodeType === 1) visit(n as Element, clip, false);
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

let firstLoad = true;
/** The Genshin layout calls this once it's up: from then on a page is opened from another one. */
export const pageShown = () => void (firstLoad = false);

/** main.gi with its skeleton layer. `waiting`: the page still has data to come (its lists show blank cards). */
/**
 * The page's <main>, with the loading layer over it until the page has drawn. A page written ahead of
 * time (a character page) passes its markup as `html` instead of children; its layer is then part of
 * that markup and is taken out by hand, so React never rewrites the page under the live parts.
 */
const MEMO = new Map<string, { __html: string }>();
export function GiMain({ className = 'gi', style, html, mainRef, children }: { className?: string; style?: React.CSSProperties; html?: string; mainRef?: React.RefObject<HTMLElement | null>; children?: ReactNode }) {
  const layerRef = useRef<HTMLDivElement>(null);
  const ownMain = useRef<HTMLElement>(null);
  const [onState, setOnState] = useState(true);
  const on = onState;
  const setOn = (v: boolean) => {
    if (html != null && !v) layerRef.current?.remove();
    setOnState(v);
  };
  useLayoutEffect(() => {
    const body = document.body;
    if (html != null) layerRef.current = ownMain.current!.querySelector<HTMLDivElement>(':scope > .gk-layer');
    const root = layerRef.current?.parentElement;
    const first = firstLoad && body.classList.contains('gk');
    firstLoad = false;
    if (!root || (!first && loading().pending <= 0)) {
      body.classList.remove('gk');
      setOn(false);
      const id = window.setTimeout(() => document.dispatchEvent(new CustomEvent('gk:ready')));
      return () => clearTimeout(id);
    }
    body.classList.remove('gk-in');
    body.classList.add('gk');
    const layer = layerRef.current!;
    const hold = /[?&]skeleton(=|&|$)/.test(location.search);
    const t0 = first ? 0 : performance.now();
    let done = false;
    let loaded = document.readyState === 'complete';
    let fonts = !document.fonts;
    const onLoad = () => (loaded = true);
    window.addEventListener('load', onLoad);
    document.fonts?.ready.then(() => (fonts = true), () => (fonts = true));
    let queued = 0;
    const paint = () => { if (!done) draw(root, layer); };
    const schedule = () => { if (!queued && !done) queued = window.setTimeout(() => ((queued = 0), paint()), 30); };
    const mo = new MutationObserver(list => { if (list.some(m => m.target !== layer && !layer.contains(m.target))) schedule(); });
    mo.observe(root, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['hidden', 'class', 'style', 'open'] });
    const ro = new ResizeObserver(() => paint());
    ro.observe(root);
    const EVENTS: [EventTarget, string][] = [[window, 'resize'], [document, 'scroll'], [root, 'load'], [root, 'animationend'], [root, 'transitionend']];
    EVENTS.forEach(([t, e]) => t.addEventListener(e, schedule, { capture: true, passive: true }));
    document.fonts?.addEventListener?.('loadingdone', schedule);
    paint();
    const picturesIn = () => {
      const vh = window.innerHeight;
      for (const img of root.getElementsByTagName('img')) {
        if (img.complete || img.closest('[data-gk]')) continue;
        const r = img.getBoundingClientRect();
        if (r.width && r.bottom > 0 && r.top < vh) return false;
      }
      return true;
    };
    let out = 0;
    const stop = () => {
      done = true;
      mo.disconnect();
      ro.disconnect();
      clearTimeout(queued);
      EVENTS.forEach(([t, e]) => t.removeEventListener(e, schedule, { capture: true }));
      document.fonts?.removeEventListener?.('loadingdone', schedule);
      window.removeEventListener('load', onLoad);
    };
    const reveal = () => {
      if (done) return;
      stop();
      document.dispatchEvent(new CustomEvent('gk:ready'));
      document.documentElement.classList.add('loaded');
      body.classList.remove('gk');
      body.classList.add('gk-in');
      layer.classList.add('is-out');
      out = window.setTimeout(() => {
        setOn(false);
        body.classList.remove('gk-in');
      }, 450);
    };
    let quietAt = 0;
    let timer = 0;
    const check = () => {
      if (done) return;
      const t = performance.now() - t0;
      if (!hold && t > CAP) return reveal();
      const { pending, lastBusy } = loading();
      if (loaded && fonts && pending <= 0 && performance.now() - lastBusy > 150) {
        if (!quietAt) quietAt = t;
        if (picturesIn() || t - quietAt > 1200) {
          if (hold) return void document.dispatchEvent(new CustomEvent('gk:ready'));
          return reveal();
        }
      } else quietAt = 0;
      timer = window.setTimeout(check, 60);
    };
    check();
    return () => {
      stop();
      clearTimeout(timer);
      clearTimeout(out);
      body.classList.remove('gk', 'gk-in');
    };
  }, []);
  return (
    html != null
      ? <main ref={el => { ownMain.current = el; if (mainRef) mainRef.current = el; }} className={className} style={style} dangerouslySetInnerHTML={MEMO.get(html) || MEMO.set(html, { __html: '<div class="gk-layer" aria-hidden="true"></div>' + html }).get(html)} />
      : <main className={className} style={style}>
        {on && <div ref={layerRef} className="gk-layer" aria-hidden="true" />}
        {children}
      </main>
  );
}
