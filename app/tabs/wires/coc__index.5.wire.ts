// @ts-nocheck -- coc__index.5.js from the old site, kept as it was so the page works and looks the same. Changes:
// listeners, timers, frames, observers and body appends go through BAG (../bag.ts), so all of them stop
// when the page goes; top-level functions are put on window, as the old classic script's were.
import type { Bag } from '../bag';

export default function wire(BAG: Bag) {
/* Tracker search on the CoC home (Oct 2026). Shows results inside the phone
   mockup; each result opens the full tracker (/coc/player/<TAG> or
   /coc/clan/<TAG>). Nothing is fetched until someone presses Scout -- page
   load costs no API calls. Same API, tag rules and wording as coc-tracker.js;
   keep the two in step if either changes. */
(function () {
  var form = document.getElementById('clTrack');
  var screen = document.getElementById('clPhoneScreen');
  if (!form || !screen) return;

  var ON_PAGES = location.hostname.endsWith('github.io');
  var API = import.meta.env.DEV ? '/api/coc' : 'https://parchrome-coc.adriantulabut5747.workers.dev/api/coc'; // Cloudflare Worker: cloudflare/coc-api/worker.js
  var input = document.getElementById('clTrackInput');
  var hint = document.getElementById('clTrackHint');
  // Each mode has its own help line + example; clan's is the one in the markup.
  var HINT = {
    clan: hint.innerHTML,
    player: '<span>The tag sits under the name on the player</span> <button type="button" class="cl-track-try" data-mode="player" data-try="LL9PUCG8V">Try #LL9PUCG8V</button>'
  };
  var go = form.querySelector('.cl-track-go');
  var modes = [].slice.call(form.querySelectorAll('.cl-track-modes [role=radio]'));
  var panel = document.getElementById('clPhoneResults');
  var list = document.getElementById('clPhoneList');
  var title = document.getElementById('clPhoneTitle');
  var mode = 'clan';
  var ARROW = '<svg class="cl-result-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';

  // "#abc o" -> "ABC0"; null if it isn't a real tag (0289PYLQGRJCUV only).
  function cleanTag(raw) {
    var t = String(raw || '').toUpperCase().replace(/O/g, '0').replace(/[^0-9A-Z]/g, '');
    return /^[0289PYLQGRJCUV]{3,12}$/.test(t) ? t : null;
  }
  function playerHref(tag) { return ON_PAGES ? '/coc/player/?tag=' + tag : '/coc/player/' + tag; }
  function clanHref(tag) { return ON_PAGES ? '/coc/clan/?tag=' + tag : '/coc/clan/' + tag; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function num(n) { return (n || 0).toLocaleString('en-US'); }
  function api(query) {
    return fetch(API + '?' + query).then(function (res) {
      return res.json().then(function (body) {
        if (!res.ok) throw new Error(['notFound', 'maintenance', 'private'].indexOf(body.error) !== -1 ? body.error : res.status === 503 ? 'offline' : 'other');
        return body;
      });
    });
  }
  var ERR = {
    notFoundPlayer: 'No player has this tag. Copy it from the in-game profile and try again.',
    notFoundClan: 'No clan has this tag. Copy it from the clan&rsquo;s in-game profile and try again.',
    maintenance: 'Clash of Clans is in maintenance, so its data is unavailable. Try again when the game is back.',
    offline: 'Live Clash data is offline right now. Try again in a little while.',
    other: 'This couldn&rsquo;t be loaded. Check your connection and try again.'
  };


  function setMode(m) {
    mode = m;
    modes.forEach(function (b) {
      var on = b.dataset.mode === m;
      b.setAttribute('aria-checked', on);
      b.tabIndex = on ? 0 : -1;
    });
    form.classList.toggle('is-clan', m === 'clan');
    var label = m === 'clan' ? 'Clan name or #tag' : 'Player tag';
    input.placeholder = label;
    input.setAttribute('aria-label', label);
    input.setAttribute('autocapitalize', m === 'clan' ? 'none' : 'characters');
    say(null);
  }
  modes.forEach(function (b, i) {
    BAG.on(b, 'click', function () { setMode(b.dataset.mode); input.focus(); });
    BAG.on(b, 'keydown', function (e) {
      var step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
      if (!step) return;
      e.preventDefault();
      var next = modes[(i + step + modes.length) % modes.length];
      setMode(next.dataset.mode);
      next.focus();
    });
  });

  // Hint line under the bar: the default help, or an error in its place.
  function say(errorHtml) {
    hint.classList.toggle('is-error', !!errorHtml);
    hint.innerHTML = errorHtml || HINT[mode];
    if (errorHtml) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
    wireTry();
  }
  function wireTry() {
    var t = hint.querySelector('.cl-track-try');
    if (t) BAG.on(t, 'click', function () {
      setMode(t.dataset.mode);
      input.value = t.dataset.try;
      form.requestSubmit ? form.requestSubmit() : form.dispatchEvent(new Event('submit', { cancelable: true }));
    });
  }
  wireTry();
  BAG.on(input, 'input', function () { if (hint.classList.contains('is-error')) say(null); });

  function open(heading, html) {
    title.textContent = heading;
    list.innerHTML = html;
    list.scrollTop = 0;
    panel.hidden = false;
    screen.classList.add('is-results');
  }
  function busy(on) {
    go.setAttribute('aria-busy', on ? 'true' : 'false');
  }
  BAG.on(document.getElementById('clPhoneBack'), 'click', function () {
    panel.hidden = true;
    screen.classList.remove('is-results');
    input.focus();
  });

  function thIcon(th) { return th >= 8 && th <= 18 ? '/icons/th' + th + 'icon.' + (th === 18 ? 'png' : 'webp') : ''; }
  function playerRow(p) {
    var th = p.townHallLevel;
    var icon = thIcon(th);
    var league = p.leagueTier || p.league;
    return '<li><a class="cl-result" href="' + playerHref(p.tag.slice(1)) + '">' +
      (icon ? '<img src="' + icon + '" alt="Town Hall ' + th + '">' : '<span class="cl-result-th">TH' + th + '</span>') +
      '<span class="cl-result-main"><b>' + esc(p.name) + '</b><span>#' + p.tag.slice(1) +
      (p.clan ? ' &middot; ' + esc(p.clan.name) : ' &middot; Not in a clan') + '</span></span>' +
      '<span class="cl-result-meta"><b>' + num(p.trophies) + '</b><span>' + (league ? esc(league.name) : 'Trophies') + '</span></span>' +
      ARROW + '</a></li>';
  }
  // A clan row (Oct 24 2026 redesign): badge, name, "#TAG · place · 47/50",
  // then two keys: Tracker (its page) and Show (puts its war on the phone,
  // remembered on this device -- the WAR CARD script's window.cocWarCard).
  var PHONE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6.5" width="18" height="11" rx="2"/><path d="M17.5 10.5v3"/></svg>';
  var OPEN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  function clanRow(c) {
    var tag = c.tag.slice(1);
    var on = window.cocWarCard && window.cocWarCard.tag() === tag;
    var badge = /^https:\/\/api-assets\.clashofclans\.com\//.test(c.badgeUrls.small) ? c.badgeUrls.small : '';
    return '<li class="cl-result cl-result--clan">' +
      '<img src="' + esc(badge) + '" alt="" loading="lazy">' +
      '<span class="cl-result-main"><b>' + esc(c.name) + '</b><span>#' + tag +
      (c.location ? ' &middot; ' + esc(c.location.name) : '') + ' &middot; ' + (+c.members || 0) + '/50</span></span>' +
      '<span class="cl-result-keys">' +
      '<a class="cl-rkey" href="' + clanHref(tag) + '" aria-label="Open ' + esc(c.name) + ' in the tracker">Tracker' + OPEN + '</a>' +
      '<button type="button" class="cl-rkey cl-rkey--show" data-show="' + tag + '" data-name="' + esc(c.name) + '" aria-pressed="' + !!on + '">' +
      PHONE + '<span>' + (on ? 'Showing' : 'Show') + '</span></button>' +
      '</span></li>';
  }
  // Show: the war card switches to this clan and the results close on it.
  BAG.on(list, 'click', function (e) {
    var b = e.target.closest('.cl-rkey--show');
    if (!b || !window.cocWarCard) return;
    window.cocWarCard.show(b.dataset.show, b.dataset.name);
    panel.hidden = true;
    screen.classList.remove('is-results');
    if (window.matchMedia('(max-width: 1340px)').matches) screen.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  });
  function note(text) { return '<li class="cl-phone-note">' + text + '</li>'; }

  BAG.on(form, 'submit', function (e) {
    e.preventDefault();
    var raw = input.value.trim();
    if (!raw) return say(mode === 'clan' ? 'Type a clan name, or its tag starting with #.' : 'Type a player tag first. It starts with # and sits under the name on the in-game profile.');

    if (mode === 'player') {
      var tag = cleanTag(raw);
      if (!tag) return say('That isn&rsquo;t a player tag. Tags only use the characters 0 2 8 9 P Y L Q G R J C U V.');
      return run('Player #' + tag, api('type=player&tag=' + tag).then(function (p) { return playerRow(p); }), 'notFoundPlayer');
    }
    var looksTag = raw.charAt(0) === '#';
    if (looksTag) {
      var ctag = cleanTag(raw);
      if (!ctag) return say('That isn&rsquo;t a clan tag. Tags only use the characters 0 2 8 9 P Y L Q G R J C U V.');
      return run('Clan #' + ctag, api('type=clan&tag=' + ctag).then(function (c) { return clanRow(c); }), 'notFoundClan');
    }
    if (raw.length < 3) return say('Type at least 3 letters of the clan name, or its tag starting with #.');
    run('Clans named “' + raw + '”', api('type=clansearch&name=' + encodeURIComponent(raw)).then(function (body) {
      var items = body.items || [];
      return items.length ? items.map(clanRow).join('') : note('No clans found with that name. Try the clan&rsquo;s tag instead.');
    }), 'notFoundClan');
  });

  function run(heading, promise, notFoundKey) {
    say(null);
    busy(true);
    open(heading, note('Searching&hellip;'));
    // Stacked layout: the phone sits under the console, so scroll its results into view.
    if (window.matchMedia('(max-width: 1340px)').matches) screen.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    promise.then(function (html) {
      open(heading, html);
    }).catch(function (err) {
      var key = err.message === 'notFound' ? notFoundKey : ERR[err.message] ? err.message : 'other';
      open(heading, note(ERR[key]));
    }).then(function () { busy(false); });
  }

})();
}
