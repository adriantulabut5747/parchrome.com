// @ts-nocheck -- draws strings of HTML into the lists the React markup leaves for it (see Wired.tsx and dom.ts), as
// the old page's code did. Fetches are counted by the loading layer; every listener and timer goes in BAG.
// Genshin Impact rerun tracker (/genshin-impact/reruns). Every character's wish history since 1.0 from
// /genshin-history.json (scripts/genshin-feed.py: paimon.moe's banner list + our live feed), drawn against the
// roster in /genshin-feed.json. Styles: reruns.css.
//
// Sections it fills: Longest waits (#rtTop), Every character (filters + #rtList, state kept in the address),
// Every wish (#rtMajor + #rtWishes) and Rerun records (#rtRecs + #rtHist). Any face with data-go="<name>"
// opens that character's row.
//
// Counting rules (shown on the page in .gi-note):
// - A 5-star's runs = Event Wishes + Chronicled Wishes (both let you aim for them).
//   Standard-banner 5-stars only ever show up in Chronicled Wishes: left out.
// - A 4-star's runs = Event Wishes only. paimon lists a Chronicled Wish's whole 4-star
//   pool as "featured" (50 names in 6.7), which isn't a rate-up.
// - A gap = days from the end of one banner to the start of their next (overlaps skipped).
import { makeGI, type Bag } from './dom';

