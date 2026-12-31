// One item, open: its picture, what it does, where it lies and its tick. The items page, the builds and the weapon tool all show these.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Icon, to } from '~/sections/aaa';
import { Hurt, mapPin, Pic, Tick } from './bits';
import { cover, needs, type Gear } from './gear';

const STONES = ['Can’t be upgraded', 'Up to +25', 'Up to +10, with somber stones'] as const;
/** The short facts of an item, each with its word. */
export const factsOf = (g: Gear): [k: string, v: ReactNode][] => ([
  ['Needs', needs(g.q)], ['Skill', g.s], ['Poise', g.po], ['Weight', g.lb], ['Upgrades', g.kind === 'weapon' && g.u != null && STONES[g.u]], ['Fits', g.f?.join(', ')], ['Affinity', g.a],
  ['Costs', g.c && (g.kind === 'spell' ? `${g.c[0]} FP, ${g.c[1]} memory slot${g.c[1] > 1 ? 's' : ''}` : g.c[0] ? g.c[0] + ' FP' : g.c[1] + ' HP')], ['Pieces', g.pc?.join(', ')],
] as [string, ReactNode][]).filter(x => x[1]);

export function Piece({ g, open, name = g.n, sub = g.k, why, facts = factsOf(g), short, rank, score, children }: { g: Gear; /** Spoilers on. */ open: boolean; name?: string; sub?: ReactNode; /** Our line about it, before what it does. */ why?: ReactNode; facts?: readonly (readonly [string, ReactNode])[]; /** You don't have the stats for it. */ short?: boolean; rank?: number; /** The number at the right. */ score?: ReactNode; children?: ReactNode }) {
  return (
    <li className="aa-box eld-piece">
      <Tick id={g.id} name={g.n} say="Owned" />
      <Pic i={g.i} size={72} />
      <div className="eld-piece-n"><h3>{rank && <small>{rank}</small>}{name}{g.e && <Hurt n={g.e} />}</h3>{(sub || g.x) && <p>{sub}{sub && g.x ? ', ' : ''}{g.x && 'Land of Shadow'}</p>}</div>
      {score && <strong>{score}</strong>}
      <div className="eld-piece-t">
        {children}{why && <p className="eld-piece-w">{why}</p>}{g.d && <p>{g.d}</p>}
        <p className="eld-piece-at"><Icon n="pin" /><span>{cover(g.w, open)}{g.g && <>. <a {...to(mapPin(g.g))} aria-label={`Show on the map: ${g.n}`}>Map</a></>}{g.to && <>. <a {...to('/elden-ring/tools/quests#' + g.to)}>The quest</a></>}</span></p>
        {facts.length > 0 && <dl>{facts.map(([k, v]) => <div key={k} className={short && k === 'Needs' ? 'is-short' : undefined}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
      </div>
    </li>
  );
}

/** Draws the first rows of a long list and adds more before you reach its end, so a phone never holds all of them at once. `what` starts it over. */
export function useGrow(total: number, what: string, step = 30) {
  const [n, set] = useState(step), end = useRef<HTMLLIElement>(null);
  useEffect(() => set(step), [what, step]);
  useEffect(() => {
    if (!end.current || n >= total) return;
    const eye = new IntersectionObserver(e => e.some(x => x.isIntersecting) && set(x => x + step), { rootMargin: '1400px' });
    eye.observe(end.current); return () => eye.disconnect();
  }, [n, total, step]);
  return [n, n < total && <li ref={end} className="eld-grow" aria-hidden="true" />] as const;
}
