// The pieces every lobby section shares (codm-lobby.css): the section frame with its title, Ghost's line and
// a grey key, and the motion: sections rise in as they scroll into view, and touch screens lock onto a card
// once it's mostly on screen (hover can't).
import { useEffect, useRef, useState } from 'react';
import type { ReactNode, RefObject } from 'react';
import { u } from './util';

export const ARROW = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" /></svg>;
export const RETICLE = <svg className="cl-reticle" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="20" /><circle cx="32" cy="32" r="1.5" /><path d="M32 2v16M32 46v16M2 32h16M46 32h16" /></svg>;
export const LOCK = <span className="cl-lock" aria-hidden="true"></span>;

/** A grey key in a section's header: a page of the site, or (out) another site in a new tab. */
export const Key = ({ href, out, id, hidden, children }: { href: string; out?: boolean; id?: string; hidden?: boolean; children: ReactNode }) =>
  out
    ? <a className="cl-key" id={id} href={href} target="_blank" rel="noopener" hidden={hidden}>{children}</a>
    : <a className="cl-key" id={id} href={u(href)} hidden={hidden}>{children}</a>;

const GhostSays = ({ children }: { children: ReactNode }) => (
  <div className="cv-say">
    <img className="cv-face" src={u('/images/codm/ghost-face.webp')} alt="" width={44} height={44} loading="lazy" decoding="async" />
    <p><b>Ghost</b>{children}</p>
  </div>
);

/**
 * Sections rise in as they scroll into view, only when the page can also take the motion off again
 * (no reduced motion, IntersectionObserver). One already on screen when it appears (a reload halfway
 * down) doesn't animate. `show` = the section is on the page (a data section appears later).
 */
function useRise(show: boolean): [RefObject<HTMLElement | null>, string] {
  const ref = useRef<HTMLElement>(null);
  const [state, setState] = useState<'' | 'rise' | 'in'>('');
  useEffect(() => {
    const el = ref.current;
    if (!show || !el || matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight && r.bottom > 0) return;
    setState('rise');
    const io = new IntersectionObserver(es => {
      if (es.some(e => e.isIntersecting)) { setState('in'); io.disconnect(); }
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [show]);
  return [ref, state === 'rise' ? ' cl-rise' : state === 'in' ? ' cl-rise is-in' : ''];
}

/** Touch screens: each card matching `selector` in `box` locks on (.is-lock) once 70% of it is on screen. */
export function useTouchLock(box: RefObject<HTMLElement | null>, selector: string, ready: unknown) {
  useEffect(() => {
    if (!ready || !box.current || !matchMedia('(hover: none)').matches || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('is-lock'); io.unobserve(e.target); }
    }), { threshold: 0.7 });
    box.current.querySelectorAll(selector).forEach(c => io.observe(c));
    return () => io.disconnect();
  }, [box, selector, ready]);
}

export function Sec({ id, cls, titleId, title, say, keys, hidden, children }: {
  id: string; cls?: string; titleId: string; title: string; say: ReactNode; keys: ReactNode; hidden?: boolean; children: ReactNode;
}) {
  const [ref, rise] = useRise(!hidden);
  return (
    <section ref={ref} className={'cl-sec' + (cls ? ' ' + cls : '') + rise} id={id} aria-labelledby={titleId} hidden={hidden}>
      <header className="cl-sh">
        <div>
          <h2 className="cl-title" id={titleId}>{title}</h2>
          <GhostSays>{say}</GhostSays>
        </div>
        {keys}
      </header>
      {children}
    </section>
  );
}
