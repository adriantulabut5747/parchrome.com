// @ts-nocheck -- the old page's own drawing code (genshin-achievements.js), kept as it was so the page reads and looks the
// same; it fills the lists the React markup leaves for it (see Wired.tsx and dom.ts). Changes from the old
// file: window.GI is the page's own GI (dom.ts makeGI), fetches are counted by the loading layer, and every
// listener and timer goes in BAG, so all of them go when the page does.
// Genshin Impact -- Achievements (/genshin-impact/achievements, Oct 24 2026). Styles: genshin-achievements.css.
// Data: /genshin-achievements.json (scripts/genshin-feed.py achievements()): `cats` in the game's order, each
// {id, name, slug, medal, card: [namecard name, art] | null, ach: [{n, v, t: [[tier id, text, Primogems, target]],
// tn?: tier names, q?: quests}]}. A tier is one game id, so one tick = one id, the same ids UIAF uses.
// Saved per viewer (try/catch, the page works without): gi-ach = {tier id: unix seconds ticked},
// gi-ach-game = the last in-game count fetched from Enka ({u, nick, n, t}). The rest is in the address:
// ?c=<category slug> &show=todo|done &ver=<major> &q=<search>.
// Everything from the data is third-party text, so it goes through esc() before it reaches markup.
import { makeGI, type Bag } from './dom';

