// The section's page trail, at the left of the PC top bar. On PCs the
// section's pages are listed in the side panel (DeskNav.tsx), which also
// names the section, so the trail starts after the section's name.
//
// Dec 20 2026: the second bar (every page in one sideways row, Dec 15-16)
// is gone; its pages moved into the side panel (Adrian picked V3a).

import { useEffect, useLayoutEffect, useRef } from 'react';
import type { SubNav } from './subnav';
import { withBase } from './paths';
import { useShell } from './ShellContext';

const useIsoLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect;

const TRAIL_SHARE = 0.3; // keep in step with .stb-id's max-width in shell.css

const Sep = () => <svg className="stb2-sep" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 6l6 6-6 6" /></svg>;

/** The page trail, at the left of the top bar on PCs. */
export function Trail({ nav }: { nav: SubNav }) {
  const ref = useRef<HTMLDivElement>(null);
  const { panelHidden } = useShell();
  // The panel beside it names the section, so the trail starts after it (the Lobby, and a hidden panel, keep it).
  const steps = nav.trail.length > 1 && !panelHidden ? nav.trail.slice(1) : nav.trail;

  // The trail gets up to TRAIL_SHARE of the bar (the search takes the
  // middle). Past that it drops its first steps (the panel still names the
  // section) until only the page is left, and only then shortens it.
  useIsoLayout(() => {
    const id = ref.current;
    const trail = id?.querySelector<HTMLElement>('.stb-id-trail ol');
    const bar = id?.parentElement;
    if (!id || !trail || !bar) return;
    const fit = () => {
      id.removeAttribute('data-drop');
      const pad = parseFloat(getComputedStyle(bar).paddingLeft) + parseFloat(getComputedStyle(bar).paddingRight);
      const search = bar.querySelector<HTMLElement>('.stb-search-wrap');
      // a centred search (wide windows) is out of the row: the trail may run up to it
      const room = search && getComputedStyle(search).position === 'absolute'
        ? search.getBoundingClientRect().left - id.getBoundingClientRect().left - 16
        : (bar.clientWidth - pad) * TRAIL_SHARE + 7; // + the trail's -7px left margin
      if (room <= 0) return;
      const count = trail.children.length;
      for (let drop = 0; drop <= count - 1; drop++) {
        if (drop) id.setAttribute('data-drop', String(drop));
        trail.style.width = 'max-content';
        const need = trail.offsetWidth;
        trail.style.width = '';
        // the search can squeeze the trail below its share: a name that is cut counts as no room too
        if (need <= room && ![...trail.querySelectorAll('a, span')].some(e => e.scrollWidth > e.clientWidth)) break;
      }
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(bar);
    document.fonts?.ready.then(fit).catch(() => {});
    return () => ro.disconnect();
  }, [nav, panelHidden]);

  return (
    <div ref={ref} className="stb-id">
      <nav className="stb-id-trail" aria-label="Breadcrumb">
        <ol>
          {steps.map((s, i) => {
            const last = i === steps.length - 1;
            return (
              <li key={i} className={last ? 'is-here' : undefined}>
                {i > 0 && <Sep />}
                {last
                  ? <span aria-current="page" title={s.name}>{s.name}</span>
                  : s.href ? <a href={withBase(s.href)} title={s.name}>{s.name}</a> : <span title={s.name}>{s.name}</span>}
              </li>
            );
          })}
        </ol>
      </nav>
    </div>
  );
}