export function wire(root: HTMLElement, BAG: Bag) {
  const GI = makeGI(BAG);

  const { $, esc, now, MONTHS, tile, elIcon } = GI;
  const DAY = 86400;
  // History times are Asia server time (UTC+8); dates are shown as that day.
  const asia = (t) => new Date((t + 8 * 3600) * 1000);
  const month = (t) => MONTHS[asia(t).getUTCMonth()] + ' ' + asia(t).getUTCFullYear();
  const date = (t, yr) => {
    const d = asia(t);
    return MONTHS[d.getUTCMonth()] + ' ' + d.getUTCDate() + (yr ? ', ' + d.getUTCFullYear() : '');
  };
  const span = (s, e) => (asia(s).getUTCFullYear() === asia(e).getUTCFullYear() ? date(s) : date(s, true)) + ' – ' + date(e, true);
  const days = (a, b) => Math.round((b - a) / DAY);
  const plural = (n, w) => n.toLocaleString() + ' ' + w + (n === 1 ? '' : 's');
  const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const ELEMENTS = ['Pyro', 'Hydro', 'Anemo', 'Electro', 'Dendro', 'Cryo', 'Geo'];
  const SHOW = 15; // characters listed before "Show all"
  const QUARTER = 365.25 / 4; // three months: the gap chart's step
  const CHEV = '<svg class="rr-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>';

  let rows = { 5: [], 4: [] };
  let byName = {}; // roster entry by name
  let rowOf = {}; // tracker row by name
  let T0 = 0;

  // ---- STATE (kept in the address, like the Characters page) ----
  const SORTS = {
    wait: (a, b) => b.wait - a.wait || a.c.name.localeCompare(b.c.name),
    runs: (a, b) => b.list.length - a.list.length || b.wait - a.wait,
    new: (a, b) => b.debut - a.debut || a.c.name.localeCompare(b.c.name),
    az: (a, b) => a.c.name.localeCompare(b.c.name),
  };
  const url = new URLSearchParams(location.search);
  const pick = (v, list, d) => list.find((x) => x.toLowerCase() === (v || '').toLowerCase()) || d;
  const state = {
    rarity: url.get('r') === '4' ? 4 : 5,
    sort: pick(url.get('sort'), Object.keys(SORTS), 'wait'),
    el: pick(url.get('el'), ELEMENTS, ''),
    q: url.get('q') || '',
  };
  let topRarity = 5;
  let all = false; // the whole list, not just the first SHOW
  function save() {
    const p = new URLSearchParams();
    if (state.rarity === 4) p.set('r', '4');
    if (state.sort !== 'wait') p.set('sort', state.sort);
    if (state.el) p.set('el', state.el.toLowerCase());
    if (state.q.trim()) p.set('q', state.q.trim());
    const qs = p.toString();
    history.replaceState(history.state, '', location.pathname + (qs ? '?' + qs : '') + location.hash);
  }

  // ---- DATA ----
  // Chronicled Wishes take the version of the Event Wish running when they start
  // (paimon labels one of them by an older version).
  function normalize(banners) {
    const events = banners.filter((b) => b.kind === 'event');
    return banners.map((b) => {
      let v = b.version;
      if (b.kind === 'chronicled') {
        const host = events.filter((e) => e.start <= b.start).pop();
        if (host) v = host.version;
      }
      return { s: b.start, e: b.end, v, chron: b.kind === 'chronicled', five: b.five || [], four: b.four || [] };
    });
  }

  // One entry per character: every phase they were featured in, oldest first.
  function build(banners) {
    const runs = {};
    banners.forEach((b) => {
      b.five.forEach((n) => (runs[n] = runs[n] || []).push(b));
      if (!b.chron) b.four.forEach((n) => (runs[n] = runs[n] || []).push(b));
    });
    const t = now();
    const out = { 5: [], 4: [] };
    Object.entries(runs).forEach(([name, list]) => {
      const c = byName[name];
      if (!c || !out[c.rarity]) return;
      list = list.filter((b) => c.rarity === 5 || !b.chron).sort((a, b) => a.s - b.s);
      if (c.rarity === 5 && !list.some((b) => !b.chron)) return; // standard banner 5-star
      // Each run: its event-run number, and the gap since the banner before it.
      let end = 0;
      let prev = null;
      let n = 0;
      const gaps = [];
      const mine = list.map((b) => {
        const r = { b, s: b.s, e: b.e, v: b.v, chron: b.chron, n: b.chron ? 0 : ++n, live: b.s <= t && t < b.e };
        if (prev && b.s > end) gaps.push({ d: (r.gap = days(end, b.s)), from: prev, to: r });
        if (b.e > end) {
          end = b.e;
          prev = r;
        }
        return r;
      });
      const live = mine.find((r) => r.live);
      const ended = mine.filter((r) => r.e <= t);
      const lastEnd = ended.length ? Math.max(...ended.map((r) => r.e)) : t;
      const last = live || mine.reduce((a, r) => (r.e > a.e ? r : a));
      const avg = gaps.length ? Math.round(gaps.reduce((a, g) => a + g.d, 0) / gaps.length) : 0;
      const wait = live ? 0 : Math.floor((t - lastEnd) / DAY);
      const row = {
        c,
        list: mine,
        gaps,
        last,
        live,
        events: n,
        wait,
        avg,
        longest: gaps.reduce((a, g) => (!a || g.d > a.d ? g : a), null),
        debut: mine[0].s,
      };
      out[c.rarity].push(row);
      rowOf[name] = row;
    });
    return out;
  }

  // ---- PIECES ----
  const pos = (s, e) => {
    const all = now() - T0;
    return `left:${(((s - T0) / all) * 100).toFixed(2)}%;width:${(((Math.min(e, now()) - s) / all) * 100).toFixed(2)}%`;
  };
  const and = (names) => esc(names.length < 3 ? names.join(' & ') : names.slice(0, -1).join(', ') + ' & ' + names[names.length - 1]);
  // One rerun so far isn't a habit yet.
  const usual = (r, word) => (!r.avg ? 'never rerun yet' : r.gaps.length > 1 ? 'usually ' + word(r.avg) : word(r.avg) + ' last time');
  // A face that opens that character's row (any data-go, see the click handler).
  function face(name) {
    const c = byName[name];
    if (!c) return '';
    const inner = tile(c.icon, c.rarity, name);
    return rowOf[name] ? `<button type="button" class="rr-face" data-go="${esc(name)}" aria-label="${esc(name)}: open their banner history">${inner}</button>` : `<span class="rr-face">${inner}</span>`;
  }

  // ---- LONGEST WAITS: the top five, wish-card art ----
  function top() {
    const list = rows[topRarity].filter((r) => !r.live).sort(SORTS.wait).slice(0, 5);
    $('rtTop').innerHTML = list
      .map(
        (r) => `<button type="button" class="rr-card r${r.c.rarity}" data-go="${esc(r.c.name)}">
          ${r.c.strip ? `<img src="${esc(r.c.strip)}" alt="" loading="lazy" decoding="async">` : ''}
          <span>
            <b>${esc(r.c.name)}</b>
            <strong>${plural(r.wait, 'day')}</strong>
            <small class="rr-usual">${usual(r, (n) => plural(n, 'day'))}</small>
            <small>Last in ${month(r.last.s)}</small>
          </span>
        </button>`
      )
      .join('');
  }

  // ---- EVERY CHARACTER: one row each ----
  function row(r) {
    const c = r.c;
    const ticks = r.list.map((x) => `<i class="${x.chron ? 'is-chron' : ''}${x === r.last ? ' is-last' : ''}" style="${pos(x.s, x.e)}"></i>`).join('');
    const wait = r.live
      ? `<span class="rr-now">On a banner now</span><small>until ${date(r.live.e)}</small>`
      : `<b>${plural(r.wait, 'day')}</b><small>${usual(r, (n) => n.toLocaleString())}</small>`;
    return `<details class="rr-row" id="c-${slug(c.name)}" data-name="${esc(c.name)}">
      <summary>${tile(c.icon, c.rarity, '')}
        <div class="rr-who"><b>${esc(c.name)}</b><small>${c.element ? `<img src="${elIcon(c.element.toLowerCase())}" alt="">` : ''}${[c.element, c.weapon].filter(Boolean).map(esc).join(' &middot; ')}</small></div>
        <div class="rr-line" aria-hidden="true">${ticks}</div>
        <div class="rr-last"><b>${month(r.last.s)}</b><small><span class="rr-ver-no">v${esc(r.last.v)} &middot; </span>${plural(r.list.length, 'banner')}</small></div>
        <div class="rr-wait">${wait}</div>
        ${CHEV}
      </summary>
      <div class="rr-open"></div>
    </details>`;
  }

  // Opened: the sums, then every banner, newest first. Built on first open.
  function fill(d) {
    const box = d.querySelector('.rr-open');
    if (box.firstChild) return;
    const r = rowOf[d.dataset.name];
    const name = r.c.name;
    const bits = [`First banner <b>${month(r.debut)}</b>`];
    if (r.gaps.length > 1) bits.push(`Usual wait <b>${plural(r.avg, 'day')}</b>`);
    if (r.gaps.length > 1) bits.push(`Longest wait <b>${plural(r.longest.d, 'day')}</b>`);
    const log = r.list
      .map((x, i) => {
        const co = x.b.five.concat(x.chron ? [] : x.b.four).filter((n) => n !== name);
        return `<li><b>${esc(x.v)}</b>
          <span>${esc(span(x.s, x.e))}${x.live || x.chron ? `<small>${[x.live && 'On now', x.chron && 'Chronicled Wish'].filter(Boolean).join(', ')}</small>` : ''}</span>
          <span>${i ? (x.gap ? `Back after ${plural(x.gap, 'day')}` : '') : 'First banner'}</span>
          <span class="rr-with">${co.map(face).join('')}</span></li>`;
      })
      .reverse()
      .join('');
    box.innerHTML = `<div class="rr-sum">${bits.map((b) => `<span>${b}</span>`).join('')}${GI.charHas(name) ? `<a class="gi-key" href="${GI.charHref(name)}">Character page</a>` : ''}</div><ol class="rr-log">${log}</ol>`;
  }

  const filtering = () => !!(state.el || state.q.trim());
  function filtered() {
    const q = state.q.trim().toLowerCase();
    return rows[state.rarity].filter((r) => (!state.el || r.c.element === state.el) && (!q || r.c.name.toLowerCase().includes(q)));
  }
  function render() {
    const list = filtered().sort(SORTS[state.sort]);
    const some = !all && !filtering() && list.length > SHOW;
    $('rtList').innerHTML = list.length
      ? (some ? list.slice(0, SHOW) : list).map(row).join('') + (some ? `<button type="button" class="rr-more" id="rtMore">Show all ${list.length}</button>` : '')
      : `<p class="rr-empty">No ${state.rarity}★ character matches that.</p>`;
    $('rtCount').textContent = filtering() ? `${list.length} of ${rows[state.rarity].length} characters` : `${list.length} characters`;
    $('rtClear').hidden = !filtering();
    save();
  }
  BAG.on($('rtList'), 'click', (e) => {
    if (!e.target.closest('#rtMore')) return;
    all = true;
    render();
    $('rtList').children[SHOW].firstElementChild.focus({ preventScroll: true });
  });
  BAG.on($('rtList'), 'toggle', (e) => e.target.open && fill(e.target), true);

  // Trays: the picked button raised, the rest in the well.
  function tray(id, get, set) {
    const el = $(id);
    const paint = () =>
      el.querySelectorAll('.gi-tab').forEach((b) => {
        const on = b.dataset.v === String(get());
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', on);
      });
    BAG.on(el, 'click', (e) => {
      const b = e.target.closest('.gi-tab');
      if (!b) return;
      set(b.dataset.v);
      paint();
    });
    paint();
    return paint;
  }
  function clear() {
    state.el = state.q = '';
    $('rtQ').value = '';
    paints.forEach((p) => p());
    render();
  }

  // Open one character's row: switch rarity, drop filters or the short list if they hide it, scroll to it.
  function go(name) {
    const r = rowOf[name];
    if (!r) return;
    const id = 'c-' + slug(name);
    if (!filtered().includes(r)) {
      state.rarity = r.c.rarity;
      clear();
    }
    if (!$(id)) {
      all = true;
      render();
    }
    const d = $(id);
    d.open = true;
    fill(d);
    d.scrollIntoView({ block: d.offsetHeight > innerHeight - 240 ? 'start' : 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    d.firstElementChild.focus({ preventScroll: true });
    d.classList.remove('is-flash');
    void d.offsetWidth;
    d.classList.add('is-flash');
    history.replaceState(history.state, '', location.pathname + location.search + '#' + id);
  }
  BAG.on(document, 'click', (e) => {
    const b = e.target.closest('[data-go]');
    if (!b) return;
    e.preventDefault();
    go(b.dataset.go);
  });

  // The axis over the timelines: a band per major version (1.x, 2.x...). The same bands sit behind
  // every row's line (--bands), so a mark reads against its version.
  function axis(banners) {
    const at = (t) => ((t - T0) / (now() - T0)) * 100;
    const list = majors(banners).map((m) => ({ m, a: at(banners.find((b) => !b.chron && major(b) === m).s) }));
    const to = (i) => (i + 1 < list.length ? list[i + 1].a : 100);
    $('all').style.setProperty('--bands', `linear-gradient(90deg, ${list.map((x, i) => `rgba(255,255,255,${i % 2 ? 0.045 : 0}) ${x.a.toFixed(2)}% ${to(i).toFixed(2)}%`).join(', ')})`);
    $('rtAxis').innerHTML = list.map((x, i) => `<span style="left:${x.a.toFixed(2)}%;width:${(to(i) - x.a).toFixed(2)}%">${esc(x.m)}.x</span>`).join('');
  }

  // ---- EVERY WISH: pick a major version, then a row per version, newest first ----
  const major = (b) => String(b.v).split('.')[0];
  const majors = (banners) => [...new Set(banners.map(major))];
  function wishes(banners) {
    const list = majors(banners).reverse();
    let on = list[0];
    const t = now();
    const phase = (b) => {
      const isNow = b.s <= t && t < b.e;
      return `<div class="rr-ph${b.chron ? ' is-chron' : ''}"><span>${b.five.map(face).join('')}</span>
        <p><b>${b.chron ? 'Chronicled Wish' : and(b.five)}</b>${esc(span(b.s, b.e))}${isNow ? ' &middot; <em>On now</em>' : ''}${b.chron ? '' : `<br>${esc(b.four.join(', '))}`}</p></div>`;
    };
    const draw = () => {
      const mine = banners.filter((b) => major(b) === on);
      $('rtWishes').innerHTML = [...new Set(mine.map((b) => b.v))]
        .reverse()
        .map((v) => `<div class="rr-ver"><h3>${esc(v)}</h3><div class="rr-phs">${mine.filter((b) => b.v === v).map(phase).join('')}</div></div>`)
        .join('');
    };
    $('rtMajor').innerHTML = list.map((m) => `<button type="button" class="gi-tab" data-v="${esc(m)}">${esc(m)}.x</button>`).join('');
    tray('rtMajor', () => on, (v) => ((on = v), draw()));
    draw();
  }

  // ---- RERUN RECORDS: a row each + how long a 5-star's rerun takes ----
  function records() {
    const five = rows[5];
    const gaps = five.flatMap((r) => r.gaps.map((g) => Object.assign({ r }, g)));
    const most = (list, key) => {
      const max = Math.max(...list.map(key));
      return { max, who: list.filter((r) => key(r) === max).map((r) => r.c.name) };
    };
    const line = (label, names, detail, value) =>
      `<div class="rr-rec">${face(names[0])}<p>${label}<b>${names.length > 3 ? and(names.slice(0, 2)) + ` and ${names.length - 2} more` : and(names)}</b>${detail}</p><strong>${value}</strong></div>`;
    const sorted = gaps.map((g) => g.d).sort((a, b) => a - b);
    const median = sorted[Math.floor(sorted.length / 2)];
    const longest = gaps.reduce((a, g) => (!a || g.d > a.d ? g : a), null);
    const quickest = gaps.reduce((a, g) => (!a || g.d < a.d ? g : a), null);
    const fiveTop = most(five, (r) => r.list.length);
    const fourTop = most(rows[4], (r) => r.events);
    const once = five.filter((r) => r.list.length === 1 && !r.live).sort(SORTS.wait);
    const trip = (g) => `${esc(g.from.v)} to ${esc(g.to.v)}`;
    $('rtRecs').innerHTML =
      (longest ? line('Longest wait for a rerun', [longest.r.c.name], trip(longest), plural(longest.d, 'day')) : '') +
      (quickest ? line('Quickest comeback', [quickest.r.c.name], trip(quickest), plural(quickest.d, 'day')) : '') +
      line('Most banners, 5★', fiveTop.who, '', plural(fiveTop.max, 'banner')) +
      line('Most banners, 4★', fourTop.who, '', plural(fourTop.max, 'banner')) +
      (once.length ? line('Longest without a rerun, 5★', [once[0].c.name], once.length > 1 ? `One of ${once.length} who never had one` : '', plural(once[0].wait, 'day')) : '');

    // The chart: every 5-star comeback in three-month steps. The step holding the median is lit.
    if (!sorted.length) return;
    const bins = Array.from({ length: Math.floor(sorted[sorted.length - 1] / QUARTER) + 1 }, () => []);
    gaps.sort((a, b) => a.d - b.d).forEach((g) => bins[Math.floor(g.d / QUARTER)].push(g.r.c.name));
    const peak = Math.max(...bins.map((b) => b.length));
    const mid = Math.floor(median / QUARTER);
    const n = bins.length;
    $('rtHistSub').innerHTML = `Limited 5★ characters have come back ${sorted.length} times. Half of those took <b>${plural(median, 'day')}</b> or less, about ${Math.round(median / 42)} versions.`;
    $('rtHist').innerHTML =
      `<div class="rr-bars" style="--n:${n}">${bins
        .map((who, i) => {
          if (!who.length) return '<div class="rr-bin"></div>';
          const names = [...new Set(who)];
          return `<div class="rr-bin${i === mid ? ' is-mid' : ''}${i < n / 3 ? ' at-start' : i > (n * 2) / 3 ? ' at-end' : ''}" tabindex="0">${who.length}<i style="--h:${(who.length / peak).toFixed(3)}"></i>
            <span class="rr-tip"><b>${i ? `${i * 3} to ${i * 3 + 3} months` : 'Under 3 months'}</b>${esc(names.slice(0, 6).join(', '))}${names.length > 6 ? ` and ${names.length - 6} more` : ''}</span></div>`;
        })
        .join('')}</div><div class="rr-years"><span style="left:0">0</span>${Array.from({ length: Math.floor((n - 1) / 4) }, (_, i) => `<span style="left:${(((i + 1) * 4) / n) * 100}%">${plural(i + 1, 'year')}</span>`).join('')}</div>`;
  }

  // ---- CONTROLS ----
  $('rtEl').innerHTML =
    '<button type="button" class="gi-tab" data-v="">All</button>' +
    ELEMENTS.map((e) => `<button type="button" class="gi-tab" data-v="${e}" aria-label="${e}" title="${e}"><img src="${elIcon(e.toLowerCase())}" alt=""></button>`).join('');
  $('rtQ').value = state.q;

  let paints = [];
  Promise.all([
    GI.feed,
    GI.fetch('/genshin-history.json').then((r) => {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }),
  ])
    .then(([feed, hist]) => {
      const banners = normalize(hist.banners || []);
      byName = Object.fromEntries((feed.characters || []).map((c) => [c.name, c]));
      T0 = banners.length ? banners[0].s : now() - 365 * DAY;
      rows = build(banners);
      axis(banners);
      paints = [
        tray('rtRarity', () => state.rarity, (v) => ((state.rarity = +v), render())),
        tray('rtSort', () => state.sort, (v) => ((state.sort = v), render())),
        tray('rtEl', () => state.el, (v) => ((state.el = v), render())),
      ];
      tray('rtTopR', () => topRarity, (v) => ((topRarity = +v), top()));
      BAG.on($('rtQ'), 'input', (e) => {
        state.q = e.target.value;
        render();
      });
      BAG.on($('rtClear'), 'click', () => {
        clear();
        $('rtQ').focus();
      });
      top();
      render();
      wishes(banners);
      records();
      // A shared link to one character (#c-<name>) opens their row.
      const hash = location.hash.slice(3);
      const hit = hash && Object.values(rowOf).find((r) => slug(r.c.name) === hash);
      if (hit) BAG.later(300, () => go(hit.c.name));
    })
    .catch((err) => {
      console.error('Rerun data failed to load:', err);
      $('rtList').innerHTML = '<p class="rr-empty">Couldn\'t load the banner history right now. Try again in a bit.</p>';
      root.querySelectorAll('[data-needs]').forEach((el) => (el.hidden = true));
    });
}
