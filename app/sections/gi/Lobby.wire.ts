// @ts-nocheck -- the old page's own drawing code (genshin-lobby.js), kept as it was so the page reads and looks the
// same; it fills the lists the React markup leaves for it (see Wired.tsx and dom.ts). Changes from the old
// file: window.GI is the page's own GI (dom.ts makeGI), fetches are counted by the loading layer, and every
// listener and timer goes in BAG, so all of them go when the page does.
// Genshin Impact lobby (/genshin-impact/, Oct 22 2026). Fills every section from
// /genshin-feed.json (scripts/genshin-feed.py, every 3 h). Shared helpers (time, server,
// esc, tiles, the stars): genshin-core.js, loaded first. Styles: genshin.css +
// genshin-lobby.css. Everything from the feed is third-party text, so it goes through
// esc() before it reaches markup.
import { makeGI, type Bag } from './dom';
import { u } from './core';

export function wire(root: HTMLElement, BAG: Bag) {
  const GI = makeGI(BAG);

  const { $, esc, now, MONTHS, PRIMO, parts, pad, nextReset, gameDay, srvEnd, countdowns, fit, tile, elIcon, NATIONS, charHref } = GI;
  const DAYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
  const FARM_DAY = { monday: 'monday', thursday: 'monday', tuesday: 'tuesday', friday: 'tuesday', wednesday: 'wednesday', saturday: 'wednesday' };

  // Countdowns once a second: the shared [data-end] ones and the daily reset (the wish
  // card ticks its own clock).
  function tick() {
    const t = now();
    countdowns();
    const left = nextReset() - t;
    const p = parts(left);
    $('giReset').textContent = pad(p.h) + ':' + pad(p.m) + ':' + pad(p.s);
  }


  // ---- DID YOU KNOW? (Oct 27 2026): the hero's dialogue box rotates facts like the TH pages' box
  // (th-layouts.js). Card 1 = the live line (lede(): who's on the wishes and for how long, the codes);
  // then genshin-dyk.json, shuffled, 6 s each. Every card sits in one grid cell three lines tall, so the
  // hero never moves. Hover holds it (not on touch), click / tap / Enter skips on; it only runs while
  // the box is on screen and the tab is visible.
  function lede(feed) {
    const t = now();
    const span = (sec) => {
      const d = Math.floor(sec / 86400);
      const h = Math.max(1, Math.floor(sec / 3600));
      return d >= 1 ? d + (d === 1 ? ' day' : ' days') : h + (h === 1 ? ' hour' : ' hours');
    };
    const wishes = (feed.banners || []).filter((b) => srvEnd(b.end) > t);
    const fives = [].concat(...wishes.map((b) => (b.characters || []).filter((c) => c.rarity === 5)));
    const end = srvEnd(Math.min(...wishes.map((b) => b.end)));
    const codes = feed.codes || [];
    const sum = codes.reduce((a, c) => a + (c.primos || 0), 0);
    const out = [];
    if (fives.length) out.push(`<b>${fives.map((c) => esc(c.name)).join(' and ')}</b>${fives.length > 1 ? "'s wishes end" : "'s wish ends"} in ${span(end - t)}`);
    if (codes.length) out.push(`<b>${codes.length} code${codes.length === 1 ? '' : 's'}</b>${sum ? ` worth ${sum.toLocaleString()} Primogems` : ''} ${codes.length === 1 ? 'is' : 'are'} live`);
    if (out.length) document.querySelector('#giLede .gi-dyk').innerHTML = out.join(', and ') + '!';
  }

  (function dyk() {
    const box = $('giDyk');
    const stage = $('giLede');
    GI.fetch('/genshin-dyk.json')
      .then((r) => r.json())
      .then((data) => {
        const facts = (data.facts || []).filter((f) => f.text);
        for (let i = facts.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [facts[i], facts[j]] = [facts[j], facts[i]];
        }
        facts.forEach((f) => {
          const p = document.createElement('p');
          p.className = 'gi-dyk';
          p.textContent = f.text;
          p.setAttribute('aria-hidden', 'true');
          stage.appendChild(p);
        });
        const els = [...stage.children];
        let at = 0;
        let timer = 0;
        let held = false;
        let seen = true;
        const show = (n) => {
          els[at].classList.remove('is-on');
          els[at].setAttribute('aria-hidden', 'true');
          at = n;
          els[at].classList.add('is-on');
          els[at].removeAttribute('aria-hidden');
        };
        const run = () => {
          clearTimeout(timer);
          if (held || !seen || document.hidden) return;
          timer = setTimeout(() => {
            show((at + 1) % els.length);
            run();
          }, 6000);
        };
        const next = () => {
          stage.setAttribute('aria-live', 'polite'); // a fact the visitor asked for is read out
          show((at + 1) % els.length);
          run();
        };
        if (matchMedia('(hover: hover)').matches) {
          BAG.on(box, 'mouseenter', () => {
            held = true;
            run();
          });
          BAG.on(box, 'mouseleave', () => {
            held = false;
            run();
          });
        }
        BAG.on(box, 'click', next);
        BAG.on(box, 'keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            next();
          }
        });
        BAG.on(document, 'visibilitychange', run);
        BAG.observer(IntersectionObserver, ([en]) => {
          seen = en.isIntersecting;
          run();
        }).observe(box);
      })
      .catch(() => {});
  })();

  // ---- PHONES: THE SEARCH STARTS TUCKED UNDER THE BOTTOM BAR (Oct 27 2026, Adrian). The Did you
  // know box gets just enough margin that the UID bar sits centred behind the fixed bottom nav on the
  // first screen (measured, so it's exact on every phone). Off while the bar is hidden on phones (Oct 29
  // 2026: the Today panel then follows the box with no gap). Re-run on a real width change only: phones
  // fire resize while the address bar slides.
  (function tuck() {
    const box = $('giDyk');
    const cta = document.querySelector('.gi-hero-cta');
    const bn = $('bottomNav');
    const fit = () => {
      box.style.marginBottom = '';
      if (innerWidth > 970 || !bn || !cta || !cta.offsetHeight) return;
      const r = bn.getBoundingClientRect();
      const want = r.top + (r.height - cta.offsetHeight) / 2; // the bar's middle, in screen terms at scroll 0
      const now = cta.getBoundingClientRect().top + scrollY;
      if (want > now) box.style.marginBottom = want - now + 'px';
    };
    fit();
    if (document.fonts) document.fonts.ready.then(fit);
    let w = innerWidth;
    addEventListener('resize', () => {
      if (innerWidth === w) return;
      w = innerWidth;
      fit();
    });
  })();

  // ---- HERO OFF SCREEN (Oct 27 2026, phone scroll lag): the embers, the fire flicker and the
  // bouncing "next" mark pause while the hero is out of view (.is-off), so they don't keep the
  // page painting under everything else.
  BAG.observer(IntersectionObserver, ([en]) => $('giHero').classList.toggle('is-off', !en.isIntersecting)).observe($('giHero'));

  // ---- today panel (depends on the picked server) ----
  function today(feed) {
    const d = gameDay();
    const name = DAYS[d.getUTCDay()];
    const books = farmBooks(feed.farm, name);
    $('giFarmDay').textContent = name[0].toUpperCase() + name.slice(1) + (name === 'sunday' ? ' · every domain' : '');
    // Rarity 1 = the plain grey backing: eight purple tiles in a row shout louder than the info.
    $('giTodayBooks').innerHTML = books.map((b) => tile(b.icon, 1, b.series + ' · ' + b.city)).join('');
    farm(feed.farm, d.getUTCDay());
    birthday(feed.characters || [], d);
  }

  function farmBooks(f, day) {
    if (!f) return [];
    if (day === 'sunday') return [].concat(...Object.values(f).map((x) => x.books));
    return (f[FARM_DAY[day]] || {}).books || [];
  }

  function birthday(chars, d) {
    const m = d.getUTCMonth() + 1;
    const day = d.getUTCDate();
    const has = chars.filter((c) => c.birthday && c.birthday[0]);
    const todays = has.filter((c) => c.birthday[0] === m && c.birthday[1] === day);
    let html;
    if (todays.length) {
      $('giBdayLabel').textContent = 'Birthday today';
      html = todays.map((c) => tile(c.icon, c.rarity, c.name)).join('') + `<p>Happy birthday, <b>${todays.map((c) => esc(c.name)).join(' & ')}</b>!</p>`;
    } else {
      // The next birthday from today, wrapping into next year.
      const base = Date.UTC(d.getUTCFullYear(), m - 1, day);
      const until = (c) => {
        let t = Date.UTC(d.getUTCFullYear(), c.birthday[0] - 1, c.birthday[1]);
        if (t <= base) t = Date.UTC(d.getUTCFullYear() + 1, c.birthday[0] - 1, c.birthday[1]);
        return (t - base) / 86400e3;
      };
      const next = has.slice().sort((a, b) => until(a) - until(b))[0];
      if (!next) return;
      const n = until(next);
      $('giBdayLabel').textContent = 'Next birthday';
      html = tile(next.icon, next.rarity, next.name) + `<p><b>${esc(next.name)}</b><br>${MONTHS[next.birthday[0] - 1]} ${next.birthday[1]} · in ${n} day${n === 1 ? '' : 's'}</p>`;
    }
    $('giBday').innerHTML = html;
  }

  // ---- sections ----
  // LIVE EVENTS (Dec 22 2026): every running event is a row; the pointed-at one fills the big card. One without
  // a picture (or whose picture won't load) gets the Events icon and one of the nav's namecards.
  const EV_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path opacity=".5" d="M4 22.5C3.5 22.4 3.5 23.2 3.5 13.7C3.5 5.3 3.5 5.3 3.4 5.1C3.2 4.9 3.2 4.9 2.6 4.7C2.2 4.5 2.1 4.3 2.1 3.7C2 2.7 2.2 2.3 2.9 2.2C3.2 2.1 3.5 2 3.7 1.9C3.8 1.8 4 1.7 4.1 1.6C4.4 1.5 19.6 1.5 19.9 1.6C20 1.7 20.2 1.8 20.4 1.9C20.6 2 20.9 2.1 21.1 2.2C21.9 2.3 22 2.7 22 3.7C21.9 4.3 21.8 4.5 21.4 4.7C20.9 4.9 20.8 4.9 20.7 5.1C20.6 5.3 20.6 5.3 20.6 13.7C20.5 23.3 20.6 22.4 20.1 22.5C19.7 22.6 19.9 22.7 14.7 20.1C11.9 18.7 12.2 18.7 9.3 20.1C4.2 22.7 4.3 22.6 4 22.5Z"/><path d="M4.2 22.2C3.9 22.1 3.9 22.4 3.9 13.3C3.8 4.8 3.8 4.8 3.7 4.6C3.6 4.5 3.3 4.4 3 4.3C2.4 4.2 2.1 3.6 2.3 3.1C2.5 2.8 2.6 2.7 3.1 2.6C3.4 2.5 3.5 2.4 3.9 2C4.3 1.7 4.4 1.6 4.7 1.6C5.4 1.5 19.5 1.6 19.6 1.7C19.7 1.7 20 1.9 20.2 2.1C20.5 2.4 20.6 2.5 21 2.6C22 2.9 22 4.1 21 4.2C20.6 4.3 20.4 4.4 20.3 4.7C20.2 4.9 20.2 5.6 20.1 13.4C20.1 21.5 20.1 21.9 20 22C19.8 22.3 19.4 22.2 18.6 21.6C18.5 21.5 18.2 21.4 17.9 21.3C16.9 20.9 16.3 20.6 16 20.4C15.7 20.2 14.8 19.7 13.8 19.3C12.5 18.7 11.5 18.6 10.5 19.2C10.2 19.3 9.8 19.5 9.6 19.6C9.3 19.7 8.6 20.1 8.1 20.4C7.9 20.5 7.6 20.7 7.5 20.7C7.4 20.7 7.1 20.9 6.8 21C6.6 21.1 6.2 21.2 6 21.3C5.8 21.4 5.4 21.6 5.2 21.8C4.6 22.2 4.4 22.3 4.2 22.2ZM12.4 15.7C13 15.5 13.4 14.6 13.1 14.1C12.7 13.1 11.4 13 10.9 14C10.4 14.9 11.4 16.1 12.4 15.7ZM12.3 11.4C12.5 11.3 12.5 11.1 12.8 10.2C12.9 9.7 13.1 9.1 13.2 8.8C14.3 6.3 14.3 5.1 13.3 4.2C12.3 3.4 10.8 3.6 10.3 4.8C9.8 5.7 9.9 6.6 10.7 8.5C10.9 8.9 11.1 9.7 11.2 10.2C11.6 11.5 11.8 11.7 12.3 11.4Z"/></svg>';
  const wiki = (src, w) => src.replace(/\/revision\/latest(?=\?|$)/, '/revision/latest/scale-to-width-down/' + w); // the wiki sends a smaller copy
  function events(list) {
    const t = now();
    // Stygian Onslaught is endgame: it's on the Endgame resets cards, not here. Soonest to end first.
    const live = (list || []).filter((e) => e.type !== 'ActTypeHardChallenge' && (!e.end || e.end > t)).sort((a, b) => (a.end || 9e9) - (b.end || 9e9) || !!b.image - !!a.image);
    const box = $('giEvents');
    $('events').classList.remove('is-wait');
    if (!live.length) {
      box.innerHTML = '<p class="gi-empty">No events are running right now.</p>';
      return;
    }
    const [stage, picks] = box.children;
    const [pic, txt] = stage.children;
    const when = (e) => (e.end ? `<span class="gi-le-when has-end">Ends in <b data-end="${+e.end}"></b></span>` : '<span class="gi-le-when">No end date given</span>');
    const text = (e) => (e.description || '').split(/\\n|\n/)[0].replace(/^\.\.\./, '') || (e.type === 'ActTypeDouble' ? 'Double drops for a limited time.' : 'Open the Events menu in the game for the details.');
    const card = (i) => u(`/images/genshin/namecard/${['live', 'tools', 'guides'][i % 3]}.webp`);
    $('giEvSub').innerHTML = `${live.length} running now${live[0].end ? `. The first one ends in <b data-end="${+live[0].end}"></b>` : ''}.`;

    // The wide banners have their art on the left (the title is on the right); any other picture is cropped to its middle.
    BAG.on(picks, 'load', (e) => e.target.naturalWidth && e.target.classList.add(e.target.naturalWidth / e.target.naturalHeight > 2.4 ? 'is-wide' : 'is-art'), { capture: true });
    BAG.on(picks, 'error', (e) => (e.target.parentNode.innerHTML = EV_ICON), { capture: true });
    picks.innerHTML = live
      .map((e, i) => `<button type="button" data-i="${i}" aria-pressed="false"><span class="gi-le-thumb">${e.image ? `<img src="${esc(wiki(e.image, 300))}" alt="" loading="lazy" decoding="async">` : EV_ICON}</span><span class="gi-le-name"><b>${esc(e.name)}</b>${when(e)}</span></button>`)
      .join('');

    let on = -1;
    // The new picture is decoded before it goes in, so the card never flashes empty.
    async function pick(i) {
      if (i === on) return;
      on = i;
      const e = live[i];
      [...picks.children].forEach((b, k) => b.setAttribute('aria-pressed', k === i));
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
      txt.innerHTML = `<h3>${esc(e.name)}</h3><p>${esc(text(e))}</p>${when(e)}`;
      countdowns();
      if (!still) txt.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 240, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
      const art = new Image();
      art.alt = '';
      art.src = e.image ? wiki(e.image, 1100) : card(i);
      await art.decode().catch(() => {
        art.src = card(i);
        return art.decode().catch(() => {});
      });
      if (on !== i) return;
      const old = [...pic.children];
      pic.append(art);
      if (still) return old.forEach((x) => x.remove());
      art.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: 'ease-out' }).onfinish = () => old.forEach((x) => x.remove());
    }
    const at = (e) => {
      const b = e.target.closest('button');
      return b && +b.dataset.i;
    };
    BAG.on(picks, 'click', (e) => {
      const i = at(e);
      if (i == null) return;
      pick(i);
      const b = picks.children[i]; // phones: the row slides so the next one shows
      if (picks.scrollWidth > picks.clientWidth) picks.scrollTo({ left: b.offsetLeft - picks.offsetLeft - 40, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
    let hover = 0;
    BAG.on(picks, 'pointerover', (e) => {
      clearTimeout(hover);
      const i = e.pointerType === 'mouse' ? at(e) : null;
      if (i != null) hover = setTimeout(pick, 70, i); // a beat, so crossing the list doesn't flicker
    });
    BAG.on(picks, 'pointerleave', () => clearTimeout(hover));
    BAG.on(picks, 'focusin', (e) => e.target.matches(':focus-visible') && pick(at(e)));
    pick(0);
  }

  // Each mode's emblem: the Abyss one is ours; Theater + Stygian load from the Fandom wiki (it blocks
  // downloads, so they're shown the way the nav's Nations emblem is).
  const EG_ICON = {
    ActTypeTower: '/images/genshin/endgame/abyss-emblem.webp',
    ActTypeRoleCombat: 'https://static.wikia.nocookie.net/gensin-impact/images/9/95/Imaginarium_Theater_Emblem.png/revision/latest/scale-to-width-down/80',
    ActTypeHardChallenge: 'https://static.wikia.nocookie.net/gensin-impact/images/c/cb/Stygian_Onslaught_Emblem.png/revision/latest/scale-to-width-down/80',
  };
  function endgame(ch, evs) {
    const t = now();
    const stygian = (evs || []).find((e) => e.type === 'ActTypeHardChallenge' && (!e.end || e.end > t));
    const rows = (ch || []).filter((c) => c.end > t).concat(stygian ? [stygian] : []);
    const list = $('giEnd');
    if (!rows.length) {
      list.innerHTML = '<p class="gi-empty">No endgame data right now.</p>';
      return;
    }
    const day = (s) => {
      const d = new Date(s * 1000);
      return MONTHS[d.getUTCMonth()] + ' ' + d.getUTCDate();
    };
    list.innerHTML = rows
      .map(
        (c) => `<div class="gi-eg-row"><img class="gi-eg-ico" src="${EG_ICON[c.type] || EG_ICON.ActTypeTower}" alt="" width="40" height="40" loading="lazy" decoding="async"><div class="gi-eg-name"><h3>${esc(c.name)}</h3>${c.start ? `<span class="gi-label">${day(c.start)} – ${day(c.end)}</span>` : ''}</div>
      <div class="gi-eg-stat"><span class="gi-label">Resets in</span>${c.end ? `<span class="gi-today-v" data-end="${+c.end}"></span>` : '<span class="gi-today-v">Ongoing</span>'}</div>
      ${c.primos ? `<div class="gi-eg-stat"><span class="gi-label">Reward</span><span class="gi-primo">${PRIMO}${c.primos.toLocaleString()}</span></div>` : ''}</div>`
      )
      .join('');
  }

  // The Lobby shows every code with Primogems (Adrian, Oct 23 2026; the first 3 if none have
  // any); the rest, the expired ones and How to redeem live on /genshin-impact/codes.
  // Dec 22 2026: each one is a ticket, newest first; the last tile leads to the rest.
  function codes(list) {
    const box = $('giCodes');
    $('codes').classList.remove('is-wait');
    if (!list || !list.length) {
      box.innerHTML = '<p class="gi-empty">No active codes right now.</p>';
      return;
    }
    const primo = list.filter((c) => c.primos);
    const sum = primo.reduce((a, c) => a + c.primos, 0);
    const some = (primo.length ? primo : list.slice(0, 3)).sort((a, b) => (b.start || '').localeCompare(a.start || ''));
    const rest = list.length - some.length;
    $('giCodesSub').innerHTML = primo.length ? `${primo.length} code${primo.length === 1 ? '' : 's'} worth <b>${sum.toLocaleString()} Primogems</b>.` : 'None of the live codes has Primogems right now.';
    box.innerHTML = some
      .map((c) => {
        const code = esc(c.code);
        return `<div class="gi-tik"><p><b>${code}</b>${c.start && Date.now() - Date.parse(c.start) < 7 * 864e5 ? '<em>New</em>' : ''}</p>
      <div>${c.primos ? `<span class="gi-primo">${PRIMO}${c.primos}</span>` : `<span class="gi-tik-rw">${esc((c.rewards || [])[0] || '')}</span>`}
      <button type="button" class="gi-key gi-tik-copy" data-copy="${code}" aria-label="Copy ${code}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 9h11v11H9zM5 15H4V4h11v1"/></svg><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></button>
      <a class="gi-key" href="https://genshin.hoyoverse.com/en/gift?code=${encodeURIComponent(c.code)}" target="_blank" rel="noopener" aria-label="Redeem ${code}">Redeem</a></div></div>`;
      })
      .join('') + `<a class="gi-tik-all" href="/genshin-impact/codes"><b>All ${list.length} codes<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></b><span>${rest ? `${rest} more${primo.length ? ' without Primogems' : ''}` : 'And how to redeem them'}</span></a>`;
  }

  // ---- CURRENT WISHES (Oct 27 2026): one light card per live wish, all opening the Banners page.
  // Character wish = the 5-star's wish art on its element colour; weapon wish = the two 5-star
  // weapons side by side. The clock is [data-end-srv], so tick() keeps it running.
  function wishes(feed) {
    const t = now();
    const live = (feed.banners || []).filter((b) => srvEnd(b.end) > t);
    const box = $('giWishes');
    if (!live.length) {
      GI.betweenWishes(feed).then((html) => (box.innerHTML = html || '<p class="gi-empty">No wishes are running right now.</p>'));
      return;
    }
    const fours = (arr) => `<span class="gwl-four">${(arr || []).filter((x) => x.rarity === 4).map((x) => tile(x.icon, 4, x.name)).join('')}</span>`;
    const end = (b) => `<span class="gwl-end"><span class="gi-label">Ends in</span><b data-end-srv="${+b.end}"></b></span>`;
    const tag = (b) => `<span class="gi-label gwl-tag">${esc(b.name.replace(/\s*\d+$/, ''))}${b.version ? ' · ' + esc(b.version) : ''}</span>`;
    box.innerHTML = live
      .map((b) => {
        const five = (b.characters || []).find((c) => c.rarity === 5);
        if (five) {
          return `<a class="gi-box gwl-card" href="/genshin-impact/banners#${slug(five.name)}" style="--gi-el:${GI.EL[five.element] || GI.NEUTRAL}">
          <span class="gwl-art">${five.splash ? `<img src="${esc(five.splash)}" alt="" loading="lazy" decoding="async">` : ''}</span>
          <span class="gwl-body">${tag(b)}<b class="gwl-name">${esc(five.name)}</b>
          <span class="gwl-meta">${five.element ? `<img src="${elIcon(five.element.toLowerCase())}" alt="${esc(five.element)}">` : ''}${esc([five.title, five.weapon].filter(Boolean).join(' · '))}</span>
          <span class="gwl-foot">${fours(b.characters)}${end(b)}</span></span></a>`;
        }
        const ws = (b.weapons || []).filter((w) => w.rarity === 5);
        if (!ws.length) return '';
        return `<a class="gi-box gwl-card gwl-card--wep" href="/genshin-impact/banners#weapons" style="--gi-el:var(--gi-r5)">
          <span class="gwl-art">${ws.map((w) => (w.art ? `<img src="${esc(w.art)}" alt="" loading="lazy" decoding="async">` : '')).join('')}</span>
          <span class="gwl-body">${tag(b)}<b class="gwl-name">${ws.map((w) => esc(w.name)).join(' <small>&amp;</small> ')}</b>
          <span class="gwl-meta">${esc(ws.map((w) => w.type).join(' · '))}</span>
          <span class="gwl-foot">${fours(b.weapons)}${end(b)}</span></span></a>`;
      })
      .join('');
  }

  // ---- KLEE'S MAP (Oct 27 2026): every page of the section by group, from game-nav.json (the
  // same list the bar's menus use), so adding a page there adds it here. "soon" = greyed, no link.
  function map() {
    const ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
    GI.fetch('/game-nav.json')
      .then((r) => r.json())
      .then((nav) => {
        const groups = nav['genshin-impact'].groups.filter((g) => g.pages && g.pages.length);
        $('giMap').innerHTML = groups
          .map((g) => {
            // Built pages first, "soon" ones at the foot of the list.
            const pages = g.pages.filter((p) => p.link !== g.link).sort((a, b) => !!a.soon - !!b.soon);
            const row = (p) =>
              p.soon
                ? `<span class="gm-row is-soon" title="${esc(p.desc || '')}"><img src="${esc(p.icon)}" alt="" loading="lazy" decoding="async"><span>${esc(p.name)}</span><small>Soon</small></span>`
                : `<a class="gm-row" href="${esc(p.link)}" title="${esc(p.desc || '')}"><img src="${esc(p.icon)}" alt="" loading="lazy" decoding="async"><span>${esc(p.name)}</span></a>`;
            return `<div class="gm-grp${pages.length > 9 ? ' gm-grp--wide' : ''}"><a class="gm-grp-head" href="${esc(g.link)}"><svg viewBox="0 0 24 24" aria-hidden="true">${g.icon}</svg><b>${esc(g.name)}</b>${ARROW}</a>
            <div class="gm-rows">${pages.map(row).join('')}</div></div>`;
          })
          .join('');
      })
      .catch(() => {
        $('giMap').innerHTML = '';
      });
  }
  map();

  // ---- FARM TODAY ---- (Dec 22 2026, Adrian's pick "Board"): one sheet, a row per nation. Each set of domains is
  // open on two days; Sunday opens all three.
  const FARM_SETS = [['monday', 1, 4], ['tuesday', 2, 5], ['wednesday', 3, 6]];
  const farmTabs = [...$('giFarmDays').children];
  let farmPick = -1; // the days button pressed; -1 = today's
  let farmAt = null;
  function farm(f, day) {
    if (farmAt && farmAt.day !== day) farmPick = -1; // another server, another day
    farmAt = { f, day };
    const box = $('giFarm');
    const today = FARM_SETS.findIndex((x) => x.indexOf(day, 1) > 0); // -1 on Sunday
    const set = farmPick < 0 ? Math.max(today, 0) : farmPick;
    const [key, a, b] = FARM_SETS[set];
    const full = (n) => DAYS[n][0].toUpperCase() + DAYS[n].slice(1);
    farmTabs.forEach((t, i) => {
      t.setAttribute('aria-pressed', String(i === set));
      t.classList.toggle('is-now', !day || i === today);
    });
    const { books = [], weapons = [] } = (f && f[key]) || {};
    if (!books.length) {
      box.innerHTML = '<p class="gi-empty">No farm schedule right now.</p>';
      return;
    }
    $('giFarmSub').innerHTML = !day
      ? "It's <b>Sunday</b>, so every domain is open."
      : set === today
        ? `Open now, until the daily reset. Back on <b>${full(a === day ? b : a)}</b>, and all of it on Sunday.`
        : `Open on <b>${full(a)}</b> and <b>${full(b)}</b>. Everything is open on Sunday.`;
    const pic = (x) => `<img src="${esc(x.icon)}" alt="" loading="lazy" decoding="async">`;
    box.innerHTML = `<ul>${NATIONS.map((n) => {
      const bk = books.find((x) => x.city === n.name);
      const wp = weapons.find((x) => x.city === n.name);
      if (!bk && !wp) return '';
      const faces = ((bk && bk.users) || []).map((c) => `<a class="r${c.rarity}" href="${charHref(c.name)}" title="${esc(c.name)}" aria-label="${esc(c.name)}">${pic(c)}</a>`).join('');
      return `<li><span class="gi-fd-n"><img src="${n.icon || elIcon(n.el)}" alt=""><b>${esc(n.name)}</b></span><span class="gi-fd-b">${bk ? `${pic(bk)}<b>${esc(bk.series)}</b>` : ''}</span><span class="gi-fd-w">${faces}</span><span class="gi-fd-m">${wp ? `${pic(wp)}<span>${esc(wp.name)}</span>` : ''}</span></li>`;
    }).join('')}</ul>`;
  }
  farmTabs.forEach((t, i) => BAG.on(t, 'click', () => {
    if (!farmAt) return;
    farmPick = i;
    farm(farmAt.f, farmAt.day);
  }));

  // ---- interactions ----
  BAG.on(document, 'click', (e) => {
    const arrow = e.target.closest('.gi-arrow');
    if (arrow) {
      const row = $(arrow.dataset.row);
      const card = row && row.firstElementChild;
      if (card) row.scrollBy({ left: +arrow.dataset.dir * (card.offsetWidth + 16), behavior: 'smooth' });
    }
  });
  function syncArrows() {
    document.querySelectorAll('.gi-arrow').forEach((a) => {
      const row = $(a.dataset.row);
      const max = row.scrollWidth - row.clientWidth;
      a.disabled = +a.dataset.dir < 0 ? row.scrollLeft < 4 : row.scrollLeft > max - 4;
    });
  }
  document.querySelectorAll('.gi-row').forEach((r) => BAG.on(r, 'scroll', syncArrows, { passive: true }));

  // ---- PLAYER SEARCH (hero, Oct 23 2026): Search asks /api/genshin who the UID is and shows
  // them as a card; the card opens their page. This is the landing page, so nothing (not even
  // the 66 KB id map) is fetched before the first Search. It's the same request the player page
  // makes, so opening the card is a browser-cache hit (the API sends max-age=60).
  const UI = 'https://enka.network/ui/';
  const LOOK_ERR = {
    notFound: 'No player has this UID. Check the number and try again.',
    maintenance: 'Genshin is under maintenance. Try again once it’s over.',
    busy: 'Too many lookups right now. Try again in a minute.',
    enka5xx: 'Enka.Network isn’t answering. Try again in a few minutes.',
  };
  const hit = $('giHit');
  let enkaMap = null;
  let asked = '';
  const closeHit = () => {
    asked = '';
    hit.hidden = true;
  };
  // Newer profiles send a picture id, older ones a character (+ costume): genshin-player.js pfp().
  function pfp(map, pp) {
    if (!pp) return '';
    if (pp.id && map.pf[pp.id]) return UI + map.pf[pp.id] + '.png';
    const c = map.c[pp.avatarId];
    return map.cos[pp.costumeId] ? UI + 'UI_AvatarIcon_' + map.cos[pp.costumeId] + '.png' : c && c.i ? UI + 'UI_AvatarIcon_' + c.i + '.png' : '';
  }
  function findPlayer(uid) {
    if (uid === asked) return;
    asked = uid;
    hit.hidden = false;
    hit.innerHTML = `<p class="gi-hit-msg">Looking up UID ${uid}&hellip;</p>`;
    enkaMap = enkaMap || GI.fetch('/genshin-enka-map.json').then((r) => (r.ok ? r.json() : Promise.reject('unreachable')));
    const player = GI.fetch(GI.API + '?uid=' + uid).then(async (r) => {
      const d = await r.json().catch(() => ({ error: r.ok ? 'enka5xx' : 'unreachable' }));
      if (!r.ok || d.error) throw d.error || 'unreachable';
      return d;
    });
    Promise.all([player, enkaMap])
      .then(([d, map]) => {
        if (uid !== asked) return;
        const p = d.playerInfo || {};
        const pic = pfp(map, p.profilePicture);
        const facts = [p.level != null && 'AR ' + p.level, p.worldLevel != null && 'WL ' + p.worldLevel, 'UID ' + uid, GI.uidServer(uid)].filter(Boolean).map(esc).join(' &middot; ');
        hit.innerHTML = `<a class="gi-hit-card" href="${GI.playerHref(uid)}"><span class="gi-tile r5">${pic ? `<img src="${esc(pic)}" alt="" decoding="async">` : '<i class="gi-hit-q">?</i>'}</span>
          <span class="gi-hit-who"><b>${esc(p.nickname || 'Traveler')}</b><small>${facts}</small>${p.signature ? `<small class="gi-hit-sig">${esc(p.signature)}</small>` : ''}</span>
          <span class="gi-hit-go">View profile<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a>`;
      })
      .catch((e) => {
        if (e === 'unreachable') enkaMap = null; // let the next Search try the map again
        if (uid !== asked) return;
        hit.innerHTML = `<p class="gi-hit-msg is-warn">${esc(LOOK_ERR[e] || 'Couldn’t reach the lookup. Check your connection and try again.')}</p>`;
        asked = ''; // Search again retries
      });
  }
  GI.lookup($('giLook'), findPlayer);
  BAG.on($('giUid'), 'input', closeHit);
  BAG.on($('giFind'), 'keydown', (e) => e.key === 'Escape' && closeHit());
  BAG.on(document, 'click', (e) => !hit.hidden && !e.target.closest('#giFind') && closeHit());


  // Every character's page: /genshin-impact/characters/<slug>, slug() = scripts/genshin-characters.py's slug().
  const slug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

  // ---- CHARACTER BUILDS ---- (Dec 22 2026; the nations: NATIONS in core.ts, shared with the Characters page)
  const cap = (s) => s[0].toUpperCase() + s.slice(1);
  // Family-name-first characters go by the name players use, so no tile ends in "..."; the label has the full name.
  const callName = (name) => (name === 'Raiden Shogun' ? 'Raiden' : name.replace(/^(Arataki|Kaedehara|Kamisato|Kujou|Kuki|Sangonomiya|Shikanoin|Yumemizuki) /, ''));
  function builds(chars) {
    const tabs = [...$('giNatTabs').children]; // the nations in order, then Other (no nation: Aloy, Nicole, Skirk, the Traveler)
    const grid = $('giNatChars');
    const show = $('giNatShow');
    const lists = tabs.map((_, i) =>
      chars.filter((c) => (NATIONS[i] ? c.region === NATIONS[i].name : !NATIONS.some((n) => n.name === c.region))).sort((a, b) => b.rarity - a.rarity || a.name.localeCompare(b.name)));
    const most = Math.max(...lists.map((l) => l.length));
    const newest = (list) => list.reduce((a, b) => ((b.release || 0) > (a.release || 0) ? b : a), list[0]);
    const pip = (c) => (c.element ? `<img src="${esc(elIcon(c.element.toLowerCase()))}" alt="">` : '');
    let cur = 0;
    let want = null; // the character in the big picture

    // The new art is decoded before it is swapped in, so the picture never flashes empty.
    async function feature(c) {
      if (!c || want === c) return;
      want = c;
      const art = new Image();
      art.alt = '';
      art.src = u(c.strip || c.icon);
      await art.decode().catch(() => {});
      if (want !== c) return;
      show.href = GI.charHref(c.name);
      show.style.setProperty('--gi-el', GI.EL[c.element] || GI.NEUTRAL);
      show.firstElementChild.replaceWith(art);
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) art.animate([{ opacity: 0.2 }, { opacity: 1 }], 180);
      show.querySelector('em').textContent = !NATIONS[cur] ? 'No home nation' : c === newest(lists[cur]) ? 'Newest from ' + NATIONS[cur].name : NATIONS[cur].name;
      show.querySelector('strong').textContent = callName(c.name);
      show.querySelector('.gi-cb-facts').innerHTML = `${pip(c)}${c.element ? esc(c.element) + ' &middot; ' : ''}${esc(c.weapon)}<i class="r${c.rarity}" role="img" aria-label="${c.rarity} star">${'\u2605'.repeat(c.rarity)}</i>`;
      show.querySelector('.gi-key span').textContent = GI.charHas(c.name) ? 'Open build' : 'View character';
      [...grid.children].forEach((a) => a.classList.toggle('is-on', a.dataset.name === c.name));
      $('nations').classList.remove('is-wait');
    }

    const pick = (i) => {
      cur = i;
      want = null;
      const n = NATIONS[i];
      tabs.forEach((t, j) => {
        t.setAttribute('aria-selected', j === i);
        t.tabIndex = j === i ? 0 : -1;
      });
      if (n) $('giNatBg').style.setProperty('--nat-img', `url('${u(`/images/genshin/nation/${n.key}.webp`)}')`);
      else $('giNatBg').style.removeProperty('--nat-img');
      $('giNatName').textContent = n ? n.name : 'Other';
      $('giNatIdeal').innerHTML = !n ? 'Not tied to one nation' : n.el ? `<span>${cap(n.el)} Archon, </span>ideal of ${n.ideal}` : 'Region of Snezhnaya';
      // Empty tiles up to the biggest nation's count: every nation is as tall, so the page below never moves.
      grid.innerHTML = lists[i].map((c) => {
        const has = GI.charHas(c.name);
        return `<a class="gi-cb-c r${c.rarity}${has ? '' : ' is-guideless'}" data-name="${esc(c.name)}" href="${GI.charHref(c.name)}" aria-label="${esc(`${c.name}, ${c.rarity} star ${c.element || ''} ${c.weapon}`)}${has ? '' : ', no guide yet'}"><span><img src="${esc(c.icon)}" alt="" loading="lazy" decoding="async">${pip(c)}</span><small>${esc(callName(c.name))}</small></a>`;
      }).join('') + '<span class="gi-cb-c gi-cb-pad" aria-hidden="true"><span></span><small>&nbsp;</small></span>'.repeat(most - lists[i].length);
      grid.scrollLeft = 0;
      feature(newest(lists[i]));
    };

    BAG.on($('giNatTabs'), 'click', (e) => {
      const i = tabs.indexOf(e.target.closest('[role=tab]'));
      if (i < 0 || i === cur) return;
      pick(i);
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) grid.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
    });
    BAG.on($('giNatTabs'), 'keydown', (e) => {
      const to = { ArrowRight: cur + 1, ArrowLeft: cur - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      const t = tabs[(to + tabs.length) % tabs.length];
      t.click();
      t.focus();
    });
    const at = (e) => lists[cur].find((c) => c.name === e.target.closest('.gi-cb-c')?.dataset.name);
    let hover = 0;
    BAG.on(grid, 'pointerover', (e) => {
      clearTimeout(hover);
      const c = e.pointerType === 'mouse' && at(e);
      if (c) hover = setTimeout(feature, 70, c); // a beat, so crossing the grid doesn't flicker
    });
    BAG.on(grid, 'pointerleave', () => clearTimeout(hover));
    BAG.on(grid, 'focusin', (e) => feature(at(e)));
    pick(0);
  }

  // ---- REACTIONS: the wheel moved to genshin-reactions.js (Oct 26 2026), shared with the Reactions chart. ----


  // ---- go ----
  GI.feed
    .then((feed) => {
      if (BAG.gone) return; // left before it arrived
      lede(feed);
      wishes(feed);
      const v = (feed.banners || []).find((b) => b.version);
      if (v) $('giVer').textContent = v.version;
      today(feed);
      events(feed.events);
      endgame(feed.challenges, feed.events);
      codes(feed.codes);
      builds(feed.characters || []);
      GI.serverTray($('giServer'), () => {
        today(feed);
        lede(feed);
        tick();
      });
      tick();
      syncArrows();
      BAG.interval(tick, 1000);
    })
    .catch((err) => {
      console.error('genshin-feed.json failed to load:', err);
      ['nations', 'events', 'codes'].forEach((id) => $(id).classList.remove('is-wait'));
      ['giWishes', 'giEvents', 'giEnd', 'giCodes', 'giFarm', 'giNatChars'].forEach((id) => ($(id).innerHTML = "<p class=\"gi-empty\">Couldn't load this right now.</p>"));
    });
}
