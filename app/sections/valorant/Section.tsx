// A titled block of a Valorant page with Jett's line beside the title
// (section() and JETT in scripts/valorant-maps.py).
import { useLayoutEffect, useRef, type ReactNode } from 'react';
import { u } from './format';

export function JettSays({ children }: { children: ReactNode }) {
  return (
    <div className="cv-say">
      <img className="cv-face" src={u('/images/valorant/jett/face.webp')} alt="" width={44} height={44} loading="lazy" decoding="async" />
      <p><b>Jett</b>{children}</p>
    </div>
  );
}

/** The tray of maps or agents scrolls itself so the page's own tab is in view (Ascent sits far right). */
export function useTray(page: unknown) {
  const tray = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    // Again once the web fonts are in, since they change the tabs' widths.
    const centre = () => {
      const here = tray.current?.querySelector<HTMLElement>(':scope > [aria-current="page"]');
      if (!here) return;
      const width = here.parentElement!.clientWidth; // a tab that shows without scrolling leaves the row at its start
      here.parentElement!.scrollLeft = here.offsetLeft + here.offsetWidth < width ? 0 : here.offsetLeft - (width - here.offsetWidth) / 2;
    };
    centre();
    let on = true;
    document.fonts?.ready.then(() => on && centre());
    return () => { on = false; };
  }, [page]);
  return tray;
}

export function Section({ id, title, jett, last, children }: { id: string; title: string; jett?: ReactNode; last?: boolean; children: ReactNode }) {
  return (
    <section className={'ct-sec' + (last ? ' ct-sec--last' : '')} aria-labelledby={id}>
      <header className="ct-head">
        <h2 className="ct-title" id={id}>{title}</h2>
        {jett && <JettSays>{jett}</JettSays>}
      </header>
      {children}
    </section>
  );
}
