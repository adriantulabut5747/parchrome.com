// Two pieces of the Minecraft lobby screens, shared by the lobby and the Worlds page.
//   <Mcf>      a line of text redrawn in the game's own font, in a canvas, with the words kept for
//              screen readers. Same data attributes as the old .mcf spans: data-mc (the text),
//              data-c (colour), data-s (pixel size, 2), data-lines (wrap to n lines, else one line cut
//              with "..."), data-w (width to fit), data-fit (as wide as the nearest .rs-chat),
//              data-flat (no shadow), data-i / data-u (italic, underlined), data-codes (& colour codes).
//              Each band of the page draws its lines as it nears the screen (600px ahead).
//   useSwirl   the nether portal's 32 frame swirl inside a .wp-gate, drawn only while on screen.
import { useEffect, useLayoutEffect, useRef, useState, type HTMLAttributes } from 'react';
import * as McFont from '../font';
import { reducedMotion, u } from '../core';

// ---------- bands near the screen ----------

const near = new WeakSet<Element>();
const waiting = new Map<Element, Set<() => void>>();
let io: IntersectionObserver | null = null;
function whenNear(band: Element, cb: () => void) {
  if (near.has(band)) { cb(); return () => {}; }
  if (!('IntersectionObserver' in window)) { near.add(band); cb(); return () => {}; }
  io ??= new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    io!.unobserve(e.target);
    near.add(e.target);
    const cbs = waiting.get(e.target);
    waiting.delete(e.target);
    cbs?.forEach(f => f());
  }), { rootMargin: '600px 0px' });
  let set = waiting.get(band);
  if (!set) { set = new Set(); waiting.set(band, set); io.observe(band); }
  set.add(cb);
  return () => { set!.delete(cb); };
}

// Phones fire resize when the address bar slides in or out, so only a real width change redraws.
const redraws = new Set<() => void>();
let lastW = 0, rz: ReturnType<typeof setTimeout> | undefined;
function onResize() {
  if (innerWidth === lastW) return;
  lastW = innerWidth;
  clearTimeout(rz);
  rz = setTimeout(() => redraws.forEach(f => f()), 150);
}

let fontReady = false;
function useFont() {
  const [ok, setOk] = useState(fontReady);
  useEffect(() => { if (!ok) McFont.load(() => { fontReady = true; setOk(true); }); }, [ok]);
  return ok;
}

// ---------- the text ----------

type McfProps = HTMLAttributes<HTMLSpanElement> & {
  'data-mc': string; 'data-c'?: string; 'data-s'?: string; 'data-lines'?: string; 'data-w'?: string;
  'data-fit'?: string; 'data-flat'?: string; 'data-i'?: string; 'data-u'?: string; 'data-codes'?: string;
};

function cut(runs: McFont.Run[], max: number) {
  if (McFont.width(runs) <= max) return runs;
  const r = runs.map(x => ({ ...x }));
  let last = r[r.length - 1];
  while (McFont.width(r.concat([{ text: '...' }])) > max && (last.text.length > 0 || r.length > 1)) {
    if (!last.text.length) { r.pop(); last = r[r.length - 1]; continue; }
    last.text = last.text.slice(0, -1);
  }
  last.text = last.text.replace(/\s+$/, '') + '...';
  return r;
}

