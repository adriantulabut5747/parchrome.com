// /genshin-impact/characters/<slug> (ported from genshin-character.js). The page is written ahead of time
// (parcore.com scripts/genshin-characters.py, every word already in it, for search engines), so its
// markup comes in as it is; this adds what moves: the talent icons and level sliders, the phone tabs, the
// goal planner, the video, the talent book's day on the picked server, the birthday countdown and the
// wish history. The numbers it needs ride in the page's #cpData.
import { useEffect, useRef } from 'react';
import { MONTHS, SERVERS, feed as getFeed, gameDay, json, nextReset, now, setServer, short, srvEnd, useServer, type Server } from './core';
import { GiMain } from './skeleton';

const esc = (s: unknown) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
const num = (n: number) => Math.round(n).toLocaleString('en-US');
const DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/** Every [data-end] / [data-end-srv] countdown inside `root`. */
function countdowns(root: HTMLElement) {
  const t = now();
  root.querySelectorAll<HTMLElement>('[data-end], [data-end-srv]').forEach(el => {
    const end = el.dataset.end != null ? +el.dataset.end : srvEnd(el.dataset.endSrv!);
    const left = end - t;
    el.textContent = short(left);
    el.classList.toggle('is-ending', left > 0 && left < 86400);
  });
}

/* eslint-disable @typescript-eslint/no-explicit-any */
function wire(root: HTMLElement): () => void {
  const $ = (id: string) => root.querySelector<HTMLElement>('#' + id);
  const all = <T extends Element = HTMLElement>(sel: string) => [...root.querySelectorAll<T>(sel)];
  const D = JSON.parse($('cpData')!.textContent || '{}');
  const off: (() => void)[] = [];
  const on = (el: EventTarget | null, type: string, f: (e: any) => void) => {
    if (!el) return;
    el.addEventListener(type, f);
    off.push(() => el.removeEventListener(type, f));
  };

  // ---- the talent icons: one picked, its panel shown ----
  const tabs = root.querySelector('.cp-ttabs');
  on(tabs, 'click', e => {
    const b = (e.target as Element).closest<HTMLElement>('.cp-ttab');
    if (!b) return;
    const k = b.dataset.t;
    all('.cp-ttab').forEach(x => { x.classList.toggle('active', x === b); x.setAttribute('aria-pressed', String(x === b)); });
    all('.cp-tpanel').forEach(p => { const o = p.dataset.t === k; p.classList.toggle('is-on', o); p.setAttribute('aria-hidden', String(!o)); });
  });

  // ---- phones: Talents | Constellations ----
  const mtabs = $('cpMTabs');
  on(mtabs, 'click', e => {
    const b = (e.target as Element).closest<HTMLElement>('[data-m]');
    if (!b) return;
    $('cpCol')!.dataset.m = b.dataset.m;
    mtabs!.querySelectorAll('[data-m]').forEach(x => { x.classList.toggle('active', x === b); x.setAttribute('aria-selected', String(x === b)); });
  });

  // ---- talent level sliders: past 10 (C3 / C5) the numbers turn the element colour ----
  all<HTMLInputElement>('.cp-range').forEach(r => {
    const t = D.talents[+r.dataset.t!];
    const table = root.querySelector(`.cp-scale-t[data-t="${r.dataset.t}"]`)!;
    const out = $('cpLvOut' + r.dataset.t)!;
    if (t.top > 10) (r.nextElementSibling as HTMLElement).style.setProperty('--m10', (9 / (t.top - 1)) * 100 + '%');
    on(r, 'input', () => {
      const lv = +r.value;
      r.style.setProperty('--p', ((lv - 1) / (t.top - 1)) * 100 + '%');
      out.textContent = 'Lv ' + lv;
      table.querySelectorAll('td').forEach((td, i) => { td.textContent = t.rows[i][lv - 1]; td.classList.toggle('is-new', lv > 10); });
    });
  });

  // ---- PLAN YOUR GOAL: steppers -> every material still needed ----
  const C = D.calc;
  const goalBox = $('cpGoal');
  if (goalBox && C) {
    const goal: Record<string, number[]> = { lv: [0, C.caps.length - 1], t0: [1, D.goal.normal || 10], t1: [1, D.goal.skill || 10], t2: [1, D.goal.burst || 10] };
    const range: Record<string, number[]> = { lv: [0, C.caps.length - 1], t0: [1, 10], t1: [1, 10], t2: [1, 10] };
    const label = (k: string, v: number) => 'Lv ' + (k === 'lv' ? (v ? C.caps[v] : 1) : v);
    const order = (s: string) => {
      const id = +s;
      if (id >= 104300 && id < 104400 && id !== 104319) return 0;
      if (id >= 104100 && id < 104200) return 1;
      if (id >= 113000 && id < 114000) return 2;
      if (id >= 101000 && id < 102000) return 3;
      if (id === 104319) return 5;
      return 4;
    };
    const calc = () => {
      const need: Record<string, number> = {};
      let mora = 0;
      const add = ([coin, cost]: [number, Record<string, number>]) => { mora += coin; Object.entries(cost).forEach(([id, n]) => (need[id] = (need[id] || 0) + n)); };
      for (let p = goal.lv[0] + 1; p <= goal.lv[1]; p++) add(C.asc[p - 1]);
      ['t0', 't1', 't2'].forEach(k => { for (let l = goal[k][0] + 1; l <= goal[k][1]; l++) add(C.tal[l - 2]); });
      $('cpGoalMora')!.textContent = num(mora);
      $('cpGoalMats')!.innerHTML = Object.keys(need).sort((a, b) => order(a) - order(b) || +a - +b).map(id => {
        const it = C.items[id];
        return it ? `<li title="${esc(it[0])}"><span class="gi-tile r${it[1]}"><img src="${esc(it[2])}" alt="" loading="lazy" decoding="async"></span><b>&times;${num(need[id])}</b><span class="gi-vh">${esc(it[0])}</span></li>` : '';
      }).join('');
      goalBox.querySelectorAll<HTMLElement>('.cp-step').forEach(s => {
        const k = s.dataset.k!;
        const o = s.querySelector('output')!;
        o.textContent = label(k, goal[k][o.dataset.w === 'from' ? 0 : 1]);
        s.querySelectorAll('button').forEach(b => {
          const v = goal[k][b.dataset.w === 'from' ? 0 : 1] + +b.dataset.d!;
          b.disabled = v < range[k][0] || v > range[k][1];
        });
      });
    };
    on(goalBox, 'click', e => {
      const b = (e.target as Element).closest<HTMLButtonElement>('.cp-step button');
      if (!b || b.disabled) return;
      const k = (b.closest('.cp-step') as HTMLElement).dataset.k!;
      const i = b.dataset.w === 'from' ? 0 : 1;
      const v = Math.min(range[k][1], Math.max(range[k][0], goal[k][i] + +b.dataset.d!));
      goal[k][i] = v;
      if (goal[k][0] > goal[k][1]) goal[k][i ? 0 : 1] = v; // "now" never passes the goal: the other end follows
      calc();
    });
    calc();
  }
  // Materials: each total's key shows / hides its per-level breakdown.
  all('.cp-brk-key').forEach(key => on(key, 'click', () => {
    const open = key.getAttribute('aria-expanded') !== 'true';
    key.setAttribute('aria-expanded', String(open));
    $(key.getAttribute('aria-controls')!)!.hidden = !open;
  }));

  // ---- VIDEO: YouTube's player only after a click ----
  all('.cp-yt').forEach(box => on(box.querySelector('button'), 'click', () => {
    const f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(box.dataset.yt!) + '?autoplay=1&rel=0';
    f.title = box.querySelector('.cp-yt-t')!.textContent || '';
    f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    f.allowFullscreen = true;
    box.replaceChildren(f);
  }));

  // ---- the server tray ----
  on($('cpSrv'), 'click', e => {
    const b = (e.target as Element).closest<HTMLElement>('[data-server]');
    if (b && b.dataset.server! in SERVERS) setServer(b.dataset.server as Server);
  });
  const tick = setInterval(() => countdowns(root), 1000);
  off.push(() => clearInterval(tick));

  // ---- LIVE: on the wishes now + the wish history ----
  let gone = false;
  off.push(() => void (gone = true));
  const date = (t: number) => {
    const d = new Date((+t + 8 * 3600) * 1000);
    return MONTHS[d.getUTCMonth()] + ' ' + d.getUTCDate() + ', ' + d.getUTCFullYear();
  };
  const box = $('cpWishes');
  Promise.all([getFeed(), json<any>('/genshin-history.json')]).then(([feed, hist]) => {
    if (gone || !box) return;
    const t = now();
    const live = (feed.banners || []).find((b: any) => (b.characters || []).some((c: any) => c.id === D.id) && +b.end > t);
    const roster: Record<string, any> = Object.fromEntries((feed.characters || []).map(c => [c.name, c]));
    const five = (roster[D.name] || {}).rarity === 5;
    const runs = hist.banners.filter((b: any) => (five ? b.five.includes(D.name) : b.four.includes(D.name) && b.kind === 'event')).sort((a: any, b: any) => a.start - b.start);
    box.innerHTML = wishes(runs, roster, t, !!live);
  }).catch(() => { if (!gone && box) box.innerHTML = '<p class="gi-empty">The wish history didn&rsquo;t load. Try again in a moment.</p>'; });

  function wishes(runs: any[], roster: Record<string, any>, t: number, onNow: boolean) {
    if (!runs.length) return '<p class="gi-empty">Not on an event wish yet.</p>';
    const days = (s: number) => Math.round(s / 86400);
    const past = runs.filter(r => +r.start <= t);
    const gaps = past.slice(1).map((r, i) => days(r.start - past[i].end));
    const avg = gaps.length ? Math.round(gaps.reduce((a, b) => a + b, 0) / gaps.length) : 0;
    const lastEnd = +past[past.length - 1].end;
    const ev = runs.filter(r => r.kind === 'event').length;
    const cell = (k: string, v: unknown, s: string, cls?: string) => `<div${cls ? ` class="${cls}"` : ''}><small>${k}</small><b>${v}</b><span>${s}</span></div>`;
    const nums = `<div class="cp-wnums">
      ${cell('Banners', runs.length, ev === runs.length ? 'all Event Wishes' : `${ev} Event · ${runs.length - ev} Chronicled`)}
      ${cell('First', esc(runs[0].version), date(runs[0].start))}
      ${cell(onNow ? 'On now' : 'Waiting', onNow ? 'Live' : num(days(t - lastEnd)), onNow ? 'on the wishes' : `days since ${D.her} last banner`, onNow ? 'is-now' : '')}
      ${cell('Usual wait', gaps.length ? num(avg) : '—', gaps.length ? `days on average, longest ${num(Math.max(...gaps))}` : 'one banner so far')}
    </div>`;
    const W = 1000, H = 70, L = 24, R = 24;
    const t0 = +runs[0].start;
    const t1 = Math.max(t, +runs[runs.length - 1].end);
    const x = (v: number) => L + ((v - t0) / (t1 - t0 || 1)) * (W - L - R);
    let years = '';
    for (let y = new Date(t0 * 1000).getUTCFullYear() + 1; Date.UTC(y, 0, 1) / 1000 < t1; y++) {
      const xx = x(Date.UTC(y, 0, 1) / 1000);
      years += `<line class="yr" x1="${xx}" x2="${xx}" y1="12" y2="46"/><text x="${xx}" y="64">${y}</text>`;
    }
    const marks = runs.map(r => {
      const xx = x((+r.start + +r.end) / 2);
      const isLive = +r.start <= t && +r.end > t;
      return `<circle class="${isLive ? 'live' : r.kind === 'event' ? 'ev' : 'ch'}" cx="${xx}" cy="30" r="${r.kind === 'event' ? 7 : 5}"/><text class="v" x="${xx}" y="12">${esc(r.version)}</text>`;
    }).join('');
    const wait = onNow ? '' : `<line class="wait" x1="${x(lastEnd)}" x2="${x(t)}" y1="30" y2="30"/>`;
    const line = `<div class="cp-wline"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${runs.length} banners since ${esc(runs[0].version)}">
      <line class="axis" x1="${L}" x2="${W - R}" y1="30" y2="30"/>${years}${wait}${marks}
      <line class="now" x1="${x(t)}" x2="${x(t)}" y1="18" y2="42"/><text class="now-t" x="${Math.min(W - 18, x(t))}" y="64">Today</text></svg></div>`;
    const rows = runs.slice().reverse().map(r => {
      const isLive = +r.start <= t && +r.end > t;
      const mates = [...r.five, ...(r.kind === 'event' ? r.four : [])].filter((n: string) => n !== D.name && roster[n]);
      return `<li><b>${esc(r.version)}</b><span>${date(r.start)}</span><span class="cp-run-faces">${mates
        .map((n: string) => `<span class="gi-tile r${roster[n].rarity}" title="${esc(n)}"><img src="${esc(roster[n].icon)}" alt="${esc(n)}" loading="lazy" decoding="async"></span>`)
        .join('')}</span><em class="cp-tag${isLive ? ' is-live' : ''}">${isLive ? 'On now' : r.kind === 'event' ? 'Event' : 'Chronicled'}</em></li>`;
    }).join('');
    return nums + line + `<ol class="cp-runs">${rows}</ol><p class="cp-quiet"><a href="/genshin-impact/reruns#c-${D.slug}">Every character&rsquo;s reruns on the Rerun tracker &rarr;</a></p>`;
  }

  return () => off.forEach(f => f());
}

