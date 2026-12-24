// Keys that open one part of a page at a time on phones. They stay under the top bar, with anything in `children` above them.
import { useRef, type ReactNode } from 'react';
import { calm } from './parts';

export function PartKeys({ names, at, on, children }: { names: string[]; at: string; on: (name: string) => void; children?: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const open = (n: string) => { on(n); requestAnimationFrame(() => { if (box.current!.getBoundingClientRect().top < 84) box.current!.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' }); }); };
  return <>
    <div ref={box} className="lo-at ph-only" />
    <div className="lo-stick ph-only">{children}<nav className="lo-keys" aria-label="On this page">{names.map(n => <button key={n} type="button" aria-pressed={n === at} onClick={() => open(n)}>{n}</button>)}</nav></div>
  </>;
}
