// @ts-nocheck -- the search page's half is coc-tracker.js from the old site, kept as it was. Changes: listeners, timers,
// frames, observers and body appends go through BAG (../bag.ts), so all of them stop when the page goes.
import type { Bag } from '../bag';
import { cleanTag, rankClans, readLookup } from '../../sections/coc/lookup';
import { api, clanHref, esc, file, indexArmy, message, num, playerHref, readRecent, roleName, thIcon } from '../../sections/coc/tracker/core';
import { key } from '../../sections/coc/tracker/maths';
import { clanPage } from '../../sections/coc/tracker/clan';
import { playerPage } from '../../sections/coc/tracker/player';

export default function wire(BAG: Bag) {
/* Player Tracker: the search on /coc/tools/player-tracker. The player page (/coc/player/<TAG>) and the clan page
   (/coc/clan/<TAG>) start from the same script and live in sections/coc/tracker/. */
(function () {
  'use strict';

  // Shown until this device has opened a player or clan (then it's the real
  // "Recently viewed" list). The player comes first: the search page's card
  // shows the first one. Badge links come from the API; if a clan changes its
  // badge, update them here.
  var FEATURED = [
    { kind: 'player', tag: 'LL9PUCG8V', name: 'Wild_Parkour', th: 19 },
    {
      kind: 'clan',
      tag: '2GYPGPJP9',
      name: 'ASCENDERE',
      icon: 'https://api-assets.clashofclans.com/badges/70/hoeu9IEsBCOUOoPkJ6jquo0mG3J8ls4l7zA1wt0AjEA.png',
    },
    {
      kind: 'clan',
      tag: 'YJ9Q9YY0',
      name: 'LIBRA',
      icon: 'https://api-assets.clashofclans.com/badges/70/Im4DlsayRpIdshkgZm9GCV7o2-SRyywwyYPwZxy-a8c.png',
    },
  ];

  /* ---------------------------------------------------------------- search */
  // The search page: one field (readLookup says what was typed), one card and
  // one list. Typing looks things up after a pause; Enter does it at once, and
  // opens the page when it was a tag.
  // - card: the match, else the last thing opened on this device (FEATURED's
  //   player before there is one), with live numbers
  // - list: more clans by that name, else the other recent lookups
  // The Villager's line under the field (role=status) is the hint and says how
  // every search went.
  var IDLE = 'Your #tag is under your name in the game, Chief. Paste it here, or type a clan&rsquo;s name.';
  var ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6" /></svg>';

  function hallImg(th, size) {
    var icon = thIcon(th);
    return icon
      ? '<img src="' + icon + '" alt="Town Hall ' + th + '" width="' + size + '" height="' + size + '" />'
      : '<b class="pt-hall-num"><i>TH</i>' + th + '</b>';
  }
  function badge(c, size) {
    return '<img src="' + c.badgeUrls[size > 80 ? 'medium' : 'small'] + '" alt="" width="' + size + '" height="' + size + '" />';
  }
  var JOIN = { open: 'Anyone can join', inviteOnly: 'Invite only', closed: 'Closed' };

  // What a row shows about live data d (null = not here yet, or it failed).
  function rowFacts(kind, d) {
    if (kind === 'clan') {
      return ['Level ' + d.clanLevel + (d.location ? ' &middot; ' + esc(d.location.name) : ''), d.members + '/50 members', ''];
    }
    var l = d.leagueTier || d.league;
    return [d.clan ? esc(d.clan.name) : 'Not in a clan', l ? esc(l.name) : num(d.trophies) + ' trophies', l ? l.iconUrls.small : ''];
  }
  function lookupRow(kind, tag, name, pic, d, failed) {
    var f = d ? rowFacts(kind, d) : failed ? ['', '', ''] : ['<i class="pt-sk"></i>', '<i class="pt-sk"></i>', ''];
    return (
      '<li><a class="pf-row" href="' +
      (kind === 'clan' ? clanHref(tag) : playerHref(tag)) +
      '"><span class="pf-row-pic">' +
      pic +
      '</span><span class="pf-row-name"><b>' +
      esc(name) +
      '</b><span>' +
      (kind === 'clan' ? 'Clan' : 'Player') +
      ' &middot; #' +
      tag +
      '</span></span><span class="pf-row-about">' +
      f[0] +
      '</span><span class="pf-row-fact">' +
      (f[2] ? '<img src="' + f[2] + '" alt="" width="28" height="28" loading="lazy" />' : '') +
      '<span>' +
      f[1] +
      '</span></span>' +
      ARROW +
      '</a></li>'
    );
  }

  // The tag, tap to copy (wireCopy).
  function tagChip(tag) {
    return '<button type="button" class="pf-tag" data-copy="#' + tag + '" aria-label="Copy tag #' + tag + '"><span>#' + tag +
      '</span><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2" /><path d="M15 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h3" /></svg></button>';
  }
  // Three numbers, no boxes: [label, value].
  function plainFacts(rows) {
    return '<dl class="pf-facts">' +
      rows.map(function (f) { return '<div><dt>' + f[0] + '</dt><dd>' + f[1] + '</dd></div>'; }).join('') +
      '</dl>';
  }

  function cardHtml(kind, d, label, idx) {
    var clan = kind === 'clan';
    var tag = d.tag.slice(1);
    var l = d.leagueTier || d.league;
    var under = clan
      ? '<p>Level ' + d.clanLevel + (d.warLeague && d.warLeague.name !== 'Unranked' ? ' &middot; ' + esc(d.warLeague.name) : '') + '</p>'
      : d.clan
        ? '<p><img src="' + d.clan.badgeUrls.small + '" alt="" width="24" height="24" /><a href="' + clanHref(d.clan.tag.slice(1)) + '">' + esc(d.clan.name) + '</a> ' + roleName(d.role) + '</p>'
        : '<p>Not in a clan</p>';
    var heroes = (d.heroes || []).filter(function (h) {
      return h.village === 'home';
    });
    var middle = clan
      ? '<p class="pf-league"><b>' + (JOIN[d.type] || '') + '</b><span>' +
        (d.requiredTownhallLevel > 1 ? 'Town Hall ' + d.requiredTownhallLevel + ' and up' : 'Any Town Hall') + '</span></p>' +
        ((d.labels || []).length
          ? '<ul class="pf-labels" aria-label="What the clan is about">' +
            d.labels.map(function (b) { return '<li><img src="' + b.iconUrls.small + '" alt="" width="28" height="28" />' + esc(b.name) + '</li>'; }).join('') +
            '</ul>'
          : '')
      : (l ? '<p class="pf-league"><img src="' + l.iconUrls.small + '" alt="" width="44" height="44" /><b>' + esc(l.name) + '</b><span>' + num(d.trophies) + ' trophies</span></p>' : '') +
        (heroes.length
          ? '<ul class="pt-tiles pf-heroes" aria-label="Heroes">' +
            heroes.map(function (h) { return tile(h, idx); }).join('') +
            '</ul>'
          : '');
    var facts = clan
      ? [['Members', d.members + '/50'], ['Wars won', num(d.warWins)], ['War win streak', num(d.warWinStreak)]]
      : [['Best trophies', num(d.bestTrophies)], ['War stars', num(d.warStars)], ['Donated', num(d.donations)]];
    return (
      '<p class="pf-label">' + label + '</p>' +
      '<div class="pf-who"><span class="pf-pic">' + (clan ? badge(d, 84) : hallImg(d.townHallLevel, 84)) + '</span><div><h2>' +
      esc(d.name) +
      '</h2>' + tagChip(tag) +
      under +
      '</div></div>' +
      middle +
      plainFacts(facts) +
      '<a class="th-soon-btn pf-open" href="' + (clan ? clanHref(tag) : playerHref(tag)) + '">' +
      (clan ? 'Open clan' : 'Open profile') + ARROW + '</a>'
    );
  }

  // What readLookup's q finds: the player and clan with that tag, the clans by
  // that name (closest first), and err, why a call failed.
  function find(q) {
    function attempt(p) {
      return p.then(
        function (d) { return { d: d }; },
        function (err) { return err.message === 'notFound' ? {} : { err: err.message }; },
      );
    }
    return Promise.all([
      q.tag ? attempt(api('type=player&tag=' + q.tag)) : {},
      q.tag ? attempt(api('type=clan&tag=' + q.tag)) : {},
      q.name ? attempt(api('type=clansearch&name=' + encodeURIComponent(q.name))) : {},
    ]).then(function (r) {
      return {
        player: r[0].d,
        clan: r[1].d,
        clans: rankClans((r[2].d && r[2].d.items) || [], q.name || ''),
        err: r[0].err || r[1].err || r[2].err,
      };
    });
  }
  // Why nothing was found, in the Villager's words.
  function nothing(q, err) {
    if (q.badTag) return 'That isn&rsquo;t a tag, Chief. Tags only use 0 2 8 9 P Y L Q G R J C U V.';
    if (!q.tag && !q.name) return 'Paste a #tag, or type at least 3 letters of a clan&rsquo;s name.';
    if (err) return message('player', err);
    return q.name
      ? 'No clan has that name, Chief. Looking for a player? The game only lets us find them by #tag.'
      : 'Nobody has that tag, Chief. Check it against the one under the name in the game.';
  }

  function initSearch(form) {
    var input = form.querySelector('input');
    var say = document.querySelector('#ptSay span');
    var face = document.getElementById('ptFace');
    var card = document.getElementById('ptCard');
    var list = document.getElementById('ptList');
    var title = document.getElementById('pt-list-title');
    var seq = 0; // a newer search wins over a slower older one
    var timer = 0;
    // Hero pictures; without them the tiles show initials.
    var heroes = file('/coc-army-data.json').then(indexArmy, function () { return {}; });

    function tell(html, mood) {
      say.innerHTML = html;
      face.src = '/images/coc/villager/face-' + (mood || 'flat') + '.webp';
    }
    function get(kind, tag) {
      return api('type=' + kind + '&tag=' + tag);
    }
    function showCard(kind, d, label) {
      var my = seq;
      return heroes.then(function (idx) {
        if (my !== seq) return;
        card.innerHTML = cardHtml(kind, d, label, idx);
        card.removeAttribute('aria-busy');
        card.hidden = false;
      });
    }

    function showHome() {
      var my = ++seq;
      var recent = readRecent();
      var all = recent.length ? recent : FEATURED;
      var first = all[0];
      var rest = all.slice(1);
      if (!rest.length) {
        rest = FEATURED.filter(function (f) { return f.tag !== first.tag; });
      }
      title.hidden = false;
      title.textContent = recent.length > 1 ? 'Recently viewed' : 'Try one of these';
      card.setAttribute('aria-busy', 'true');
      get(first.kind || 'player', first.tag).then(
        function (d) {
          if (my === seq) showCard(first.kind || 'player', d, recent.length ? 'Last viewed' : 'Example player');
        },
        function (err) {
          if (my !== seq) return;
          card.hidden = true; // nothing true to show in it
          if (err.message !== 'notFound') tell(message(first.kind || 'player', err.message), 'shock');
        },
      );
      list.innerHTML = '';
      rest.forEach(function (r) {
        var kind = r.kind || 'player';
        var pic = kind === 'clan' ? '<img src="' + r.icon + '" alt="" width="44" height="44" />' : hallImg(r.th, 44);
        var li = document.createElement('li');
        list.appendChild(li);
        li.outerHTML = lookupRow(kind, r.tag, r.name, pic, null);
        li = list.lastElementChild;
        get(kind, r.tag).then(
          function (d) {
            li.outerHTML = lookupRow(kind, r.tag, d.name, kind === 'clan' ? badge(d, 44) : hallImg(d.townHallLevel, 44), d);
          },
          function () {
            li.outerHTML = lookupRow(kind, r.tag, r.name, pic, null, true);
          },
        );
      });
    }

    function fail(html) {
      tell(html, 'shock');
      input.setAttribute('aria-invalid', 'true');
    }

    function search(entered) {
      clearTimeout(timer);
      var raw = input.value;
      var q = readLookup(raw);
      if (!entered && (q.badTag || (q.tag && !q.name && q.tag.length < 6))) return; // still typing
      if (!q.tag && !q.name) {
        if (entered) fail(nothing(q));
        return;
      }
      var my = ++seq;
      tell('Looking&hellip;', 'glance');
      card.setAttribute('aria-busy', 'true');
      find(q).then(function (r) {
        if (my !== seq) return;
        var player = r.player;
        var clan = r.clan;
        var clans = r.clans;
        var hit = player || clan;
        if (hit && entered && !q.name) {
          var to = player ? playerHref(q.tag) : clanHref(q.tag);
          if (entered === 'link') location.replace(to); // Back goes to the page the search came from, not to here
          else location.href = to;
          return;
        }
        if (!hit && !clans.length) {
          showHome();
          return fail(nothing(q, r.err));
        }
        // A tag can belong to a player and to a clan: the clan joins the list.
        if (player && clan) clans = [clan].concat(clans);
        var top = hit || clans.shift();
        showCard(player ? 'player' : 'clan', top, hit ? 'Found by tag' : 'Best match');
        title.textContent = 'More clans';
        title.hidden = !clans.length;
        list.innerHTML = clans
          .map(function (c) { return lookupRow('clan', c.tag.slice(1), c.name, badge(c, 44), c); })
          .join('');
        var n = clans.length + 1;
        tell(hit ? 'Found ' + esc(top.name) + ', Chief!' : n === 1 ? 'One clan has that name, Chief.' : n + ' clans found, Chief. The closest name is first.', 'cheer');
      });
    }

    BAG.on(input, 'input', function () {
      clearTimeout(timer);
      input.removeAttribute('aria-invalid');
      if (!input.value.trim()) {
        tell(IDLE);
        showHome();
        return;
      }
      timer = BAG.timeout(search, 450);
    });
    BAG.on(form, 'submit', function (e) {
      e.preventDefault();
      search(true);
      if (matchMedia('(pointer: coarse)').matches) input.blur(); // the keyboard covers the result
    });
    wireCopy(card);

    showHome();
    // Another page's "look up someone else" field lands here with ?q=: as if it had been typed and entered here.
    var q = new URLSearchParams(location.search).get('q');
    if (q) {
      input.value = q;
      search('link');
    }
  }

  // A hero on the card.
  function tile(u, idx) {
    var info = idx[key(u.name)];
    var maxed = u.level >= u.maxLevel;
    var label = u.name + ', level ' + u.level + ' of ' + u.maxLevel + (maxed ? ', maxed' : '');
    return (
      '<li class="pt-tile' +
      (maxed ? ' is-max' : '') +
      '" title="' +
      esc(label) +
      '"><span class="pt-tile-art">' +
      (info
        ? '<img src="' + info.img + '" alt="" loading="lazy" decoding="async" />'
        : '<span class="pt-tile-initials">' + esc(u.name.replace(/[^A-Z]/g, '').slice(0, 2)) + '</span>') +
      '<b class="pt-lvl">' +
      u.level +
      '</b></span><span class="pt-sr">' +
      esc(label) +
      '</span></li>'
    );
  }

  function wireCopy(root) {
    BAG.on(root, 'click', function (e) {
      var btn = e.target.closest('[data-copy]');
      if (!btn || !navigator.clipboard) return;
      navigator.clipboard.writeText(btn.dataset.copy).then(function () {
        var text = btn.querySelector('span');
        text.textContent = 'Copied';
        BAG.timeout(function () { text.textContent = btn.dataset.copy; }, 1400);
      });
    });
  }

  // The tag in /coc/<player|clan>/<TAG> (or ?tag= on GitHub Pages), cleaned;
  // tidies the address so shared links all look the same.
  function tagFromAddress(what) {
    var m = location.pathname.match(new RegExp('/coc/' + what + '/([^/]+)'));
    var tag = cleanTag(m ? decodeURIComponent(m[1]) : new URLSearchParams(location.search).get('tag'));
    if (tag && m && m[1] !== tag) history.replaceState(null, '', (what === 'clan' ? clanHref : playerHref)(tag) + location.hash);
    return tag;
  }

  var form = document.getElementById('ptSearch');
  if (form) initSearch(form);
  var player = document.getElementById('ptProfile');
  if (player) playerPage(player, tagFromAddress('player'), BAG);
  var clan = document.getElementById('ptClan');
  if (clan) clanPage(clan, tagFromAddress('clan'), BAG);
})();
}