/** The talent book's day on the picked server, the server tray and the birthday countdown. */
function today(root: HTMLElement, server: string) {
  const $ = (id: string) => root.querySelector<HTMLElement>('#' + id);
  root.querySelectorAll<HTMLElement>('#cpSrv [data-server]').forEach(b => {
    const o = b.dataset.server === server;
    b.classList.toggle('active', o);
    b.setAttribute('aria-selected', String(o));
  });
  const d = gameDay();
  const wd = d.getUTCDay();
  root.querySelectorAll<HTMLElement>('.is-book').forEach(li => {
    const open = li.dataset.open!.split(',').map(Number);
    const st = li.querySelector<HTMLElement>('[data-book]')!;
    const isOpen = open.includes(wd);
    let next = '';
    for (let i = 1; i < 7 && !isOpen && !next; i++) if (open.includes((wd + i) % 7)) next = i === 1 ? 'tomorrow' : SHORT[(wd + i) % 7];
    st.textContent = isOpen ? 'Open today' : 'Opens ' + next;
    st.classList.toggle('is-open', isOpen);
    st.parentElement!.title = 'Open ' + open.map(x => SHORT[x]).join(', ');
  });
  const td = $('cpToday');
  if (td) td.innerHTML = `${DAY[wd]} &middot; resets in <b data-end="${nextReset()}"></b>`;
  const bd = $('cpBday');
  if (bd) {
    const y = d.getUTCFullYear();
    const base = Date.UTC(y, d.getUTCMonth(), d.getUTCDate());
    let next = Date.UTC(y, +bd.dataset.m! - 1, +bd.dataset.d!);
    if (next < base) next = Date.UTC(y + 1, +bd.dataset.m! - 1, +bd.dataset.d!);
    const n = Math.round((next - base) / 864e5);
    bd.textContent = n === 0 ? 'today!' : n === 1 ? 'tomorrow' : 'in ' + n + 'd';
  }
  countdowns(root);
}

export interface CharacterMain { className: string; style: string; html: string }

const styleOf = (s: string) => Object.fromEntries(s.split(';').filter(x => x.includes(':')).map(x => {
  const i = x.indexOf(':');
  return [x.slice(0, i).trim(), x.slice(i + 1).trim()];
})) as React.CSSProperties;

export function Character({ main }: { main: CharacterMain }) {
  const ref = useRef<HTMLElement | null>(null);
  const server = useServer();
  useEffect(() => wire(ref.current!), []);
  useEffect(() => today(ref.current!, server), [server]);
  return (
    <div className="coc-content">
      <GiMain className={main.className} style={styleOf(main.style)} html={main.html} mainRef={ref} />
    </div>
  );
}
