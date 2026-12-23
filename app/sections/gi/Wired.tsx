// A Genshin page whose lists are drawn by its own wire(root) code (see dom.ts): the fixed markup is
// rendered once and never again, so React and the drawing code never touch the same nodes. While the
// page waits, the placeholders show as the skeleton expects (data-gk-show boxes shown, data-gk-class /
// data-gk-style put on); once it shows, any list that never got its data goes back to how it was.
import { memo, useEffect, useLayoutEffect, useRef, type ReactNode } from 'react';
import { bag, type Bag } from './dom';
import { GiMain } from './skeleton';

const waiting = (el: Element) => Array.from(el.children).some(c => c.hasAttribute('data-gk'));

function dress(root: HTMLElement) {
  const shown = Array.from(root.querySelectorAll<HTMLElement>('[data-gk-show][hidden]')).map(el => ({ el, own: !waiting(el) }));
  shown.forEach(({ el }) => (el.hidden = false));
  const dressed = Array.from(root.querySelectorAll<HTMLElement>('[data-gk-class], [data-gk-style]')).map(el => {
    const was = { el, cls: el.getAttribute('class'), style: el.getAttribute('style') };
    const add = (el.getAttribute('data-gk-class') || '').split(/\s+/).filter(Boolean);
    if (add.length) el.classList.add(...add);
    const st = el.getAttribute('data-gk-style');
    if (st) el.setAttribute('style', (was.style ? was.style + ';' : '') + st);
    return was;
  });
  return () => {
    const stale = shown.filter(s => waiting(s.el)).map(s => s.el);
    const undress = dressed.filter(d => waiting(d.el));
    const swapped = Array.from(root.querySelectorAll<HTMLElement>('[data-gk-own]')).filter(w => w.parentElement && waiting(w.parentElement));
    root.querySelectorAll('[data-gk]').forEach(n => n.remove());
    stale.forEach(el => (el.hidden = true));
    swapped.forEach(w => { w.removeAttribute('data-gk-own'); w.hidden = false; });
    undress.forEach(({ el, cls, style }) => {
      if (cls == null) el.removeAttribute('class'); else el.setAttribute('class', cls);
      if (style == null) el.removeAttribute('style'); else el.setAttribute('style', style);
    });
  };
}

/** A line the page rewrites (Klee's): the last words it wrote stand in until it writes, its own come back if it never does. */
export const Swap = ({ wait, own }: { wait: ReactNode; own: string }) => (
  <><span data-gk="" inert style={{ display: 'contents' }}>{wait}</span><span data-gk-own="" hidden>{own}</span></>
);

const Fixed = memo(function Fixed({ children }: { children: ReactNode }) {
  return <>{children}</>;
});

export function Wired({ className, wire, children, after }: { className: string; wire: (root: HTMLElement, b: Bag) => void; children: ReactNode; after?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const undo = useRef<(() => void) | null>(null);
  useLayoutEffect(() => {
    const root = ref.current!.querySelector('main')!;
    const restore = dress(root);
    const ready = () => { if (undo.current) undo.current(); undo.current = null; };
    undo.current = restore;
    document.addEventListener('gk:ready', ready);
    return () => document.removeEventListener('gk:ready', ready);
  }, []);
  useEffect(() => {
    const b = bag();
    const main = ref.current!.querySelector('main')!;
    wire(main, b);
    // Any [data-copy] key the page draws (code rows): copies, then reads "Copied" for a moment.
    b.on(main, 'click', (e: Event) => {
      const copy = (e.target as Element).closest<HTMLElement>('[data-copy]');
      if (!copy || !navigator.clipboard) return;
      const label = copy.querySelector('span');
      navigator.clipboard.writeText(copy.dataset.copy || '').then(() => {
        copy.classList.add('is-done');
        if (label) { copy.dataset.was ??= label.textContent || ''; label.textContent = 'Copied'; }
        b.later(1500, () => { copy.classList.remove('is-done'); if (label) label.textContent = copy.dataset.was!; });
      }, () => {});
    });
    return () => b.done();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <div className="coc-content" ref={ref}>
      <GiMain className={className}>
        <Fixed>{children}</Fixed>
      </GiMain>
      {after && <Fixed>{after}</Fixed>}
    </div>
  );
}
