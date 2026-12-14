// @ts-nocheck -- stb-hub-menus.js from the old site, kept as it was so the page works and looks the same. Changes:
// listeners, timers, frames, observers and body appends go through BAG (../bag.ts), so all of them stop
// when the page goes; top-level functions are put on window, as the old classic script's were.
import type { Bag } from '../bag';

export default function wire(BAG: Bag) {
// Copied from 11layout.js by scripts/import-old-site.mjs (CoC top-bar menus).
window.stbHubMenus = function (hubScroll, opts) {
  if (!hubScroll || hubScroll.dataset.menus) return;
  hubScroll.dataset.menus = '1';
  // A tab switch keeps the bar: undo the mark and the arrows so the next page's run starts clean.
  BAG.add(() => {
    delete hubScroll.dataset.menus;
    hubScroll.querySelectorAll('[data-menu]').forEach(l => { l.removeAttribute('data-menu'); l.querySelector('.hub-chev')?.remove(); });
  });
  // Links get rebuilt by some sections after this runs (Minecraft re-renders
  // its editions); attach() is idempotent per link and re-runs on change.
  const desk = window.matchMedia('(min-width: 971px) and (hover: hover)');
  const CHEV = '<svg class="hub-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 10l5 5 5-5"/></svg>';
  const SIDE = '<svg class="stb-dd-go" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
  const norm = u => new URL(String(u || ''), location.origin + '/').pathname.toLowerCase()
    .replace(/\.html$/, '').replace(/\/index$/, '/').replace(/(.)\/$/, '$1');
  const here = norm(location.pathname);
  const words = opts.countWords || {};

  function ico(o) {
    if (o.svg) return '<span class="stb-dd-ico is-svg"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + o.svg + '</svg></span>';
    if (o.icon) return '<span class="stb-dd-ico"><img src="' + o.icon + '" alt="" loading="lazy" decoding="async"></span>';
    return '';
  }
  function row(o, i) {
    const on = o.on != null ? !!o.on : !!o.href && o.href.indexOf('#') < 0 && norm(o.href) === here;
    const kids = !!(o.children && o.children.length);
    const tail = o.soon ? '<span class="stb-dd-tag">Soon</span>'
      : o.hot ? '<span class="stb-dd-tag stb-dd-tag--hot">Hot</span>'
      : kids ? SIDE
      : '<span class="stb-dd-meta"' + (o.src ? ' data-src="' + o.src + '" data-kind="' + o.kind + '"' : '') + '>' + (o.meta || '') + '</span>';
    return '<a class="stb-dd-row' + (on ? ' is-on' : '') + (o.soon ? ' is-soon' : '') + (kids ? ' has-kids' : '') +
      (o.svg || o.icon ? '' : ' no-ico') + '" href="' + (o.href || '#') + '"' +
      (kids ? ' data-kids="' + i + '" aria-haspopup="true"' : '') + (on ? ' aria-current="page"' : '') + '>' +
      ico(o) + '<span class="stb-dd-text"><span class="stb-dd-name">' + o.name + '</span>' +
      (o.sub ? '<span class="stb-dd-sub">' + o.sub + '</span>' : '') + '</span>' + tail + '</a>';
  }

  // One shared side panel (the second level).
  const side = document.createElement('div');
  side.className = 'stb-dd stb-dd--side';
  side.setAttribute('role', 'navigation');
  side.hidden = true;
  BAG.mount(document.body, side);

  const menus = {};
  let openKey = null, openT = 0, closeT = 0, sideT = 0, sideRow = null;
  const counts = {};
  const count = src => counts[src] || (counts[src] = fetch(src).then(r => (r.ok ? r.json() : null)).catch(() => null));

  function attach() {
  hubScroll.querySelectorAll('.stb-hub-link:not([data-menu])').forEach(link => {
    const key = opts.keyOf(link);
    const list = key && opts.lists[key];
    if (!list || !list.length) return;
    link.setAttribute('data-menu', key);
    link.insertAdjacentHTML('beforeend', CHEV);
    const old = document.getElementById('stbMenu-' + key);
    if (old) old.remove();
    const panel = document.createElement('div');
    panel.className = 'stb-dd stb-dd--' + key + (opts.cols && opts.cols[key] > 1 ? ' stb-dd--' + opts.cols[key] + 'col' : '');
    panel.id = 'stbMenu-' + key;
    panel.setAttribute('role', 'navigation');
    panel.setAttribute('aria-label', (opts.labels && opts.labels[key]) || link.textContent.trim());
    panel.hidden = true;
    panel.innerHTML = '<div class="stb-dd-list">' + list.map(row).join('') + '</div>';
    BAG.mount(document.body, panel);
    link.setAttribute('aria-controls', panel.id);
    link.setAttribute('aria-expanded', 'false');
    const m = menus[key] = { link, panel, list, filled: false };

    BAG.on(link, 'mouseenter', () => {
      if (!desk.matches) return;
      clearTimeout(closeT); clearTimeout(openT);
      openT = BAG.timeout(() => open(key), openKey ? 0 : 110); // moving between menus switches at once
    });
    BAG.on(link, 'mouseleave', () => { clearTimeout(openT); scheduleClose(); });
    BAG.on(panel, 'mouseenter', () => clearTimeout(closeT));
    BAG.on(panel, 'mouseleave', scheduleClose);
    BAG.on(panel, 'mouseover', e => {
      const r = e.target.closest('.stb-dd-row');
      if (!r || r === sideRow) return;
      clearTimeout(sideT);
      sideT = BAG.timeout(() => (r.dataset.kids ? showSide(m, r) : hideSide()), r.dataset.kids ? 60 : 120);
    });
    BAG.on(link, 'keydown', e => {
      if (e.key === 'ArrowDown' && desk.matches) {
        e.preventDefault(); open(key);
        const first = panel.querySelector('.stb-dd-row'); if (first) first.focus();
      } else if (e.key === 'Escape') close();
    });
    BAG.on(panel, 'keydown', e => {
      const rows = [].slice.call(panel.querySelectorAll('.stb-dd-row'));
      const i = rows.indexOf(document.activeElement);
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const next = rows[(i + (e.key === 'ArrowDown' ? 1 : -1) + rows.length) % rows.length];
        if (next) { next.focus(); if (next.dataset.kids) showSide(m, next); else hideSide(); }
      } else if (e.key === 'ArrowRight' && document.activeElement.dataset.kids) {
        e.preventDefault(); showSide(m, document.activeElement);
        const first = side.querySelector('.stb-dd-row'); if (first) first.focus();
      } else if (e.key === 'Escape') { close(); link.focus(); }
    });
    BAG.on(panel, 'focusout', e => {
      if (!panel.contains(e.relatedTarget) && !side.contains(e.relatedTarget) && e.relatedTarget !== link) close();
    });
  });
  }
  attach();
  BAG.observer(MutationObserver, attach).observe(hubScroll, { childList: true });

  BAG.on(side, 'mouseenter', () => { clearTimeout(closeT); clearTimeout(sideT); });
  BAG.on(side, 'mouseleave', scheduleClose);
  BAG.on(side, 'keydown', e => {
    const rows = [].slice.call(side.querySelectorAll('.stb-dd-row'));
    const i = rows.indexOf(document.activeElement);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const next = rows[(i + (e.key === 'ArrowDown' ? 1 : -1) + rows.length) % rows.length];
      if (next) next.focus();
    } else if ((e.key === 'ArrowLeft' || e.key === 'Escape') && sideRow) {
      e.preventDefault(); const back = sideRow; hideSide(); back.focus();
    }
  });
  BAG.on(side, 'focusout', e => {
    const m = openKey && menus[openKey];
    if (m && !side.contains(e.relatedTarget) && !m.panel.contains(e.relatedTarget)) close();
  });

  function showSide(m, r) {
    const kids = m.list[+r.dataset.kids].children;
    if (sideRow) sideRow.classList.remove('is-hot');
    sideRow = r; r.classList.add('is-hot');
    side.setAttribute('aria-label', r.querySelector('.stb-dd-name').textContent);
    side.innerHTML = '<div class="stb-dd-list">' + kids.map(row).join('') + '</div>';
    side.hidden = false;
    // beside the hovered row: to the right, or to the left if it won't fit
    const pr = m.panel.getBoundingClientRect(), rr = r.getBoundingClientRect(), w = side.offsetWidth;
    const left = pr.right + 6 + w <= window.innerWidth - 8 ? pr.right + 6 : pr.left - 6 - w;
    const top = Math.min(rr.top - 6, window.innerHeight - side.offsetHeight - 8);
    side.style.left = Math.round(left) + 'px';
    side.style.top = Math.round(Math.max(8, top)) + 'px';
    side.style.maxHeight = Math.max(200, window.innerHeight - 16) + 'px';
    BAG.raf(() => side.classList.add('is-open'));
  }
  function hideSide() {
    clearTimeout(sideT);
    if (sideRow) sideRow.classList.remove('is-hot');
    sideRow = null;
    side.classList.remove('is-open');
    side.hidden = true;
  }
  function scheduleClose() { clearTimeout(closeT); closeT = BAG.timeout(close, 180); }
  function place(m) {
    const r = m.link.getBoundingClientRect(), w = m.panel.offsetWidth;
    m.panel.style.left = Math.round(Math.min(Math.max(12, r.left + r.width / 2 - w / 2), window.innerWidth - w - 12)) + 'px';
    m.panel.style.top = Math.round(r.bottom + 8) + 'px';
    m.panel.style.maxHeight = Math.max(200, window.innerHeight - r.bottom - 24) + 'px';
  }
  function fill(m) {
    if (m.filled) return;
    m.filled = true;
    m.panel.querySelectorAll('.stb-dd-meta[data-src]').forEach(el => {
      count(el.getAttribute('data-src')).then(json => {
        const kind = el.getAttribute('data-kind'), list = json && json[kind];
        if (!Array.isArray(list)) return;
        const w = words[kind] || ['item', 'items'];
        el.textContent = list.length + ' ' + (list.length === 1 ? w[0] : w[1]);
      });
    });
  }
  function open(key) {
    const m = menus[key];
    if (!m) return;
    if (openKey && openKey !== key) close(true);
    fill(m);
    m.panel.hidden = false;
    place(m);
    BAG.raf(() => m.panel.classList.add('is-open')); // entrance runs from its start state
    m.link.classList.add('is-open');
    m.link.setAttribute('aria-expanded', 'true');
    openKey = key;
  }
  function close(instant) {
    clearTimeout(closeT);
    hideSide();
    if (!openKey) return;
    const m = menus[openKey];
    m.panel.classList.remove('is-open');
    m.link.classList.remove('is-open');
    m.link.setAttribute('aria-expanded', 'false');
    if (instant) m.panel.hidden = true;
    else BAG.timeout(() => !m.panel.classList.contains('is-open') && (m.panel.hidden = true), 150);
    openKey = null;
  }
  BAG.on(window, 'resize', () => close(true));
  // Only the page itself scrolling closes it (the window, or .coc-main);
  // sideways strips scroll on their own after load.
  BAG.on(document, 'scroll', e => {
    const t = e.target;
    const page = t === document || t === document.documentElement || t === document.body || (t.classList && t.classList.contains('coc-main'));
    if (openKey && page) close(true);
  }, { capture: true, passive: true });
  if (desk.addEventListener) BAG.on(desk, 'change', () => close(true));
};
}
