// The full screen picture viewer the seeds, worlds and HCPC pages share (#pal-lightbox): opens on a
// set of pictures at one of them, pages with the arrows, the keyboard or a swipe, zooms with the
// wheel or a pinch (up to 6x), pans when zoomed, and closes with the X, a tap outside, Escape or Back.
// One viewer per page: <Gallery /> draws it, openGallery() fills it from anywhere on the page.
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import { useBackClose } from '~/shell/useBackClose';

export interface Slide { src: string; title?: string }
interface State { slides: Slide[]; index: number; open: boolean }

let state: State = { slides: [], index: 0, open: false };
const subs = new Set<() => void>();
const set = (next: Partial<State>) => { state = { ...state, ...next }; subs.forEach(f => f()); };
const subscribe = (f: () => void) => { subs.add(f); return () => subs.delete(f); };
const CLOSED: State = { slides: [], index: 0, open: false };

/** Opens the viewer on `slides`, at `index`. */
export function openGallery(slides: Slide[], index = 0) {
  if (slides.length) set({ slides, index: Math.max(0, index), open: true });
}
const close = () => set({ open: false });

/** `bar` shows the caption and "2 / 7" under the picture (seeds, worlds); HCPC's viewer has none
 *  and locks touch scrolling on the page while it is open. */
