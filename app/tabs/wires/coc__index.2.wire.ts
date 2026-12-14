// @ts-nocheck -- coc__index.2.js from the old site, kept as it was so the page works and looks the same. Changes:
// listeners, timers, frames, observers and body appends go through BAG (../bag.ts), so all of them stop
// when the page goes; top-level functions are put on window, as the old classic script's were.
import type { Bag } from '../bag';

export default function wire(BAG: Bag) {
/* King fade-in (Oct 2026): the art brightens from near-black once, when the
   image has actually loaded (so a slow connection never fades in an empty
   box). .is-lit starts the CSS animation; skipped for reduced motion. */
(function () {
  var img = document.querySelector('img.hero-video'); // was the script's previous sibling
  if (!img) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  function lit() { img.classList.add('is-lit'); }
  if (img.complete && img.naturalWidth) lit();
  else BAG.on(img, 'load', lit, { once: true });
})();
}
