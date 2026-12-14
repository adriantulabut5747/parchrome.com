// @ts-nocheck -- index.0.js from the old site, kept as it was so the page works and looks the same. Changes:
// app/legacy/fixes/index.patch.json applied; listeners, timers, frames, observers and body appends go through BAG (../bag.ts), so all of them stop
// when the page goes; top-level functions are put on window, as the old classic script's were.
import type { Bag } from '../bag';

export default function wire(BAG: Bag) {
/* ============================================================
   HOME PAGE SCRIPT (Oct 2026 rebuild). Needs 11layout.js first
   (loadSidebarData). Parts, in order: loader, helpers, hero parallax,
   hero search, dock numbers, featured topics,
   game guides grid, about entrance, feedback form.
   Firebase loads after this file.
   ============================================================ */
(function () {
  'use strict';

  // ---------- PAGE LOADER: hides once the frame is ready (sidebar.json + fonts),
  // not on window "load" (that waits for every image, the hero GIF included).
  // 2s cap so a slow file can never keep it up. Same rule as thz-script.js.
  (function () {
    let done = false;
    function hide() {
      if (done) return;
      done = true;
      document.documentElement.classList.add('loaded');
      // The loading screen is the layout's own now (~/shell/PageLoader): it fades itself, and removing it here
      // would pull a node out from under React.
    }
    Promise.all([loadSidebarData(), document.fonts && document.fonts.ready]).then(hide, hide);
    BAG.timeout(hide, 2000);
    BAG.on(window, 'load', hide);
  })();

  // ---------- HELPERS ----------
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function img(src, cls, w, h) {
    const i = el('img', cls);
    i.src = src;
    i.alt = '';
    if (w) { i.width = w; i.height = h; }
    i.loading = 'lazy';
    i.decoding = 'async';
    return i;
  }

  // One request per JSON file, shared by everything on the page.
  const jsonCache = {};
  function getJSON(url) {
    if (!jsonCache[url]) {
      jsonCache[url] = fetch(url).then(r => {
        if (!r.ok) throw new Error(url + ' ' + r.status);
        return r.json();
      });
    }
    return jsonCache[url];
  }

  // ---------- HERO PARALLAX: the GIF drifts at 25% of scroll speed.
  // Desktop scrolls .coc-main, phones scroll the window, so listen to both.
  (function () {
    if (reduceMotion) return;
    const scrollEl = document.querySelector('.coc-main');
    const heroImg = document.querySelector('.hero-video');
    const hero = document.getElementById('heroSection');
    if (!scrollEl || !heroImg || !hero) return;
    let ticking = false;
    function update() {
      ticking = false;
      if (hero.getBoundingClientRect().bottom < 0) return;
      const offset = scrollEl.scrollTop || window.scrollY || document.documentElement.scrollTop || 0;
      heroImg.style.transform = 'translateY(' + offset * 0.25 + 'px)';
    }
    function onScroll() {
      if (!ticking) { ticking = true; BAG.raf(update); }
    }
    BAG.on(scrollEl, 'scroll', onScroll, { passive: true });
    BAG.on(window, 'scroll', onScroll, { passive: true });
  })();

  // ---------- HERO SEARCH BAR: a shortcut to the top bar's search overlay
  // (openSearch in 11layout.js). Clicking anywhere on the bar opens it; the
  // field itself is read-only and only shows example searches typed out.
  (function () {
    const wrap = document.getElementById('heroSearchbarWrap');
    const input = document.getElementById('heroSearchInput');
    if (!wrap || !input) return;
    BAG.on(wrap, 'click', () => { if (typeof openSearch === 'function') openSearch(); });

    // Rotating placeholder: example searches typed out every few seconds.
    const examples = [
      'Search games, guides, tools...',
      'TH18 base layouts',
      'Vanilla resource packs',
      'Genshin Impact banners',
      'CODM loadouts',
      'TH18 armies',
      'Valorant crosshairs'
    ];
    let exampleIndex = 0;
    let typer = null;
    function type(text, done) {
      let i = 0;
      clearInterval(typer);
      typer = BAG.interval(() => {
        input.placeholder = text.slice(0, ++i);
        if (i >= text.length) { clearInterval(typer); done(); }
      }, 35);
    }
    function erase(done) {
      let i = input.placeholder.length;
      clearInterval(typer);
      typer = BAG.interval(() => {
        input.placeholder = input.placeholder.slice(0, --i);
        if (i <= 0) { clearInterval(typer); done(); }
      }, 20);
    }
    function rotate() {
      erase(() => {
        exampleIndex = (exampleIndex + 1) % examples.length;
        type(examples[exampleIndex], () => BAG.timeout(rotate, 4000));
      });
    }
    if (!reduceMotion) BAG.timeout(rotate, 4000);
  })();

  // ---------- EMBERS: random specks for the smoke section (see .hm-ember).
  (function () {
    const box = document.getElementById('hmEmbers');
    if (!box) return;
    const n = window.innerWidth < 970 ? 10 : 18;
    const rnd = (a, b) => a + Math.random() * (b - a);
    for (let i = 0; i < n; i++) {
      const e = document.createElement('span');
      e.className = 'hm-ember';
      const d = rnd(7, 13);
      e.style.cssText = `left:${rnd(2, 98)}%;bottom:${rnd(0, 35)}%;--s:${rnd(1.5, 3).toFixed(1)}px;--o:${rnd(0.35, 0.75).toFixed(2)};` +
        `--d:${d.toFixed(1)}s;--w:${(-rnd(0, d)).toFixed(1)}s;--h:${rnd(140, 300).toFixed(0)}px;--x:${rnd(-40, 40).toFixed(0)}px`;
      box.appendChild(e);
    }
  })();

  // ---------- RECENTLY ADDED dots (phones, where the cards are one swipeable
  // row): one dot per card, the nearest card's dot lit, tap a dot to go there.
  (function () {
    const list = document.querySelector('.hm-pt');
    const dots = document.getElementById('ptDots');
    if (!list || !dots) return;
    const cards = [...list.children];
    const step = () => (cards[1] ? cards[1].offsetLeft - cards[0].offsetLeft : 1) || 1;
    dots.replaceChildren(...cards.map((c, i) => {
      const b = el('button', 'hm-pt-dot');
      b.type = 'button';
      b.setAttribute('aria-label', 'Show card ' + (i + 1));
      BAG.on(b, 'click', () => list.scrollTo({ left: i * step(), behavior: reduceMotion ? 'auto' : 'smooth' }));
      return b;
    }));
    const mark = () => {
      const on = Math.min(cards.length - 1, Math.round(list.scrollLeft / step()));
      [...dots.children].forEach((d, i) => d.classList.toggle('is-on', i === on));
    };
    BAG.on(list, 'scroll', mark, { passive: true });
    mark();
  })();

  // ---------- FEATURED TOPICS: one titled grid of tiles per group. A group
  // lists its tiles, or pulls them from game-nav.json.
  (function () {
    const host = document.getElementById('ftGroups');
    if (!host) return;

    function tile(t) {
      const box = el(t.soon ? 'div' : 'a', t.soon ? 'ft-tile ft-soon' : 'ft-tile');
      if (!t.soon) box.href = t.link;
      box.title = t.soon ? t.name + ' (coming soon)' : t.name;
      // the page's menu icon: a picture path, or SVG markup (CODM, Tekken)
      if (t.icon && t.icon.charAt(0) === '<') {
        const ico = el('span', 'ft-ico');
        ico.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + t.icon + '</svg>';
        box.appendChild(ico);
      } else if (t.icon) box.appendChild(img(t.icon, 'ft-ico', 32, 32));
      const text = el('span', 'ft-text');
      text.append(el('span', 'ft-name', t.name), el('span', 'ft-sub', t.soon ? 'Coming soon' : t.sub || ''));
      box.appendChild(text);
      const li = el('li');
      li.appendChild(box);
      return li;
    }

    // Long groups show 4 full rows on desktop (16 tiles, 15 on the 3-column
    // small laptop grid) and 5 on phones (10), then a quiet "Show N more" row.
    const phone = window.matchMedia('(max-width: 970px)');
    const mid = window.matchMedia('(min-width: 971px) and (max-width: 1150px)');
    const clamps = [];
    function clamp(grid) {
      const items = [...grid.children];
      const li = el('li', 'ft-more-li');
      const btn = el('button', 'ft-more');
      btn.type = 'button';
      const name = el('span');
      btn.append(name);
      btn.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>');
      li.appendChild(btn);
      function lay() {
        const shown = phone.matches ? 3 : mid.matches ? 3 : 4; // Dec 12 2026 (Adrian): one row per game, the rest behind Show more
        const extra = items.length - shown;
        const on = extra > 0;
        items.forEach((x, i) => { x.hidden = on && i >= shown; });
        li.hidden = !on;
        name.textContent = 'Show ' + extra + ' more';
        if (on) grid.insertBefore(li, items[shown] || null);
      }
      BAG.on(btn, 'click', () => {
        items.forEach(x => { x.hidden = false; });
        li.remove();
        clamps.splice(clamps.indexOf(lay), 1);
      });
      clamps.push(lay);
      lay();
    }
    [phone, mid].forEach(m => BAG.on(m, 'change', () => clamps.forEach(f => f())));

    // Data: loadFeaturedGroups() in 11layout.js (the top-bar search uses it too).
    // Every group is full width (Adrian, Nov 2 2026: no pairing short groups two to a row).
    loadFeaturedGroups().then(all => all.map(g => {
      const tiles = g.tiles;
      if (!tiles.length) return null;
      const wrap = el('div', 'ft-group');
      const h = el('h3');
      const name = el('span', 'ft-h-name');
      if (g.icon) name.appendChild(img(g.icon, 'ft-logo', 24, 24));
      if (g.link) {
        const a = el('a', null, g.title);
        a.href = g.link;
        name.appendChild(a);
      } else name.append(g.title);
      const live = tiles.filter(t => !t.soon).length;
      h.append(name, el('span', 'ft-count', live < tiles.length ? live + ' live · ' + (tiles.length - live) + ' soon' : live + ' live'));
      const grid = el('ul', 'ft-grid');
      grid.setAttribute('aria-label', g.title);
      grid.append(...tiles.map(tile));
      wrap.append(h, grid);
      clamp(grid);
      return wrap;
    })).then(groups => {
      host.replaceChildren(...groups.filter(Boolean));
      host.removeAttribute('aria-busy');
    }).catch(() => {
      host.replaceChildren(el('p', 'hm-lede', 'Featured topics did not load. Refresh the page to try again.'));
    });
  })();

  // ---------- NUMBERS BAND: real counts from the site's own JSON.
  (function () {
    const band = document.getElementById('hmStats');
    if (!band) return;
    const set = (k, n) => { const b = band.querySelector('[data-stat="' + k + '"]'); if (b && n) b.textContent = n.toLocaleString('en-US'); };
    loadSidebarData().then(d => set('games', (d.games || []).filter(e => e.card && !e.card.soon).length)).catch(() => {});
    loadFeaturedGroups().then(all => set('pages', all.reduce((n, g) => n + g.tiles.filter(t => !t.soon).length, 0))).catch(() => {});
    getJSON('/articles.json').then(d => set('articles', (d.articles || []).filter(a => a.status === 'live').length)).catch(() => {});
  })();

  // ---------- FEATURED GAMES: one wide tile per sidebar.json entry whose
  // "card" has a "tile" picture. Live games link to their page; "soon" ones
  // render as greyed "Coming soon" tiles. Entries with a card but no tile
  // (the Triple A list) are summed up in the grid's last cell, the "Also on the way" well.
  (function () {
    const grid = document.getElementById('ggGrid');
    const lede = document.getElementById('ggLede');
    if (!grid) return;

    function tile(entry) {
      const c = entry.card;
      const soon = !!c.soon;
      const box = soon ? el('div', 'gg-tile gg-soon') : el('a', 'gg-tile');
      if (!soon) box.href = entry.link;
      if (c.glow) box.style.setProperty('--glow', c.glow);
      box.appendChild(img(c.tile, 'gg-art', 900, 312));
      if (entry.icon) box.appendChild(img(entry.icon, 'gg-icon', 58, 58));
      const meta = el('div', 'gg-meta');
      if (soon) meta.appendChild(el('span', 'gg-pill', 'Coming soon'));
      meta.appendChild(el('h3', 'gg-name', c.tileName || c.name));
      const sub = c.sub || (soon ? 'Guides in the works' : '');
      if (sub) meta.appendChild(el('p', 'gg-sub', sub));
      box.appendChild(meta);
      return box;
    }

    function laterWell(list) {
      const box = el('div', 'gg-later');
      box.appendChild(el('p', 'gg-later-label', 'Also on the way'));
      const row = el('div', 'gg-later-row');
      row.appendChild(el('span', 'gg-later-count', '+' + list.length));
      const stack = el('div', 'gg-stack');
      list.filter(e => e.icon).slice(0, 7).forEach(e => {
        const i = img(e.icon, '', 32, 32);
        i.title = e.card.name;
        stack.appendChild(i);
      });
      row.appendChild(stack);
      box.appendChild(row);
      // the three shortest names read best in two lines; every icon still carries its name as a tooltip
      const names = list.map(e => e.card.name).sort((x, y) => x.length - y.length).slice(0, 3).join(', ');
      box.appendChild(el('p', 'gg-later-names', list.length > 3 ? names + ' and ' + (list.length - 3) + ' more.' : names + '.'));
      return box;
    }

    loadSidebarData().then(data => {
      if (!data) throw new Error('no sidebar data');
      const entries = (data.games || []).concat(data.upcoming || [], data.tripleA || []).filter(e => e.card);
      const tiles = entries.filter(e => e.card.tile);
      const later = entries.filter(e => !e.card.tile);
      const live = entries.filter(e => !e.card.soon).length;
      grid.replaceChildren(...tiles.map(tile));
      if (later.length) grid.appendChild(laterWell(later));
      grid.removeAttribute('aria-busy');
      lede.textContent = live + ' games with guides now, ' + (entries.length - live) + ' more on the way.';
    }).catch(() => {
      grid.removeAttribute('aria-busy');
      grid.replaceChildren();
      lede.textContent = 'The game list did not load. Refresh the page to try again.';
    });
  })();

  // ---------- ABOUT ENTRANCE: shape, laptop, then phone settle in once the
  // section scrolls into view. Armed only here, so without JS (or with
  // reduced motion) the section simply shows as is.
  (function () {
    const about = document.getElementById('about');
    if (!about || reduceMotion || !('IntersectionObserver' in window)) return;
    if (about.getBoundingClientRect().top < window.innerHeight) return; // already on screen
    document.documentElement.classList.add('hm-anim');
    const io = BAG.observer(IntersectionObserver, entries => {
      if (entries.some(e => e.isIntersecting)) {
        about.classList.add('is-in');
        io.disconnect();
      }
    }, { rootMargin: '0px 0px -12% 0px' }); // as soon as its top is a little way onto the screen
    io.observe(about.querySelector('.hm-about-grid') || about);
  })();

})();
}
