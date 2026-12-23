// @ts-nocheck -- draws strings of HTML into the lists the React markup leaves for it (see Wired.tsx and dom.ts), as
// the old page's code did. Fetches are counted by the loading layer; every listener and timer goes in BAG.
// Genshin Impact weapons (/genshin-impact/weapons): the finder (order, type, rarity, substat, farm day, search, all
// kept in the address), a board with a row per weapon, and the details panel (a <dialog>; ?w=<slug> in the
// address, so a weapon can be shared). Data: /genshin-weapons.json (scripts/genshin-feed.py `weapons()`) + the feed
// (GI.feed: the live weapon wish, who can wield each type). Styles: weapons.css, and genshin-weapons.css for the panel.
import { makeGI, type Bag } from './dom';

export function wire(root: HTMLElement, BAG: Bag) {
  const GI = makeGI(BAG);

  const { $, esc, gameDay, elIcon, SI, SUB_ICON } = GI;
  const TYPES = ['Sword', 'Claymore', 'Polearm', 'Catalyst', 'Bow'];
  const DAYS = ['Mon / Thu', 'Tue / Fri', 'Wed / Sat'];
  const WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']; // the day pips; JS getUTCDay() order is Sun = 0
  const OPEN = [[1, 4, 0], [2, 5, 0], [3, 6, 0]]; // forgery day group -> getUTCDay() values it's open on
  const DAY_FULL = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  // Today's forgery group on the viewer's server (-1 = Sunday: every domain is open).
  const today = () => [-1, 0, 1, 2, 0, 1, 2][gameDay().getUTCDay()];
  const slug = (w) => w.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const pct = (w) => w.sub && w.sub !== 'Elemental Mastery';
  const top = (w) => w.stats[w.stats.length - 1] || [0, 0, 0, 0];
  const subVal = (w, v) => (pct(w) ? v.toFixed(1) + '%' : String(v));
  const stars = (n) => '&#9733;'.repeat(n);
  const num = (n) => n.toLocaleString('en-US');

  const si = (k) => `<svg class="wp-si" viewBox="0 0 24 24" aria-hidden="true">${SI[k] || SI.atk}</svg>`;

  let all = [];
  let items = {};
  let subs = [];
  let feed = { characters: [], banners: [] };
  let wish = null; // the live Weapon Event Wish, if any
  let every = false; // "Show all" pressed
  let shown = []; // the list as it's ordered now: the panel's Previous / Next walk it

  // Address <-> state. Unknown values fall back to "all", so a hand-edited link can't break the page.
  const url = new URLSearchParams(location.search);
  const state = { q: url.get('q') || '', view: '', type: '', rarity: '', sub: '', day: '' };
  const OPTS = {
    view: ['rarity', 'atk', 'az'],
    type: TYPES.map((t) => t.toLowerCase()),
    rarity: ['5', '4', '3', '2', '1'],
    day: ['0', '1', '2'],
  };
  Object.keys(OPTS).forEach((k) => {
    const v = (url.get(k) || '').toLowerCase();
    state[k] = OPTS[k].includes(v) ? v : k === 'view' ? 'rarity' : '';
  });
  const subKey = (s) => s.toLowerCase().replace(/[^a-z]+/g, '-');
  let open = null;
  const save = () => {
    const p = new URLSearchParams();
    ['view', 'type', 'rarity', 'sub', 'day'].forEach((k) => state[k] && !(k === 'view' && state[k] === 'rarity') && p.set(k, state[k]));
    if (state.q.trim()) p.set('q', state.q.trim());
    if (open) p.set('w', slug(open));
    const qs = p.toString();
    history.replaceState(history.state, '', location.pathname + (qs ? '?' + qs : '') + location.hash);
  };

  const match = (w) => {
    const q = state.q.trim().toLowerCase();
    return (
      (!state.type || w.type.toLowerCase() === state.type) &&
      (!state.rarity || String(w.rarity) === state.rarity) &&
      (!state.sub || subKey(w.sub || 'none') === state.sub) &&
      (!state.day || (w.forge && String(w.forge[0]) === state.day)) &&
      (!q || w.name.toLowerCase().includes(q))
    );
  };
  const onWish = (w) => wish && wish.weapons.some((x) => x.name === w.name);

  // One row: what you compare weapons by. It opens the details panel.
  const SHOW = 30;
  const plain = (html) => html.replace(/<br>/g, ' ').replace(/<[^>]+>/g, '');
  function row(w) {
    const last = top(w);
    return `<li><button type="button" class="wl-row" data-id="${w.id}">
      <span class="gi-tile r${w.rarity}"><img src="${esc(w.icon)}" alt="" loading="lazy" decoding="async" width="256" height="256"></span>
      <span class="wl-name">${onWish(w) ? '<em class="gi-flag">On wish now</em>' : ''}<b>${esc(w.name)}</b><small>${esc(w.type)} &middot; ${w.rarity}★</small></span>
      <span class="wl-atk">${last[2]} <small>ATK</small></span>
      <span class="wl-sub">${w.sub ? `<b>${subVal(w, last[3])}</b> <small>${esc(w.sub.replace('Physical DMG Bonus', 'Physical DMG'))}</small>` : '<small>No substat</small>'}</span>
      <span class="wl-pas">${w.passive ? plain(passiveText(w.passive, 0)) : 'No passive'}</span>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>
    </button></li>`;
  }

  function render() {
    const byName = (a, b) => a.name.localeCompare(b.name);
    const atk = (w) => top(w)[2];
    const SORT = {
      rarity: (a, b) => !!onWish(b) - !!onWish(a) || b.rarity - a.rarity || byName(a, b),
      atk: (a, b) => atk(b) - atk(a) || byName(a, b),
      az: byName,
    };
    const filtering = !!(state.type || state.rarity || state.sub || state.day || state.q.trim());
    shown = all.filter(match).sort(SORT[state.view]);
    const some = !every && !filtering && shown.length > SHOW;
    $('wlList').innerHTML = shown.length
      ? `<ul>${(some ? shown.slice(0, SHOW) : shown).map(row).join('')}</ul>${some ? `<button type="button" class="wl-more" id="wlMore">Show all ${shown.length}</button>` : ''}`
      : '<p class="gi-none">Nothing matches that. Clear the filters or try another name.</p>';
    $('wlCount').textContent = filtering ? `${shown.length} of ${all.length}` : `${all.length} weapons`;
    $('wlClear').hidden = !filtering;
    paint();
    save();
    if (open) position();
  }

  // The type and order trays (one picked button raised), then the three menus.
  const TRAYS = { wlView: 'view', wlType: 'type' };
  const MENUS = { wlRarity: 'rarity', wlSub: 'sub', wlDay: 'day' };
  const btn = (v, label) => `<button type="button" class="gi-tab" data-v="${v}">${label}</button>`;
  const opts = (any, list) => `<option value="">${any}</option>` + list.map(([v, t]) => `<option value="${v}">${esc(t)}</option>`).join('');
  $('wlType').innerHTML = btn('', 'All') + TYPES.map((t) => btn(t.toLowerCase(), t)).join('');
  $('wlRarity').innerHTML = opts('Any rarity', [5, 4, 3, 2, 1].map((r) => [r, r + '★']));
  const t0 = today();
  $('wlDay').innerHTML = opts('Any day', DAYS.map((d, i) => [i, d + (i === t0 ? ' (today)' : '')]));
  function paint() {
    Object.entries(TRAYS).forEach(([id, k]) =>
      $(id).querySelectorAll('.gi-tab').forEach((b) => {
        const on = b.dataset.v === state[k];
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', on);
      })
    );
    Object.entries(MENUS).forEach(([id, k]) => {
      $(id).value = state[k];
      $(id).classList.toggle('is-on', !!state[k]);
    });
  }
  Object.entries(TRAYS).forEach(([id, k]) =>
    BAG.on($(id), 'click', (e) => {
      const b = e.target.closest('.gi-tab');
      if (!b || b.dataset.v === state[k]) return;
      state[k] = b.dataset.v;
      render();
    })
  );
  Object.entries(MENUS).forEach(([id, k]) =>
    BAG.on($(id), 'change', (e) => {
      state[k] = e.target.value;
      render();
    })
  );
  $('wpQ').value = state.q;
  BAG.on($('wpQ'), 'input', (e) => {
    state.q = e.target.value;
    render();
  });
  BAG.on($('wlClear'), 'click', () => {
    Object.assign(state, { type: '', rarity: '', sub: '', day: '', q: '' });
    $('wpQ').value = '';
    render();
  });
  // ---- DRAWER ----------------------------------------------------------------------------
  const dlg = $('wpDrawer');
  const sheet = $('wpSheet');
  const body = $('wpDBody');
  // What scrolls: the right column on desktop (the hero stays put), the whole sheet on phones.
  const phone = () => matchMedia('(max-width: 970px)').matches;
  const scroller = () => (phone() ? body : $('wpDInfo'));
  let refine = 0;
  let opener = null;
  GI.stars($('wpHero')); // one sky for the drawer's life; only #wpHeroIn / #wpDMain are swapped

  // Passive text: [[word]] = the game's highlighted words; {n} = a number that changes with refinement.
  // Five whole texts (`r`, the wording differs a little): a highlight "changes" if R1's and R5's differ.
  function passiveText(p, r) {
    const raw = p.r ? p.r[r] : p.t;
    const r1 = p.r ? p.r[0].match(/\[\[.*?\]\]/g) || [] : [];
    const r5 = p.r ? p.r[4].match(/\[\[.*?\]\]/g) || [] : [];
    let k = 0;
    return esc(raw)
      .replace(/\[\[(.*?)\]\]/g, (m, x) => (r1[k] !== r5[k++] ? `<b class="wp-v">${x}</b>` : `<b>${x}</b>`))
      .replace(/\{(\d+)\}/g, (_, i) => `<b class="wp-v">${esc(p.v[+i][r])}</b>`)
      .replace(/\n/g, '<br>');
  }

  // Materials in their series, lowest tier first, the way the game lists them. Ids run by series
  // then tier, so a new series starts wherever the rarity stops climbing.
  function series(total, forgeIds) {
    const ids = Object.keys(total).map(Number).sort((a, b) => a - b);
    const groups = [];
    ids.forEach((id) => {
      const g = groups[groups.length - 1];
      const prev = g && g[g.length - 1];
      if (g && id === prev + 1 && (items[id] || [0, 0])[1] > (items[prev] || [0, 0])[1]) g.push(id);
      else groups.push([id]);
    });
    const label = (g) => {
      if (g.some((id) => forgeIds.has(String(id)))) return 'Weapon ascension material';
      const ranks = g.map((id) => (items[id] || [0, 1])[1]);
      if (g.length === 1 && String(g[0]).startsWith('10401')) return 'Ore';
      return Math.min(...ranks) >= 2 ? 'Elite enemy drops' : 'Common enemy drops';
    };
    const isForge = (g) => g.some((id) => forgeIds.has(String(id)));
    groups.sort((a, b) => isForge(b) - isForge(a)); // the domain's material first, as the game lists it
    return groups
      .map(
        (g) => `<div class="wp-series"><p class="wp-label">${label(g)}</p><ul>${g
          .map((id) => {
            const it = items[id] || ['Unknown', 1, ''];
            return `<li title="${esc(it[0])}"><span class="gi-tile r${it[1]}">${it[2] ? `<img src="${esc(it[2])}" alt="" loading="lazy" decoding="async">` : ''}</span><b>&times;${num(total[id])}</b><span class="wp-series-n">${esc(it[0])}</span></li>`;
          })
          .join('')}</ul></div>`
      )
      .join('');
  }

  // The weapon material domain on its nation's namecard, with the week drawn as pips.
  function domain(w) {
    if (!w.forge) return '';
    const [g, city, name] = w.forge;
    const nat = GI.NATIONS.find((n) => n.name === city);
    const d = gameDay().getUTCDay();
    const open = OPEN[g];
    const isOpen = open.includes(d);
    let next = '';
    if (!isOpen) for (let i = 1; i < 7 && !next; i++) if (open.includes((d + i) % 7)) next = i === 1 ? 'tomorrow' : DAY_FULL[(d + i) % 7];
    const pips = WEEK.map((lbl, i) => {
      const jd = (i + 1) % 7;
      return `<li class="${open.includes(jd) ? 'on' : ''}${jd === d ? ' now' : ''}">${lbl}</li>`;
    }).join('');
    return `<div class="wp-dom"${nat ? ` style="--img:url('/images/genshin/nation/${nat.key}.webp')"` : ''}>
      <p class="wp-label">Domain &middot; ${esc(city)}</p>
      <b class="wp-dom-name">${esc(name.replace('Domain of Forgery: ', ''))}</b>
      <ul class="wp-week" aria-label="Open on ${open.map((x) => DAY_FULL[x]).join(', ')}">${pips}</ul>
      ${isOpen ? '<em class="wp-dom-st is-open">Open today</em>' : `<em class="wp-dom-st">Opens ${esc(next)}</em>`}
    </div>`;
  }

  function hero(w) {
    const last = top(w);
    const live = onWish(w);
    return `<div class="wp-art-col"><span class="wp-pillar" aria-hidden="true"></span><span class="wp-floor" aria-hidden="true"></span>
        ${w.art ? `<img class="wp-d-art" src="${esc(w.art)}" alt="" width="256" height="512">` : `<img class="wp-d-art is-icon" src="${esc(w.icon)}" alt="">`}</div>
      <div class="wp-d-id">
        <p class="gi-eyebrow">${esc(w.type)}</p>
        <h2 id="wpDName">${esc(w.name)}</h2>
        <p class="wp-d-stars" aria-label="${w.rarity} stars">${stars(w.rarity)}</p>
        ${live ? `<a class="wp-d-live" href="/genshin-impact/banners#weapons"><i></i>On the weapon wish now &middot; <b data-end-srv="${+wish.end}"></b></a>` : ''}
        <dl class="wp-plates">
          <div>${si('atk')}<dt>Base ATK</dt><dd>${last[2]}</dd></div>
          ${w.sub ? `<div>${si(SUB_ICON[w.sub])}<dt>${esc(w.sub.replace('Physical DMG Bonus', 'Physical DMG'))}</dt><dd>${subVal(w, last[3])}</dd></div>` : ''}
        </dl>
      </div>`;
  }

  function main(w) {
    const last = top(w);
    const total = {};
    let coins = 0;
    w.asc.forEach(([c, cost]) => {
      coins += c;
      Object.entries(cost).forEach(([id, n]) => (total[id] = (total[id] || 0) + n));
    });
    const forgeIds = new Set();
    if (w.forge) Object.keys(total).forEach((id) => id.startsWith('114') && forgeIds.add(id));
    const p = w.passive;
    const levels = w.stats
      .map(([lv, asc, atk, sub]) => `<tr${asc ? ' class="is-asc"' : ''}><th scope="row">${lv}${asc ? '<i>+</i>' : ''}</th><td>${atk}</td>${w.sub ? `<td>${subVal(w, sub)}</td>` : ''}</tr>`)
      .join('');
    const phases = w.asc
      .map(([c, cost], i) => {
        const from = w.stats[i * 2 + 1] ? w.stats[i * 2 + 1][0] : '';
        const to = w.stats[i * 2 + 3] ? w.stats[i * 2 + 3][0] : '';
        const chips = Object.entries(cost)
          .sort((a, b) => a[0] - b[0])
          .map(([id, n]) => {
            const it = items[id] || ['Unknown', 1, ''];
            return `<li title="${esc(it[0])}"><span class="gi-tile r${it[1]}">${it[2] ? `<img src="${esc(it[2])}" alt="${esc(it[0])}" loading="lazy" decoding="async">` : ''}</span><b>${num(n)}</b></li>`;
          })
          .join('');
        return `<li><span class="wp-phase"><b>${i + 1}</b>Lv ${from} &rarr; ${to}</span><ul class="wp-chips">${chips}</ul><span class="wp-phase-mora">${num(c)}</span></li>`;
      })
      .join('');
    const users = (feed.characters || []).filter((c) => c.weapon === w.type).sort((a, b) => b.rarity - a.rarity || b.release - a.release);
    const SHOW = 12;
    const sections = [];
    sections.push(
      p
        ? `<section class="wp-d-sec" id="wp-s-passive" data-jump="Passive"><div class="wp-d-head"><h3>${esc(p.name)}</h3>
            ${w.rarity > 2 ? `<div class="gi-tray gi-tray--sm wp-ref" role="group" aria-label="Refinement">${[0, 1, 2, 3, 4].map((r) => `<button type="button" class="gi-tab${r === refine ? ' active' : ''}" data-r="${r}" aria-pressed="${r === refine}">R${r + 1}</button>`).join('')}</div>` : ''}</div>
            ${w.rarity > 2 ? `<ol class="wp-pips" id="wpPips" aria-hidden="true">${[0, 1, 2, 3, 4].map((r) => `<li${r <= refine ? ' class="on"' : ''}></li>`).join('')}</ol>` : ''}
            <p class="wp-passive" id="wpPassive">${passiveText(p, refine)}</p>
            ${p.v && p.v.length ? '<p class="wp-quiet">Highlighted numbers change with refinement.</p>' : ''}</section>`
        : '<section class="wp-d-sec" id="wp-s-passive" data-jump="Passive"><p class="wp-label">Weapon passive</p><p class="wp-quiet">None: 1- and 2-star weapons have no passive and can\'t be refined.</p></section>'
    );
    sections.push(`<section class="wp-d-sec" id="wp-s-stats" data-jump="Stats"><div class="wp-d-head"><h3>Stats by level</h3></div>
        <table class="wp-levels"><thead><tr><th scope="col">Lv</th><th scope="col">Base ATK</th>${w.sub ? `<th scope="col">${esc(w.sub)}</th>` : ''}</tr></thead><tbody>${levels}</tbody></table>
        <p class="wp-quiet">+ = after ascending at that level.</p></section>`);
    if (w.asc.length)
      sections.push(`<section class="wp-d-sec" id="wp-s-asc" data-jump="Materials"><div class="wp-d-head"><h3>Materials to level ${last[0]}</h3></div>
          ${domain(w)}
          <div class="wp-series-list">${series(total, forgeIds)}</div>
          <div class="wp-mora"><img src="https://gi.yatta.moe/assets/UI/UI_ItemIcon_202.png" alt="" loading="lazy" decoding="async"><span>Mora</span><b>${num(coins)}</b></div>
          <details class="wp-phases"><summary>Each ascension phase</summary><ol>${phases}</ol></details></section>`);
    if (users.length)
      sections.push(`<section class="wp-d-sec" id="wp-s-who" data-jump="Who"><div class="wp-d-head"><h3>Who can equip it</h3>
          <a class="gi-key gi-all" href="/genshin-impact/characters?view=az&amp;weapon=${w.type.toLowerCase()}">All ${esc(w.type.toLowerCase())} users<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a></div>
          <ul class="wp-who">${users
            .slice(0, SHOW)
            .map((c) => `<li title="${esc(c.name)}"><span class="gi-tile r${c.rarity}"><img src="${esc(c.icon)}" alt="${esc(c.name)}" loading="lazy" decoding="async"></span>${c.element ? `<img class="wp-who-el" src="${elIcon(c.element.toLowerCase())}" alt="">` : ''}</li>`)
            .join('')}${users.length > SHOW ? `<li class="wp-who-more">+${users.length - SHOW}</li>` : ''}</ul>
          <p class="wp-quiet">Every ${esc(w.type.toLowerCase())} user can equip it. Who it suits best isn't listed here.</p></section>`);
    if (w.desc)
      sections.push(`<section class="wp-d-sec" id="wp-s-lore"><blockquote class="wp-desc"><p>${esc(w.desc).replace(/\[\[(.*?)\]\]/g, '$1').replace(/\n/g, '<br>')}</p><footer>In-game description</footer></blockquote></section>`);
    return sections.join('');
  }

  // Jump tray: one key per section, the one in view lit (IntersectionObserver on the drawer's scroller).
  let spy = null;
  function jumpTray() {
    const secs = [...$('wpDMain').querySelectorAll('[data-jump]')];
    $('wpJump').innerHTML = `<div class="gi-tray gi-tray--sm">${secs.map((s, i) => `<button type="button" class="gi-tab${i ? '' : ' active'}" data-to="${s.id}">${s.dataset.jump}</button>`).join('')}</div>`;
    if (spy) spy.disconnect();
    spy = BAG.observer(IntersectionObserver, 
      (ents) => {
        const vis = ents.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (!vis) return;
        $('wpJump').querySelectorAll('.gi-tab').forEach((b) => b.classList.toggle('active', b.dataset.to === vis.target.id));
      },
      { root: scroller(), rootMargin: '-30% 0px -60% 0px' }
    );
    secs.forEach((s) => spy.observe(s));
  }
  BAG.on($('wpJump'), 'click', (e) => {
    const b = e.target.closest('[data-to]');
    if (!b) return;
    const s = $(b.dataset.to);
    const sc = scroller();
    sc.scrollTo({ top: sc.scrollTop + s.getBoundingClientRect().top - sc.getBoundingClientRect().top - $('wpJump').offsetHeight - 8, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  });

  // Prev / next walk the cards in the order they're shown now (view + filters).
  const order = () => shown.map((w) => w.id);
  function position() {
    const ids = order();
    const i = open ? ids.indexOf(open.id) : -1;
    $('wpDPos').textContent = open ? `${open.type}${i > -1 ? ` · ${i + 1} of ${ids.length}` : ''}` : '';
    $('wpDPrev').disabled = i < 1;
    $('wpDNext').disabled = i < 0 || i >= ids.length - 1;
  }
  function step(d) {
    const ids = order();
    const i = ids.indexOf(open && open.id);
    const w = i > -1 && all.find((x) => x.id === ids[i + d]);
    if (w) show(w);
  }
  BAG.on($('wpDPrev'), 'click', () => step(-1));
  BAG.on($('wpDNext'), 'click', () => step(1));
  BAG.on(dlg, 'keydown', (e) => {
    if (e.target.closest('input, textarea') || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'ArrowLeft') step(-1);
    else if (e.key === 'ArrowRight') step(1);
    else return;
    e.preventDefault();
  });

  function show(w, from) {
    if (!dlg.open) opener = from || null;
    open = w;
    refine = 0;
    dlg.className = `wp-drawer r${w.rarity}`;
    $('wpDIco').innerHTML = `<img src="${esc(w.icon)}" alt="">`;
    $('wpHeroIn').innerHTML = hero(w);
    $('wpDMain').innerHTML = main(w);
    jumpTray();
    position();
    body.scrollTop = $('wpDInfo').scrollTop = 0;
    sheet.style.transform = '';
    if (!dlg.open) dlg.showModal();
    GI.countdowns();
    save();
  }
  // Close with the slide-out (the <dialog> itself closes instantly), unless motion is reduced.
  function hide() {
    if (!dlg.open || dlg.classList.contains('is-closing')) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return dlg.close();
    dlg.classList.add('is-closing');
    setTimeout(() => dlg.close(), 220);
  }
  BAG.on(dlg, 'cancel', (e) => {
    e.preventDefault(); // Esc: animate out too
    hide();
  });
  BAG.on(dlg, 'close', () => {
    dlg.classList.remove('is-closing');
    sheet.style.transform = '';
    const was = open;
    open = null;
    save();
    const b = opener || (was && document.querySelector(`.wl-row[data-id="${was.id}"]`));
    if (b) b.focus({ preventScroll: true });
    opener = null;
  });
  BAG.on(dlg, 'click', (e) => {
    if (e.target === dlg) return hide(); // the dim backdrop
    const r = e.target.closest('[data-r]');
    if (r && open && open.passive) {
      refine = +r.dataset.r;
      $('wpPassive').innerHTML = passiveText(open.passive, refine);
      dlg.querySelectorAll('.wp-ref .gi-tab').forEach((b) => {
        const on = +b.dataset.r === refine;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', on);
      });
      dlg.querySelectorAll('#wpPips li').forEach((li, i) => li.classList.toggle('on', i <= refine));
    }
  });
  BAG.on($('wpDClose'), 'click', hide);
  BAG.on($('wpDCopy'), 'click', () => {
    const k = $('wpDCopy');
    navigator.clipboard
      .writeText(location.href)
      .then(() => {
        k.classList.add('is-done');
        k.querySelector('span').textContent = 'Copied';
        setTimeout(() => {
          k.classList.remove('is-done');
          k.querySelector('span').textContent = 'Copy link';
        }, 1600);
      })
      .catch(() => {});
  });

  // Phones: drag the grip / header down (or pull the content down at the top) to close.
  GI.sheetDrag(sheet, [$('wpGrip'), $('wpDBar')], body, hide);

  BAG.on($('wlList'), 'click', (e) => {
    if (e.target.closest('#wlMore')) {
      every = true;
      render();
      return $('wlList').querySelectorAll('.wl-row')[SHOW].focus({ preventScroll: true });
    }
    const b = e.target.closest('.wl-row');
    const w = b && all.find((x) => x.id === +b.dataset.id);
    if (w) show(w, b);
  });

  paint();
  BAG.interval(GI.countdowns, 1000);

  Promise.all([
    GI.fetch('/genshin-weapons.json').then((r) => {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }),
    GI.feed.catch(() => ({})), // the feed only adds extras (live wish, wielders): the page works without it
  ])
    .then(([db, f]) => {
      all = db.weapons || [];
      items = db.items || {};
      if (!all.length) throw new Error('no weapons');
      feed = f || feed;
      const now = Date.now() / 1000;
      wish = (feed.banners || []).find((b) => /weapon/i.test(b.name) && (b.weapons || []).length && GI.srvEnd(b.end) > now) || null;
      subs = [...new Set(all.map((w) => w.sub || 'None'))].sort((a, b) => (a === 'None') - (b === 'None') || a.localeCompare(b));
      const s = (url.get('sub') || '').toLowerCase();
      state.sub = subs.some((x) => subKey(x) === s) ? s : '';
      $('wlSub').innerHTML = opts('Any substat', subs.map((x) => [subKey(x), x === 'None' ? 'No substat' : x.replace('Physical DMG Bonus', 'Physical DMG')]));
      // Klee's line: the 5-stars on the weapon wish, which head the list.
      const five = wish ? wish.weapons.map((x) => all.find((w) => w.name === x.name)).filter((w) => w && w.rarity === 5).map((w) => w.name) : [];
      if (five.length) $('wlKlee').textContent = `${five.join(' and ')} ${five.length > 1 ? 'are' : 'is'} on the weapon wish right now, so Klee put ${five.length > 1 ? 'them' : 'it'} on top!`;
      render();
      const pick = url.get('w') && all.find((w) => slug(w) === url.get('w'));
      if (pick) show(pick);
    })
    .catch((err) => {
      console.error('Weapons failed to load:', err);
      $('wlList').innerHTML = "<p class=\"gi-none\">Couldn't load the weapons right now. Try again in a bit.</p>";
    });
}
