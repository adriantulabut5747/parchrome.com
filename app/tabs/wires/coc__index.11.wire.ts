// @ts-nocheck -- coc__index.11.js from the old site, kept as it was so the page works and looks the same. Changes:
// listeners, timers, frames, observers and body appends go through BAG (../bag.ts), so all of them stop
// when the page goes; top-level functions are put on window, as the old classic script's were.
import type { Bag } from '../bag';

export default function wire(BAG: Bag) {
// Full path of a link or address, e.g. "/coc/town-hall-18/layouts" -- the last
// part alone ("layouts") is the same for every Town Hall. "x.html", "x" and
// "x/index.html" count as the same page.
function cocPagePath(u) {
  var p = new URL(String(u || ''), location.origin + '/').pathname.toLowerCase();
  return p.replace(/\.html$/, '').replace(/\/index$/, '/').replace(/(.)\/$/, '$1');
}

// Secondary top bar (desktop): dsn-chip Town Hall row + stb-hub-link row,
// both built from coc-nav-data.json. No dropdown any more -- each TH chip
// links straight to that TH's layouts page (layoutHref).
(function initCocSecondaryTopBar(){
  var dsnScroll = document.getElementById('dsnCategoriesScroll');
  var hubScroll = document.getElementById('stbHubNavScroll');
  if (!dsnScroll && !hubScroll) return;

  function normalize(url){
    return cocPagePath(url);
  }
  var currentPage = normalize(window.location.pathname) || '/coc/';

  fetch('/coc-nav-data.json')
    .then(function(res){ return res.json(); })
    .then(function(data){
      // dsn-chip: TH18 -> TH8. Active when the current page is either that
      // TH's layouts or army page (activeOn covers both).
      if (dsnScroll && Array.isArray(data.townhalls)) {
        dsnScroll.innerHTML = data.townhalls.map(function(th){
          var isActive = (th.activeOn || []).map(normalize).indexOf(currentPage) !== -1;
          return '<a href="' + th.layoutHref + '" class="dsn-chip' + (isActive ? ' active' : '') + '">' +
            '<img src="' + th.layoutIcon + '" alt="" class="dsn-chip-icon">' +
            '<span>' + th.label + '</span></a>';
        }).join('');
      }

      // stb-hub-link: Lobby / Layouts / Armies / Tools, from primaryNav.
      // Active when that item's own href matches the current page --
      // on /coc/ that's Lobby. Nav pictures (Oct 2026): primaryNav's icons
      // (Lobby tower, TH18 Town Hall / barracks, Tools anvil), grey at rest,
      // colour when active (.coc-nav-pic, coc-hub-menus.css) -- the same as
      // th-layouts.js builds on every other CoC page.
      if (hubScroll && data.primaryNav) {
        var order = ['home', 'layouts', 'armies', 'guides'];
        hubScroll.innerHTML = order.map(function(key){
          var item = data.primaryNav[key];
          if (!item) return '';
          var isActive = normalize(item.href) === currentPage;
          return '<a href="' + item.href + '" class="stb-hub-link' + (isActive ? ' active' : '') + '">' +
            '<img class="coc-nav-pic hub-pic" src="' + item.icon + '" alt="" aria-hidden="true">' +
            '<span>' + item.label + '</span></a>';
        }).join('');
      }
    })
    .catch(function(err){ console.error('COC secondary top bar nav failed to load:', err); });
})();
  Object.assign(window, { cocPagePath });
}
