// Phones show one part of a page at a time. The keys for the parts stay under the top bar.
import { useEffect, useRef, useState } from 'react';

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** The name on the key, then the ids of the sections it opens. The styles hide the sections of the other parts. */
export type Part = [name: string, ...ids: string[]];
/** `at` is the open part. `keys` goes above the sections. A link to a section opens its part first. */
export function useParts(parts: Part[], on: boolean) {
  const [picked, setPicked] = useState(''), box = useRef<HTMLDivElement>(null), at = parts.find(p => p[0] === picked) ?? parts[0];
  const open = (name: string) => { setPicked(name); requestAnimationFrame(() => box.current?.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' })); };
  useEffect(() => {
    if (!on) return;
    const go = (hash: string) => { const p = hash && parts.find(p => p.slice(1).includes(hash.slice(1))); if (p) open(p[0]); };
    const click = (e: MouseEvent) => { const a = (e.target as Element).closest('a'); if (a?.hash && a.pathname === location.pathname) go(a.hash); };
    const moved = () => go(location.hash);
    moved(); addEventListener('hashchange', moved); document.addEventListener('click', click);
    return () => { removeEventListener('hashchange', moved); document.removeEventListener('click', click); };
  }, [on, parts]);
  const keys = on && <><div ref={box} className="ry-at" /><nav className="ry-parts" aria-label="On this page">{parts.map(([n]) => <button key={n} type="button" aria-pressed={n === at[0]} onClick={() => open(n)}>{n}</button>)}</nav></>;
  return { at: on ? at[0] : undefined, keys };
}
