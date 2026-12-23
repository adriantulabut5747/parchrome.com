// @ts-nocheck -- the old page's own drawing code (genshin-enemies.js), kept as it was so the page reads and looks the
// same; it fills the lists the React markup leaves for it (see Wired.tsx and dom.ts). Changes from the old
// file: window.GI is the page's own GI (dom.ts makeGI), fetches are counted by the loading layer, and every
// listener and timer goes in BAG, so all of them go when the page does.
// Genshin Impact -- Enemies (/genshin-impact/enemies, Oct 24 2026). Loads after genshin-core.js.
// Data: genshin-enemies.json (feed script `enemies()`: the wiki's enemy list, resistances, level tables,
// energy drops + yatta's drops / icons), genshin-enemies-more.json (lore, tips, attacks; fetched the first
// time a dossier opens) and the feed (characters for faces, endgame for "Fighting now").
// Two boards: the archive (a row per enemy, dossier ?e=<slug>) and the hunt list (who drops what, who needs it).
// "Yours" = Daily domains' gi-farm-mine (character ids). Styles: enemies.css, the dossier genshin-enemies.css.
// Everything from the data is third-party text, so it goes through esc().
import { makeGI, type Bag } from './dom';

export function wire(root: HTMLElement, BAG: Bag) {
  const GI = makeGI(BAG);

  const { $, esc, EL, SI, elIcon } = GI;
  const dlg = $('enDlg');
  // Resistance order = the data's (feed RES_KEYS).
  const ELS = ['Pyro', 'Hydro', 'Anemo', 'Electro', 'Dendro', 'Cryo', 'Geo', 'Physical'];
  const COLOR = (e) => EL[e] || '#c9ccd2';
  const CLS = { common: 'Common', elite: 'Elite', boss: 'World boss', weekly: 'Weekly boss' };
  const CLS_RANK = { weekly: 0, boss: 1, elite: 2, common: 3 };
  const key = (s) =>
    String(s || '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
  const mark = (e, w) =>
    e === 'Physical'
      ? `<svg viewBox="0 0 24 24" width="${w}" height="${w}" aria-hidden="true" fill="currentColor">${SI.phys}</svg>`
      : `<img src="${elIcon(e.toLowerCase())}" alt="" width="${w}" height="${w}">`;
  const resText = (v) => (v === 'I' ? 'Immune' : v == null ? 'n/a' : v + '%');
  const resNum = (v) => (v === 'I' ? Infinity : v == null ? 10 : v); // for sorting / comparing
  const fmt = (n) => Math.round(n).toLocaleString('en-US');
  const json = (u) => GI.fetch(u).then((r) => (r.ok ? r.json() : Promise.reject(new Error('HTTP ' + r.status))));

  let db = { enemies: [], materials: {}, tables: {} };
  let list = [];
  let shown = [];
  let more = null; // genshin-enemies-more.json, once loaded
  let faces = {}; // character name -> feed character
  let fighting = {}; // slug -> [{mode, where, level}]
  let mine = new Set();
  try {
    mine = new Set(JSON.parse(localStorage.getItem('gi-farm-mine') || '[]').filter(Number.isInteger));
  } catch (e) {}
  const isMine = (n) => faces[n] && mine.has(faces[n].id);
  // Its plain resistances: the first state that has any numbers (Rhodeia's first has none).
  const plain = (e) => e.forms.flatMap((f) => f.states).find((s) => s[1].some((v) => v != null)) || ['', ELS.map(() => null)];
  const base = (e) => plain(e)[1];

  // ---- state, kept in the address ----
  const url = new URLSearchParams(location.search);
  const st = {
    cls: CLS[url.get('cls')] ? url.get('cls') : '',
    el: url.get('el') || url.get('res') || '', // the element you attack with (?res= in older links)
    deals: url.get('deals') || '',
    fam: url.get('fam') || '',
    sort: ['new', 'az'].includes(url.get('sort')) ? url.get('sort') : '',
    q: url.get('q') || '',
  };
  function save(open) {
    const p = new URLSearchParams();
    for (const k of Object.keys(st)) if (st[k]) p.set(k, st[k]);
    if (open) p.set('e', open);
    const qs = p.toString();
    history.replaceState(history.state, '', location.pathname + (qs ? '?' + qs : '') + location.hash);
  }

  // ---- THE FINDER: two trays (kind of enemy, your element), three menus ----
  const TRAYS = { nmCls: 'cls', nmEl: 'el' };
  const MENUS = { nmFam: 'fam', nmDeals: 'deals', nmSort: 'sort' };
  function paint() {
    Object.entries(TRAYS).forEach(([id, k]) =>
      $(id).querySelectorAll('[data-v]').forEach((b) => {
        b.classList.toggle('active', b.dataset.v === st[k]);
        b.setAttribute('aria-pressed', b.dataset.v === st[k]);
      }),
    );
    Object.entries(MENUS).forEach(([id, k]) => {
      $(id).value = st[k];
      $(id).classList.toggle('is-on', !!st[k]);
    });
  }
  Object.entries(TRAYS).forEach(([id, k]) =>
    BAG.on($(id), 'click', (e) => {
      const b = e.target.closest('[data-v]');
      if (!b) return;
      st[k] = k === 'el' && st.el === b.dataset.v ? '' : b.dataset.v; // the picked element taps off again
      render();
    }),
  );
  Object.entries(MENUS).forEach(([id, k]) =>
    BAG.on($(id), 'change', (e) => {
      st[k] = e.target.value;
      render();
    }),
  );

  // ---- A ROW: the enemy, what it resists in words, what it hits with, the best tier of each drop ----
  const pct = (v) => String(v).replace('-', '−') + '%';
  const names = (xs, n) => xs.map((x) => `<b>${mark(x.el, 18)}${esc(x.el)}${n ? ' ' + pct(x.v) : ''}</b>`).join('');
  function saidRes(e) {
    const [state, vals] = plain(e);
    const all = ELS.map((el, i) => ({ el, v: vals[i] })).filter((x) => x.v != null);
    if (!all.length) return 'Not listed';
    const usual = [...new Set(all.map((x) => x.v))].find((v) => all.filter((x) => x.v === v).length > 4) ?? 10;
    const odd = all.filter((x) => x.v !== usual);
    const imm = odd.filter((x) => x.v === 'I');
    const up = odd.filter((x) => x.v !== 'I' && x.v > 10);
    const low = odd.filter((x) => x.v !== 'I' && x.v < 10);
    const out = [];
    if (imm.length) out.push(`<span>Immune to ${names(imm)}</span>`);
    if (up.length) out.push(`<span>Resists ${names(up, true)}</span>`);
    if (low.length) out.push(`<span class="is-weak">Weak to ${names(low, true)}</span>`);
    if (usual !== 10) out.push(`<span>${odd.length ? 'Everything else' : 'Resists everything'} <b>${pct(usual)}</b></span>`);
    if (!out.length) return 'No special resistance';
    // The first state isn't always the plain one (Regisvines open shielded): say which it is.
    return out.join('') + (state && !/^(base|normal)$/i.test(state) ? `<span>(${esc(state)})</span>` : '');
  }
  const tile = (k) => {
    const m = db.materials[k];
    return `<span class="gi-tile r${m.rarity}" title="${esc(m.name)}"><img src="${esc(m.icon)}" alt="${esc(m.name)}" loading="lazy" width="48" height="48"></span>`;
  };
  const pic = (e) => `<span class="nm-pic">${e.icon ? `<img src="${esc(e.icon)}" alt="" loading="lazy" decoding="async" width="160" height="160">` : ''}</span>`;
  function row(e) {
    const drops = [
      ...new Set(
        e.drops
          .filter((k) => db.materials[k] && db.materials[k].kind !== 'gem')
          .map((k) => (db.materials[k].kind === 'common' && db.materials[k].series ? db.materials[k].series.at(-1) : k)),
      ),
    ].filter((k) => db.materials[k]);
    const now = fighting[e.slug];
    const flag = now ? `In the ${now.map((x) => x.mode).join(' and ')} now` : e.version && e.version === db.newest ? 'New' : '';
    return `<li><button type="button" class="nm-row" data-e="${esc(e.slug)}">
      ${pic(e)}
      <span class="nm-name">${flag ? `<em class="gi-flag">${flag}</em>` : ''}<b>${esc(e.name)}</b><small>${[CLS[e.cls], esc(e.region || e.group || e.family.replace('Enemies of Note', ''))].filter(Boolean).join(' · ')}</small></span>
      <span class="nm-res">${saidRes(e)}</span>
      <span class="nm-hits" role="img" aria-label="Hits with ${esc(e.deals.join(', ') || 'nothing listed')}" title="${esc(e.deals.join(', '))}">${e.deals.length > 4 ? e.deals.length + ' elements' : e.deals.map((d) => mark(d, 22)).join('') || '–'}</span>
      <span class="nm-drops">${drops.slice(0, 3).map(tile).join('') || '–'}</span>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>
    </button></li>`;
  }

  function hay(e) {
    if (!e._hay)
      e._hay = [
        e.name,
        e.family,
        e.group,
        e.faction,
        e.region,
        e.area,
        ...e.titles,
        ...e.variants,
        ...e.drops.map((k) => (db.materials[k] || {}).name),
        ...e.drops.flatMap((k) => (db.materials[k] || {}).users || []),
      ]
        .join(' ')
        .toLowerCase();
    return e._hay;
  }
  const match = (e) =>
    (!st.cls || e.cls === st.cls) &&
    (!st.fam || key(e.family) === st.fam) &&
    (!st.deals || e.deals.some((d) => key(d) === st.deals)) &&
    (!st.q || st.q.toLowerCase().split(/\s+/).every((w) => hay(e).includes(w)));

  const SHOW = 20;
  let every = false;
  function render(keep) {
    if (!keep) every = false; // a new choice starts from the short list
    const az = (a, b) => a.name.localeCompare(b.name, 'en', { ignorePunctuation: true });
    const newest = (a, b) => vkey(b.version) - vkey(a.version) || az(a, b);
    const SORT = { az, new: newest, '': (a, b) => !!fighting[b.slug] - !!fighting[a.slug] || CLS_RANK[a.cls] - CLS_RANK[b.cls] || newest(a, b) };
    const pool = list.filter(match).sort(SORT[st.sort]);
    const at = ELS.findIndex((x) => key(x) === st.el);
    const cap = every ? Infinity : SHOW;
    let html = '';
    if (at < 0) {
      shown = pool;
      html = `<ul>${pool.slice(0, cap).map(row).join('')}</ul>`;
    } else {
      // Your element: who it does nothing to, who shrugs it off, who it hits harder.
      const v = (e) => base(e)[at];
      const el = ELS[at];
      const groups = [
        [`Immune to ${el}`, 'It does no damage.', pool.filter((e) => v(e) === 'I')],
        [`Resists ${el}`, 'It does less damage than usual.', pool.filter((e) => typeof v(e) === 'number' && v(e) > 10).sort((a, b) => v(b) - v(a))],
        [`Weak to ${el}`, 'It does more damage than usual.', pool.filter((e) => typeof v(e) === 'number' && v(e) < 10).sort((a, b) => v(a) - v(b))],
      ].filter((g) => g[2].length);
      shown = groups.flatMap((g) => g[2]);
      let left = cap;
      html = groups
        .map(([t, sub, xs]) => {
          const some = xs.slice(0, Math.max(0, left));
          left -= some.length;
          return some.length ? `<div class="nm-group"><h3>${t}</h3><span>${xs.length} ${xs.length === 1 ? 'enemy' : 'enemies'}. ${sub}</span></div><ul>${some.map(row).join('')}</ul>` : '';
        })
        .join('');
      if (shown.length <= cap && pool.length > shown.length)
        html += `<p class="nm-rest">${shown.length ? 'The other' : 'All'} ${pool.length - shown.length} take ${el} damage as usual.</p>`;
    }
    if (shown.length > cap) html += `<button type="button" class="nm-more" id="nmMore">Show all ${shown.length}</button>`;
    $('nmList').innerHTML = pool.length ? html : '<p class="gi-none">No enemy matches that. Clear the filters or try another name.</p>';
    const on = !!(st.cls || st.el || st.deals || st.fam || st.q);
    $('nmCount').textContent = on ? `${shown.length} of ${list.length}` : `${list.length} enemies`;
    $('nmClear').hidden = !on;
    paint();
    save(dlg.open && dlg.dataset.e);
  }
  BAG.on($('nmList'), 'click', (e) => {
    if (!e.target.closest('#nmMore')) return;
    every = true;
    render(true);
    $('nmList').querySelectorAll('.nm-row')[SHOW].focus({ preventScroll: true });
  });
  // "5.5" -> 5.05, "Luna II" -> 6.02 (the wiki's names for 6.x; see the feed script's version_key).
  const ROMAN = { I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6, VII: 7, VIII: 8, IX: 9, X: 10 };
  function vkey(v) {
    const l = /^Luna ([IVX]+)$/.exec(v || '');
    if (l) return 6 + (ROMAN[l[1]] || 0) / 100;
    const m = /^(\d+)\.(\d+)/.exec(v || '');
    return m ? +m[1] + +m[2] / 100 : 0;
  }

  // ============================================================
  // DOSSIER (?e=<slug>): the stage (archive art + facts) | resistances, level stats, energy, drops, attacks, lore
  // ============================================================
  const view = { form: 0, state: 0, level: 90 };
  function chart(vals) {
    // Columns from a zero line; the dashed line = the 10% most enemies have. Immune = a full hatched column.
    const nums = vals.filter((v) => typeof v === 'number');
    const hi = Math.max(100, ...nums);
    const lo = Math.min(0, ...nums);
    const span = hi - lo;
    const y = (v) => ((hi - v) / span) * 100; // % from the top
    const cols = vals
      .map((v, i) => {
        const el = ELS[i];
        const imm = v === 'I';
        const n = typeof v === 'number' ? v : null;
        const top = imm ? 0 : n == null ? y(0) : Math.min(y(n), y(0));
        const h = imm ? y(0) : n == null ? 0 : Math.abs(y(n) - y(0));
        return `<div class="en-col${imm ? ' is-imm' : n != null && n < 10 ? ' is-low' : n != null && n > 10 ? ' is-high' : ''}" style="--c:${COLOR(el)}">
          <span class="en-col-v">${esc(resText(v))}</span>
          <span class="en-col-track"><i style="top:${top.toFixed(2)}%;height:${Math.max(h, n === 0 ? 0 : 1.2).toFixed(2)}%"></i></span>
          <span class="en-col-k">${mark(el, 18)}<span>${el === 'Physical' ? 'Phys' : esc(el)}</span></span>
        </div>`;
      })
      .join('');
    // --zero / --ten: unitless 0-100 (share of the track from its top), so the CSS can turn them into px.
    return `<div class="en-chart" style="--zero:${y(0).toFixed(2)};--ten:${y(10).toFixed(2)}"><span class="en-chart-ten" aria-hidden="true"><b>10%</b></span><span class="en-chart-zero" aria-hidden="true"></span>${cols}</div>`;
  }
  function verdict(vals) {
    const rows = ELS.map((el, i) => ({ el, v: vals[i] })).filter((x) => x.v != null);
    const imm = rows.filter((x) => x.v === 'I');
    const nums = rows.filter((x) => typeof x.v === 'number');
    const min = Math.min(...nums.map((x) => x.v));
    const max = Math.max(...nums.map((x) => x.v));
    const name = (xs) => xs.map((x) => `<b style="color:${COLOR(x.el)}">${esc(x.el)}</b>`).join(', ');
    if (!imm.length && min === 10 && max === 10)
      return '<p class="en-verdict">No weak spot and no wall here: <b>10%</b> to everything, so bring your best team.</p>';
    const best = min < max || imm.length ? nums.filter((x) => x.v === min) : [];
    const avoid = imm.length ? imm : max > 10 ? nums.filter((x) => x.v === max) : [];
    // a wall state (Regisvines shielded: 310%+ to all): no element is "the answer"
    if (min >= 50)
      return `<p class="en-verdict"><span>Shrugs off everything in this state: <b>${esc(resText(min))}</b> at the lowest.</span>${avoid.length ? `<span>Worst: ${name(avoid)} <small>(${esc(resText(avoid[0].v))})</small></span>` : ''}</p>`;
    // most elements tied for lowest: say it the short way round
    if (best.length >= 5 && avoid.length && best.length + avoid.length === rows.length)
      return `<p class="en-verdict"><span>Anything but ${name(avoid)} works <small>(${esc(resText(min))})</small></span><span>Avoid ${name(avoid)} <small>(${esc(resText(avoid[0].v))})</small></span></p>`;
    return `<p class="en-verdict">${best.length ? `<span>Hit it with ${name(best)} <small>(${esc(resText(min))})</small></span>` : ''}${avoid.length ? `<span>Avoid ${name(avoid)} <small>(${esc(resText(avoid[0].v))})</small></span>` : ''}</p>`;
  }
  function statsHtml(f) {
    const T = db.tables || {};
    const hp = T.hp && T.hp[f.hp[1]];
    const atk = T.atk && T.atk[f.atk[1]];
    if (!hp) return '';
    const lv = view.level;
    const row = (k, label, v) =>
      `<div class="en-stat"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${SI[k]}</svg><span>${label}</span><b>${v}</b></div>`;
    return `<section class="en-sec"><h3 class="en-h">Stats by level</h3>
      <div class="en-lv">
        <label class="en-lv-in"><span>Level <b id="enLvN">${lv}</b></span><input type="range" min="1" max="100" value="${lv}" id="enLv" aria-label="Enemy level"></label>
        <div class="en-stats" id="enStats">${row('hp', 'HP', fmt(f.hp[0] * hp[lv - 1]))}${atk ? row('atk', 'ATK', fmt(f.atk[0] * atk[lv - 1])) : ''}${row('def', 'DEF', fmt(500 * (1 + 0.01 * lv)))}</div>
      </div>
      <p class="en-fine">Open-world numbers. Co-op, some quests and domains (the Spiral Abyss and the Theater too) change HP and ATK.</p></section>`;
  }
  function energyHtml(en) {
    if (!en || !en.drops || !en.drops.length) return '';
    const c = en.el ? COLOR(en.el) : '#c9ccd2';
    let tp = 0;
    let to = 0;
    const marks = en.drops
      .map((d) => {
        const [hp, p, o] = d;
        tp += p;
        to += o;
        const what = [o ? `${o} orb${o === 1 ? '' : 's'}` : '', p ? `${p} particle${p === 1 ? '' : 's'}` : ''].filter(Boolean).join(' + ');
        const dots = '<i class="o"></i>'.repeat(Math.min(o, 4)) + '<i class="p"></i>'.repeat(Math.min(p, 4));
        return `<span class="en-hp-m${hp === 0 ? ' is-end' : ''}" style="left:${100 - hp}%"><span class="en-hp-dots">${dots}</span><b>${hp === 0 ? 'Defeat' : hp + '%'}</b><small>${esc(what)}</small></span>`;
      })
      .join('');
    const total = [to ? `${to} orb${to === 1 ? '' : 's'}` : '', tp ? `${tp} particle${tp === 1 ? '' : 's'}` : '']
      .filter(Boolean)
      .join(' and ');
    return `<section class="en-sec"><h3 class="en-h">Energy drops</h3>
      <div class="en-hp" style="--c:${c}"><div class="en-hp-bar" aria-hidden="true"><span>HP 100%</span></div><div class="en-hp-ms">${marks}</div></div>
      <p class="en-fine">${en.el ? `${mark(en.el, 14)} ${esc(en.el)} energy` : 'Clear energy (no element)'}: ${esc(total)} in a full fight. Orbs give three times a particle's energy.</p></section>`;
  }
  const faceHtml = (n) => {
    const c = faces[n];
    if (!c) return '';
    return `<a class="en-face${isMine(n) ? ' is-mine' : ''}" href="${GI.charHref(n)}" title="${esc(n)}"><span class="gi-tile r${c.rarity}"><img src="${esc(c.icon)}" alt="${esc(n)}" loading="lazy" width="40" height="40"></span></a>`;
  };
  function facesRow(users, cap) {
    const sorted = [...users].filter((n) => faces[n]).sort((a, b) => isMine(b) - isMine(a));
    const head = sorted.slice(0, cap).map(faceHtml).join('');
    return head + (sorted.length > cap ? `<span class="en-plus">+${sorted.length - cap}</span>` : '');
  }
  function dropsHtml(e) {
    const ms = e.drops.map((k) => [k, db.materials[k]]).filter((x) => x[1]);
    if (!ms.length) return '';
    const common = ms.filter((x) => x[1].kind === 'common');
    const boss = ms.filter((x) => x[1].kind === 'boss');
    const gems = ms.filter((x) => x[1].kind === 'gem');
    const tiers = (xs) =>
      xs
        .map(
          ([k, m]) =>
            `<span class="gi-tile r${m.rarity}" title="${esc(m.name)}"><img src="${esc(m.icon)}" alt="${esc(m.name)}" loading="lazy" width="48" height="48"></span>`,
        )
        .join('');
    const who = (m) => {
      const n = m.users.filter((x) => faces[x]).length;
      const my = m.users.filter(isMine).length;
      return `<p class="en-drop-who">${n ? `Used by <b>${n}</b> character${n === 1 ? '' : 's'}` : 'No character uses it'}${m.weapons ? ` · <b>${m.weapons}</b> weapon${m.weapons === 1 ? '' : 's'}` : ''}${my ? ` · <b class="en-my">${my} of yours</b>` : ''}</p>${n ? `<div class="en-faces">${facesRow(m.users, 14)}</div>` : ''}`;
    };
    let html = '';
    // one row per series (some enemies drop two: masks + arrowheads)
    for (const ids of [...new Set(common.map(([k, m]) => (m.series || [k]).join()))].map((s) => s.split(','))) {
      const row = common.filter(([k]) => ids.includes(k));
      html += `<div class="en-drop"><div class="en-drop-tiers">${tiers(row)}</div><div class="en-drop-txt"><span class="gi-label">Ascension material</span><b>${esc(row.map((x) => x[1].name).join(' · '))}</b>${who(row[row.length - 1][1])}</div></div>`;
    }
    for (const [k, m] of boss)
      html += `<div class="en-drop"><div class="en-drop-tiers">${tiers([[k, m]])}</div><div class="en-drop-txt"><span class="gi-label">${e.cls === 'weekly' ? 'Talent material' : 'Boss material'}</span><b>${esc(m.name)}</b>${who(m)}</div></div>`;
    if (gems.length) {
      const series = [...new Set(gems.map((x) => x[1].name.replace(/ (Sliver|Fragment|Chunk|Gemstone)$/, '')))];
      html += `<div class="en-drop en-drop--gems"><div class="en-drop-tiers">${tiers(gems.filter((x) => / Gemstone$/.test(x[1].name)))}</div><div class="en-drop-txt"><span class="gi-label">Ascension gems</span><b>${esc(series.join(' · '))}</b><p class="en-drop-who">Sliver to Gemstone, for character ascension.</p></div></div>`;
    }
    return `<section class="en-sec"><h3 class="en-h">Drops</h3>${html}<p class="en-fine">How many drop per kill depends on your world level, so it isn't listed.</p></section>`;
  }
  function moreHtml(e) {
    if (!more) return '<p class="gi-empty en-more-wait">Loading attacks and lore&hellip;</p>';
    const m = more[e.slug] || {};
    let html = '';
    if (m.tips && m.tips.length)
      html += `<section class="en-sec"><h3 class="en-h">In-game tip</h3>${m.tips.map((t) => `<p class="en-tip">${esc(t)}</p>`).join('')}</section>`;
    if (m.attacks && m.attacks.length) {
      const items = m.attacks
        .map((a, i) => `<li${i >= 5 ? ' class="is-extra"' : ''}><b>${esc(a[0])}</b>${a[1] ? `<p>${esc(a[1])}</p>` : ''}</li>`)
        .join('');
      html += `<section class="en-sec"><h3 class="en-h">Attacks <small>${m.attacks.length}</small></h3><ul class="en-atk">${items}</ul>${m.attacks.length > 5 ? `<button type="button" class="en-clear en-atk-all" data-atk>Show all ${m.attacks.length}</button>` : ''}<p class="en-fine">Most attack names are the wiki's, not the game's.</p></section>`;
    }
    if (m.lore && m.lore.length)
      html += `<section class="en-sec"><h3 class="en-h">From the archive</h3><blockquote class="en-lore">${m.lore.map((p) => `<p>${esc(p)}</p>`).join('')}</blockquote></section>`;
    return html;
  }

  function inspect(e) {
    const idx = shown.indexOf(e);
    dlg.className = 'en-dlg is-' + e.cls;
    dlg.dataset.e = e.slug;
    $('enDPos').textContent = idx >= 0 ? (idx + 1) + ' of ' + shown.length : '';
    $('enDPrev').disabled = $('enDNext').disabled = idx < 0 || shown.length < 2;
    view.form = Math.min(view.form, e.forms.length - 1);
    if (view.form < 0) view.form = 0;
    const f = e.forms[view.form];
    view.state = f ? Math.min(view.state, f.states.length - 1) : 0;
    const where = [e.sub, e.area, e.region].filter(Boolean).join(' · ');
    const now = fighting[e.slug];
    const facts = [
      ['Family', e.family + (e.group && e.group !== e.family ? ' · ' + e.group : '')],
      e.faction ? ['Faction', e.faction] : null,
      where ? ['Found at', where] : null,
      e.deals.length
        ? ['Hits with', e.deals.map((d) => `<span class="en-deal" style="color:${COLOR(d)}">${mark(d, 14)}${esc(d)}</span>`).join(''), true]
        : null,
      ['Weak point', e.weak ? 'Yes' : 'No'],
      e.version ? ['Added in', e.version] : null,
    ].filter(Boolean);
    const forms =
      e.forms.length > 1
        ? `<div class="gi-tray gi-tray--sm en-forms" role="group" aria-label="Form">${e.forms.map((x, i) => `<button type="button" class="gi-tab${i === view.form ? ' active' : ''}" data-form="${i}">${esc(x.name || 'Form ' + (i + 1))}</button>`).join('')}</div>`
        : '';
    const states =
      f && f.states.length > 1
        ? `<div class="gi-tray gi-tray--sm en-states" role="group" aria-label="State">${f.states.map((s, i) => `<button type="button" class="gi-tab${i === view.state ? ' active' : ''}" data-state="${i}">${esc(s[0] || 'State ' + (i + 1))}</button>`).join('')}</div>`
        : '';
    const vals = f && f.states[view.state] ? f.states[view.state][1] : ELS.map(() => 10);
    $('enIn').innerHTML = `
      <div class="en-stage"><div class="en-stage-in">
        <div class="en-stage-art">${e.icon ? `<img class="en-art-icon" src="${esc(e.icon)}" alt="" width="160" height="160">` : ''}</div>
        <div class="en-stage-name">
          <span class="en-cls-tag is-${e.cls}">${esc(CLS[e.cls])}</span>
          <h2 class="en-name" id="enDName">${esc(e.name)}</h2>
          ${e.titles.length || (more && more[e.slug] && more[e.slug].special) ? `<p class="en-title">${esc(e.titles.length ? e.titles.join(' · ') : more[e.slug].special)}</p>` : ''}
        </div>
        <dl class="en-facts">${facts.map((x) => `<div><dt>${x[0]}</dt><dd>${x[2] ? x[1] : esc(x[1])}</dd></div>`).join('')}</dl>
        ${e.abilities.length ? `<ul class="en-abil">${e.abilities.map((a) => `<li>${esc(a)}</li>`).join('')}</ul>` : ''}
      </div></div>
      <div class="en-info">
        ${now ? `<a class="en-now-box" href="/genshin-impact/abyss"><b>Fighting now</b><span>${now.map((x) => esc(x.mode + (x.where ? ' ' + x.where : '') + (x.level ? ', Lv. ' + x.level : ''))).join(' · ')}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>` : ''}
        ${forms}
        <section class="en-sec en-sec--first"><h3 class="en-h">Resistances</h3>${states}${chart(vals)}${verdict(vals)}</section>
        ${f ? statsHtml(f) : ''}
        ${energyHtml(e.energy)}
        ${dropsHtml(e)}
        <div id="enMore">${moreHtml(e)}</div>
        ${e.variants.length ? `<section class="en-sec"><h3 class="en-h">Variants</h3><ul class="en-abil">${e.variants.map((v) => `<li>${esc(v)}</li>`).join('')}</ul></section>` : ''}
      </div>`;
    // The wiki's archive art (hotlinked): swaps in over the icon once it has loaded; a miss keeps the icon.
    if (e.art) {
      const img = new Image();
      img.alt = '';
      img.className = 'en-art';
      img.decoding = 'async';
      img.onload = () => {
        const host = $('enIn').querySelector('.en-stage-art');
        if (host && dlg.dataset.e === e.slug) {
          host.prepend(img);
          host.classList.add('has-art');
        }
      };
      img.src = e.art;
    }
  }
  function setLevel(lv) {
    view.level = lv;
    const e = list.find((x) => x.slug === dlg.dataset.e);
    const f = e && e.forms[view.form];
    if (!f) return;
    const T = db.tables;
    const vals = [
      fmt(f.hp[0] * T.hp[f.hp[1]][lv - 1]),
      T.atk[f.atk[1]] ? fmt(f.atk[0] * T.atk[f.atk[1]][lv - 1]) : null,
      fmt(500 * (1 + 0.01 * lv)),
    ].filter((x) => x != null);
    $('enLvN').textContent = lv;
    $('enStats')
      .querySelectorAll('b')
      .forEach((b, i) => (b.textContent = vals[i]));
  }

  function open(slug) {
    const e = list.find((x) => x.slug === slug);
    if (!e) return;
    if (dlg.dataset.e !== slug) view.form = view.state = 0;
    inspect(e);
    dlg.classList.remove('is-closing');
    if (!dlg.open) {
      dlg.showModal();
      $('enDBody').focus({ preventScroll: true });
    }
    $('enDBody').scrollTop = 0;
    save(slug);
    if (!more)
      loadMore().then(() => {
        if (dlg.open && dlg.dataset.e === slug) inspect(e);
      });
  }
  let morePromise = null;
  const loadMore = () =>
    (morePromise =
      morePromise ||
      json('/genshin-enemies-more.json')
        .then((m) => (more = m))
        .catch(() => {
          more = {};
        }));
  function close() {
    if (!dlg.open || dlg.classList.contains('is-closing')) return;
    const done = () => {
      dlg.close();
      dlg.classList.remove('is-closing');
      delete dlg.dataset.e;
      save();
    };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return done();
    dlg.classList.add('is-closing');
    setTimeout(done, 200);
  }
  // Phones: the sheet's grip / header drag down to close, like the Weapons sheet.
  GI.sheetDrag($('enPanel'), [$('enGrip'), $('enDBar')], $('enDBody'), close);

  function step(d) {
    const i = shown.findIndex((x) => x.slug === dlg.dataset.e);
    if (i < 0 || shown.length < 2) return;
    open(shown[(i + d + shown.length) % shown.length].slug);
  }

  // ---- FIGHTING NOW: this period's Spiral Abyss and Imaginarium Theater, from the feed. Old floors don't count. ----
  // The Theater calls some bosses by their title; this one is a name of its own (the wiki redirects it to Kongamato).
  const ALIAS = { 'Gluttonous Yumkasaur Mountain King': 'Kongamato' };
  function findEnemy(name) {
    name = ALIAS[name] || name;
    const by = (n) => list.find((e) => e.name === n) || list.find((e) => e.variants.includes(n) || e.titles.includes(n));
    return (
      by(name) || by(name.replace(/\s+-\s+.*$/, '')) || by(name.replace(/^(Battle-Hardened|Abyss-Corroded|Sky-Searing|Radiant|Veteran)\s+/, ''))
    );
  }
  function findFighting(eg) {
    const day = new Date((GI.now() + 4 * 3600) * 1000).toISOString().slice(0, 10); // the day flips at 04:00 UTC+8
    const live = (x) => x && x.end && x.end.slice(0, 10) >= day;
    const add = (name, mode, where, level) => {
      const e = findEnemy(name);
      if (!e) return;
      const hits = (fighting[e.slug] = fighting[e.slug] || []);
      const cur = hits.find((h) => h.mode === mode); // one per mode: the highest level it shows up at
      if (!cur) hits.push({ mode, where, level });
      else if (level > cur.level) Object.assign(cur, { where, level });
    };
    if (live(eg.abyss))
      (eg.abyss.floors || []).forEach((fl) =>
        fl.chambers.forEach((c, i) => c.halves.flat(2).forEach((x) => add(x.name, 'Abyss', fl.floor + '-' + (i + 1), c.level))),
      );
    if (live(eg.theater)) (eg.theater.enemies || []).forEach((x) => add(x.name, 'Theater', '', x.level));
  }

  // ---- THE HUNT LIST: every drop -> who drops it -> who needs it (yours first) ----
  const hunt = { tab: 'common', mineOnly: false, all: false };
  function huntRows(tab) {
    const rows = [];
    const ms = db.materials;
    const dropsBy = (ids) => list.filter((e) => e.drops.some((k) => ids.includes(k))).sort((a, b) => CLS_RANK[b.cls] - CLS_RANK[a.cls]);
    const done = new Set();
    for (const [k, m] of Object.entries(ms)) {
      if (m.kind !== tab || done.has(k)) continue;
      const ids = tab === 'common' ? (m.series || [k]).filter((x) => ms[x]) : [k];
      ids.forEach((x) => done.add(x));
      const best = ms[ids[ids.length - 1]];
      rows.push({ ids, name: best.name, users: best.users.filter((n) => faces[n]), weapons: best.weapons, by: dropsBy(ids) });
    }
    rows.forEach((r) => (r.my = r.users.filter(isMine).length));
    return rows.sort((a, b) => b.my - a.my || b.users.length - a.users.length || a.name.localeCompare(b.name));
  }
  const some = (xs, n, one) => (xs.length > n ? xs.slice(0, n - 1).map(one).join('') + `<small>+${xs.length - n + 1}</small>` : xs.map(one).join(''));
  const count = (n, one) => `${n} ${one}${n === 1 ? '' : 's'}`;
  function mat(r) {
    const who = [...r.users].sort((a, b) => isMine(b) - isMine(a));
    return `<li class="nm-mat">
      <span class="gi-tiers">${r.ids.map(tile).join('')}</span>
      <span class="nm-name"><b>${esc(r.name)}</b><small>${[r.my ? r.my + ' of yours' : count(who.length, 'character'), r.weapons ? count(r.weapons, 'weapon') : ''].filter(Boolean).join(' · ')}</small></span>
      <span class="gi-who nm-by"><span>Dropped by</span>${some(r.by, 6, (e) => `<button type="button" data-e="${esc(e.slug)}" title="${esc(e.name)}" aria-label="${esc(e.name)}">${pic(e)}</button>`) || '<small>Not listed</small>'}</span>
      <span class="gi-who nm-need"><span>Needed by</span>${some(who, 6, (n) => `<a href="${GI.charHref(n)}" title="${esc(n)}"${isMine(n) ? ' class="is-mine"' : ''}><span class="gi-tile r${faces[n].rarity}"><img src="${esc(faces[n].icon)}" alt="${esc(n)}" loading="lazy" width="44" height="44"></span></a>`) || '<small>Weapons only</small>'}</span>
    </li>`;
  }
  function renderHunt() {
    const CAP = 8;
    const all = huntRows(hunt.tab);
    const rows = hunt.mineOnly ? all.filter((r) => r.my) : all;
    $('nmHuntTabs').querySelectorAll('[data-v]').forEach((b) => {
      b.classList.toggle('active', b.dataset.v === hunt.tab);
      b.setAttribute('aria-pressed', b.dataset.v === hunt.tab);
    });
    $('nmMine').setAttribute('aria-pressed', hunt.mineOnly);
    $('nmMine').classList.toggle('active', hunt.mineOnly);
    $('nmHunt').innerHTML = rows.length
      ? `<ul>${(hunt.all ? rows : rows.slice(0, CAP)).map(mat).join('')}</ul>${rows.length > CAP && !hunt.all ? `<button type="button" class="nm-more" data-hunt-all>Show all ${rows.length}</button>` : ''}`
      : '<p class="gi-none">None of your characters needs these.</p>';
  }

  // ---- events ----
  BAG.on(document, 'click', (e) => {
    const t = e.target.closest('[data-e]');
    if (t && !dlg.contains(t)) return open(t.dataset.e);
  });
  BAG.on($('enIn'), 'click', (e) => {
    const cur = list.find((x) => x.slug === dlg.dataset.e);
    const f = e.target.closest('[data-form]');
    if (f) {
      view.form = +f.dataset.form;
      view.state = 0;
      return inspect(cur);
    }
    const s = e.target.closest('[data-state]');
    if (s) {
      view.state = +s.dataset.state;
      return inspect(cur);
    }
    if (e.target.closest('[data-atk]')) {
      e.target.closest('.en-sec').classList.add('is-all');
      e.target.remove();
    }
  });
  BAG.on($('enIn'), 'input', (e) => {
    if (e.target.id === 'enLv') setLevel(+e.target.value);
  });
  BAG.on($('enDClose'), 'click', close);
  BAG.on($('enDPrev'), 'click', () => step(-1));
  BAG.on($('enDNext'), 'click', () => step(1));
  BAG.on($('enDCopy'), 'click', (e) => {
    const b = e.currentTarget;
    if (!navigator.clipboard) return;
    navigator.clipboard.writeText(location.origin + location.pathname + '?e=' + dlg.dataset.e).then(
      () => {
        b.classList.add('is-done');
        b.querySelector('span').textContent = 'Copied';
        setTimeout(() => {
          b.classList.remove('is-done');
          b.querySelector('span').textContent = 'Copy link';
        }, 1500);
      },
      () => {},
    );
  });
  BAG.on(dlg, 'cancel', (e) => {
    e.preventDefault();
    close();
  });
  BAG.on(dlg, 'click', (e) => {
    if (e.target === dlg) close();
  });
  BAG.on(dlg, 'keydown', (e) => {
    if (e.target.closest('input')) return;
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });
  const q = $('nmQ');
  q.value = st.q;
  BAG.on(q, 'input', () => {
    st.q = q.value.trim();
    render();
  });
  BAG.on($('nmClear'), 'click', () => {
    st.cls = st.el = st.deals = st.fam = st.q = q.value = '';
    render();
    q.focus({ preventScroll: true });
  });
  BAG.on($('nmHuntTabs'), 'click', (e) => {
    const b = e.target.closest('[data-v]');
    if (!b) return;
    hunt.tab = b.dataset.v;
    hunt.all = false;
    renderHunt();
  });
  BAG.on($('nmMine'), 'click', () => {
    hunt.mineOnly = !hunt.mineOnly;
    renderHunt();
  });
  BAG.on($('nmHunt'), 'click', (e) => {
    if (!e.target.closest('[data-hunt-all]')) return;
    hunt.all = true;
    renderHunt();
    $('nmHunt').querySelectorAll('.nm-mat')[8].querySelector('button, a')?.focus({ preventScroll: true });
  });

  // ---- load ----
  Promise.all([json('/genshin-enemies.json'), GI.feed.catch(() => ({}))])
    .then(([d, feed]) => {
      db = d;
      list = (d.enemies || []).filter((e) => e.forms && e.forms.length);
      (feed.characters || []).forEach((c) => (faces[c.name] = c));
      // "Only mine" once picks exist; until then, where to pick them.
      $('nmMine').hidden = !mine.size;
      $('nmPick').hidden = !!mine.size;

      const opts = (any, xs) => `<option value="">${any}</option>` + xs.map((x) => `<option value="${key(x)}">${esc(x)}</option>`).join('');
      $('nmFam').innerHTML = opts('Any family', [...new Set(list.map((e) => e.family).filter(Boolean))].sort());
      $('nmDeals').innerHTML = opts('Hits with any', ELS.filter((el) => list.some((e) => e.deals.includes(el)))).replace(/>(?!Hits)(?=[A-Z])/g, '>Hits with ');

      const imm = list.filter((e) => e.forms.some((f) => f.states.some((s) => s[1].includes('I')))).length;
      $('enKlee').textContent = `Klee found ${list.length} enemies! ${imm} of them are immune to an element, so check before you fight.`;
      findFighting(feed.endgame || {});
      render();
      renderHunt();
      const e = url.get('e');
      if (e) open(e);
    })
    .catch(() => {
      $('nmList').innerHTML = '<p class="gi-none">Couldn\'t load the enemies. Refresh to try again.</p>';
      $('hunt').hidden = true;
      ($('enKlee').closest('.gi-klee') as HTMLElement).hidden = true;
    });
}
