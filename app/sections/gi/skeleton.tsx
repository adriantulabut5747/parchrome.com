// The loading skeleton (ported from genshin-skeleton.js): every Genshin page but the Lobby opens with
// <body class="gk">, which hides the content (genshin.css "SKELETON"), and this draws its skeleton over
// it, read off the page's real layout: a bar per line of text, a block per picture, button or chip, a
// faint panel per box, one shine sweeping across them all. Lists still waiting for their data show
// blank cards (data-gk) while they wait. The page shows once it has settled: nothing being read, fonts
// in, the pictures on screen drawn (7 s at most). A page opened from another Genshin page only shows
// the skeleton when it still has data to read. ?skeleton in the address keeps it up, for checking.
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { draw } from '~/shell/skeleton';
import { loading } from './core';

const CAP = 7000; // ms: show whatever has come by then
let firstLoad = true;
/** The Genshin layout calls this once it's up: from then on a page is opened from another one. */
export const pageShown = () => void (firstLoad = false);

/** The page's <main>, with the loading layer over it until the page has drawn. */
export function GiMain({ className = 'gi', style, children }: { className?: string; style?: React.CSSProperties; children?: ReactNode }) {
  const layerRef = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(true);
  useLayoutEffect(() => {
    const body = document.body;
    const root = layerRef.current?.parentElement;
    const first = firstLoad && body.classList.contains('gk');
    firstLoad = false;
    if (!root || (!first && loading().pending <= 0)) {
      body.classList.remove('gk');
      setOn(false);
      const id = window.setTimeout(() => document.dispatchEvent(new CustomEvent('gk:ready')));
      return () => clearTimeout(id);
    }
    body.classList.remove('gk-in');
    body.classList.add('gk');
    const layer = layerRef.current!;
    const hold = /[?&]skeleton(=|&|$)/.test(location.search);
    const t0 = first ? 0 : performance.now();
    let done = false;
    let fonts = !document.fonts;
    document.fonts?.ready.then(() => (fonts = true), () => (fonts = true));
    let queued = 0;
    const paint = () => { if (!done) draw(root, layer); };
    const schedule = () => { if (!queued && !done) queued = window.setTimeout(() => ((queued = 0), paint()), 30); };
    const mo = new MutationObserver(list => { if (list.some(m => m.target !== layer && !layer.contains(m.target))) schedule(); });
    mo.observe(root, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['hidden', 'class', 'style', 'open'] });
    const ro = new ResizeObserver(() => paint());
    ro.observe(root);
    const EVENTS: [EventTarget, string][] = [[window, 'resize'], [document, 'scroll'], [root, 'load'], [root, 'animationend'], [root, 'transitionend']];
    EVENTS.forEach(([t, e]) => t.addEventListener(e, schedule, { capture: true, passive: true }));
    document.fonts?.addEventListener?.('loadingdone', schedule);
    paint();
    const picturesIn = () => {
      const vh = window.innerHeight;
      for (const img of root.getElementsByTagName('img')) {
        if (img.complete || img.closest('[data-gk]')) continue;
        const r = img.getBoundingClientRect();
        if (r.width && r.bottom > 0 && r.top < vh) return false;
      }
      return true;
    };
    let out = 0;
    const stop = () => {
      done = true;
      mo.disconnect();
      ro.disconnect();
      clearTimeout(queued);
      EVENTS.forEach(([t, e]) => t.removeEventListener(e, schedule, { capture: true }));
      document.fonts?.removeEventListener?.('loadingdone', schedule);
    };
    const reveal = () => {
      if (done) return;
      stop();
      document.dispatchEvent(new CustomEvent('gk:ready'));
      document.documentElement.classList.add('loaded');
      body.classList.remove('gk');
      body.classList.add('gk-in');
      layer.classList.add('is-out');
      out = window.setTimeout(() => {
        setOn(false);
        body.classList.remove('gk-in');
      }, 450);
    };
    let quietAt = 0;
    let timer = 0;
    const check = () => {
      if (done) return;
      const t = performance.now() - t0;
      if (!hold && t > CAP) return reveal();
      const { pending, lastBusy } = loading();
      if (fonts && pending <= 0 && performance.now() - lastBusy > 150) {
        if (!quietAt) quietAt = t;
        if (picturesIn() || t - quietAt > 1200) {
          if (hold) return void document.dispatchEvent(new CustomEvent('gk:ready'));
          return reveal();
        }
      } else quietAt = 0;
      timer = window.setTimeout(check, 60);
    };
    check();
    return () => {
      stop();
      clearTimeout(timer);
      clearTimeout(out);
      body.classList.remove('gk', 'gk-in');
    };
  }, []);
  return (
    <main className={className} style={style}>
      {on && <div ref={layerRef} className="gk-layer" aria-hidden="true" />}
      {children}
    </main>
  );
}