export function wire(root: HTMLElement, BAG: Bag) {
  const GI = makeGI(BAG);

  const { $, esc, PRIMO } = GI;
  const fmt = (n) => n.toLocaleString('en-US');
  const plural = (n, w) => fmt(n) + ' ' + w + (n === 1 ? '' : 's');
  const STAR = 'M12 2.6l2.8 6.1 6.6.7-5 4.5 1.4 6.6L12 17.2l-5.8 3.3 1.4-6.6-5-4.5 6.6-.7z';
  const LOOK_ERR = {
    notFound: 'No player has this UID. Check the number and try again.',
    maintenance: 'Genshin is under maintenance. Try again once it’s over.',
    busy: 'Too many lookups right now. Try again in a minute.',
    enka5xx: 'Enka.Network isn’t answering. Try again in a few minutes.',
  };

  let cats = []; // categories + their counts (n tiers, P Primogems)
  let all = []; // the category list: what the latest version added, then the categories
  let latest = '';
  const T = new Map(); // tier id -> {c, a, k}
  const A = new Map(); // achievement key (its first tier id) -> {c, a}
  const f = { c: null, show: '', ver: '', q: '' };

  const load = (k, d) => {
    try {
      return JSON.parse(localStorage.getItem(k) || d) || JSON.parse(d);
    } catch (e) {
      return JSON.parse(d);
    }
  };
  const store = (k, v) => {
    try {
      localStorage.setItem(k, JSON.stringify(v));
      return true;
    } catch (e) {
      return false;
    }
  };
  let done = load('gi-ach', '{}');
  let game = load('gi-ach-game', 'null');
  function save() {
    $('acSaved').textContent = store('gi-ach', done)
      ? 'Ticks are saved on this device.'
      : 'Couldn’t save: this browser blocks storage. Download a backup before you leave.';
  }

  // ---- COUNTS ----
  const key = (a) => a.t[0][0];
  const nDone = (a) => a.t.reduce((s, t) => s + (done[t[0]] ? 1 : 0), 0);
  function stat(c) {
    let d = 0;
    let p = 0;
    for (const a of c.ach) for (const t of a.t) if (done[t[0]]) (d++, (p += t[2]));
    return { d, p, full: d === c.n };
  }
  function totals() {
    let d = 0;
    let p = 0;
    let cards = 0;
    for (const c of cats) {
      const s = stat(c);
      d += s.d;
      p += s.p;
      if (c.card && s.full) cards++;
    }
    return { d, p, cards };
  }
  const ALL = () => cats.reduce((s, c) => s + c.n, 0);
  const PRIMOS = () => cats.reduce((s, c) => s + c.P, 0);
  const CARDS = () => cats.filter((c) => c.card).length;

  // ---- HEADER FACTS ----
  function facts() {
    const t = totals();
    // Klee's line under the header (Oct 27 2026): your progress once you tick, the totals before. facts() reruns on every tick.
    $('acKlee').textContent = t.d
      ? `You've ticked ${fmt(t.d)} of ${fmt(ALL())}. Klee is proud of you!`
      : `Klee counted ${fmt(ALL())} achievements worth ${fmt(PRIMOS())} Primogems! Tick the ones you've done.`;
  }

  // ---- PROGRESS: three numbers over the checklist ----
  function stats() {
    const t = totals();
    const box = (name, big, small, d, n) => `<li><span>${name}</span><b>${big}</b><small>${small}</small><i style="--p:${(d / n) * 100}%"></i></li>`;
    const pct = t.d && t.d < ALL() ? Math.max(1, Math.floor((t.d / ALL()) * 100)) : Math.round((t.d / ALL()) * 100);
    $('awStats').innerHTML =
      box('Ticked', fmt(t.d), `of ${fmt(ALL())} (${pct}%)`, t.d, ALL()) +
      box('Primogems', PRIMO + fmt(t.p), `${fmt(PRIMOS() - t.p)} left`, t.p, PRIMOS()) +
      box('Namecards', t.cards, `of ${CARDS()}`, t.cards, CARDS());
  }

  // Compare with the game: the in-game count from the same /api/genshin the player page uses (Enka).
  function cmpOut() {
    const out = $('acCmpOut');
    if (!game) return (out.innerHTML = '');
    const t = totals();
    const diff = game.n - t.d;
    const line = !diff
      ? 'Matches your profile.'
      : diff > 0
        ? `${plural(diff, 'achievement')} done in game that ${diff === 1 ? 'isn’t' : 'aren’t'} ticked here.`
        : `${plural(-diff, 'more tick')} here than your profile shows.`;
    out.innerHTML = `<div class="ac-cmp-n"><span><b>${fmt(game.n)}</b><small>In game · ${esc(game.nick || 'UID ' + game.u)}</small></span><span><b>${fmt(t.d)}</b><small>Ticked here</small></span></div><p class="${diff > 0 ? 'is-gap' : ''}">${line}</p>`;
  }
  let asked = '';
  function compare(uid) {
    if (uid === asked) return;
    asked = uid;
    const st = $('acCmp').parentElement.querySelector('.gi-look-status');
    st.classList.remove('is-warn');
    st.textContent = `Looking up UID ${uid}…`;
    GI.fetch(GI.API + '?uid=' + uid)
      .then(async (r) => {
        const d = await r.json().catch(() => ({ error: r.ok ? 'enka5xx' : 'unreachable' }));
        if (!r.ok || d.error) throw d.error || 'unreachable';
        return d;
      })
      .then((d) => {
        const p = d.playerInfo || {};
        if (typeof p.finishAchievementNum !== 'number') throw 'none';
        game = { u: uid, nick: String(p.nickname || '').slice(0, 40), n: p.finishAchievementNum, t: Math.floor(Date.now() / 1000) };
        store('gi-ach-game', game);
        st.textContent = 'From the profile Enka.Network sees. Check again any time.';
        cmpOut();
      })
      .catch((e) => {
        st.classList.add('is-warn');
        st.textContent =
          e === 'none'
            ? 'That profile doesn’t share an achievement count.'
            : LOOK_ERR[e] || 'Couldn’t reach the lookup. Check your connection and try again.';
      })
      .finally(() => (asked = ''));
  }

  // ---- NAMECARDS: the ones you're closest to first, yours last. A card opens its category. ----
  const NC = matchMedia('(max-width: 970px)').matches ? 6 : 8;
  let shelfF = '';
  let shelfAll = false;
  function shelf() {
    const xs = cats.filter((c) => c.card).map((c) => ({ c, s: stat(c) }));
    const got = xs.filter((x) => x.s.full).length;
    const left = (x) => x.c.n - x.s.d;
    const list = xs.filter((x) => !shelfF || (shelfF === 'got') === x.s.full).sort((a, b) => a.s.full - b.s.full || left(a) - left(b));
    $('acShelfF').querySelectorAll('[data-shelf]').forEach((b) => {
      b.classList.toggle('active', b.dataset.shelf === shelfF);
      b.setAttribute('aria-pressed', b.dataset.shelf === shelfF);
    });
    $('acCardsSub').textContent = got ? `You have ${got} of ${CARDS()}. Finish a category to get its namecard.` : 'Finish a category to get its namecard. The quickest come first.';
    $('awCards').innerHTML = list.length
      ? list
          .slice(0, shelfAll ? Infinity : NC)
          .map(
            ({ c, s }) => `<li><button type="button" class="aw-card${s.full ? ' is-got' : ''}" data-c="${c.slug}"><img src="${esc(c.card[1])}" alt="" width="840" height="400" loading="lazy" decoding="async"><b>${esc(c.card[0])}</b><small>${esc(c.name)}</small><em>${s.full ? 'Yours' : c.n - s.d + ' left'}</em></button></li>`,
          )
          .join('')
      : `<li class="gi-none">${shelfF === 'got' ? 'None yet. Tick off a whole category to get its namecard.' : 'You have every namecard!'}</li>`;
    $('awCardsAll').hidden = shelfAll || list.length <= NC;
    $('awCardsAll').textContent = `Show all ${list.length}`;
  }

  // ---- ROWS: the whole row is the tick. With tiers, one row each under the name. ----
  function row(a, c, withCat) {
    const n = a.t.length;
    const tick = (t, k, name) => `<button type="button" class="aw-tick" data-t="${t[0]}" aria-pressed="${!!done[t[0]]}">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${STAR}"/></svg><span>${name ? `<b>${esc(name)}</b>` : ''}<span>${esc(t[1])}</span>${n > 1 ? '' : meta}</span><em>${PRIMO}${t[2]}</em></button>`;
    const info = [withCat ? esc(c.name) : '', a.q ? 'Quest: ' + a.q.map(esc).join(', ') : ''].filter(Boolean).join(' · ');
    const meta = info ? `<small>${info}</small>` : '';
    return `<article class="aw-row" data-a="${key(a)}"${withCat ? ' data-cat' : ''}>${
      n > 1
        ? `<header><b>${esc(a.n)}</b><small>${n} tiers${info ? ' · ' + info : ''}</small></header>${a.t.map((t, k) => tick(t, k, a.tn && a.tn[k] !== a.n ? a.tn[k] : '')).join('')}`
        : tick(a.t[0], 0, a.n)
    }</article>`;
  }

  // ---- CHECKLIST ----
  const bySlug = (s) => all.find((c) => c.slug === s);
  const query = () => (f.q.trim().length >= 2 ? f.q.trim().toLowerCase() : '');
  function shown(a) {
    const d = nDone(a);
    if (f.show === 'todo' && d === a.t.length) return false;
    if (f.show === 'done' && d < a.t.length) return false;
    if (f.ver && a.v.split('.')[0] !== f.ver) return false;
    const q = query();
    return !q || a._s.includes(q);
  }
  function rail() {
    $('acRail').innerHTML = all
      .map(
        (c) =>
          `<button type="button" class="ac-cat" data-c="${c.slug}"><img src="${esc(c.medal)}" alt="" width="40" height="40" loading="lazy"><span class="ac-cat-t"><b>${esc(c.name)}</b><small class="ac-cat-n"></small><i></i></span></button>`,
      )
      .join('');
    $('acRailN').textContent = cats.length + ' categories';
    railPaint();
  }
  function railPaint() {
    const q = query();
    $('acRail')
      .querySelectorAll('.ac-cat')
      .forEach((b) => {
        const c = bySlug(b.dataset.c);
        const s = stat(c);
        b.classList.toggle('is-on', !q && c === f.c);
        b.classList.toggle('is-full', s.full);
        b.classList.toggle('is-off', !!q && !c.ach.some(shown));
        b.setAttribute('aria-current', !q && c === f.c ? 'true' : 'false');
        b.querySelector('.ac-cat-n').textContent = `${s.d} of ${c.n}`;
        b.style.setProperty('--p', (s.d / c.n) * 100 + '%');
      });
    const c = f.c;
    const s = stat(c);
    $('acPick').innerHTML =
      `<img src="${esc(c.medal)}" alt="" width="40" height="40"><span class="ac-pick-t"><small>${q ? 'Searching every category' : 'Category'}</small><b>${esc(c.name)}</b></span><span class="ac-pick-n">${s.d} / ${c.n}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>`;
  }
  function paneHead() {
    const q = query();
    const head = $('acPane').querySelector('.ac-ph');
    if (!head) return;
    if (q) {
      const hits = cats.map((c) => ({ c, l: c.ach.filter(shown) })).filter((x) => x.l.length);
      head.innerHTML = `<div class="ac-ph-t"><h3>${plural(
        hits.reduce((s, x) => s + x.l.length, 0),
        'result',
      )}</h3><p class="ac-ph-reward">for “${esc(f.q.trim())}” in ${plural(hits.length, 'category')}</p></div><div class="ac-ph-keys"><button type="button" class="gi-key" data-clear-q>Clear search</button></div>`;
      return;
    }
    const c = f.c;
    const s = stat(c);
    head.style.setProperty('--card', c.card ? `url('${c.card[1]}')` : 'none');
    head.classList.toggle('is-full', s.full);
    head.innerHTML = `<img class="ac-ph-m" src="${esc(c.medal)}" alt="" width="128" height="128">
      <div class="ac-ph-t"><h3 id="acPName">${esc(c.name)}</h3>
        <p class="ac-ph-reward">${c.card ? (s.full ? `Namecard earned: <b>${esc(c.card[0])}</b>` : `Finish it for the <b>${esc(c.card[0])}</b> namecard`) : c === all[0] ? 'Everything the latest update added.' : 'Grows with every update, so it has no namecard.'}</p></div>
      <div class="ac-ph-keys">
        <button type="button" class="gi-key ac-sq" data-step="-1" aria-label="Previous category"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
        <button type="button" class="gi-key ac-sq" data-step="1" aria-label="Next category"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
      </div>
      <div class="ac-ph-prog"><div class="ac-meter"><i style="--p:${(s.d / c.n) * 100}%"></i></div>
        <p><span><b>${s.d}</b> of ${plural(c.n, 'achievement')}</span><span class="gi-primo">${PRIMO}${fmt(s.p)} of ${fmt(c.P)}</span>
        <button type="button" class="ac-all" data-all>${s.full ? 'Untick all' : 'Tick all'}</button></p></div>`;
  }
  // The rows come 40 at a time, 20 on phones ("Show more"): Wonders of the World alone has 981, which would bury the rest
  // of the page. `entries` = what the filters let through (search adds a header per category).
  const PAGE = matchMedia('(max-width: 970px)').matches ? 20 : 40;
  let entries = [];
  let drawnTo = 0;
  function pane() {
    const q = query();
    entries = [];
    if (q)
      for (const c of cats) {
        const l = c.ach.filter(shown);
        if (l.length) entries.push({ h: c, n: l.length }, ...l.map((a) => ({ a, c })));
      }
    else entries = f.c.ach.filter(shown).map((a) => ({ a, c: f.c === all[0] ? A.get(key(a)).c : f.c }));
    const why =
      f.show === 'todo' && !q && !f.ver
        ? 'Everything here is ticked. Pick another category.'
        : 'Nothing matches. Try another filter or word.';
    $('acPane').innerHTML =
      `<header class="ac-ph"></header><div class="ac-rows" id="acRows">${entries.length ? '' : `<p class="gi-none">${why}</p>`}</div>`;
    drawnTo = 0;
    more();
    paneHead();
  }
  function more() {
    const rows = $('acRows');
    const old = rows.querySelector('.ac-more');
    if (old) old.remove();
    let html = '';
    let n = 0;
    let i = drawnTo;
    for (; i < entries.length && n < PAGE; i++) {
      const e = entries[i];
      if (e.h)
        html += `<h4 class="ac-grp"><button type="button" data-c="${e.h.slug}"><img src="${esc(e.h.medal)}" alt="" width="28" height="28" loading="lazy">${esc(e.h.name)}<small>${e.n}</small></button></h4>`;
      else ((html += row(e.a, e.c, f.c === all[0] && !query())), n++);
    }
    drawnTo = i;
    const left = entries.slice(i).filter((e) => !e.h).length;
    if (left)
      html += `<button type="button" class="aw-more" data-more>Show ${Math.min(PAGE, left)} more</button>`;
    rows.insertAdjacentHTML('beforeend', html);
  }
  function trays() {
    $('acShow')
      .querySelectorAll('[data-show]')
      .forEach((b) => (b.classList.toggle('active', b.dataset.show === f.show), b.setAttribute('aria-pressed', b.dataset.show === f.show)));
    $('acVer').value = f.ver;
    $('acVer').classList.toggle('is-on', !!f.ver);
    const url = new URL(location.href);
    [
      ['c', f.c === all[0] ? '' : f.c.slug],
      ['show', f.show],
      ['ver', f.ver],
      ['q', f.q.trim()],
    ].forEach(([k, v]) => (v ? url.searchParams.set(k, v) : url.searchParams.delete(k)));
    history.replaceState(history.state, '', url);
  }
  function list() {
    trays();
    railPaint();
    pane();
  }
  function openCat(c, go) {
    f.c = c;
    if (f.q) {
      f.q = '';
      $('acQ').value = '';
    }
    list();
    if ($('acSheet').open) closeSheet();
    if (!go && $('acPane').getBoundingClientRect().top < 0) $('acPane').scrollIntoView({ block: 'start' });
    if (go) GI.glide($('checklist')); // from a namecard
    const on = $('acRail').querySelector('.is-on');
    if (on) on.scrollIntoView({ block: 'nearest' });
  }

  // Phones: the categories open as a sheet (the same rail box, moved into the <dialog> and back).
  function openSheet() {
    $('acSheet').append($('acRailBox'));
    $('acSheet').showModal();
    $('acRail').focus({ preventScroll: true }); // not the close key: no focus ring on open
    const on = $('acRail').querySelector('.is-on');
    if (on) on.scrollIntoView({ block: 'center' });
  }
  function closeSheet() {
    $('acSheet').close();
  }
  BAG.on($('acSheet'), 'close', () => $('acPick').after($('acRailBox')));
  BAG.on($('acSheet'), 'click', (e) => e.target === $('acSheet') && closeSheet());

  // ---- REFRESH after a tick: redraw the touched rows in place (keeping focus + open state), then the summaries ----
  function after(keys, pop) {
    for (const k of keys) {
      const { c, a } = A.get(k);
      document.querySelectorAll(`.aw-row[data-a="${k}"]`).forEach((el) => {
        const focus = el.contains(document.activeElement) && document.activeElement.dataset.t;
        el.outerHTML = row(a, c, el.hasAttribute('data-cat'));
        const now = document.querySelector(`.ac-pane .aw-row[data-a="${k}"]`);
        if (focus) now.querySelector(`[data-t="${focus}"]`)?.focus({ preventScroll: true });
        if (pop) now.querySelector(`[data-t="${pop}"]`)?.classList.add('is-pop');
      });
    }
    save();
    facts();
    stats();
    cmpOut();
    railPaint();
    paneHead();
    shelf();
  }
  function setTier(id) {
    const { a, k } = T.get(id);
    const n = nDone(a) === k + 1 && done[id] ? k : k + 1; // tap the top lit star again = untick it
    const now = Math.floor(Date.now() / 1000);
    a.t.forEach((t, i) => {
      if (i < n) done[t[0]] = done[t[0]] || now;
      else delete done[t[0]];
    });
    after([key(a)], n > k ? id : 0);
  }
  let armed = null; // two-step buttons (Untick all, Clear all): the first tap arms, the second does it
  function arm(btn, text, fn) {
    if (armed && armed.btn === btn) {
      clearTimeout(armed.t);
      armed = null;
      return fn();
    }
    if (armed) armed.undo();
    const span = btn.querySelector('span') || btn;
    const was = span.textContent;
    span.textContent = text;
    btn.classList.add('is-armed');
    const undo = () => {
      span.textContent = was;
      btn.classList.remove('is-armed');
    };
    armed = { btn, undo, t: setTimeout(() => (undo(), (armed = null)), 4000) };
  }
  function tickAll(c) {
    const s = stat(c);
    const now = Math.floor(Date.now() / 1000);
    for (const a of c.ach) for (const t of a.t) s.full ? delete done[t[0]] : (done[t[0]] = done[t[0]] || now);
    after([]);
    pane();
  }

  // ---- YOUR DATA: UIAF v1.1 (uigf.org). Export = every ticked tier as status 3 ("reward taken"), current = its
  // target; import = status 2 or 3 counts as done. Unknown ids are skipped and counted. ----
  function exportFile() {
    const listOut = Object.keys(done)
      .map(Number)
      .filter((id) => T.has(id))
      .map((id) => {
        const { a, k } = T.get(id);
        return { id, current: a.t[k][3], status: 3, timestamp: done[id] };
      });
    const body = {
      info: { export_app: 'Parchrome', export_app_version: '1.0', uiaf_version: 'v1.1', export_timestamp: Math.floor(Date.now() / 1000) },
      list: listOut,
    };
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(body)], { type: 'application/json' }));
    a.download = `genshin-achievements-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    say(`Downloaded ${plural(listOut.length, 'tick')} as a UIAF file.`);
  }
  const say = (t, warn) => {
    const m = $('acIoMsg');
    m.textContent = t;
    m.classList.toggle('is-warn', !!warn);
  };
  function importFile(file) {
    if (!file) return;
    if (file.size > 5e6) return say('That file is too big to be an achievement list.', true);
    file
      .text()
      .then((text) => {
        let d;
        try {
          d = JSON.parse(text);
        } catch (e) {
          return say('That isn’t a JSON file.', true);
        }
        if (!d || !Array.isArray(d.list)) return say('That file has no achievement list. It should be a UIAF export.', true);
        const now = Math.floor(Date.now() / 1000);
        const next = $('acReplace').checked ? {} : { ...done };
        let added = 0;
        let unknown = 0;
        for (const it of d.list) {
          const id = it && Number(it.id);
          if (!it || !Number.isInteger(id) || ![2, 3].includes(Number(it.status))) continue;
          if (!T.has(id)) {
            unknown++;
            continue;
          }
          if (!next[id]) added++;
          const ts = Number(it.timestamp);
          next[id] = next[id] || (Number.isFinite(ts) && ts > 1.5e9 && ts < now + 86400 ? Math.floor(ts) : now);
        }
        done = next;
        const from = d.info && typeof d.info.export_app === 'string' ? ' from ' + d.info.export_app.slice(0, 40) : '';
        say(
          `${$('acReplace').checked ? 'Replaced with' : 'Added'} ${plural(added, 'tick')}${from}.${unknown ? ` ${plural(unknown, 'id')} we don't know yet ${unknown === 1 ? 'was' : 'were'} skipped.` : ''}`,
        );
        after([]);
        list();
      })
      .catch(() => say('Couldn’t read that file.', true));
  }

  // ---- EVENTS ----
  BAG.on(document, 'click', (e) => {
    if (!cats.length) return;
    const t = e.target;
    const tick = t.closest('.aw-tick');
    if (tick) return setTier(+tick.dataset.t);
    const cat = t.closest('[data-c]');
    if (cat) {
      const c = bySlug(cat.dataset.c);
      if (c) openCat(c, !cat.closest('#acRailBox') && !cat.closest('.ac-rows'));
      return;
    }
    if (t.closest('[data-more]')) return more();
    const step = t.closest('[data-step]');
    if (step) return openCat(all[(all.indexOf(f.c) + +step.dataset.step + all.length) % all.length]);
    const every = t.closest('[data-all]');
    if (every) return stat(f.c).full ? arm(every, 'Tap again to untick all', () => tickAll(f.c)) : tickAll(f.c);
    if (t.closest('[data-clear-q]')) {
      f.q = $('acQ').value = '';
      return list();
    }
    if (t.closest('#awCardsAll')) {
      shelfAll = true;
      shelf();
      $('awCards').querySelectorAll('button')[NC].focus({ preventScroll: true });
    }
  });
  BAG.on($('acPick'), 'click', openSheet);
  BAG.on($('acSheetClose'), 'click', closeSheet);
  BAG.on($('acShow'), 'click', (e) => {
    const b = e.target.closest('[data-show]');
    if (b) ((f.show = b.dataset.show), list());
  });
  BAG.on($('acVer'), 'change', (e) => ((f.ver = e.target.value), list()));
  BAG.on($('acShelfF'), 'click', (e) => {
    const b = e.target.closest('[data-shelf]');
    if (!b) return;
    shelfF = b.dataset.shelf;
    shelf();
  });
  let qt = 0;
  BAG.on($('acQ'), 'input', () => {
    clearTimeout(qt);
    qt = setTimeout(() => {
      f.q = $('acQ').value;
      list();
    }, 160);
  });
  BAG.on($('acExport'), 'click', exportFile);
  BAG.on($('acImport'), 'change', (e) => {
    importFile(e.target.files[0]);
    e.target.value = '';
  });
  const io = $('data');
  BAG.on(io, 'dragover', (e) => {
    e.preventDefault();
    io.classList.add('is-drop');
  });
  BAG.on(io, 'dragleave', () => io.classList.remove('is-drop'));
  BAG.on(io, 'drop', (e) => {
    e.preventDefault();
    io.classList.remove('is-drop');
    importFile(e.dataTransfer.files[0]);
  });
  BAG.on($('acReset'), 'click', () => {
    const n = Object.keys(done).length;
    if (!n) return say('Nothing to clear yet.');
    arm($('acReset'), `Tap again to clear ${plural(n, 'tick')}`, () => {
      done = {};
      after([]);
      list();
      say('All ticks cleared.');
    });
  });
  // ---- LOAD ----
  GI.fetch('/genshin-achievements.json')
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((db) => {
      latest = db.latest || '';
      cats = (db.cats || []).filter((c) => c.ach && c.ach.length);
      if (!cats.length) throw new Error('empty');
      for (const c of cats) {
        c.n = 0;
        c.P = 0;
        for (const a of c.ach) {
          a._s = [a.n, ...(a.tn || []), ...a.t.map((t) => t[1]), ...(a.q || []), c.name].join(' ').toLowerCase();
          A.set(key(a), { c, a });
          a.t.forEach((t, k) => {
            T.set(t[0], { c, a, k });
            c.n++;
            c.P += t[2];
          });
        }
      }
      // Drop ticks for ids that aren't in the data (bad storage); keep timestamps that look right.
      const clean = {};
      for (const [id, ts] of Object.entries(done && typeof done === 'object' ? done : {}))
        if (T.has(+id)) clean[id] = Number.isFinite(+ts) ? +ts : 0;
      done = clean;

      const fresh = cats.flatMap((c) => c.ach.filter((a) => a.v === latest));
      const sum = (i) => fresh.reduce((s, a) => s + a.t.reduce((y, t) => y + (i ? t[2] : 1), 0), 0);
      all = [{ name: 'New in ' + latest, slug: 'new', medal: '/images/genshin/achievement/O001.webp', card: null, ach: fresh, n: sum(0), P: sum(1) }, ...cats];
      const ask = new URLSearchParams(location.search);
      f.c = bySlug(ask.get('c')) || all[0];
      f.show = ['todo', 'done'].includes(ask.get('show')) ? ask.get('show') : '';
      const majors = [...new Set(cats.flatMap((c) => c.ach.map((a) => a.v.split('.')[0])))].sort((a, b) => a - b);
      f.ver = majors.includes(ask.get('ver')) ? ask.get('ver') : '';
      f.q = (ask.get('q') || '').slice(0, 60);
      $('acQ').value = f.q;
      $('acVer').innerHTML = '<option value="">Any version</option>' + majors.map((m) => `<option value="${m}">Version ${m}.x</option>`).join('');
      // Prefill: the UID compared last, else the last one looked up on the player page.
      const recent = load('gi-uids', '[]');
      const uid = (game && game.u) || (recent[0] && (recent[0].u || recent[0])) || '';
      if (/^\d{9,10}$/.test(String(uid))) $('acUid').value = uid;
      if (game && !(Number.isInteger(game.n) && /^\d{9,10}$/.test(game.u))) game = null;
      GI.lookup($('acCmp'), compare);
      facts();
      stats();
      cmpOut();
      shelf();
      rail();
      list();
      // A #section link jumped before the rows existed (the page grew under it): jump again now.
      const at = location.hash && document.getElementById(location.hash.slice(1));
      if (at) at.scrollIntoView({ block: 'start', behavior: 'instant' });
    })
    .catch(() => {
      $('acPane').innerHTML = '<p class="gi-none">Couldn’t load the achievements. Refresh to try again.</p>';
      $('awStats').hidden = $('namecards').hidden = $('data').hidden = true;
      ($('acKlee').closest('.gi-klee') as HTMLElement).hidden = true;
    });
}