export function Gallery({ bar = true }: { bar?: boolean }) {
  const { slides, index, open } = useSyncExternalStore(subscribe, () => state, () => CLOSED);
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); return () => { state = CLOSED; }; }, []);
  const lb = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const zoom = useRef({ scale: 1, panX: 0, panY: 0 });
  const many = slides.length > 1;
  useBackClose(open, close);

  // the bottom bar stays down while a picture is open
  useEffect(() => {
    document.getElementById('bottomNav')?.classList.toggle('bn-modal-hidden', open);
    if (!bar) document.body.style.touchAction = open ? 'none' : '';
  }, [open, bar]);

  const apply = () => {
    const z = zoom.current;
    if (img.current) img.current.style.transform = `translate(${z.panX}px, ${z.panY}px) scale(${z.scale})`;
  };

  // A page turn: the picture slides out, the next one slides in from the other side.
  const turn = useRef<(dir: number) => void>(() => {});
  turn.current = (dir: number) => {
    const pic = img.current;
    if (!many || !pic) return;
    zoom.current = { scale: 1, panX: 0, panY: 0 };
    apply();
    pic.style.transition = 'transform 0.2s ease, opacity 0.2s ease';
    pic.style.transform = dir > 0 ? 'translateX(-60px) scale(1)' : 'translateX(60px) scale(1)';
    pic.style.opacity = '0';
    setTimeout(() => {
      const next = (state.index + dir + state.slides.length) % state.slides.length;
      pic.src = state.slides[next].src;
      pic.style.transition = 'none';
      pic.style.transform = dir > 0 ? 'translateX(60px) scale(1)' : 'translateX(-60px) scale(1)';
      pic.style.opacity = '0';
      void pic.offsetHeight; // start from there
      pic.style.transition = 'transform 0.2s ease, opacity 0.2s ease';
      pic.style.transform = 'translateX(0px) scale(1)';
      pic.style.opacity = '1';
      set({ index: next });
    }, 50);
  };

  useEffect(() => {
    const box = lb.current, pic = img.current;
    if (!open || !box || !pic) return;
    const z = zoom.current;
    z.scale = 1; z.panX = 0; z.panY = 0;
    let panning = false, startX = 0, startY = 0, startDist = 0, lastScale = 1;
    let sx = 0, sy = 0, swiping = false;
    pic.style.transform = 'translate(0px, 0px) scale(1)';
    pic.style.cursor = 'default';
    const clamp = () => {
      if (z.scale <= 1) { z.panX = 0; z.panY = 0; return; }
      const maxX = Math.max(0, (pic.offsetWidth * z.scale - innerWidth) / 2);
      const maxY = Math.max(0, (pic.offsetHeight * z.scale - innerHeight) / 2);
      z.panX = Math.min(maxX, Math.max(-maxX, z.panX));
      z.panY = Math.min(maxY, Math.max(-maxY, z.panY));
    };
    const zoomAt = (cx: number, cy: number, prev: number) => {
      const ratio = z.scale / prev;
      z.panX = z.panX * ratio + cx * (ratio - 1);
      z.panY = z.panY * ratio + cy * (ratio - 1);
      clamp();
      apply();
    };
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      const r = pic.getBoundingClientRect();
      const prev = z.scale;
      z.scale = Math.min(Math.max(1, z.scale * (1 - e.deltaY * 0.002)), 6);
      zoomAt(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2), prev);
      pic.style.cursor = z.scale > 1 ? 'grab' : 'default';
    };
    const down = (e: MouseEvent) => {
      if (z.scale <= 1) return;
      e.preventDefault();
      panning = true;
      startX = e.clientX - z.panX;
      startY = e.clientY - z.panY;
      pic.style.cursor = 'grabbing';
    };
    const move = (e: MouseEvent) => {
      if (!panning) return;
      z.panX = e.clientX - startX;
      z.panY = e.clientY - startY;
      clamp();
      apply();
    };
    const up = () => {
      if (!panning) return;
      panning = false;
      pic.style.cursor = z.scale > 1 ? 'grab' : 'default';
    };
    const dist = (t: TouchList) => Math.hypot(t[0].pageX - t[1].pageX, t[0].pageY - t[1].pageY);
    const tStart = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        e.preventDefault();
        startDist = dist(e.touches);
        lastScale = z.scale;
      } else if (e.touches.length === 1 && z.scale > 1) {
        panning = true;
        startX = e.touches[0].clientX - z.panX;
        startY = e.touches[0].clientY - z.panY;
      }
    };
    const tMove = (e: TouchEvent) => {
      e.preventDefault();
      if (e.touches.length === 2) {
        const prev = z.scale;
        z.scale = Math.min(Math.max(1, lastScale * (dist(e.touches) / startDist)), 6);
        const r = pic.getBoundingClientRect();
        zoomAt((e.touches[0].clientX + e.touches[1].clientX) / 2 - (r.left + r.width / 2), (e.touches[0].clientY + e.touches[1].clientY) / 2 - (r.top + r.height / 2), prev);
      } else if (e.touches.length === 1 && panning) {
        z.panX = e.touches[0].clientX - startX;
        z.panY = e.touches[0].clientY - startY;
        clamp();
        apply();
      }
    };
    const tEnd = (e: TouchEvent) => {
      if (e.touches.length < 2) panning = false;
      if (z.scale <= 1) { z.scale = 1; z.panX = 0; z.panY = 0; } else clamp();
      apply();
    };
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      else if (state.slides.length > 1 && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
        e.preventDefault();
        turn.current(e.key === 'ArrowRight' ? 1 : -1);
      }
    };
    // a one finger sideways drag turns the page; mostly vertical ones are left alone
    const swStart = (e: TouchEvent) => {
      if (e.touches.length !== 1 || z.scale > 1) { swiping = false; return; }
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
      swiping = true;
    };
    const swEnd = (e: TouchEvent) => {
      if (!swiping) return;
      swiping = false;
      if (state.slides.length <= 1) return;
      const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
      if (Math.abs(dx) < 45 || Math.abs(dx) < Math.abs(dy)) return;
      turn.current(dx < 0 ? 1 : -1);
    };
    box.addEventListener('wheel', wheel, { passive: false });
    pic.addEventListener('mousedown', down);
    addEventListener('mousemove', move);
    addEventListener('mouseup', up);
    pic.addEventListener('touchstart', tStart, { passive: false });
    pic.addEventListener('touchmove', tMove, { passive: false });
    pic.addEventListener('touchend', tEnd);
    document.addEventListener('keydown', key);
    document.addEventListener('touchstart', swStart, { passive: true });
    document.addEventListener('touchend', swEnd, { passive: true });
    return () => {
      box.removeEventListener('wheel', wheel);
      pic.removeEventListener('mousedown', down);
      removeEventListener('mousemove', move);
      removeEventListener('mouseup', up);
      pic.removeEventListener('touchstart', tStart);
      pic.removeEventListener('touchmove', tMove);
      pic.removeEventListener('touchend', tEnd);
      document.removeEventListener('keydown', key);
      document.removeEventListener('touchstart', swStart);
      document.removeEventListener('touchend', swEnd);
    };
  }, [open]);

  if (!mounted) return null;
  const nav = { display: open && many ? 'flex' : 'none', opacity: open && many ? '1' : undefined };
  const slide = slides[index];
  return createPortal(
    <div id="pal-lightbox" ref={lb} className={open ? 'open' : undefined} onClick={e => { if (e.target === lb.current) close(); }}>
      <button id="pal-lb-fixed-close" onClick={close} style={{ display: open ? 'flex' : 'none' }}>✕</button>
      <button id="pal-lb-prev" onClick={e => { e.stopPropagation(); turn.current(-1); }} aria-label="Previous image" style={nav}>‹</button>
      <button id="pal-lb-next" onClick={e => { e.stopPropagation(); turn.current(1); }} aria-label="Next image" style={nav}>›</button>
      <div id="pal-lb-inner" onClick={e => e.stopPropagation()}>
        <img id="pal-lb-img" ref={img} src={slide?.src} alt="" loading="lazy" decoding="async" onClick={e => e.stopPropagation()} />
      </div>
      {bar && (
        <div id="pal-lb-bar">
          <div id="pal-lb-title">{slide?.title || ''}</div>
          <div id="pal-lb-count">{many ? index + 1 + ' / ' + slides.length : ''}</div>
        </div>
      )}
    </div>,
    document.body,
  );
}
