// @ts-nocheck -- coc__index.1.js from the old site, kept as it was so the page works and looks the same. Changes:
// listeners, timers, frames, observers and body appends go through BAG (../bag.ts), so all of them stop
// when the page goes; top-level functions are put on window, as the old classic script's were.
import type { Bag } from '../bag';

export default function wire(BAG: Bag) {
// Phones scroll the page itself (see "Phones scroll the whole page" in the
// CSS). While the sidebar, the More sheet or the search overlay is open the
// page must not scroll behind it: body.overflow:hidden alone doesn't stop
// that on iOS, so pin body in place (position:fixed at the current offset)
// and put the scroll position back when it closes. Same technique as
// hwr-js.js's stbLockScroll. Watches the classes those features already set.
(function(){
  var mq = window.matchMedia('(max-width: 970px)');
  var lockedY = null;
  var lastY = 0;       // last real scroll position, in case a lock's CSS already reset it
  BAG.on(window, 'scroll', function(){ if (lockedY === null) lastY = window.pageYOffset; }, { passive: true });
  function wantLock(){
    return document.body.classList.contains('sidebar-open') ||
           document.body.classList.contains('search-modal-open') ||
           document.documentElement.classList.contains('no-scroll');
  }
  function sync(){
    var want = mq.matches && wantLock();
    var b = document.body.style;
    if (want && lockedY === null) {
      // lastY first: it's from before the lock's own CSS could shift the page
      lockedY = lastY || window.pageYOffset || document.documentElement.scrollTop || 0;
      b.position = 'fixed'; b.top = (-lockedY) + 'px';
      b.left = '0'; b.right = '0'; b.width = '100%'; b.height = 'auto';
    } else if (!want && lockedY !== null) {
      var y = lockedY; lockedY = null;
      b.position = ''; b.top = ''; b.left = ''; b.right = ''; b.width = ''; b.height = '';
      window.scrollTo({ top: y, behavior: 'instant' });
    }
  }
  BAG.on(document, 'DOMContentLoaded', function(){
    var mo = BAG.observer(MutationObserver, sync);
    mo.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    // Tapping the secondary bar scrolls to the top (11layout.js scrolls
    // .coc-main, which no longer moves on phones -- scroll the page too).
    var bar = document.querySelector('.secondary-top-bar');
    if (bar) BAG.on(bar, 'click', function(){
      if (mq.matches) window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
})();
}
