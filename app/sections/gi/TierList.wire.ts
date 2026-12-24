// @ts-nocheck -- the old page's own drawing code (genshin-tierlist.js), kept as it was so the page reads and looks the
// same; it fills the lists the React markup leaves for it (see Wired.tsx and dom.ts). Changes from the old
// file: window.GI is the page's own GI (dom.ts makeGI), fetches are counted by the loading layer, and every
// listener and timer goes in BAG, so all of them go when the page does.

import { TIER_COLOURS } from '../tierColours';
import { makeGI, type Bag } from './dom';

export function wire(root: HTMLElement, BAG: Bag, go: (search: string) => void) {
  const GI = makeGI(BAG);

  const { esc } = GI;
  const NAMES = 'SABCDEFGHI';
  // Row colours top to bottom, as "r, g, b" (the CoC maker's, so both read the same).
  const PAL = TIER_COLOURS;
  const MAX = PAL.length;
  const NAME_MAX = 20;
  const ROWS = 5; // S to D
  const ELS = ['pyro', 'hydro', 'anemo', 'electro', 'dendro', 'cryo', 'geo'];
  const cap = (s) => s[0].toUpperCase() + s.slice(1);
  const chip = (f, label, on, icon) =>
    `<button type="button" class="gi-tab${on ? ' active' : ''}" data-filter="${esc(f)}" aria-pressed="${on}"${icon ? ` title="${esc(label)}" aria-label="${esc(label)}"` : ''}>${icon ? `<img src="${icon}" alt="" width="64" height="64">` : esc(label)}</button>`;

  const q0 = new URLSearchParams(location.search);
  const TYPE = ['weapons', 'artifacts'].includes(q0.get('type')) ? q0.get('type') : 'characters';
  const LIST = {
    characters: {
      load: () => GI.feed,
      items: (d) =>
        (d.characters || [])
          .slice()
          .sort((a, b) => (b.release || 0) - (a.release || 0))
          .map((c) => ({ id: String(c.id - 10000000), name: c.name, img: c.icon, r: c.rarity, tag: (c.element || 'none').toLowerCase(), badge: c.element ? GI.elIcon(c.element.toLowerCase()) : '' })),
      filters: ['', ...ELS],
      chips: (f) => chip('', 'All', !f) + ELS.map((e) => chip(e, cap(e), f === e, GI.elIcon(e))).join(''),
      what: 'character',
      title: 'CHARACTERS ',
      file: 'genshin-character-tier-list.png',
    },
    weapons: {
      load: () => GI.fetch('/genshin-weapons.json').then((r) => r.json()),
      items: (d) =>
        (d.weapons || [])
          .filter((w) => w.rarity >= 3)
          .sort((a, b) => b.rarity - a.rarity || a.type.localeCompare(b.type) || a.name.localeCompare(b.name))
          .map((w) => ({ id: String(w.id), name: w.name, img: w.icon || w.art, r: w.rarity, tag: w.type })),
      filters: ['', 'Sword', 'Claymore', 'Polearm', 'Bow', 'Catalyst'],
      chips: (f) => ['', 'Sword', 'Claymore', 'Polearm', 'Bow', 'Catalyst'].map((t) => chip(t, t || 'All', f === t)).join(''),
      what: 'weapon',
      title: 'WEAPONS ',
      file: 'genshin-weapon-tier-list.png',
    },
    artifacts: {
      load: () => GI.fetch('/genshin-artifacts.json').then((r) => r.json()),
      items: (d) =>
        (d.sets || [])
          .map((s) => ({ s, top: Math.max(...(s.rarity || [4])) }))
          .sort((a, b) => b.top - a.top || a.s.name.localeCompare(b.s.name))
          .map(({ s, top }) => ({ id: String(s.id), name: s.name, img: (s.pieces.find((p) => p.slot === 'Flower of Life') || s.pieces[0] || {}).art || '', r: top, tag: top >= 5 ? 'five' : 'four' })),
      filters: ['', 'five', 'four'],
      chips: (f) => chip('', 'All sets', !f) + chip('five', '5★ sets', f === 'five') + chip('four', '4★ and lower', f === 'four'),
      what: 'set',
      title: 'ARTIFACT SETS ',
      file: 'genshin-artifact-tier-list.png',
    },
  }[TYPE];
  const LAST = NAMES[ROWS - 1];
  // Your own lists stay in this browser, one per type. A list opened from someone's link is left out, so it never
  // takes the place of yours.
  const KEY = 'gi-tier';
  let kept = {};
  try {
    kept = JSON.parse(localStorage.getItem(KEY)) || {};
  } catch (e) {}
  const own = !q0.has('r') || location.search === '?' + kept[TYPE];

  const $ = (id) => document.getElementById(id);
  const box = $('tierlist');
  const board = $('tlBoard');
  const addBtn = $('tlAdd');
  const pool = $('tlPool');
  const chipBox = $('tlFilters');
  let items = [];
  const byId = {};
  let filter = ''; // '' = everything
  let picked = null; // tile chosen by a tap, waiting for a tier

  const rows = () => [...board.querySelectorAll('.tl-row')];
  const tileEl = (id) => box.querySelector('.tl-tile[data-id="' + id + '"]');
  const ranked = () => rows().some((r) => r.querySelector('.tl-zone').children.length);

  // Another list: yours is kept (or, for one from a link, it's a Back away).
  document.querySelectorAll('#tlModes [data-type]').forEach((b) => {
    const on = b.dataset.type === TYPE;
    b.classList.toggle('active', on);
    b.setAttribute('aria-pressed', on);
    BAG.on(b, 'click', () => on || go(b.dataset.type === 'characters' ? '' : '?type=' + b.dataset.type));
  });
  chipBox.innerHTML = LIST.chips('');
  chipBox.classList.toggle('gi-els', TYPE === 'characters');

  LIST.load()
    .then((d) => {
      items = LIST.items(d);
      items.forEach((e) => (byId[e.id] = e));
      build();
      load(own ? new URLSearchParams(kept[TYPE] || q0) : q0);
    })
    .catch((err) => {
      console.error('tier list data failed to load:', err);
      $('tlSheet').hidden = editBtn.hidden = importBtn.hidden = true;
      box.querySelector('.tlb-pool').innerHTML = '<p class="gi-none">Couldn’t load the pictures right now. Try again in a bit.</p>';
    });

  function build() {
    pool.innerHTML = items
      .map(
        (e) =>
          `<button type="button" class="tl-tile r${e.r}" data-id="${e.id}" data-tags="${esc(e.tag)}" title="${esc(e.name)}" aria-label="${esc(e.name)}"><img src="${esc(e.img)}" alt="" width="128" height="128" loading="lazy" draggable="false">${
            e.badge ? `<img class="tl-badge" src="${esc(e.badge)}" alt="" draggable="false">` : ''
          }</button>`
      )
      .join('');
  }

  // ---- rows ---------------------------------------------------------------
  // A tier's name can be written on only while "Edit tiers" is on.
  function writable(n) {
    if (!box.classList.contains('is-editing')) return (n.contentEditable = 'false');
    try {
      n.contentEditable = 'plaintext-only';
    } catch (e) {
      n.contentEditable = 'true'; // older Firefox; paste is cleaned below
    }
  }
  function addRow(name) {
    const row = document.createElement('div');
    row.className = 'tl-row';
    row.innerHTML =
      '<div class="tl-plate"><span class="tl-name" spellcheck="false" role="textbox" aria-label="Tier name"></span></div>' +
      '<div class="tl-zone"></div>' +
      // Edit tiers only (.is-editing): move up / down, the colour, remove.
      '<div class="tl-tools">' +
      '<button type="button" class="tl-key" data-move="-1" aria-label="Move this tier up" title="Move up"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg></button>' +
      '<button type="button" class="tl-key" data-move="1" aria-label="Move this tier down" title="Move down"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>' +
      '<label class="tl-key tl-paint" title="Tier colour"><input type="color" aria-label="Tier colour"><span class="tl-swatch"></span></label>' +
      '<button type="button" class="tl-key tl-del" aria-label="Remove this tier" title="Remove tier"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg></button>' +
      '</div>';
    const n = row.querySelector('.tl-name');
    writable(n);
    n.textContent = name;
    board.insertBefore(row, addBtn);
    return row;
  }
  // Colours and the add/remove buttons follow the row count.
  function refresh() {
    const rs = rows();
    rs.forEach((r, i) => {
      r.style.setProperty('--tl-rgb', r.dataset.rgb || PAL[i]);
      r.querySelector('input[type="color"]').value = toHex(r.dataset.rgb || PAL[i]);
      r.querySelector('[data-move="-1"]').disabled = !i;
      r.querySelector('[data-move="1"]').disabled = i === rs.length - 1;
      sizeName(r.querySelector('.tl-name'));
    });
    addBtn.hidden = rs.length >= MAX;
    box.classList.toggle('tl-one-row', rs.length === 1);
  }
  function defaultRows() {
    rows().forEach((r) => r.remove());
    for (let i = 0; i < ROWS; i++) addRow(NAMES[i]);
  }
  BAG.on(addBtn, 'click', () => {
    if (rows().length >= MAX) return;
    const r = addRow(NAMES[rows().length]);
    refresh();
    save();
    r.querySelector('.tl-name').focus();
    getSelection().selectAllChildren(r.querySelector('.tl-name')); // typing replaces the letter
  });
  BAG.on(board, 'click', (e) => {
    const del = e.target.closest('.tl-del');
    if (!del || rows().length === 1) return;
    const row = del.closest('.tl-row');
    [...row.querySelector('.tl-zone').children].forEach((t) => pool.appendChild(t));
    if (picked && !box.contains(picked)) pick(null);
    row.remove();
    refresh();
    save();
  });

  // Edit tiers: the key shows each row's tools (and hides them again).
  const editBtn = $('tlEdit');
  BAG.on(editBtn, 'click', () => {
    const on = box.classList.toggle('is-editing');
    editBtn.setAttribute('aria-pressed', on);
    editBtn.lastElementChild.textContent = on ? 'Done' : 'Edit tiers';
    pick(null);
    rows().forEach((r) => writable(r.querySelector('.tl-name')));
  });
  // "r, g, b" <-> "#rrggbb" (the colour key is an <input type="color">)
  const toHex = (rgb) => '#' + rgb.split(',').map((n) => (+n).toString(16).padStart(2, '0')).join('');
  const toRgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(', ');
  BAG.on(board, 'click', (e) => {
    const mv = e.target.closest('[data-move]');
    if (!mv) return;
    const row = mv.closest('.tl-row');
    // A row keeps its colour when it moves (pinned here, or it would take its new spot's).
    rows().forEach((r, i) => (r.dataset.rgb = r.dataset.rgb || PAL[i]));
    if (mv.dataset.move < 0) board.insertBefore(row, row.previousElementSibling);
    else board.insertBefore(row.nextElementSibling, row);
    refresh();
    save();
    if (!mv.disabled) mv.focus();
  });
  BAG.on(board, 'input', (e) => {
    if (e.target.type !== 'color') return;
    const row = e.target.closest('.tl-row');
    row.dataset.rgb = toRgb(e.target.value);
    row.style.setProperty('--tl-rgb', row.dataset.rgb);
    save();
  });

  // Tier names: plain text, one line of input (it wraps on the plate), NAME_MAX letters.
  const sizeName = (el) => el.classList.toggle('tl-long', el.textContent.length > 2);
  BAG.on(board, 'keydown', (e) => {
    if (e.target.classList.contains('tl-name') && e.key === 'Enter') {
      e.preventDefault();
      e.target.blur();
    }
  });
  BAG.on(board, 'paste', (e) => {
    if (!e.target.closest('.tl-name')) return;
    e.preventDefault();
    document.execCommand('insertText', false, (e.clipboardData.getData('text/plain') || '').replace(/\s+/g, ' '));
  });
  BAG.on(board, 'input', (e) => {
    const n = e.target.closest('.tl-name');
    if (!n) return;
    if (n.textContent.length > NAME_MAX) {
      n.textContent = n.textContent.slice(0, NAME_MAX);
      getSelection().selectAllChildren(n);
      getSelection().collapseToEnd();
    }
    sizeName(n);
  });
  BAG.on(board, 'focusout', (e) => {
    const n = e.target.closest('.tl-name');
    if (!n) return;
    n.textContent = n.textContent.trim() || NAMES[rows().indexOf(n.closest('.tl-row'))];
    sizeName(n);
    save();
  });

  // ---- state <-> address --------------------------------------------------
  // q: the address's query, or an imported link's (see Import list below).
  function load(q) {
    rows().forEach((r) => r.remove());
    const rs = q.getAll('r').slice(0, MAX);
    const cs = (q.get('c') || '').split(',');
    if (!rs.length) defaultRows();
    rs.forEach((v, i) => {
      const cut = v.lastIndexOf(':');
      const name = (cut < 0 ? v : v.slice(0, cut)).trim().slice(0, NAME_MAX) || NAMES[i];
      const row = addRow(name);
      if (/^[0-9a-f]{6}$/i.test(cs[i])) row.dataset.rgb = toRgb('#' + cs[i]);
      const zone = row.querySelector('.tl-zone');
      (cut < 0 ? '' : v.slice(cut + 1)).split(',').forEach((id) => {
        const t = byId[id] && pool.querySelector('[data-id="' + id + '"]');
        if (t) zone.appendChild(t);
      });
    });
    refresh();
    const f = q.get('f');
    setFilter(f && LIST.filters.includes(f) ? f : '');
    save();
  }
  function save() {
    const q = new URLSearchParams();
    if (TYPE !== 'characters') q.set('type', TYPE);
    const list = rows().map((r) => ({
      name: r.querySelector('.tl-name').textContent.trim(),
      ids: [...r.querySelector('.tl-zone').children].map((x) => x.dataset.id).join(','),
    }));
    const cs = rows().map((r, i) => (r.dataset.rgb && r.dataset.rgb !== PAL[i] ? toHex(r.dataset.rgb).slice(1) : '')).join(',');
    const pristine = list.length === ROWS && list.every((r, i) => r.name === NAMES[i] && !r.ids) && !cs.replace(/,/g, '');
    if (!pristine) list.forEach((r) => q.append('r', r.name + ':' + r.ids));
    if (cs.replace(/,/g, '')) q.set('c', cs);
    const qs = q.toString().replace(/%2C/g, ',').replace(/%3A/g, ':'); // readable share link
    history.replaceState(history.state, '', location.pathname + (qs ? '?' + qs : '') + location.hash);
    if (own) {
      kept[TYPE] = qs.includes('r=') ? qs : '';
      try {
        localStorage.setItem(KEY, JSON.stringify(kept));
      } catch (e) {}
    }
    box.classList.toggle('is-new', pristine);
    box.classList.toggle('no-tiles', !ranked());
    sift();
  }

  // What is still to rank: the filter and the search only hide pictures down there, never on your board.
  const find = $('tlFind');
  find.placeholder = 'Find a ' + LIST.what;
  function sift() {
    const q = find.value.trim().toLowerCase();
    const all = [...pool.children];
    box.querySelectorAll('.tl-row .tl-tile').forEach((t) => (t.hidden = false));
    all.forEach((t) => (t.hidden = !!(filter && t.dataset.tags !== filter) || !t.title.toLowerCase().includes(q)));
    const n = all.filter((t) => !t.hidden).length;
    $('tlLeft').textContent = n === all.length ? n : n + ' of ' + all.length;
    $('tlNone').textContent = all.length ? 'Nothing here matches. Try another name or filter.' : 'That’s everyone! Your list is complete.';
    if (!all.length && TYPE !== 'characters') $('tlNone').textContent = 'That’s all of them! Your list is complete.';
    $('tlNone').hidden = !!n;
    pool.hidden = !n && !!all.length;
    if (picked && picked.hidden) pick(null);
  }
  BAG.on(find, 'input', sift);
  function setFilter(f) {
    filter = f;
    chipBox.innerHTML = LIST.chips(f);
    sift();
  }
  BAG.on(chipBox, 'click', (e) => {
    const b = e.target.closest('[data-filter]');
    if (b) setFilter(b.dataset.filter);
  });

  // ---- moving -------------------------------------------------------------
  function pick(tile) {
    if (picked) picked.classList.remove('is-picked');
    picked = tile === picked ? null : tile;
    if (picked) picked.classList.add('is-picked');
    box.classList.toggle('tl-picking', !!picked);
    const bar = $('tlBar');
    bar.hidden = !picked;
    if (!picked) return;
    const it = byId[picked.dataset.id];
    $('tlBarPic').className = 'gi-tile r' + it.r;
    $('tlBarPic').innerHTML = `<img src="${esc(it.img)}" alt="">`;
    $('tlBarName').textContent = it.name;
    const at = picked.closest('.tl-row');
    $('tlBarTo').innerHTML =
      rows().map((r, i) => (r === at ? '' : `<button type="button" data-to="${i}" style="--tl-rgb:${r.dataset.rgb || PAL[i]}">${esc(r.querySelector('.tl-name').textContent)}</button>`)).join('') +
      (at ? '<button type="button" data-to="-1">Take it off</button>' : '');
  }
  const zoneOf = (i) => (i < 0 ? pool : rows()[i] && rows()[i].querySelector('.tl-zone'));
  BAG.on($('tlBar'), 'click', (e) => {
    const b = e.target.closest('[data-to]');
    if (b) place(picked, zoneOf(+b.dataset.to));
    if (b || e.target.closest('.tlb-x')) pick(null);
  });
  // Drop `tile` into `zone`, before the tile whose centre is past (x, y).
  function place(tile, zone, x, y) {
    let before = null;
    if (x != null)
      before = [...zone.children].find((c) => {
        if (c === tile || c.hidden) return false;
        const r = c.getBoundingClientRect();
        return y < r.top || (y < r.bottom && x < r.left + r.width / 2);
      });
    zone.insertBefore(tile, before || null);
    save();
  }

  let drag = null; // {tile, ghost, x0, y0, timer, on}
  BAG.on(document, 'pointerdown', (e) => {
    const tile = e.target.closest('.tl-tile');
    if (!tile || e.button) return;
    drag = { tile, x0: e.clientX, y0: e.clientY, on: false, touch: e.pointerType !== 'mouse' };
    if (drag.touch) drag.timer = setTimeout(() => start(e.clientX, e.clientY), 200);
  });
  function start(x, y) {
    if (!drag) return;
    drag.on = true;
    pick(null);
    const r = drag.tile.getBoundingClientRect();
    const g = drag.tile.cloneNode(true);
    g.classList.add('tl-ghost');
    g.style.width = r.width + 'px';
    g.style.height = r.height + 'px';
    drag.dx = x - r.left;
    drag.dy = y - r.top;
    box.appendChild(g); // inside .gi so it keeps the page's tile styles
    drag.ghost = g;
    drag.tile.classList.add('is-dragging');
    move(x, y);
  }
  function move(x, y) {
    drag.ghost.style.transform = 'translate(' + (x - drag.dx) + 'px,' + (y - drag.dy) + 'px) scale(1.06)';
    box.querySelectorAll('.tl-over').forEach((z) => z.classList.remove('tl-over'));
    const z = zoneAt(x, y);
    if (z) z.classList.add('tl-over');
  }
  function zoneAt(x, y) {
    const el = document.elementFromPoint(x, y);
    const row = el && el.closest('.tl-row');
    return row ? row.querySelector('.tl-zone') : el && el.closest('.tl-zone');
  }
  BAG.on(document, 'pointermove', (e) => {
    if (!drag) return;
    if (drag.on) return move(e.clientX, e.clientY);
    if (Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) > 6) {
      if (drag.touch) {
        clearTimeout(drag.timer); // moved before the hold: it's a scroll
        drag = null;
      } else start(e.clientX, e.clientY);
    }
  });
  // While dragging by touch, stop the page from scrolling under the finger.
  BAG.on(document, 'touchmove', (e) => drag && drag.on && e.preventDefault(), { passive: false });
  function end(e, cancelled) {
    if (!drag) return;
    clearTimeout(drag.timer);
    const d = drag;
    drag = null;
    if (!d.on) {
      if (!cancelled) pick(d.tile);
      return;
    }
    d.ghost.remove();
    d.tile.classList.remove('is-dragging');
    box.querySelectorAll('.tl-over').forEach((z) => z.classList.remove('tl-over'));
    const z = !cancelled && zoneAt(e.clientX, e.clientY);
    if (z) place(d.tile, z, e.clientX, e.clientY);
  }
  BAG.on(document, 'pointerup', (e) => end(e, false));
  BAG.on(document, 'pointercancel', (e) => end(e, true));
  // A long press on a phone opens the image menu without this.
  BAG.on(document, 'contextmenu', (e) => e.target.closest('.tl-tile') && e.preventDefault());

  // Tap-to-place: with a piece picked, a tap on a row or the pool moves it.
  // (A tap on another piece picks that one instead -- handled by pointerup.)
  BAG.on(box, 'click', (e) => {
    if (e.detail === 0 && e.target.closest('.tl-tile')) return pick(e.target.closest('.tl-tile')); // keyboard Enter/Space
    if (!picked || e.target.closest('.tl-tile, .tl-tools, .tlb-bar, button')) return;
    const row = e.target.closest('.tl-row');
    const z = row ? row.querySelector('.tl-zone') : e.target.closest('.tl-zone');
    if (z) {
      place(picked, z);
      pick(null);
    }
  });
  // Keyboard: Enter picks a piece, then 1-9 sends it to that row (top = 1), 0 back to Unranked.
  BAG.on(document, 'keydown', (e) => {
    if (e.key === 'Escape') return pick(null);
    if (!picked || e.target.isContentEditable || !/^[0-9]$/.test(e.key)) return;
    const zone = zoneOf(e.key - 1);
    if (!zone) return;
    const tile = picked;
    place(tile, zone);
    pick(null);
    tile.focus();
  });

  // ---- Import list: paste a tier list link to load it ----------------------
  // Takes the whole link or just its "r=..." part. Everything goes back to the
  // pool first, so pieces the link doesn't rank end up Unranked. A link for
  // another list (its ?type=) opens that list instead.
  const importForm = $('tlImport');
  const importBtn = $('tlImportBtn');
  let toastTimer;
  function toast(msg) {
    const t = $('tlToast');
    t.textContent = msg;
    t.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('is-on'), 2600);
  }
  function importBox(open) {
    importForm.hidden = !open;
    importBtn.setAttribute('aria-expanded', open);
    importBtn.classList.toggle('is-done', open);
    if (open) $('tlImportInput').focus();
  }
  BAG.on(importBtn, 'click', () => importBox(importForm.hidden));
  BAG.on(importForm, 'submit', (e) => {
    e.preventDefault();
    const input = $('tlImportInput');
    const text = input.value.trim();
    let q;
    try {
      q = new URL(/^r=/.test(text) ? '?' + text : text, location.href).searchParams;
    } catch (err) {}
    if (!q || !q.getAll('r').length) return toast('That isn’t a tier list link');
    const type = ['weapons', 'artifacts'].includes(q.get('type')) ? q.get('type') : 'characters';
    (ranked() ? ask('Open this list?', 'It takes the place of the one on your board now. Copy your link first if you want to keep it.', 'Open it') : Promise.resolve(true)).then(
      (ok) => ok && (type !== TYPE ? go('?' + q) : importList(q, input))
    );
  });
  function importList(q, input) {
    items.forEach((it) => pool.appendChild(tileEl(it.id)));
    rows().forEach((r) => r.remove());
    pick(null);
    load(q);
    input.value = '';
    importBox(false);
    toast('Tier list opened');
  }

  // Confirm box (.tl-dlg). Resolves true on the red key; Cancel, Escape or a backdrop click = false.
  // The keys answer directly instead of waiting for the dialog's "close" event, which arrives a
  // beat later (and not at all in headless tests).
  const dlg = $('tlConfirm');
  let answer = null;
  function finish(ok) {
    if (answer) answer(ok);
    answer = null;
    if (dlg.open) dlg.close();
  }
  BAG.on($('tlConfirmOk'), 'click', () => finish(true));
  BAG.on($('tlConfirmNo'), 'click', () => finish(false));
  BAG.on(dlg, 'click', (e) => e.target === dlg && finish(false));
  BAG.on(dlg, 'close', () => !dlg.open && finish(false));
  function ask(title, text, okLabel) {
    $('tlConfirmTitle').textContent = title;
    $('tlConfirmText').textContent = text;
    $('tlConfirmOk').textContent = okLabel;
    dlg.showModal();
    return new Promise((done) => (answer = done));
  }

  // ---- buttons ------------------------------------------------------------
  BAG.on($('tlReset'), 'click', async () => {
    const ok = await ask('Start over?', 'Every ' + LIST.what + ' comes off the board and the tiers go back to S to ' + LAST + '. This can’t be undone.', 'Start over');
    if (!ok) return;
    items.forEach((it) => pool.appendChild(tileEl(it.id)));
    defaultRows();
    pick(null);
    refresh();
    save();
  });
  function flash(btn, text) {
    const label = btn.querySelector('span');
    const old = label.textContent;
    label.textContent = text;
    btn.classList.add('is-done');
    setTimeout(() => {
      label.textContent = old;
      btn.classList.remove('is-done');
    }, 1600);
  }
  BAG.on($('tlCopy'), 'click', function () {
    navigator.clipboard.writeText(location.href).then(
      () => flash(this, 'Copied'),
      () => prompt('Copy this link:', location.href)
    );
  });

  // ---- the picture: drawn on a canvas in the page's own look -------------------
  // Tiles wear the game's rarity backings (genshin.css .gi-tile). Character icons come from
  // Project Amber, which allows cross-origin use (crossOrigin below keeps the canvas exportable).
  const rgba = (rgb, a) => 'rgba(' + rgb + ',' + a + ')';
  const FACE = { 5: ['#c99648', '#8d5d2a'], 4: ['#8a6cc2', '#5b4785'], 3: ['#5a7fa8', '#3a5574'], 2: ['#5a8a6c', '#3a5c47'], 1: ['#3d3f4a', '#2a2b33'] };
  function wrap(x, text, maxW) {
    const lines = [''];
    text.split(' ').forEach((w) => {
      const l = lines[lines.length - 1];
      const next = l ? l + ' ' + w : w;
      if (l && x.measureText(next).width > maxW) lines.push(w);
      else lines[lines.length - 1] = next;
    });
    return lines;
  }
  function card(x, X, Y, w, h, r, fill, line) {
    x.beginPath();
    x.roundRect(X, Y, w, h, r);
    x.fillStyle = fill;
    x.fill();
    x.strokeStyle = line;
    x.lineWidth = 1.5;
    x.stroke();
  }
  BAG.on($('tlPng'), 'click', function () {
    const btn = this;
    const W = 1200;
    const PAD = 40;
    const LABEL = 150;
    const T = 84;
    const GAP = 8;
    const TOP = 120;
    const FOOT = 64;
    const sx = PAD + LABEL;
    const sw = W - PAD - sx;
    const per = Math.floor((sw - 16 + GAP) / (T + GAP));
    const list = rows().map((r, i) => ({
      rgb: r.dataset.rgb || PAL[i],
      name: r.querySelector('.tl-name').textContent.trim().toUpperCase(),
      tiles: [...r.querySelector('.tl-zone').children].map((t) => byId[t.dataset.id]),
    }));
    const badge = (e) => e.badge || '';
    const srcs = new Set();
    list.forEach((r) =>
      r.tiles.forEach((e) => {
        srcs.add(e.img);
        if (badge(e)) srcs.add(badge(e));
      })
    );
    const imgs = {};
    btn.disabled = true;
    Promise.all(
      [document.fonts.load('900 36px "Orbitron Title"'), document.fonts.load('900 44px "Orbitron Title"'), document.fonts.load('800 14px Sora')].concat(
        [...srcs].map(
          (s) =>
            new Promise((ok) => {
              const i = new Image();
              i.crossOrigin = 'anonymous';
              i.onload = i.onerror = () => ok((imgs[s] = i));
              i.src = s;
            })
        )
      )
    ).then(() => {
      const c = document.createElement('canvas');
      const x = c.getContext('2d');
      // Name font + lines first: a long name can make its row taller than its pieces.
      list.forEach((r) => {
        r.long = r.name.length > 2;
        r.font = r.long ? '800 15px Sora' : '900 44px "Orbitron Title"';
        x.font = r.font;
        x.letterSpacing = r.long ? '1.5px' : '0px'; // measure with the spacing it's drawn with
        r.lines = r.long ? wrap(x, r.name, LABEL - 24) : [r.name];
        const tilesH = Math.max(1, Math.ceil(r.tiles.length / per)) * (T + GAP) + GAP + 8;
        r.rh = Math.max(tilesH, r.lines.length * 20 + 32);
      });
      const H = TOP + list.reduce((s, r) => s + r.rh, 0) + FOOT;
      c.width = W;
      c.height = H;
      // The night-sky ground: near-black, the red glow from the top left.
      const bg = x.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, '#0e0d0f');
      bg.addColorStop(1, '#09090a');
      x.fillStyle = bg;
      x.fillRect(0, 0, W, H);
      const glow = x.createRadialGradient(W * 0.12, 0, 0, W * 0.12, 0, 640);
      glow.addColorStop(0, 'rgba(163,70,75,0.16)');
      glow.addColorStop(1, 'rgba(163,70,75,0)');
      x.fillStyle = glow;
      x.fillRect(0, 0, W, H);
      x.textBaseline = 'middle';
      // Title: the section titles' caps.
      x.font = '900 36px "Orbitron Title"';
      const t1 = LIST.title;
      x.fillStyle = '#eceef1';
      x.fillText(t1, PAD, TOP / 2);
      x.fillStyle = '#d68a8d';
      x.fillText('TIER LIST', PAD + x.measureText(t1).width, TOP / 2);
      let y = TOP;
      card(x, PAD, TOP, W - 2 * PAD, H - TOP - FOOT, 10, '#141518', 'rgba(255,255,255,0.12)');
      x.save();
      x.clip(); // the sheet's round corners
      list.forEach((r) => {
        // label: a faint tint, the name in the tier's colour, and thin lines, as on the page
        const cx = PAD + LABEL / 2;
        x.fillStyle = rgba(r.rgb, 0.09);
        x.fillRect(PAD, y, LABEL, r.rh);
        x.fillStyle = 'rgba(255,255,255,0.1)';
        x.fillRect(PAD + LABEL, y, 1, r.rh);
        if (y > TOP) x.fillRect(PAD, y, W - 2 * PAD, 1);
        x.fillStyle = rgba(r.rgb, 1);
        x.fillStyle = 'oklab(from rgb(' + r.rgb + ') max(l, 0.62) a b)'; // a browser that can't read this keeps the line above
        x.textAlign = 'center';
        x.font = r.font;
        if (r.long) x.letterSpacing = '1.5px';
        r.lines.forEach((l, i) => x.fillText(l, cx, y + r.rh / 2 + (i - (r.lines.length - 1) / 2) * 20));
        x.letterSpacing = '0px';
        x.textAlign = 'left';
        r.tiles.forEach((e, i) => {
          const tx = sx + 8 + (i % per) * (T + GAP);
          const ty = y + GAP + 4 + Math.floor(i / per) * (T + GAP);
          const fc = FACE[e.r] || FACE[4];
          const tg = x.createLinearGradient(tx, ty, tx + T, ty + T);
          tg.addColorStop(0, fc[0]);
          tg.addColorStop(1, fc[1]);
          card(x, tx, ty, T, T, 6, tg, '#060708');
          const im = imgs[e.img];
          if (im && im.naturalWidth) x.drawImage(im, tx + 3, ty + 3, T - 6, T - 6);
          const hb = badge(e) && imgs[badge(e)];
          if (hb && hb.naturalWidth) x.drawImage(hb, tx + T - 26, ty + T - 26, 24, 24);
        });
        y += r.rh;
      });
      x.restore();
      x.font = '800 14px Sora';
      x.letterSpacing = '1.5px';
      x.fillStyle = '#d68a8d';
      x.fillText('PARCHROME', PAD, H - FOOT / 2);
      const bw = x.measureText('PARCHROME  ').width;
      x.fillStyle = '#6f737b';
      x.fillText('MAKE YOURS: PARCORE.COM/GENSHIN-IMPACT/TIER-LIST', PAD + bw, H - FOOT / 2);
      const fail = () => {
        btn.disabled = false;
        toast('Couldn’t draw the picture. Try again in a bit.');
      };
      try {
        // A picture served without CORS would taint the canvas and make toBlob throw.
        c.toBlob((b) => {
          if (!b) return fail();
          btn.disabled = false;
          const a = document.createElement('a');
          a.href = URL.createObjectURL(b);
          a.download = LIST.file;
          a.click();
          setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        });
      } catch (err) {
        fail();
      }
    });
  });
}
