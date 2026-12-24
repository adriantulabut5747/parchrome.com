// The pieces the player and clan pages are drawn from. Each returns markup; styles: record.css (.tk-*).
import { withBase } from '~/shell/paths';
import { clanHref, esc, num, playerHref, thIcon, type Any } from './core';
import type { Hit, Result, Unit } from './maths';

export const SYMBOLS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
<symbol id="tk-star" viewBox="0 0 24 24"><path d="M12 1.8l3 6.4 7 .9-5.1 4.8 1.3 6.9L12 17.4l-6.2 3.4 1.3-6.9L2 9.1l7-.9z"/></symbol>
<symbol id="tk-check" viewBox="0 0 24 24"><path d="M12 3l7.5 3v5.5c0 4.6-3.1 7.9-7.5 9.5-4.4-1.6-7.5-4.9-7.5-9.5V6zM8.5 12l2.5 2.5 4.5-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></symbol>
<symbol id="tk-copy" viewBox="0 0 24 24"><path d="M9 9h11v11H9zM5 15H4V4h11v1" fill="none" stroke="currentColor" stroke-width="2"/></symbol>
<symbol id="tk-arrow" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2"/></symbol>
<symbol id="tk-older" viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.2"/></symbol>
<symbol id="tk-newer" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2"/></symbol>
<symbol id="tk-glass" viewBox="0 0 24 24"><path d="M16.5 16.5L21 21M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></symbol>
</svg>`;
export const icon = (name: string) => `<svg aria-hidden="true"><use href="#tk-${name}"/></svg>`;

export const K = (n: number) => (n >= 1e9 ? +(n / 1e9).toFixed(1) + 'B' : n >= 1e6 ? (n / 1e6).toFixed(n >= 1e7 ? 1 : 2) + 'M' : n >= 1e4 ? Math.round(n / 1e3) + 'K' : num(n));
export const mmss = (s: number | null) => (s == null ? '' : `${Math.floor(Math.round(s) / 60)}m ${String(Math.round(s) % 60).padStart(2, '0')}s`);
export const day = (t: number) =>
  new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric', ...(new Date(t).getFullYear() === new Date().getFullYear() ? {} : { year: 'numeric' }) });
export const ago = (t: number) => {
  const min = (Date.now() - t) / 6e4;
  return min < 1 ? 'just now' : min < 60 ? Math.floor(min) + ' min ago' : min < 1440 ? Math.floor(min / 60) + 'h ago' : min < 20160 ? Math.floor(min / 1440) + 'd ago' : day(t);
};
/** "05:12:09" until t. page.ts keeps every [data-until] going. */
export const left = (t: number) => {
  const s = Math.max(0, Math.floor((t - Date.now()) / 1000));
  return [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map(x => String(x).padStart(2, '0')).join(':');
};
export const until = (t: number) => `<strong class="tk-num" data-until="${t}">${left(t)}</strong>`;
export const many = (n: number, one: string, more = one + 's') => `${num(n)} ${n === 1 ? one : more}`;
export const sum = <T>(l: T[], f: (x: T) => number) => l.reduce((t, x) => t + f(x), 0);
export const avg = <T>(l: T[], f: (x: T) => number) => (l.length ? sum(l, f) / l.length : 0);

export const pic = (src: string, px: number, alt = '') =>
  `<img class="tk-pic" src="${esc(withBase(src))}" alt="${esc(alt)}" width="${px}" height="${px}" loading="lazy" decoding="async">`;
/** A Town Hall; one with no picture here yet is its number. */
export const hall = (n: number, px: number) =>
  thIcon(n) ? pic(thIcon(n), px, 'Town Hall ' + n) : `<b class="tk-plate" style="--z:${px}px"><i>TH</i>${n}</b>`;
/** The card's big Town Hall. */
export const bigHall = (n: number) =>
  n <= 19 ? `<img src="${withBase(n === 19 ? thIcon(19) : `/clashofclans/buildings/town-hall/${n}.webp`)}" alt="" width="136" height="136" decoding="async">` : hall(n, 116);
export const badge = (c: Any, px: number) => pic(c?.badgeUrls?.[px > 60 ? 'medium' : 'small'] || '/clashofclans/home/clock-war-league.webp', px);
export const league = (l: Any, px: number) => (l?.iconUrls ? pic(l.iconUrls.small || l.iconUrls.tiny || l.iconUrls.medium, px, l.name) : '');

export const player = (p: { name: string; tag: string }, cls = '') => `<a class="${cls}" href="${playerHref(p.tag)}">${esc(p.name)}</a>`;
export const clan = (c: { name: string; tag: string }, cls = '') => `<a class="${cls}" href="${clanHref(c.tag)}">${esc(c.name)}</a>`;

export const stars = (n: number, def = false) =>
  `<span class="tk-stars${def ? ' is-def' : ''}" role="img" aria-label="${many(n, 'star')}">${[1, 2, 3].map(i => `<svg class="${i <= n ? 'on' : ''}"><use href="#tk-star"/></svg>`).join('')}</span>`;
/** gold: full means "at max". */
export const meter = (v: number, of: number, gold = true) => `<span class="tk-meter${gold && v >= of ? ' is-max' : ''}" style="--v:${of ? Math.min(100, (v / of) * 100).toFixed(1) : 0}%"><i></i></span>`;
export const tile = (u: Unit, px: number) => {
  const top = u.level >= u.cap, label = `${u.name}, level ${u.level} of ${u.cap}${top ? ', the most it can be here' : ''}`;
  return `<span class="tk-tile${top ? ' is-max' : ''}${u.epic ? ' is-epic' : ''}" style="--z:${px}px" title="${esc(label)}">${u.img ? pic(u.img, px, label) : `<span class="tk-noimg">${esc(u.name.slice(0, 2))}</span>`}<b aria-hidden="true">${u.level}</b></span>`;
};

const STARS = ['3 stars', '2 stars', '1 star', 'No stars'];
/** A thin bar of how the stars fell, and under it what each part is with its count. */
export function split(hits: { stars: number }[], def = false) {
  const n = [3, 2, 1, 0].map(s => hits.filter(h => h.stars === s).length);
  return `<div class="tk-split${def ? ' is-def' : ''}"><div aria-hidden="true">${n.map((x, i) => (x ? `<i class="s${3 - i}" style="--n:${x}"></i>` : '')).join('')}</div><ul>${n
    .map((x, i) => (x || i < 3 ? `<li><i class="s${3 - i}" aria-hidden="true"></i>${STARS[i]}<b class="tk-num">${x}</b></li>` : '')).join('')}</ul></div>`;
}
const LOOT = [['gold', 'Gold'], ['elixir', 'Elixir'], ['dark-elixir', 'Dark Elixir']];
export const loot = (l: number[]) => `<span class="tk-loot">${LOOT.map(([k, n], i) => `<span>${pic(`/clashofclans/articles/clan-games/${k}.webp`, 17, n)}${K(l[i])}</span>`).join('')}</span>`;

/** A row of filters; the ones with nothing in them are left out. */
export const tray = (name: string, on: string, label: string, list: [string, string, number?][]) =>
  `<div class="tk-tray" role="group" aria-label="${label}">${list.filter(x => x[2] !== 0).map(([v, t, n]) => `<button type="button" data-set="${name}:${v}" aria-pressed="${v === on}">${t}${n == null ? '' : `<i>${n}</i>`}</button>`).join('')}</div>`;
export const facts = (l: [string, string | number][]) => `<dl class="tk-facts">${l.map(([t, v]) => `<div><dt>${t}</dt><dd class="tk-num">${v}</dd></div>`).join('')}</dl>`;
export const sec = (title: string, sub: string, body: string, more = '', cls = '') =>
  `<section class="tk-sec ${cls}"><header><div><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ''}</div>${more}</header>${body}</section>`;
/** One of the blocks in the card, under its keys. */
export const side = (title: string, sub: string, body: string) => `<section class="tk-side"><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ''}${body}</section>`;
/** A chart whose columns are picked: the newest at the right, the picked one told in full under it, keys to step through.
 * cols: newest first. The pick is kept as st[name] (0 = the newest). */
export const chart = (name: string, on: number, cols: { at: number; label: string; bar: string }[], told: string, cls = '') => {
  const step = (id: string, text: string, to: number) => `<button type="button" class="tk-key" id="tk-${name}-${id}" data-set="${name}:${to in cols ? to : on}" aria-disabled="${!(to in cols)}">${id === 'older' ? icon(id) : ''}<span>${text}</span>${id === 'newer' ? icon(id) : ''}</button>`;
  return `<div class="tk-chart ${cls}" role="group" aria-label="Newest at the right">${cols.map((c, i) => `<button type="button" data-set="${name}:${i}" aria-pressed="${i === on}" aria-label="${esc(c.label)}">${c.bar}</button>`).reverse().join('')}</div>
    <p class="tk-axis"><span>${day(cols[cols.length - 1].at)}</span><span>${day(cols[0].at)}</span></p>
    <div class="tk-told">${told}<p>${step('older', 'Older', on + 1)}${step('newer', 'Newer', on - 1)}</p></div>`;
};
/** A key that opens another tab. */
export const toTab = (tab: string, text: string) => `<button type="button" class="tk-key" data-tab-link="${tab}">${text}${icon('arrow')}</button>`;
export const none = (text: string, key = '') => `<div class="tk-none tk-box"><p>${text}</p>${key}</div>`;
export const failed = (text: string) => none(text, '<button type="button" class="tk-key" data-retry>Try again</button>');
export const wait = (rows = 5) =>
  `<div class="tk-wait tk-box" role="status"><span class="pt-sr">Loading</span>${'<div><i class="pt-sk"></i><i class="pt-sk"></i><i class="pt-sk"></i></div>'.repeat(rows)}</div>`;

export const RESULT: Record<Result, string> = { w: 'Won', l: 'Lost', d: 'Draw' };
export const result = (r: Result) => `<em class="is-${r}">${RESULT[r]}</em>`;
export const score = (a: number, b: number) => `<strong class="tk-num">${a}<i>:</i>${b}</strong>`;
/** One attack in a war, by or on the player. */
export const hitRow = (h: Hit, def = false) =>
  `<li>${stars(h.stars, def)}<b class="tk-num">${h.pct}%</b><span><small>TH${h.th}</small>${player(h)}</span><i>${mmss(h.secs)}</i></li>`;
/** Two columns read down, not across: how many rows make one column. */
export const down = (n: number) => `style="--rows:${Math.ceil(n / 2)}"`;
