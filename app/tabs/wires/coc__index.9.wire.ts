// @ts-nocheck -- coc__index.9.js from the old site, kept as it was so the page works and looks the same. Changes:
// listeners, timers, frames, observers and body appends go through BAG (../bag.ts), so all of them stop
// when the page goes; top-level functions are put on window, as the old classic script's were.
import type { Bag } from '../bag';

export default function wire(BAG: Bag) {
// Sidebar logic (normalizePage, buildSidebarFromJSON, toggleSidebar,
// toggleTripleA, handleDesktopSidebar, etc.), top-bar scrollToTop,
// help popup toggle, and the top-bar search modal now all live in 11layout.js.


// PAGE LOADER — wait for ALL assets (images, fonts, etc.)
BAG.on(window, 'load', () => {
  document.documentElement.classList.add("loaded"); // reveals body
  // The loading screen is the layout's own now (~/shell/PageLoader): it fades itself, and removing it here
  // would pull a node out from under React.
});
}
