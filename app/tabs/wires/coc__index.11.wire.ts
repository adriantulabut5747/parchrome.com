// @ts-nocheck -- coc__index.11.js from the old site, kept as it was so the page works and looks the same. Changes:
// listeners, timers, frames, observers and body appends go through BAG (../bag.ts), so all of them stop
// when the page goes; top-level functions are put on window, as the old classic script's were.
import type { Bag } from '../bag';

export default function wire(BAG: Bag) {
function bnLockScroll(){
  document.documentElement.classList.add('no-scroll');
  var cocMain = document.querySelector('.coc-main');
  if(cocMain) cocMain.style.overflow = 'hidden';
}
function bnUnlockScroll(){
  document.documentElement.classList.remove('no-scroll');
  var cocMain = document.querySelector('.coc-main');
  if(cocMain) cocMain.style.overflow = '';
  if(window.bnResyncAfterModal) window.bnResyncAfterModal();
}
// Tracks whether we've pushed a throwaway history entry for the open sheet,
// same pattern as the search modal — lets the phone's back button/gesture
// close the sheet instead of navigating off the page.
let moreMenuHistoryState = false;

function openMoreMenu(){
  var overlay = document.getElementById('moreOverlay');
  var wrap = document.getElementById('bnMoreWrap');
  overlay.classList.add('open');
  if(wrap) wrap.classList.add('open');
  bnLockScroll();

  if(!moreMenuHistoryState){
    history.pushState({ moreMenuModal: true }, '');
    moreMenuHistoryState = true;
  }
}
function toggleMoreMenu(){
  var overlay = document.getElementById('moreOverlay');
  var isOpen = overlay.classList.contains('open');
  if(isOpen){
    closeMoreMenu();
  } else {
    openMoreMenu();
  }
}
// `fromPopstate` is true when triggered by the back button/gesture itself —
// in that case the browser is already consuming the history entry, so we
// must NOT call history.back() again (that would navigate off the page).
function closeMoreMenu(e, fromPopstate){
  document.getElementById('moreOverlay').classList.remove('open');
  var wrap = document.getElementById('bnMoreWrap');
  if(wrap) wrap.classList.remove('open');
  bnUnlockScroll();

  if(moreMenuHistoryState){
    moreMenuHistoryState = false;
    if(!fromPopstate){
      history.back(); // cleans up the throwaway history entry pushed by openMoreMenu()
    }
  }
}
BAG.on(document.getElementById('moreOverlay'), 'touchmove', function(e){
  if(!e.target.closest('.more-sheet')) e.preventDefault();
}, {passive:false});

// Mobile back button / gesture support: closes the sheet instead of
// leaving the page, if it happens to be open when back fires.
BAG.on(window, 'popstate', () => {
  var overlay = document.getElementById('moreOverlay');
  if(overlay && overlay.classList.contains('open')){
    closeMoreMenu(null, true);
  }
});


// DRAG-TO-CLOSE: dragging the handle down past ~28% of the sheet's
// height (or a fast flick) closes the sheet; otherwise it snaps back.
(function initMoreSheetDrag(){
  const sheet = document.querySelector('.more-sheet');
  const handle = document.querySelector('.more-sheet-handle');
  const overlay = document.getElementById('moreOverlay');
  if(!sheet || !handle || !overlay) return;

  let dragging = false;
  let startY = 0;
  let dragY = 0;
  let sheetHeight = 0;
  let lastY = 0;
  let lastT = 0;
  let velocity = 0;

  function onPointerDown(e){
    dragging = true;
    startY = e.clientY;
    lastY = startY;
    lastT = Date.now();
    velocity = 0;
    sheetHeight = sheet.getBoundingClientRect().height || 1;
    sheet.classList.add('dragging');
    if(handle.setPointerCapture) handle.setPointerCapture(e.pointerId);
  }

  function onPointerMove(e){
    if(!dragging) return;
    const now = Date.now();
    const dt = now - lastT;
    if(dt > 0) velocity = (e.clientY - lastY) / dt; // px per ms
    lastY = e.clientY;
    lastT = now;

    dragY = Math.max(0, e.clientY - startY);
    sheet.style.transform = `translateY(${dragY}px)`;
    overlay.style.opacity = String(1 - Math.min(dragY / sheetHeight, 1) * 0.9);
  }

  function onPointerUp(){
    if(!dragging) return;
    dragging = false;
    sheet.classList.remove('dragging');

    const pastThreshold = dragY > sheetHeight * 0.28;
    const fastFlick = velocity > 0.6; // flicked down quickly
    overlay.style.opacity = '';

    if(pastThreshold || fastFlick){
      closeMoreMenu();
      BAG.raf(() => { sheet.style.transform = ''; });
    } else {
      sheet.style.transform = '';
    }
    dragY = 0;
  }

  BAG.on(handle, 'pointerdown', onPointerDown);
  BAG.on(handle, 'pointermove', onPointerMove);
  BAG.on(handle, 'pointerup', onPointerUp);
  BAG.on(handle, 'pointercancel', onPointerUp);
})();

BAG.on(document, 'keydown', function(e){
  if(e.key === 'Escape') closeMoreMenu();
});

// Full path of a link or address, e.g. "/coc/town-hall-18/layouts" -- the last
// part alone ("layouts") is the same for every Town Hall. "x.html", "x" and
// "x/index.html" count as the same page.
function cocPagePath(u) {
  var p = new URL(String(u || ''), location.origin + '/').pathname.toLowerCase();
  return p.replace(/\.html$/, '').replace(/\/index$/, '/').replace(/(.)\/$/, '$1');
}

// Highlight the active bottom-nav / mobile "More" sheet item based on current page
(function highlightActiveNavItems(){
  function baseName(filename){
    return (filename || '').replace(/(\D)\d+\.html$/i, '$1.html');
  }
  var page = cocPagePath(window.location.pathname);
  document.querySelectorAll('.bn-item').forEach(function(el){
    var href = cocPagePath(el.getAttribute('href'));
    el.classList.toggle('active', href === page);
  });
  document.querySelectorAll('.th-mini, .more-row').forEach(function(el){
    var href = cocPagePath(el.getAttribute('href'));
    el.classList.toggle('active', href === page);
  });
})();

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
  Object.assign(window, { bnLockScroll, bnUnlockScroll, openMoreMenu, toggleMoreMenu, closeMoreMenu, cocPagePath });
}