export function Mcf({ className, children, ...attrs }: McfProps) {
  const box = useRef<HTMLSpanElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const font = useFont();
  const [close, setClose] = useState(false);
  const [, bump] = useState(0);
  const text = attrs['data-mc'];
  // a layout effect, so text added to a band already on screen (a tooltip) draws before it paints
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    return whenNear(el.closest('.mch-ch') || el, () => setClose(true));
  }, []);
  // new words for a line already there (the portal's rank and name) draw at once, as the old page's did
  const first = useRef(text);
  useLayoutEffect(() => { if (text !== first.current) setClose(true); }, [text]);
  const drawn = font && close;
  useEffect(() => {
    if (!drawn) return;
    if (!lastW) { lastW = innerWidth; addEventListener('resize', onResize); }
    const f = () => bump(n => n + 1);
    redraws.add(f);
    return () => { redraws.delete(f); };
  }, [drawn]);
  useLayoutEffect(() => {
    const el = box.current, c = cv.current;
    if (!drawn || !el || !c || !el.isConnected) return;
    const dpr = Math.max(1, Math.round((devicePixelRatio || 1) * 2) / 2);
    let avail = (el.parentNode as HTMLElement).clientWidth || el.clientWidth || 300;
    if (attrs['data-w'] != null) avail = +attrs['data-w'];
    if (attrs['data-fit'] != null) avail = Math.min(avail, (el.closest('.rs-chat') as HTMLElement).clientWidth - 12);
    const S = +(attrs['data-s'] || 0) || 2;
    const max = Math.floor(avail / S) - 2, n = +(attrs['data-lines'] || 0) || 1, color = attrs['data-c'] || 'ffffff';
    const runs: McFont.Run[] = attrs['data-codes'] != null ? McFont.parse(text, { color })
      : [{ text, color, italic: attrs['data-i'] != null, underlined: attrs['data-u'] != null }];
    let lines = n > 1 ? McFont.wrap(runs, max) : [cut(runs, max)];
    if (lines.length > n) { lines = lines.slice(0, n); lines[n - 1] = cut(lines[n - 1].concat([{ text: ' ...........................' }]), max); }
    const w = Math.max(...lines.map(l => McFont.width(l))) + 1, h = lines.length * 9, k = S * dpr;
    c.width = Math.max(1, w * k);
    c.height = h * k;
    c.style.width = w * S + 'px';
    c.style.height = h * S + 'px';
    const x = c.getContext('2d')!;
    x.clearRect(0, 0, c.width, c.height);
    const shadow = attrs['data-flat'] == null;
    lines.forEach((l, i) => McFont.draw(x, l, 0, i * 9 * k, { scale: k, shadow }));
  });
  return (
    <span ref={box} className={'mcf' + (className ? ' ' + className : '') + (drawn ? ' is-drawn' : '')} {...attrs}>
      {drawn ? <><span className="mcf-sr">{text.replace(/&[0-9a-fk-or]/g, '')}</span><canvas ref={cv} aria-hidden="true" /></> : children ?? text}
    </span>
  );
}

// ---------- the portal swirl ----------

/** nether_portal's 32 frames (16 px each, stacked), one tile = one block (--B); reduced motion keeps the first. */
export function useSwirl(boxRef: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const box = boxRef.current;
    const gate = box?.querySelector<HTMLElement>('.wp-gate');
    const cv = box?.querySelector<HTMLCanvasElement>('.wp-swirl');
    if (!box || !gate || !cv) return;
    const ctx = cv.getContext('2d')!, pats: CanvasPattern[] = [];
    let fi = 0, tick: ReturnType<typeof setTimeout> | 0 = 0, live = false, loading = false, gone = false;
    const REDUCE = reducedMotion();
    const size = () => {
      const B = parseFloat(getComputedStyle(box).getPropertyValue('--B')) || 40;
      cv.width = Math.max(16, Math.round(cv.clientWidth / B * 16));
      cv.height = Math.max(16, Math.round(cv.clientHeight / B * 16));
    };
    const paint = () => { if (!pats.length) return; ctx.fillStyle = pats[fi]; ctx.fillRect(0, 0, cv.width, cv.height); };
    const loop = () => { tick = setTimeout(() => { tick = 0; if (!live || gone) return; fi = (fi + 1) % pats.length; paint(); loop(); }, 70); };
    const load = () => {
      const strip = new Image();
      strip.onload = () => {
        if (gone) return;
        for (let i = 0; i < strip.height / 16; i++) {
          const t = document.createElement('canvas');
          t.width = t.height = 16;
          t.getContext('2d')!.drawImage(strip, 0, i * 16, 16, 16, 0, 0, 16, 16);
          pats.push(ctx.createPattern(t, 'repeat')!);
        }
        size();
        paint();
        if (live && !REDUCE) loop();
      };
      strip.src = u('/minecrafticons/blocks/nether_portal_strip.png');
    };
    if (!('IntersectionObserver' in window)) { load(); return () => { gone = true; }; }
    const obs = new IntersectionObserver(es => {
      live = es[es.length - 1].isIntersecting; // a fast scroll can batch "out" + "in": the last one is current
      if (live && !pats.length && !loading) { loading = true; cv.dataset.loading = '1'; load(); }
      else if (live && !tick && !REDUCE && pats.length) loop();
    }, { rootMargin: '200px 0px' });
    obs.observe(gate);
    // the gate's height follows the list's (which grows once the game font draws), so watch the canvas itself
    const ro = 'ResizeObserver' in window ? new ResizeObserver(() => { if (pats.length) { size(); paint(); } }) : null;
    ro?.observe(cv);
    return () => { gone = true; obs.disconnect(); ro?.disconnect(); if (tick) clearTimeout(tick); };
  }, [boxRef]);
}
