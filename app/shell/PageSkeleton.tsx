// Moving between two pages of one game (Adrian, Dec 24 2026: skeletons there, the cube screen only when a visit starts or
// the game changes). It lives at the end of the page area and covers it from the click until the page has come: a
// stand-in while the page is being downloaded, then the page's own skeleton while its lists and pictures load. A page
// that is ready within WAIT opens with no skeleton.
import { useLayoutEffect, useRef } from 'react';
import { useNavigation } from 'react-router';
import { normalizePage, stripBase } from './paths';
import { draw, whenSettled } from './skeleton';
import './skeleton.css';

const WAIT = 150; // ms from the click
const STAND_IN = '<i class="gk-s"><i class="gk-b"></i><i class="gk-b"></i></i><i class="gk-b"></i><div>' + '<i class="gk-b"></i>'.repeat(12) + '</div>';

/** The page of this game being opened right now, or null. */
export function useOpening(path: string): string | null {
  const { state, location } = useNavigation();
  const to = state === 'loading' ? normalizePage(stripBase(location.pathname)) : null;
  return to === normalizePage(path) ? null : to;
}

/** True for two addresses of one page that turns from one to the other by itself (the GTA lobbies, data-turns="/gta-5 /gta-4"): nothing covers that. */
const turns = (main: HTMLElement, from: string, to: string) => {
  const list = main.querySelector<HTMLElement>('[data-turns]')?.dataset.turns?.split(' ') ?? [];
  return [from, to].every(x => list.includes(normalizePage(x)));
};

export function PageSkeleton({ path }: { path: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const next = useOpening(path), opening = !!next;
  const clicked = useRef(0);
  const shown = useRef(path);

  useLayoutEffect(() => {
    const layer = ref.current!, main = layer.parentElement!;
    if (!opening) {
      if (shown.current === path) { layer.innerHTML = ''; delete main.dataset.sk; } // the click was called off
      return;
    }
    if (turns(main, path, next!)) return;
    clicked.current = performance.now();
    const t = window.setTimeout(() => {
      layer.classList.remove('is-out');
      const { left, width } = main.getBoundingClientRect();
      layer.innerHTML = `<div class="gk-next" style="left:${left}px;width:${main.clientWidth}px;padding-top:${getComputedStyle(main).paddingTop}">${STAND_IN}</div>`;
      layer.style.setProperty('--gk-w', width + 'px');
      main.dataset.sk = 'on';
    }, WAIT);
    return () => clearTimeout(t); // the stand-in stays until the page's own skeleton takes its place
  }, [opening]);

  useLayoutEffect(() => {
    if (opening || shown.current === path) return; // the page the visit started on: the cube screen covers that one
    const layer = ref.current!, main = layer.parentElement!, turned = turns(main, shown.current, path);
    shown.current = path;
    if (turned) return;
    const rest = clicked.current ? WAIT - (performance.now() - clicked.current) : WAIT;
    clicked.current = 0;
    if (rest > 0) layer.innerHTML = ''; // what an earlier page left
    main.dataset.sk = 'on';
    layer.classList.remove('is-out');

    // drawn again as the page's lists arrive, its boxes change size or it is scrolled
    let queued = 0, up = false;
    const paint = () => { queued = 0; if (up) draw(main, layer); };
    const again = () => { queued ||= window.setTimeout(paint, 100); };
    const mo = new MutationObserver(list => { if (list.some(m => !layer.contains(m.target))) again(); });
    mo.observe(main, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'class', 'style', 'open'] });
    const ON: [EventTarget, string][] = [[window, 'resize'], [document, 'scroll'], [main, 'load']];
    ON.forEach(([t, e]) => t.addEventListener(e, again, { capture: true, passive: true }));
    const show = () => { up = true; paint(); };
    // straight after the stand-in: before the next frame, but once the page's own sheets are switched on (GameLayout)
    const timer = rest > 0 ? window.setTimeout(show, rest) : 0, frame = rest > 0 ? 0 : requestAnimationFrame(show);

    let gone = 0;
    const stop = () => {
      up = false;
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      clearTimeout(queued);
      mo.disconnect();
      ON.forEach(([t, e]) => t.removeEventListener(e, again, { capture: true }));
    };
    const quit = whenSettled(main, () => {
      stop();
      main.dataset.sk = 'in';
      layer.classList.add('is-out');
      gone = window.setTimeout(() => { layer.innerHTML = ''; delete main.dataset.sk; }, 260);
    });
    return () => { stop(); quit(); clearTimeout(gone); };
  }, [path, opening]); // another click stops this one: its page is no longer wanted

  return <div ref={ref} className="gk-layer" aria-hidden="true" />;
}
