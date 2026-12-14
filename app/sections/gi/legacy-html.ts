// @ts-nocheck
// The old genshin-core.js's HTML builders that the wired pages (Lobby, Banners rows) still use, kept as
// they were: a code row, an abyss floor, the frame corners and the "between wishes" cards. The React
// pages use parts.tsx's CodeRow, AbyssFloor, Tbf and BetweenWishes instead.
import { now, EL, NEUTRAL, short, track } from './core';
import { esc, tile, elIconRaw as elIcon } from './dom';

const PRIMO = '<img src="/images/genshin/primogem.webp" alt="" width="18" height="18">';
const codeWhen = (c) => {
  const day = (d) => {
    const [y, m, n] = d.split('-').map(Number);
    return { t: Date.UTC(y, m - 1, n), s: new Date(Date.UTC(y, m - 1, n)).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC', ...(y !== new Date().getFullYear() && { year: 'numeric' }) }) };
  };
  if (!c.start) return '';
  const s = day(c.start);
  const live = Math.max(0, Math.floor((Date.now() - s.t) / 864e5));
  return `<p class="gi-code-when">Out since ${s.s} &middot; live ${live === 1 ? '1 day' : live + ' days'}${c.end ? ` &middot; ends ${day(c.end).s}` : ''}</p>`;
};
// One redeem code row (.gi-code, genshin.css): code, rewards, when it went out, Primogems, Copy + Redeem.
// Redeem opens HoYoverse's gift page with the code filled in.
const codeRow = (
  c,
) => `<div class="gi-box gi-code"><div class="gi-code-text"><p class="gi-code-name">${esc(c.code)}</p><p class="gi-code-rw">${esc((c.rewards || []).join(', '))}</p>${codeWhen(c)}</div>
    ${c.primos ? `<span class="gi-primo">${PRIMO}${c.primos}</span>` : ''}
    <div class="gi-code-acts"><button type="button" class="gi-key" data-copy="${esc(c.code)}" aria-label="Copy ${esc(c.code)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 9h11v11H9zM5 15H4V4h11v1"/></svg><span>Copy</span></button>
    <a class="gi-key" href="https://genshin.hoyoverse.com/en/gift?code=${encodeURIComponent(c.code)}" target="_blank" rel="noopener" aria-label="Redeem ${esc(c.code)}">Redeem<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M10 6H4v14h14v-6"/></svg></a></div></div>`;
// Any [data-copy] button on any Genshin page: copies, then reads "Copied" for a moment.
function starTargets(t) {
  const m = t.match(/\((\d+)\/(\d+)\/(\d+)\)\s*(sec|%)/);
  if (!m) return `<p class="eg-target"><span aria-hidden="true">&#9733;</span>${esc(t)}</p>`;
  const unit = m[4] === '%' ? '%' : 's';
  const chip = (n, i) => `<li><span aria-hidden="true">${'&#9733;'.repeat(i + 1)}</span>${n}${unit}</li>`;
  return `<div class="eg-stars"><span class="gi-label">${unit === '%' ? 'Monolith HP left' : 'Time left'}</span><ul aria-label="${esc(t)}">${[m[1], m[2], m[3]]
    .map(chip)
    .join('')}</ul></div>`;
}
function foe(e, icons) {
  const pic = icons[e.name] ? `<img src="${esc(icons[e.name])}" alt="" loading="lazy" decoding="async">` : '';
  return `<figure class="eg-foe" title="${esc(e.name)}"><span class="eg-foe-pic">${pic}${e.n > 1 ? `<b>&times;${e.n}</b>` : ''}</span><figcaption>${esc(e.name)}</figcaption></figure>`;
}
// A half: its waves left to right, a small arrow between them, then how they spawn (the wiki's note).
const half = (label, waves, icons, spawn) =>
  `<div class="eg-half"><span class="gi-label">${label}</span><div class="eg-waves">${
    waves.length
      ? waves.map((w) => `<div class="eg-wave">${w.map((e) => foe(e, icons)).join('')}</div>`).join('<i class="eg-then" aria-hidden="true"></i>')
      : '<p class="eg-none">Not listed yet.</p>'
  }</div>${spawn ? `<p class="eg-spawn">${esc(spawn)}</p>` : ''}</div>`;
const abyssFloor = (f, icons) => `<div class="eg-floor" data-floor="${f.floor}" role="tabpanel" aria-label="Floor ${f.floor}">
    <div class="gi-box eg-dis"><span class="gi-label">Ley line disorder</span><ul>${f.disorders.map((d) => `<li>${esc(d)}</li>`).join('')}</ul></div>
    <div class="eg-chambers">${f.chambers
      .map(
        // data-n = the faded numeral; the heat colour per chamber is in genshin-endgame.css.
        (c, i) => `<article class="gi-box eg-ch" data-n="${['I', 'II', 'III'][i] || ''}"><header><b>Chamber ${i + 1}</b><span>Lv. ${c.level}</span></header>
      ${starTargets(c.target)}
      ${half('First half', c.halves[0], icons, (c.spawns || [])[0])}${half('Second half', c.halves[1], icons, (c.spawns || [])[1])}</article>`
      )
      .join('')}</div></div>`;

const TBF = ['tl', 'tr', 'bl', 'br'].map((k) => `<i class="gi-tbf-c gi-tbf-c--${k}"></i>`).join('');
function betweenWishes(feed) {
  const pool = track(fetch('/genshin-wishpool.json'))
    .then((r) => (r.ok ? r.json() : null))
    .catch(() => null);
  const at = (s) => new Date(s * 1000).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  return pool.then((wp) => {
    const t = now();
    const icons = {};
    (feed.characters || []).forEach((c) => (icons[c.name] = c.icon));
    const els = (list) =>
      [...new Set(list.map((c) => c.element))].map((e) => `<img src="${elIcon(e.toLowerCase())}" alt="${esc(e)}">`).join('');
    let out = '';
    const nx = feed.next;
    // A day past the start with still no wish in the feed: drop the card, not show a stale clock.
    if (nx && nx.start > t - 86400) {
      const fives = nx.fives || [];
      const fours = (nx.fours || []).map((c) => esc(c.name));
      const open = nx.start <= t;
      out += `<a class="gi-box gwl-card gwl-card--next" href="${esc(nx.url)}" target="_blank" rel="noopener" style="--gi-el:${EL[(fives[0] || {}).element] || NEUTRAL}">
        <span class="gwl-art"><span class="gwl-clock">${
          open
            ? `<span class="gi-label">Version ${esc(nx.version)} is out</span><b>Any moment</b>`
            : `<span class="gi-label">New wishes in about</span><b role="timer" aria-live="off" data-end="${+nx.start}">${short(nx.start - t)}</b>`
        }</span></span>
        <span class="gwl-body"><span class="gi-label gwl-tag">Next wishes · Version ${esc(nx.version)}</span><b class="gwl-name">${
          fives.length ? fives.map((c) => esc(c.name)).join(' <small>&amp;</small> ') : 'Version ' + esc(nx.version)
        }</b>
        <span class="gwl-meta">${els(fives)}${
          open
            ? 'The new wishes show up here within three hours.'
            : `Maintenance from ${at(nx.maint)}, about ${Math.round((nx.start - nx.maint) / 3600)} hours`
        }</span>
        <span class="gwl-foot"><span class="gwl-with">${fours.length ? 'With ' + fours.slice(0, -1).join(', ') + (fours.length > 1 ? ' &amp; ' : '') + fours.slice(-1) : 'Official notice'}</span>${
          open ? '' : `<span class="gwl-end"><span class="gi-label">Opens, your time</span><b>${at(nx.start)}</b></span>`
        }</span></span></a>`;
    }
    const std = wp && wp.pool && wp.pool['5c'];
    if (std) {
      const mona = (wp.chars && wp.chars.Mona) || {};
      out += `<a class="gi-box gwl-card gwl-card--std" href="/genshin-impact/wish-simulator" style="--gi-el:${EL.Hydro}">
        <span class="gwl-art">${mona.splash ? `<img src="${esc(mona.splash)}" alt="" loading="lazy" decoding="async">` : ''}</span>
        <span class="gwl-body"><span class="gi-label gwl-tag">Wanderlust Invocation · always open</span><b class="gwl-name">Standard wish</b>
        <span class="gwl-meta">${std.length} 5-star characters, paid with Acquaint Fates</span>
        <span class="gwl-foot"><span class="gwl-four">${std
          .filter((n) => icons[n])
          .map((n) => tile(icons[n], 5, n))
          .join('')}</span></span></span></a>`;
    }
    return out;
  });
}
export { codeRow, abyssFloor, TBF, betweenWishes };
