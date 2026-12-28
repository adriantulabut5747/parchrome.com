// What a tier maker does behind its board, shared by Mobile Legends and Tekken: taking changes back, and dragging.
import { useCallback, useEffect, useRef, useState, type PointerEvent as Press } from 'react';
import { fresh, type List } from './maker';

/** The row that isn't one: the list of who has no tier yet. */
export const OFF = -1;

/** Every change can be taken back. What is typed in one box in one go counts as one change. */
export function useHistory(first: () => List = fresh) {
  const [s, set] = useState(() => ({ past: [] as List[], now: first(), next: [] as List[], touched: false, box: '' }));
  return {
    ...s,
    put: useCallback((f: (l: List) => List, box = '') => set(o => { const now = f(o.now); return now === o.now ? o : { past: box && o.box === box ? o.past : [...o.past, o.now].slice(-100), now, next: [], touched: true, box }; }), []),
    load: useCallback((now: List, touched = false) => set({ past: [], now, next: [], touched, box: '' }), []),
    undo: () => set(o => (o.past.length ? { past: o.past.slice(0, -1), now: o.past.at(-1)!, next: [o.now, ...o.next], touched: true, box: '' } : o)),
    redo: () => set(o => (o.next.length ? { past: [...o.past, o.now], now: o.next[0], next: o.next.slice(1), touched: true, box: '' } : o)),
  };
}

export type Aim = { hero: number; row: number | null; at: number };
/** A hero under the pointer. A mouse drags at once, a finger after a short hold, so a swipe still scrolls the page. */
export function useDrag(list: List, drop: (a: Aim) => void) {
  const [aim, setAim] = useState<Aim | null>(null), ghost = useRef<HTMLDivElement>(null), was = useRef(false), now = useRef({ list, drop, aim }); now.current = { list, drop, aim };
  const box = useRef<HTMLDivElement>(null), on = useRef(false);
  const still = useCallback((e: TouchEvent) => { if (on.current && e.cancelable) e.preventDefault(); }, []);
  useEffect(() => { const b = box.current!; b.addEventListener('touchmove', still, { passive: false }); return () => b.removeEventListener('touchmove', still); }, [still]);
  const grab = useCallback((e: Press<HTMLElement>, hero: number) => {
    if (e.button || !e.isPrimary) return;
    const el = e.currentTarget, id = e.pointerId, touch = e.pointerType !== 'mouse', x0 = e.clientX, y0 = e.clientY; let x = x0, y = y0, frame = 0;
    const main = el.closest('.coc-main'), scroller = main && main.scrollHeight > main.clientHeight + 1 && getComputedStyle(main).overflowY !== 'visible' && innerWidth > 970 ? main : window;
    const see = () => {
      const under = document.elementFromPoint(x, y), row = under?.closest<HTMLElement>('[data-row]'), a = now.current.aim; if (!row) { if (a?.row !== null) setAim({ hero, row: null, at: 0 }); return; }
      const k = Number(row.dataset.row), tile = under!.closest<HTMLElement>('[data-h]'), t = tile ? Number(tile.dataset.h) : -1; if (t === hero && k !== OFF) return;
      const others = k === OFF ? [] : now.current.list.rows[k].h.filter(i => i !== hero), n = others.indexOf(t), r = tile?.getBoundingClientRect(), at = n < 0 || !r ? others.length : n + (x > r.left + r.width / 2 ? 1 : 0);
      if (!a || a.row !== k || a.at !== at) setAim({ hero, row: k, at });
    };
    const tick = () => {
      if (ghost.current) ghost.current.style.transform = `translate(${x}px, ${y}px)`;
      // only on the way to an edge: a hero picked up near one must not start the page moving
      const top = y < y0 - 16 ? 150 - y : 0, low = y > y0 + 16 ? y - (innerHeight - (innerWidth > 970 ? 70 : 190)) : 0, by = top > 0 ? -top : low > 0 ? low : 0; if (by) scroller.scrollBy({ top: Math.max(-16, Math.min(16, by / 5)), behavior: 'instant' });
      see(); frame = requestAnimationFrame(tick);
    };
    const start = () => { on.current = was.current = true; if (touch) navigator.vibrate?.(10); getSelection()?.removeAllRanges(); setAim({ hero, row: null, at: 0 }); frame = requestAnimationFrame(tick); };
    const timer = touch ? setTimeout(start, 220) : 0;
    const move = (v: PointerEvent) => { if (v.pointerId !== id) return; x = v.clientX; y = v.clientY; if (!on.current && Math.hypot(x - x0, y - y0) > 7) { if (touch) end(); else start(); } };
    const end = (v?: PointerEvent | KeyboardEvent) => {
      if (v instanceof KeyboardEvent ? v.key !== 'Escape' : v && v.pointerId !== id) return;
      clearTimeout(timer); cancelAnimationFrame(frame); el.removeEventListener('touchmove', still);
      document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', end); document.removeEventListener('pointercancel', end); document.removeEventListener('keydown', end);
      if (on.current) { on.current = false; const a = now.current.aim; if (v?.type === 'pointerup' && a && a.row !== null) now.current.drop(a); setAim(null); setTimeout(() => { was.current = false; }, 0); }
    };
    el.addEventListener('touchmove', still, { passive: false }); // the tile may leave the page while it is held, its own touches still come here
    document.addEventListener('pointermove', move); document.addEventListener('pointerup', end); document.addEventListener('pointercancel', end); document.addEventListener('keydown', end);
  }, [still]);
  return { aim, grab, ghost, box, /** true for the click a mouse sends after a drag */ dragged: () => was.current };
}
