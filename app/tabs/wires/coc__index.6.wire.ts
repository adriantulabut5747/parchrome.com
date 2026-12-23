// @ts-nocheck -- coc__index.6.js from the old site, kept as it was so the page works and looks the same. Changes:
// listeners, timers, frames, observers and body appends go through BAG (../bag.ts), so all of them stop
// when the page goes; top-level functions are put on window, as the old classic script's were.
import type { Bag } from '../bag';

export default function wire(BAG: Bag) {
/* WAR CARD (v2, Oct 24 2026 -- Adrian: a still picture instead of the panning
   war map). Ascendere's war in one request every 2 minutes while the tab is
   visible: the Worker's type=warcard already did the CWL / regular war choice
   and trimmed the answer to what the card shows (cloudflare/coc-api/worker.js
   warCard). The clock steps once a minute; nothing else changes between loads.
   Styles: "WAR CARD" in this page's CSS. */
(function () {
  var box = document.getElementById('chWar');
  if (!box) return;
  var API = import.meta.env.DEV ? '/api/coc' : 'https://parchrome-coc.adriantulabut5747.workers.dev/api/coc'; // Cloudflare Worker: cloudflare/coc-api/worker.js
  // Ascendere by default; a visitor's "Show" pick (tracker search above) is
  // saved in localStorage "coc-phone-clan" and shown on every later visit.
  var KEY = 'coc-phone-clan';
  var TAG = '2GYPGPJP9';
  var NAME = 'Ascendere';
  try {
    var saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    // From storage: only a real tag may reach the request and the link.
    if (saved && /^[0289PYLQGRJCUV]{3,12}$/.test(saved.tag)) { TAG = saved.tag; NAME = String(saved.name || '').slice(0, 30) || NAME; }
  } catch (e) {}
  var link = box.closest('a');
  function setLink() {
    link.href = location.hostname.endsWith('github.io') ? '/coc/clan/?tag=' + TAG : '/coc/clan/' + TAG;
    link.setAttribute('data-clan-tag', TAG);
    link.setAttribute('aria-label', NAME + '’s war, live. Open the clan in the tracker');
  }
  setLink();
  var STAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4-4.7-4.4 6.4-.8z"/></svg>';
  var ARROW = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  // Badges only ever come from Supercell's asset host: nothing else reaches a src.
  function badge(url) { return /^https:\/\/api-assets\.clashofclans\.com\//.test(url || '') ? esc(url) : ''; }
  function thImg(th) {
    return th >= 4 && th <= 18
      ? '<img src="/icons/th' + th + 'icon.' + (th === 18 ? 'png' : 'webp') + '" alt="" decoding="async">'
      : '<i class="wc-th">TH' + (+th || '') + '</i>';
  }
  function top(kind, chip, red) {
    return '<span class="wc-top"><span class="wc-k">' + kind + '</span><span class="wc-chip' + (red ? ' is-red' : '') + '">' + chip + '</span>' +
      '<span class="wc-open">Open clan' + ARROW + '</span></span>';
  }
  function clan(c, cls, sub) {
    return '<span class="wc-clan ' + cls + '"><img src="' + badge(c.badge) + '" alt="" width="200" height="200" decoding="async">' +
      '<b>' + esc(c.name) + '</b><small>' + sub + '</small></span>';
  }
  // A side's #1 (the Worker's topPlayer): its best attacker, or before anyone
  // has attacked, the base on top of its map.
  function mvp(p, cls, label) {
    if (!p) return '<span></span>';
    return '<span class="wc-mvp ' + cls + '">' + thImg(p.th) + '<span><small>' + (label || (p.base ? 'Top base' : 'Top attacker')) + '</small>' +
      '<b>' + esc(p.name) + '</b></span>' + (p.base ? '' : '<em>' + (+p.stars || 0) + STAR + '</em>') + '</span>';
  }
  function clock(label, until) {
    return '<span class="wc-when">' + label + '</span><span class="wc-clock" data-until="' + (+until || 0) + '"></span>';
  }

  function warHtml(d) {
    var prep = d.state === 'preparation';
    var live = d.state === 'inWar';
    var lead = d.us.stars - d.them.stars || d.us.pct - d.them.pct;
    var mid = prep
      ? '<span class="wc-vs">VS</span>' + clock('Battle starts in', d.start)
      : '<span class="wc-score"><b>' + (+d.us.stars || 0) + '</b>' + STAR + '<b class="is-them">' + (+d.them.stars || 0) + '</b></span>' +
        (live ? clock('Ends in', d.end) : '<span class="wc-result' + (lead > 0 ? ' is-win' : '') + '">' + (lead > 0 ? 'Victory' : lead < 0 ? 'Defeat' : 'Draw') + '</span>');
    // CWL: the Worker's label is "CWL day N"; the chip says which day and which half.
    var cwl = /^CWL/.test(d.label || '');
    return top(cwl ? 'Clan War League' : 'Clan war', (cwl ? esc(d.label) + ' &middot; ' : '') + (prep ? 'Preparation day' : live ? 'Battle day' : 'War ended'), live) +
      '<span class="wc-face">' +
      clan(d.us, 'is-us', prep ? 'Your clan' : (+d.us.pct || 0) + '% destroyed') +
      '<span class="wc-mid">' + mid + '</span>' +
      clan(d.them, 'is-them', prep ? 'Opponent' : (+d.them.pct || 0) + '% destroyed') +
      '</span><span class="wc-mvps">' + mvp(d.us.top, 'is-us') + mvp(d.them.top, 'is-them') + '</span>';
  }
  // No war: the clan alone, its record in the clock's wells, its top member.
  // hidden = the Worker's "private": the clan's war log is private, so its war
  // (if any) can't be seen.
  function idleHtml(u, hidden) {
    return top('Clan', hidden ? 'Private war log' : 'No war right now', false) +
      '<span class="wc-face wc-face--solo">' +
      '<span class="wc-clan is-us"><img src="' + badge(u.badge) + '" alt="" width="200" height="200" decoding="async"></span>' +
      '<span class="wc-solo"><b>' + esc(u.name) + '</b><small>Level ' + (+u.level || 0) + ' &middot; ' + (+u.members || 0) + '/50 members</small>' +
      '<span class="wc-clock"><span class="wc-u"><b>' + (+u.wins || 0).toLocaleString('en-US') + '</b><small>Wars won</small></span>' +
      '<span class="wc-u"><b>' + (+u.streak || 0) + '</b><small>Win streak</small></span></span></span>' +
      '</span><span class="wc-mvps wc-mvps--solo">' + mvp(u.top && { name: u.top.name, th: u.top.th, base: true }, 'is-us', 'Top member') + '</span>';
  }
  function offHtml(maint) {
    return top('Parchrome tracker', maint ? 'Maintenance break' : 'Offline', false) +
      '<span class="wc-note">' + (maint ? 'Clash of Clans is on a maintenance break.' : 'Live war data is down right now.') +
      '<small>Tap to open the tracker</small></span>';
  }

  // Minutes only, in the raid clock's wells: hours | minutes.
  function tick() {
    box.querySelectorAll('[data-until]').forEach(function (el) {
      var m = Math.max(0, Math.ceil((+el.getAttribute('data-until') - Date.now()) / 60000));
      el.innerHTML = '<span class="wc-u"><b>' + pad(Math.floor(m / 60)) + '</b><small>Hours</small></span>' +
        '<span class="wc-u"><b>' + pad(m % 60) + '</b><small>Mins</small></span>';
    });
  }
  function paint(cls, html) {
    box.className = 'wc ' + cls;
    box.innerHTML = html;
    tick();
  }

  var loaded = false;
  // RoyaleAPI's proxy (behind the Worker) sometimes stalls: 8 s per try, one
  // retry, so a stuck call can't leave "Loading the war…" up for minutes.
  function ask(tag) {
    return fetch(API + '?type=warcard&tag=' + tag, { signal: AbortSignal.timeout(8000) })
      .then(function (r) { return r.ok ? r.json() : Promise.reject(r.status); });
  }
  function show(d) {
    paint(d.state === 'notInWar' ? 'is-idle' : 'is-war', d.state === 'notInWar' ? idleHtml(d.us, d.private) : warHtml(d));
  }
  // The last good card is kept on this device ("coc-phone-war"). Until the
  // live one arrives (or if it never does: proxy outage), the phone shows
  // that, with its age in the chip; with nothing saved, STILL below.
  var SAVED = 'coc-phone-war';
  function showSaved(tag) {
    var s = null;
    try { s = JSON.parse(localStorage.getItem(SAVED) || 'null'); } catch (e) {}
    // Only this clan's card, and only up to 2 days old (a war lasts ~2).
    if (!s || s.tag !== tag || !s.d || !s.d.us || Date.now() - s.at > 172800000) return false;
    show(s.d);
    chipText('Updated ' + (function (m) { return m < 60 ? m + 'm' : Math.round(m / 60) + 'h'; })(Math.round((Date.now() - s.at) / 60000)) + ' ago');
    return true;
  }
  function chipText(t) {
    var chip = box.querySelector('.wc-chip');
    if (chip) { chip.className = 'wc-chip'; chip.textContent = t; }
  }
  // The phone's resting picture: Ascendere's real clan card (snapshot Oct 25
  // 2026, the "no war" layout). Never a war score: a frozen one would lie.
  var STILL = {
    name: 'ASCENDERE', badge: 'https://api-assets.clashofclans.com/badges/200/hoeu9IEsBCOUOoPkJ6jquo0mG3J8ls4l7zA1wt0AjEA.png',
    level: 17, members: 46, wins: 203, streak: 38, top: { name: 'Wild_Parkour', th: 18 }
  };
  function load() {
    var tag = TAG;
    ask(tag)
      .catch(function () { return ask(tag); })
      .then(function (d) {
        if (tag !== TAG) return; // a newer pick came in while this one loaded
        show(d);
        loaded = true;
        fails = 0;
        try { localStorage.setItem(SAVED, JSON.stringify({ tag: tag, at: Date.now(), d: d })); } catch (e) {}
      })
      // A failed load leaves whatever the phone shows (a maintenance break
      // says so in its chip); only a fresh "Show" pick (its "Loading" screen)
      // with nothing saved falls to the Offline / maintenance screen.
      .catch(function (err) {
        if (tag !== TAG || loaded) return;
        if (box.classList.contains('is-loading') && !showSaved(tag)) paint('is-off', offHtml(err === 503));
        else if (err === 503) chipText('Maintenance break');
        // Keep at it until the live card is in: 5 s, 10 s, 20 s, then every 30 s.
        clearTimeout(again);
        again = BAG.timeout(function () { if (tag === TAG && !loaded) load(); }, Math.min(30000, 5000 * Math.pow(2, fails++)));
      });
  }
  var again, fails = 0;
  if (!showSaved(TAG)) { paint('is-idle', idleHtml(STILL)); chipText('Featured clan'); }
  load();
  window.cocWarCard = {
    tag: function () { return TAG; },
    show: function (tag, name) {
      if (!/^[0289PYLQGRJCUV]{3,12}$/.test(tag)) return;
      TAG = tag;
      NAME = String(name || '').slice(0, 30) || '#' + tag;
      try { localStorage.setItem(KEY, JSON.stringify({ tag: TAG, name: NAME })); } catch (e) {}
      setLink();
      loaded = false;
      fails = 0;
      paint('is-loading', '<span class="wc-load">Loading the war&hellip;</span>');
      load();
    }
  };
  BAG.interval(tick, 30000);
  BAG.interval(function () { if (!document.hidden) load(); }, 120000);
})();
}
