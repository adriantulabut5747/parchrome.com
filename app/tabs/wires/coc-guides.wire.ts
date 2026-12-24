// @ts-nocheck -- coc-guides.js from the old site, kept as it was so the page works and looks the same. Changes:
// listeners, timers, frames, observers and body appends go through BAG (../bag.ts), so all of them stop
// when the page goes; top-level functions are put on window, as the old classic script's were.
import type { Bag } from '../bag';

export default function wire(BAG: Bag) {
// Full path of a link or address, e.g. "/coc/town-hall-18/layouts" -- the last
// part alone ("layouts") is the same for every Town Hall. "x.html", "x" and
// "x/index.html" count as the same page.
function cocPagePath(u) {
  var p = new URL(String(u || ''), location.origin + '/').pathname.toLowerCase();
  return p
    .replace(/\.html$/, '')
    .replace(/\/index$/, '/')
    .replace(/(.)\/$/, '$1');
}

/* =======================================================================
   GUIDES PAGES (coctools*.html) -- the content inside each page's box.
   One script for all four; each part runs only on the page that has its
   element:
     #gdSites   Outside websites (Tools page) <- coc-websites.json
     #glossList Glossary      <- coc-glossary.json
     #eqGrid    Equipment     <- coc-equipment.json
     #wallCalc  Wall calculator (costs below, from the wiki)
   The rest of the page (top bar, hero, tabs, Live events, FAQ) is the same
   shell as the Town Hall pages -- th-layouts.js / thz-script.js run it.
   ======================================================================= */
(function guides() {
  'use strict';
  if (!window.fetch) return;

  function $(sel, el) {
    return (el || document).querySelector(sel);
  }
  function esc(t) {
    return String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  }
  function load(url) {
    return fetch(url).then((r) => {
      if (!r.ok) throw new Error(url + ' ' + r.status);
      return r.json();
    });
  }
  function failed(box, what) {
    box.removeAttribute('aria-busy');
    box.innerHTML = '<p class="gd-empty">The ' + what + ' could not load. Refresh the page to try again.</p>';
  }
  // Loading skeletons: grey blocks shaped like what's coming (the .sk
  // shimmer from th-layouts.css, the same one the army cards use), so the
  // box never sits empty. Each list replaces them when its file arrives.
  function skeleton(box, shape, n) {
    box.innerHTML = shape.repeat(n);
    box.setAttribute('aria-busy', 'true');
  }
  function line(w, extra) {
    return '<span class="sk sk-line gd-sk-w' + w + (extra ? ' ' + extra : '') + '"></span>';
  }
  var SK = {
    site:
      '<div class="tc-card tc-card--ext gd-skel" aria-hidden="true"><span class="sk tc-icon"></span><span class="tc-text">' +
      line(55, 'gd-sk-title') +
      line(90) +
      '</span></div>',
    gloss:
      '<div class="gd-skel gd-sk-gloss" aria-hidden="true"><span class="sk gd-sk-head"></span><span class="gd-sk-list">' +
      ('<span class="gd-sk-row">' + line(35) + line(90) + '</span>').repeat(5) +
      '</span></div>',
  };
  var fmt = (n) => Number(n).toLocaleString('en-US');

  // Chip row (the top bar's keycap buttons): one pressed at a time.
  function chips(box, items, current, onPick) {
    box.innerHTML = items
      .map(
        (it) =>
          '<button type="button" class="am-btn gd-chip" data-key="' +
          esc(it.key) +
          '" aria-pressed="' +
          (it.key === current) +
          '">' +
          (it.img ? '<img src="' + esc(it.img) + '" alt="" width="22" height="22">' : '') +
          esc(it.label) +
          '</button>',
      )
      .join('');
    BAG.on(box, 'click', function (e) {
      var b = e.target.closest('.gd-chip');
      if (!b) return;
      box.querySelectorAll('.gd-chip').forEach((x) => x.setAttribute('aria-pressed', x === b));
      onPick(b.dataset.key);
    });
  }

  // ---- Outside websites (Tools page) ----------------------------------------
  // The same card as our own tools (.tc-card, coc-cards.css) in grey
  // (.tc-card--ext): favicon, the site's name with its domain beside it,
  // one line on what it is, and the leaving-the-site arrow.
  var EXT =
    '<svg class="tc-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg>';
  function hostOf(url) {
    try {
      return new URL(url).hostname.replace(/^www\./, '');
    } catch (e) {
      return '';
    }
  }
  var sites = $('#gdSites');
  if (sites) {
    skeleton(sites, SK.site, 6);
    load(sites.dataset.src)
      .then(function (d) {
        sites.removeAttribute('aria-busy');
        sites.innerHTML = d.sites
          .map(function (s) {
            return (
              '<a class="tc-card tc-card--ext" href="' +
              esc(s.url) +
              '" target="_blank" rel="noopener noreferrer" data-leave>' +
              '<span class="tc-icon"><img src="' +
              esc(s.icon) +
              '" alt="" width="30" height="30" loading="lazy" decoding="async"></span>' +
              '<span class="tc-text"><span class="tc-name">' +
              esc(s.name) +
              '<span class="tc-host">' +
              esc(hostOf(s.url)) +
              '</span></span><span class="tc-desc">' +
              esc(s.desc) +
              '</span></span>' +
              EXT +
              '</a>'
            );
          })
          .join('');
      })
      .catch(() => failed(sites, 'websites'));
    BAG.on(sites, 'click', leaving);
  }

  // ---- "You're leaving Parchrome" ---------------------------------------------
  // Clicking an outside website opens this dialog first: which site, that
  // someone else runs it, and Continue / Stay. "Don't show this again" is
  // remembered in this browser (localStorage), after which links open
  // straight away. Ctrl / Cmd / Shift-clicks skip it (the person already
  // chose where it opens). Native <dialog>: Esc, focus and the backdrop
  // come from the browser. Styles: coc-tools.css (.lv).
  var SKIP = 'parchrome-leave-skip';
  var dialog;
  function skipped() {
    try {
      return localStorage.getItem(SKIP) === '1';
    } catch (e) {
      return false;
    }
  }
  function buildDialog() {
    dialog = document.createElement('dialog');
    dialog.className = 'lv';
    dialog.setAttribute('aria-labelledby', 'lvTitle');
    dialog.setAttribute('aria-describedby', 'lvText');
    dialog.innerHTML =
      '<div class="lv-box">' +
      '<h2 class="lv-title" id="lvTitle">You\u2019re leaving Parchrome</h2>' +
      '<div class="lv-site"><img class="lv-ico" alt="" width="40" height="40"><span class="lv-who"><b class="lv-name"></b><span class="lv-host"></span></span></div>' +
      '<p class="lv-text" id="lvText">This website is run by someone else. Parchrome doesn\u2019t own or control it, and its own terms and privacy policy apply.</p>' +
      '<label class="lv-skip"><input type="checkbox"> Don\u2019t show this again</label>' +
      '<div class="lv-actions">' +
      '<button type="button" class="lv-btn lv-stay">Stay here</button>' +
      '<a class="lv-btn lv-go" target="_blank" rel="noopener noreferrer" autofocus>Continue' +
      EXT.replace('tc-arrow', 'lv-go-ico') +
      '</a></div></div>';
    BAG.mount(document.body, dialog);
    BAG.on(dialog.querySelector('.lv-stay'), 'click', () => dialog.close());
    BAG.on(dialog.querySelector('.lv-go'), 'click', () => dialog.close());
    BAG.on(dialog.querySelector('.lv-skip input'), 'change', function () {
      try {
        if (this.checked) localStorage.setItem(SKIP, '1');
        else localStorage.removeItem(SKIP);
      } catch (e) {}
    });
    // a click on the dimmed backdrop (the <dialog> itself, outside the box)
    BAG.on(dialog, 'click', function (e) {
      if (e.target === dialog) dialog.close();
    });
  }
  function leaving(e) {
    var a = e.target.closest('a[data-leave]');
    if (!a || skipped() || e.ctrlKey || e.metaKey || e.shiftKey || !window.HTMLDialogElement) return;
    e.preventDefault();
    if (!dialog) buildDialog();
    dialog.querySelector('.lv-ico').src = a.querySelector('.tc-icon img').getAttribute('src');
    dialog.querySelector('.lv-name').textContent = a.querySelector('.tc-name').firstChild.textContent;
    dialog.querySelector('.lv-host').textContent = a.querySelector('.tc-host').textContent;
    dialog.querySelector('.lv-go').href = a.href;
    dialog.showModal();
  }

  // ---- Glossary ---------------------------------------------------------------
  var glossList = $('#glossList');
  if (glossList) {
    skeleton(glossList, SK.gloss, 2);
    load(glossList.dataset.src)
      .then(function (d) {
        glossList.removeAttribute('aria-busy');
        var filter = 'all';
        var input = $('#glossSearch');
        var empty = $('#glossEmpty');
        chips(
          $('#glossFilters'),
          [{ key: 'all', label: 'All' }].concat(
            d.sections.map((s) => ({ key: s.id, label: s.label.replace(/ (Terms|Terminology|Strategies)$/, '') })),
          ),
          filter,
          function (k) {
            filter = k;
            render();
          },
        );
        function render() {
          var q = input.value.trim().toLowerCase();
          var html = '';
          d.sections.forEach(function (sec) {
            if (filter !== 'all' && filter !== sec.id) return;
            var terms = sec.terms.filter((t) => !q || (t.term + ' ' + (t.abbr || '') + ' ' + t.def).toLowerCase().indexOf(q) !== -1);
            if (!terms.length) return;
            html +=
              '<section class="gd-gloss"><h3 class="gd-gloss-head"><span class="gd-gloss-ico"><img src="' +
              esc(sec.icon) +
              '" alt="" width="26" height="26"></span>' +
              esc(sec.label) +
              '<span class="gd-gloss-n">' +
              terms.length +
              '</span></h3><dl class="gd-gloss-list">' +
              terms
                .map(
                  (t) =>
                    '<div class="gd-term"><dt>' +
                    hl(t.term, q) +
                    (t.abbr ? ' <span class="gd-abbr">' + hl(t.abbr, q) + '</span>' : '') +
                    '</dt><dd>' +
                    hl(t.def, q) +
                    '</dd></div>',
                )
                .join('') +
              '</dl></section>';
          });
          glossList.innerHTML = html;
          empty.hidden = !!html;
          $('#glossQ').textContent = input.value.trim();
        }
        // Escaped text with each case-insensitive hit of q wrapped in <mark>.
        function hl(text, q) {
          if (!q) return esc(text);
          var low = text.toLowerCase();
          var out = '';
          var i = 0;
          var j;
          while ((j = low.indexOf(q, i)) !== -1) {
            out += esc(text.slice(i, j)) + '<mark>' + esc(text.slice(j, j + q.length)) + '</mark>';
            i = j + q.length;
          }
          return out + esc(text.slice(i));
        }
        BAG.on(input, 'input', render);
        render();
      })
      .catch(() => failed(glossList, 'glossary'));
  }

  // ---- Equipment ----------------------------------------------------------------
  // Each hero's pieces stand in one box, the most used by the world's top 200 first. A piece
  // opens the panel (#eqDlg): a modal on PCs, a bottom sheet on phones. #<id> in the address opens one (shared links,
  // the leaderboards and /coc/ link here that way). Styles: sections/coc/tracker/record.css and sections/coc/equipment.css.
  var grid = $('#eqGrid');
  if (grid) {
    var UNIT_DIR = '/clashofclans/coctools/units/';
    var ORE = [
      ['Shiny', '/clashofclans/coctools/Shiny_Ore.webp'],
      ['Glowy', '/clashofclans/coctools/Glowy_Ore.webp'],
      ['Starry', '/clashofclans/coctools/Starry_Ore.webp'],
    ];
    var HERO_ORDER = [0, 1, 6, 2, 4, 7]; // the order heroes unlock: King, Queen, Prince, Warden, Champion, Duke
    var HERO_SHORT = { 0: 'King', 1: 'Queen', 2: 'Warden', 4: 'Champion', 6: 'Prince', 7: 'Duke' };
    var dlg = $('#eqDlg');
    var dBody = $('#eqDBody');
    var box = $('#eqIn');
    // The top 200's picks (coc-lobby-stats.json, weekly) are a bonus: the page works without them.
    Promise.all([load(grid.dataset.src), load('/coc-lobby-stats.json').catch(() => null)])
      .then(function (res) {
        var d = res[0];
        var stats = res[1];
        grid.removeAttribute('aria-busy');
        var list = d.equipment;
        var byId = {};
        list.forEach((e, i) => ((byId[e.id] = e), (e._i = i)));
        // name -> { n: players equipping it, of: players with that hero }. A hero's
        // list counts every piece equipped, so a piece missing from it has 0.
        var picks = {};
        var counted = {};
        if (stats)
          stats.heroes.forEach(function (h) {
            counted[h.name] = h.owners;
            h.equipment.forEach((x) => (picks[x.name] = x.count));
          });
        var pickPct = function (e) {
          var of = counted[d.heroes[e.hero].name];
          return of ? Math.round(((picks[e.name] || 0) / of) * 100) : null;
        };
        var when = stats && new Date(stats.updated).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        var heroRank = (e) => HERO_ORDER.indexOf(e.hero);
        var epicRank = (e) => ({ Epic: 1, Legendary: 2 })[e.rarity] || 0;
        var order = (a, b) => heroRank(a) - heroRank(b) || (pickPct(b) || 0) - (pickPct(a) || 0) || epicRank(b) - epicRank(a) || a._i - b._i;
        list.sort(order); // the panel's ‹ › walk through it
        var level = 0; // level shown in the open panel

        var note = $('#eqNote');
        if (stats) $('#eqWhen').textContent = ', counted ' + when;
        else note.remove();

        // The piece on its rarity's colour.
        function tile(e, px) {
          return (
            '<span class="tk-tile is-' + String(e.rarity).toLowerCase() + '" style="--z:' + px + 'px"><img class="tk-pic" src="' + UNIT_DIR + esc(e.img) +
            '" alt="" width="128" height="128" loading="lazy" decoding="async"></span>'
          );
        }
        function row(e) {
          var pct = pickPct(e);
          return (
            '<li><button type="button" class="tk-box eqp-row" data-id="' + e.id + '" aria-haspopup="dialog">' + tile(e, 56) + '<b>' + esc(e.name) +
            '</b><span class="eqp-does"><em>' + esc(e.rarity) + '</em> ' + esc(e.desc.replace(/\.$/, '')) + '</span>' +
            (pct != null ? '<span class="eqp-use"><b class="tk-num">' + pct + '%</b> use it</span>' : '') + '</button></li>'
          );
        }
        function renderGrid() {
          grid.innerHTML = HERO_ORDER
            .map(function (i) {
              var mine = list.filter((e) => e.hero === i);
              return (
                '<section class="tk-sec" aria-labelledby="eqp-' + i + '"><div class="eqp-head"><img class="tk-pic" src="' + UNIT_DIR + esc(d.heroes[i].img) +
                '" alt="" width="48" height="48"><div><h2 id="eqp-' + i + '">' + esc(d.heroes[i].name) + '</h2><p>' + mine.length + ' pieces' +
                (stats ? ', the most used first' : '') + '</p></div></div><ul class="eqp-list tk-down" style="--rows:' + Math.ceil(mine.length / 2) + '">' +
                mine.map(row).join('') + '</ul></section>'
              );
            })
            .join('');
        }

        function cell(v) {
          return v === '' || v == null ? '–' : esc(v);
        }
        // One group of numbers under a small heading: [what, value].
        function numbers(title, rows) {
          return rows.length
            ? '<div><h4>' + title + '</h4><dl>' + rows.map((r) => '<div><dt>' + esc(r[0]) + '</dt><dd class="tk-num">' + cell(r[1]) + '</dd></div>').join('') + '</dl></div>'
            : '';
        }
        // What the level slider changes: the ability's numbers, what the hero gains, the
        // summoned unit's own, and the ore still needed.
        function levelParts(e) {
          var L = e.levels[level - 1];
          var max = e.levels.length;
          var group = (g) =>
            e.cols
              .map((c, i) => [c.n.replace(/^Ability | increase$| %$/gi, '').replace(/Hitpoint$/, 'Hitpoints'), L.s[i], (c.g === 'hero') === (g === 'hero')])
              .filter((r) => r[2]);
          var sm = e.summon;
          var ul = sm && sm.levelCol != null && sm.levelCol > -1 ? parseInt(L.s[sm.levelCol], 10) : null;
          var st = ul && sm.stats && sm.stats[ul];
          var from = level === max ? 1 : level;
          var ore = e.levels.filter((l) => l.lv > from).reduce((a, l) => a.map((n, i) => n + l.ore[i]), [0, 0, 0]);
          return (
            '<div class="eqd-nums">' + numbers('Ability', group('ability')) + numbers(HERO_SHORT[e.hero] + ' gains', group('hero')) +
            (st ? numbers('Each ' + esc(sm.unit) + ', level ' + ul, sm.cols.map((c, i) => [c, st[i]])) : '') + '</div>' +
            (sm && sm.note ? '<p class="eqd-note">' + esc(sm.note) + '</p>' : '') +
            '<div class="tk-box eqd-ore"><p>Ore from level ' + from + ' to ' + max + '</p><span class="tk-loot">' +
            ore.map((n, i) => (n ? '<span><img class="tk-pic" src="' + ORE[i][1] + '" alt="" width="20" height="20">' + fmt(n) + ' ' + ORE[i][0] + '</span>' : '')).join('') +
            '</span></div>'
          );
        }
        function tableHtml(e) {
          var ores = e.levels.some((l) => l.ore[2]) ? 3 : 2;
          return (
            '<div class="tk-box eqd-table" tabindex="0" role="group" aria-label="Every level"><table><thead><tr><th scope="col">Level</th>' +
            e.cols.map((c) => '<th scope="col">' + esc(c.n) + '</th>').join('') +
            ORE.slice(0, ores).map((o) => '<th scope="col"><img src="' + o[1] + '" alt="" width="20" height="20">' + o[0] + ' Ore</th>').join('') +
            '<th scope="col">Blacksmith level</th></tr></thead><tbody>' +
            e.levels
              .map(
                (l) =>
                  '<tr' + (l.lv === level ? ' class="is-on"' : '') + '><th scope="row">' + l.lv + '</th>' + l.s.map((v) => '<td>' + cell(v) + '</td>').join('') +
                  l.ore.slice(0, ores).map((n) => '<td>' + (n ? fmt(n) : '–') + '</td>').join('') + '<td>' + (l.bs || '–') + '</td></tr>',
              )
              .join('') +
            '</tbody></table></div>'
          );
        }

        // A pair: the other piece (or both, when it's another piece's pair) and what it's for.
        function pair(ps, why, top) {
          var one = ps.length === 1;
          return (
            '<li>' + (one ? '<button type="button" data-id="' + ps[0].id + '">' : '<div>') +
            ps.map((x) => (one ? tile(x, 44) : '<button type="button" data-id="' + x.id + '" aria-label="' + esc(x.name) + '">' + tile(x, 44) + '</button>')).join('') +
            '<p><b>' + ps.map((x) => esc(x.name)).join(' + ') + (top ? ' <em>Top pair</em>' : '') + '</b><span>' + esc(why) + '</span></p>' + (one ? '</button>' : '</div>') + '</li>'
          );
        }
        function pairsHtml(e) {
          var own = (e.pairs || []).filter((p) => byId[p.with]).sort((x, y) => y.top - x.top);
          if (own.length) return '<h3 class="eqd-h">Pair it with</h3><ul class="tk-list">' + own.map((p) => pair([byId[p.with]], p.for, p.top)).join('') + '</ul>';
          // Not in a pair: show this hero's top pairs instead, so the section still says what to run.
          var seen = {};
          var theirs = [];
          list
            .filter((x) => x.hero === e.hero)
            .forEach((x) =>
              (x.pairs || []).forEach(function (p) {
                var k = [x.id, p.with].sort().join('|');
                if (p.top && !seen[k] && byId[p.with]) (seen[k] = 1), theirs.push(pair([x, byId[p.with]], p.for));
              }),
            );
          return '<h3 class="eqd-h">Better pairs</h3><p class="eqd-note">This piece isn’t in a pair worth maxing. The ' + HERO_SHORT[e.hero] + '’s best:</p><ul class="tk-list">' + theirs.join('') + '</ul>';
        }

        function inspect(e) {
          var h = d.heroes[e.hero];
          var max = e.levels.length;
          var i = list.indexOf(e);
          var pct = pickPct(e);
          var fact = (t, v, wide) => '<div' + (wide ? ' class="is-wide"' : '') + '><dt>' + t + '</dt><dd>' + v + '</dd></div>';
          dlg.dataset.id = e.id;
          $('#eqDName').textContent = e.name;
          $('#eqDSub').textContent = e.rarity + ', ' + h.name;
          $('#eqDPos').textContent = i + 1 + ' of ' + list.length;

          box.innerHTML =
            '<div class="eqd-side"><div class="eqd-who"><div class="eqd-art is-' + e.rarity.toLowerCase() + '"><img src="' + UNIT_DIR + esc(e.img) + '" alt="" width="128" height="128"></div>' +
            '<p class="eqd-does">' + esc(e.desc.replace(/\.$/, '')) + '.</p><dl class="tk-facts">' +
            fact('Ability', esc(e.type)) + fact('Town Hall', e.th + ' or higher') +
            // "Blacksmith level 3 (Town Hall 10)": the Town Hall is already told
            fact('How to get it', esc(e.unlock.replace(/ \(Town Hall \d+\)$/, '').replace('once the hero is unlocked', 'with the hero')), true) + '</dl>' +
            (pct == null
              ? ''
              : '<a class="eqd-top" href="/coc/tools/leaderboards#equipment"><b>Used by the top 200</b><strong class="tk-num">' + pct + '%</strong><span class="tk-meter" style="--v:' + pct +
                '%"><i></i></span><span>' + fmt(picks[e.name] || 0) + ' of ' + fmt(counted[h.name]) + ' ' + esc(h.name) + 's, ' + when + '</span></a>') +
            '</div><button type="button" class="tk-key eqd-copy" data-act="copy"><span>Copy link</span></button></div>' +
            '<div class="eqd-info"><section><div class="eqd-lv"><label for="eqLevel">Level <b id="eqLv"></b> <em class="is-max" id="eqLvMax">max</em></label><input type="range" id="eqLevel" min="1" max="' +
            max + '" value="' + level + '"></div><div data-part="level"></div></section>' +
            '<section>' + pairsHtml(e) + '</section>' +
            (e.tips.length ? '<section><h3 class="eqd-h">Tips</h3><ul class="eqd-tips">' + e.tips.map((t) => '<li>' + esc(t) + '</li>').join('') + '</ul></section>' : '') +
            (e.images
              ? '<section><h3 class="eqd-h">' + esc(e.images.title) + '</h3><div class="eqd-shots">' +
                e.images.files
                  .map((f, n) => '<a href="' + esc(f) + '" target="_blank" rel="noopener"><img src="' + esc(f) + '" alt="" loading="lazy">' + esc(e.images.captions[n]) + '</a>')
                  .join('') +
                '</div></section>'
              : '') +
            '</div><section class="eqd-all"><h3 class="eqd-h">Every level</h3><div data-part="table"></div></section>' +
            '<section class="eqd-rest"><h3 class="eqd-h">' + HERO_SHORT[e.hero] + '’s pieces</h3><ul>' +
            list
              .filter((x) => x.hero === e.hero)
              .map((x) => '<li><button type="button" data-id="' + x.id + '"' + (x === e ? ' aria-current="true"' : '') + '>' + tile(x, 36) + '<span>' + esc(x.name) + '</span></button></li>')
              .join('') +
            '</ul></section>';
          updateLevel();
        }
        function updateLevel() {
          var e = byId[dlg.dataset.id];
          $('#eqLv', box).textContent = level;
          $('#eqLvMax', box).hidden = level < e.levels.length;
          $('[data-part="level"]', box).innerHTML = levelParts(e);
          $('[data-part="table"]', box).innerHTML = tableHtml(e);
        }

        function openEq(id) {
          var e = byId[id];
          if (!e) return;
          level = e.levels.length;
          inspect(e);
          dlg.classList.remove('is-closing');
          if (!dlg.open) {
            dlg.showModal();
            dBody.focus({ preventScroll: true });
          }
          dBody.scrollTop = 0;
          history.replaceState(null, '', '#' + id);
        }
        function closeEq() {
          if (!dlg.open || dlg.classList.contains('is-closing')) return;
          var id = dlg.dataset.id;
          var done = function () {
            dlg.close();
            dlg.classList.remove('is-closing');
            history.replaceState(null, '', location.pathname + location.search);
            var t = grid.querySelector('.eqp-row[data-id="' + id + '"]');
            if (t) t.focus({ preventScroll: true });
          };
          if (matchMedia('(prefers-reduced-motion: reduce)').matches) return done();
          dlg.classList.add('is-closing');
          BAG.timeout(done, 200);
        }
        function step(n) {
          openEq(list[(list.indexOf(byId[dlg.dataset.id]) + n + list.length) % list.length].id);
        }
        // Phones: drag the grip / header down (or pull the content down at its top) to close.
        cocSheetDrag($('#eqPanel'), [$('#eqGrip'), $('#eqDBar')], dBody, closeEq);

        BAG.on(grid, 'click', function (ev) {
          var t = ev.target.closest('.eqp-row');
          if (t) openEq(t.dataset.id);
        });
        BAG.on(box, 'click', function (ev) {
          // Only a link inside the panel: the dialog itself carries data-id too, and
          // reopening the open piece reset the table and scrolled to the top.
          var t = ev.target.closest('[data-id]');
          if (t && box.contains(t)) return openEq(t.dataset.id);
          var act = ev.target.closest('[data-act]');
          if (!act) return;
          if (navigator.clipboard) {
            navigator.clipboard.writeText(location.origin + location.pathname + '#' + dlg.dataset.id).then(
              function () {
                act.firstChild.textContent = 'Link copied';
                BAG.timeout(() => (act.firstChild.textContent = 'Copy link'), 1500);
              },
              function () {},
            );
          }
        });
        // The level slider: only the numbers are redrawn, never the slider
        // itself (replacing it mid-drag would drop the drag on phones).
        BAG.on(box, 'input', function (ev) {
          if (ev.target.id !== 'eqLevel') return;
          level = parseInt(ev.target.value, 10);
          updateLevel();
        });
        BAG.on($('#eqDClose'), 'click', closeEq);
        BAG.on($('#eqDPrev'), 'click', () => step(-1));
        BAG.on($('#eqDNext'), 'click', () => step(1));
        BAG.on(dlg, 'cancel', function (ev) {
          ev.preventDefault();
          closeEq();
        });
        BAG.on(dlg, 'click', function (ev) {
          if (ev.target === dlg) closeEq(); // the backdrop
        });
        BAG.on(dlg, 'keydown', function (ev) {
          if (ev.target.closest('input')) return; // the slider uses the arrows
          if (ev.key === 'ArrowLeft') step(-1);
          if (ev.key === 'ArrowRight') step(1);
        });

        renderGrid();
        var fromHash = decodeURIComponent(location.hash.slice(1));
        if (byId[fromHash]) openEq(fromHash);
        // Links to #<piece> on this page open it too.
        BAG.on(window, 'hashchange', function () {
          var id = decodeURIComponent(location.hash.slice(1));
          if (byId[id]) openEq(id);
        });
      })
      .catch(function (err) {
        console.error(err);
        grid.removeAttribute('aria-busy');
        var n = $('#eqNote');
        if (n) n.hidden = true;
        grid.innerHTML =
          '<section class="tk-sec"><div class="tk-none tk-box" role="alert"><p>The equipment list didn’t load. Check your connection and try again.</p><button type="button" class="tk-key">Try again</button></div></section>';
        BAG.on($('button', grid), 'click', () => location.reload());
      });
  }

  // ---- Wall calculator ------------------------------------------------------------
  var wall = $('#wallCalc');
  if (wall) {
    // Gold (or elixir) to upgrade ONE wall from level i to i+1, i = 1..18.
    // Checked against the wiki's Wall table, Oct 5, 2026 -- unchanged since
    // the TH18 update (Nov 17, 2025) cut level 18 to 7M.
    var COST = [
      0, 1000, 5000, 10000, 20000, 30000, 50000, 75000, 100000, 200000, 500000, 1000000, 1500000, 2000000, 3000000, 4000000, 5000000,
      7000000, 10000000,
    ];
    // Town Hall needed for each wall level (index = level).
    var TH = [0, 2, 2, 3, 4, 5, 6, 7, 8, 9, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];
    // Level 19 is still capped: Supercell unlocks it in batches (275 of 325
    // pieces since Apr 27, 2026). Raise this when they release more.
    var CAP19 = 275;
    var MAX = COST.length; // 19
    var ART = (l) => '/clashofclans/coctools/walls/wall-' + l + '.webp';
    var GOLD = '/clashofclans/coctools/Gold.webp';
    var ELIXIR = '/clashofclans/coctools/walls/elixir.webp';
    var RING = '/clashofclans/coctools/walls/wall-ring.webp';
    var fromRow = $('#wallFrom');
    var toRow = $('#wallTo');
    var count = $('#wallCount');
    var out = $('#wallOut');
    var err = $('#wallError');
    var short = (n) => (n >= 1e9 ? (n / 1e9).toFixed(2) + 'B' : n >= 1e6 ? (n / 1e6).toFixed(2).replace(/\.?0+$/, '') + 'M' : fmt(n));

    // The two rows: one radio per level, the wall's art over its number.
    // The radio is the real control (keyboard, screen readers); the tile
    // is its label.
    function buildRow(row) {
      var name = row.dataset.name;
      var html = '';
      for (var l = 1; l <= MAX; l++)
        html +=
          '<label class="wl-tile" data-lvl="' +
          l +
          '"><input type="radio" name="' +
          name +
          '" value="' +
          l +
          '" aria-label="Level ' +
          l +
          '"><img src="' +
          ART(l) +
          '" alt="" width="44" height="44" loading="lazy" decoding="async"><span class="wl-tile-n">' +
          l +
          '</span></label>';
      row.innerHTML = html;
    }
    buildRow(fromRow);
    buildRow(toRow);
    var pick = (name) => +(wall.querySelector('input[name="' + name + '"]:checked') || {}).value || 0;
    var setPick = (name, v) => {
      var r = wall.querySelector('input[name="' + name + '"][value="' + v + '"]');
      if (r) r.checked = true;
    };

    // Gold Pass Builder Boost (gp) and the Hammer Jam event (ev). They
    // multiply: the event comes off first, then the Gold Pass comes off
    // what's left -- 50% then 20% is 60% off, not 70% (checked against
    // Hammer Jam guides, Oct 2026). Fractions round up, the wiki's rule
    // for boosted costs. Wall Rings are never discounted: one per started
    // million of the full cost.
    var cut = (c, gp, ev) => Math.ceil((c * (100 - ev) * (100 - gp)) / 10000);
    var rings = (c) => Math.ceil(c / 1e6);

    // Starting inputs: the address first (a shared link), then this
    // device's remembered Gold Pass, then the defaults.
    var q = new URLSearchParams(location.search);
    var clampLvl = (v, d) => (v >= 1 && v <= MAX ? v : d);
    var a0 = clampLvl(parseInt(q.get('from'), 10), 1);
    var b0 = clampLvl(parseInt(q.get('to'), 10), 10);
    if (b0 <= a0) b0 = Math.min(MAX, a0 + 1);
    setPick('wallFrom', a0);
    setPick('wallTo', b0);
    var n0 = parseInt(q.get('n'), 10);
    if (n0 >= 1 && n0 <= 325) count.value = n0;
    var gp0 = q.get('gp');
    if (gp0 == null)
      try {
        gp0 = localStorage.getItem('wallGp');
      } catch (e) {}
    if (gp0) setPick('wallGp', gp0);
    if (q.get('ev')) setPick('wallEv', q.get('ev'));

    // Keep a row's picked wall in view: on load (no animation) and when
    // the current level pushes the target along. Scrolls only the row,
    // never the page.
    function reveal(row, smooth) {
      var t = row.querySelector('input:checked');
      if (!t) return;
      var tile = t.parentNode;
      var left = tile.offsetLeft - (row.clientWidth - tile.offsetWidth) / 2;
      row.scrollTo({ left: Math.max(0, left), behavior: smooth ? 'smooth' : 'auto' });
    }
    // Edge fades on whichever side has more walls to scroll to.
    function edges(row) {
      var max = row.scrollWidth - row.clientWidth;
      row.parentNode.classList.toggle('more-l', max > 1 && row.scrollLeft > 1);
      row.parentNode.classList.toggle('more-r', max > 1 && row.scrollLeft < max - 1);
    }
    [fromRow, toRow].forEach(function (row) {
      BAG.on(row, 'scroll', () => edges(row), { passive: true });
      if ('ResizeObserver' in window) BAG.observer(ResizeObserver, () => edges(row)).observe(row);
    });

    var coin = (src) => '<img src="' + src + '" alt="" width="22" height="22">';

    function calc(moved) {
      var a = pick('wallFrom');
      var b = pick('wallTo');
      // Picking a current level at or above the target pushes the target
      // one level past it (or back to 19 / 18 at the top).
      if (b <= a) {
        if (a >= MAX) {
          a = MAX - 1;
          setPick('wallFrom', a);
        }
        b = a + 1;
        setPick('wallTo', b);
        if (moved) reveal(toRow, true);
      }
      var n = parseInt(count.value, 10);
      var gp = pick('wallGp');
      var ev = pick('wallEv');

      // Rows: below / at the current level the target walls are greyed out
      // and can't be picked; the walls you'll pay for join into one strip.
      [].forEach.call(toRow.children, function (t) {
        var l = +t.dataset.lvl;
        t.classList.toggle('is-off', l <= a);
        t.firstChild.disabled = l <= a;
        t.classList.toggle('is-path', l > a && l <= b);
        t.classList.toggle('is-end', l === b);
      });
      [].forEach.call(fromRow.children, function (t) {
        var l = +t.dataset.lvl;
        t.classList.toggle('is-done', l < a);
        t.classList.toggle('is-max', l === MAX);
        t.firstChild.disabled = l === MAX;
      });
      $('#wallFromPick').textContent = 'Level ' + a;
      $('#wallToPick').textContent = 'Level ' + b;
      $('#wallToTh').textContent = 'Needs Town Hall ' + TH[b];
      [].forEach.call(wall.querySelectorAll('[data-count]'), (c) => c.setAttribute('aria-pressed', String(+c.dataset.count === n)));

      // How the discounts combine, spelled out with this wall's numbers.
      var disc = $('#wallDisc');
      var off = 100 - ((100 - ev) * (100 - gp)) / 100;
      if (gp && ev) {
        var c10 = COST[b - 1];
        disc.innerHTML =
          '<b>' +
          off +
          '% off in total, not ' +
          (gp + ev) +
          '%.</b> Hammer Jam halves the price first, then the Gold Pass takes ' +
          gp +
          '% off what&rsquo;s left: level ' +
          b +
          ' goes ' +
          short(c10) +
          ' &rarr; ' +
          short(Math.ceil(c10 / 2)) +
          ' &rarr; ' +
          short(cut(c10, gp, ev)) +
          '.';
      } else if (ev)
        disc.innerHTML =
          '<b>Half price on every wall.</b> Not every Hammer Jam has covered walls, so check the wall price in game before you spend.';
      else if (gp)
        disc.innerHTML = '<b>' + gp + '% off every wall.</b> Your Builder Boost from the season challenges. Wall Rings stay the same.';
      else
        disc.innerHTML = 'Turn on your Gold Pass boost or a Hammer Jam. When both are on they multiply: 50% and 20% make 60% off, not 70%.';
      disc.classList.toggle('is-on', !!(gp || ev));

      // The address always holds the inputs, so refresh keeps them and
      // Share sends them. replaceState: no new history entry per tap.
      var p = new URLSearchParams({ from: a, to: b, n: count.value });
      if (gp) p.set('gp', gp);
      if (ev) p.set('ev', ev);
      history.replaceState(null, '', location.pathname + '?' + p + location.hash);

      var msg = '';
      if (!(n >= 1 && n <= 325)) msg = 'Enter between 1 and 325 walls.';
      err.textContent = msg;
      err.hidden = !msg;
      if (msg) {
        out.innerHTML = '';
        return;
      }
      var per = 0;
      var full = 0;
      var goldOnly = 0;
      var ring = 0;
      var rows = '';
      for (var i = a; i < b; i++) {
        var c = cut(COST[i], gp, ev);
        per += c;
        full += COST[i];
        ring += rings(COST[i]);
        // Elixir works from the upgrade to level 5 on; below that it's gold.
        if (i + 1 < 5) goldOnly += c;
        rows +=
          '<tr><td><span class="wl-step"><img src="' +
          ART(i + 1) +
          '" alt="" width="28" height="28" loading="lazy">' +
          i +
          ' → ' +
          (i + 1) +
          '</span></td><td>' +
          fmt(c) +
          (gp || ev ? '<s>' + fmt(COST[i]) + '</s>' : '') +
          '</td><td>' +
          fmt(c * n) +
          '</td><td>' +
          rings(COST[i]) +
          '</td></tr>';
      }
      var total = per * n;
      var saved = (full - per) * n;
      var notes = [];
      if (goldOnly) notes.push(fmt(goldOnly * n) + ' of it has to be gold: elixir only works from level 5 up.');
      if (b === 19 && n > CAP19) notes.push('Only ' + CAP19 + ' walls can reach level 19 for now. Supercell unlocks the rest in batches.');
      var by = [ev ? 'Hammer Jam' : '', gp ? gp + '% Gold Pass' : ''].filter(Boolean).join(' + ');
      out.innerHTML =
        '<div class="wl-result">' +
        '<div class="wl-total">' +
        '<span class="gd-field-label">Total for ' +
        fmt(n) +
        (n === 1 ? ' wall' : ' walls') +
        '</span>' +
        '<div class="wl-total-row"><span class="wl-coins">' +
        coin(GOLD) +
        (b > 4 ? coin(ELIXIR) : '') +
        '</span><b class="wl-total-v">' +
        short(total) +
        '</b></div>' +
        '<span class="wl-total-full">' +
        fmt(total) +
        (b > 4 ? ' gold or elixir' : ' gold') +
        '</span>' +
        (by ? '<span class="wl-save">' + by + ' saves you ' + short(saved) + '</span>' : '') +
        '</div>' +
        '<dl class="wl-facts">' +
        '<div><dt>Per wall</dt><dd>' +
        coin(GOLD) +
        fmt(per) +
        '</dd></div>' +
        '<div><dt>Or in Wall Rings</dt><dd>' +
        coin(RING) +
        fmt(ring * n) +
        '<small>' +
        ring +
        ' per wall</small></dd></div>' +
        '</dl>' +
        (notes.length ? '<ul class="wl-notes">' + notes.map((t) => '<li>' + t + '</li>').join('') + '</ul>' : '') +
        '</div>' +
        '<div class="gd-sub"><h4 class="gd-sub-title">Level by level' +
        (by ? ' <span class="wl-sub-gp">with ' + by + '</span>' : '') +
        '</h4><div class="gd-table-wrap"><table class="gd-table gd-table-wall"><thead><tr><th>Upgrade</th><th>Per wall</th><th>For ' +
        fmt(n) +
        '</th><th>Rings</th></tr></thead><tbody>' +
        rows +
        '</tbody><tfoot><tr><td>Total</td><td>' +
        fmt(per) +
        '</td><td>' +
        fmt(total) +
        '</td><td>' +
        ring +
        '</td></tr></tfoot></table></div></div>';
    }
    BAG.on(wall, 'input', (e) => e.target === count && calc());
    BAG.on(wall, 'change', function (e) {
      if (e.target.name === 'wallGp')
        try {
          localStorage.setItem('wallGp', e.target.value);
        } catch (er) {}
      calc(e.target.name === 'wallFrom');
    });
    BAG.on(wall, 'submit', (e) => e.preventDefault());
    BAG.on(wall, 'click', function (e) {
      var b = e.target.closest('[data-step], [data-count]');
      if (!b) return;
      count.value = b.dataset.count ? b.dataset.count : Math.min(325, Math.max(1, (parseInt(count.value, 10) || 0) + +b.dataset.step));
      calc();
    });
    calc();
    reveal(fromRow);
    reveal(toRow);
  }
})();
  Object.assign(window, { cocPagePath });
}
