// Genshin Impact: what every /genshin-impact/ page shares (ported from genshin-core.js): the element
// colours, the nations, the server clock (daily reset 04:00 server time), countdowns, the feed
// (genshin-feed.json, written every three hours by scripts/genshin-feed.py in parcore.com) and the
// list of character pages. Everything from the feed is third-party text: React escapes it.
import gameNav from '~/data/game-nav.json';
import { useEffect, useState, useSyncExternalStore } from 'react';
import { withBase } from '~/shell/paths';

/** An address from the site root, with the base path when there is one. */
export const u = (p: string) => withBase(p);
export const now = () => Date.now() / 1000;

// ---- what a page is still waiting for (the loading skeleton shows until this is 0) ----
let pending = 0;
let lastBusy = 0;
const busy = new Set<() => void>();
export const loading = () => ({ pending, lastBusy });
export function track<T>(p: Promise<T>): Promise<T> {
  pending++;
  const settle = () => {
    pending--;
    lastBusy = performance.now();
    busy.forEach(f => f());
  };
  p.then(settle, settle);
  return p;
}
export const onSettle = (f: () => void) => (busy.add(f), () => void busy.delete(f));

/** A data file from the site, read once per visit and shared by every page that reads it. Rejects on failure. */
export function json<T>(path: string): Promise<T> {
  const url = u(path);
  const get = window.pcJSON ? window.pcJSON(url) : fetch(url).then(r => (r.ok ? r.json() : Promise.reject(r.status)));
  return track((get as Promise<T | null>).then(d => (d == null ? Promise.reject(new Error('no ' + path)) : d)));
}
/** A data file read fresh on every visit to the page (as the old pages did), for files that change during a visit. */
export function fresh<T>(path: string): Promise<T> {
  return track(fetch(u(path)).then(r => (r.ok ? (r.json() as Promise<T>) : Promise.reject(new Error('HTTP ' + r.status)))));
}

// Element -> wish light. Genshin's own UI colours, a touch muted for the dark ground.
export const EL: Record<string, string> = {
  Pyro: '#ef8a4c', Hydro: '#4cb8ef', Anemo: '#5fd3b4', Electro: '#b48ef0', Dendro: '#a5c83b', Cryo: '#98d8f0', Geo: '#efc35e',
};
export const NEUTRAL = '#b9bec6'; // the weapon wish has no element: a plain light glow
// Server clocks: daily reset is 04:00 server time.
export const SERVERS = { asia: 8, america: -5, europe: 1 } as const;
export type Server = keyof typeof SERVERS;
export const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const PRIMO_SRC = '/images/genshin/primogem.webp';
// Nations in release order: feed `region` name, art key (images/genshin/nation/<key>.webp), archon element + ideal.
export interface Nation { name: string; key: string; el: string; ideal: string; icon?: string }
export const NATIONS: Nation[] = [
  { name: 'Mondstadt', key: 'mondstadt', el: 'anemo', ideal: 'Freedom' },
  { name: 'Liyue', key: 'liyue', el: 'geo', ideal: 'Contracts' },
  { name: 'Inazuma', key: 'inazuma', el: 'electro', ideal: 'Eternity' },
  { name: 'Sumeru', key: 'sumeru', el: 'dendro', ideal: 'Wisdom' },
  { name: 'Fontaine', key: 'fontaine', el: 'hydro', ideal: 'Justice' },
  { name: 'Natlan', key: 'natlan', el: 'pyro', ideal: 'War' },
  { name: 'Nod-Krai', key: 'nodkrai', el: '', ideal: '', icon: '/images/genshin/element/moonsign.webp' }, // Moonsign: Nod-Krai's lunar mark
  { name: 'Snezhnaya', key: 'snezhnaya', el: 'cryo', ideal: 'Love' },
];
export const elIcon = (el: string) => u(`/images/genshin/element/${el}.webp`);

// ---- server (saved per viewer; the first visit guesses from the time zone). Every tray stays in step. ----
let server: Server | '' = '';
const serverSubs = new Set<() => void>();
function firstServer(): Server {
  let s = '';
  try { s = localStorage.getItem('gi-server') || ''; } catch { /* private mode */ }
  if (s in SERVERS) return s as Server;
  const off = -new Date().getTimezoneOffset() / 60;
  return off <= -3 ? 'america' : off <= 4 ? 'europe' : 'asia';
}
export const getServer = (): Server => (server ||= typeof window === 'undefined' ? 'asia' : firstServer());
export function setServer(s: Server) {
  server = s;
  try { localStorage.setItem('gi-server', s); } catch { /* private mode */ }
  serverSubs.forEach(f => f());
}
export const subServer = (f: () => void) => (serverSubs.add(f), () => void serverSubs.delete(f));
/** The picked server; the page draws again when any tray changes it. */
export const useServer = () => useSyncExternalStore(subServer, getServer, () => 'asia' as Server);

/** The time now in seconds, again every `ms` (1 s by default), for countdowns. */
export function useNow(ms = 1000): number {
  const [t, setT] = useState(now);
  useEffect(() => {
    setT(now());
    const id = setInterval(() => setT(now()), ms);
    return () => clearInterval(id);
  }, [ms]);
  return t;
}

// ---- time helpers ----
export function parts(sec: number) {
  sec = Math.max(0, Math.floor(sec));
  return { d: Math.floor(sec / 86400), h: Math.floor((sec % 86400) / 3600), m: Math.floor((sec % 3600) / 60), s: sec % 60 };
}
export function short(sec: number) {
  if (sec <= 0) return 'Ended';
  const p = parts(sec);
  return p.d ? p.d + 'd ' + p.h + 'h' : p.h ? p.h + 'h ' + p.m + 'm' : p.m + 'm ' + p.s + 's';
}
export const pad = (n: number) => String(n).padStart(2, '0');
/** Server-local "now" as a Date whose UTC fields read as server time. */
export const serverNow = () => new Date(Date.now() + SERVERS[getServer()] * 3600e3);
export function nextReset() {
  const t = serverNow();
  let r = Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate(), 4);
  if (r <= t.getTime()) r += 86400e3;
  return (r - SERVERS[getServer()] * 3600e3) / 1000;
}
/** The game day flips at 04:00, not midnight. */
export const gameDay = () => new Date(serverNow().getTime() - 4 * 3600e3);
// Wishes end at the same clock time on every server, and the feed's end is the Asia server's (UTC+8).
export const srvEnd = (t: number | string) => +t + (SERVERS.asia - SERVERS[getServer()]) * 3600;
/** "Nov 3, 14:59" in server time, for a feed (Asia) end. */
export function srvDate(t: number) {
  const d = new Date((+t + SERVERS.asia * 3600) * 1000);
  return MONTHS[d.getUTCMonth()] + ' ' + d.getUTCDate() + ', ' + pad(d.getUTCHours()) + ':' + pad(d.getUTCMinutes());
}

// ---- the player lookup: a UID's first digit is its server; 10-digit UIDs carry it in the second digit ----
const UID_SERVER: Record<string, string> = { 1: 'China', 2: 'China', 3: 'China', 5: 'China (B)', 6: 'America', 7: 'Europe', 8: 'Asia', 9: 'TW · HK · MO' };
export const uidServer = (v: string) => UID_SERVER[v.length === 10 && v[0] === '1' ? v[1] : v[0]] || '';
// GitHub Pages has no rewrite rules or functions: there a player is /genshin-impact/player/?uid=<UID> and the API is the Netlify site's.
export const onPages = () => typeof location !== 'undefined' && location.hostname.endsWith('github.io');
export const playerHref = (uid: string) => (onPages() ? '/genshin-impact/player/?uid=' + uid : '/genshin-impact/player/' + uid);
export const api = () => (onPages() ? 'https://parchrome.netlify.app/api/genshin' : '/api/genshin');

// ---- the feed + the character pages built so far (a face without one opens the list's search) ----
/* eslint-disable @typescript-eslint/no-explicit-any */
export interface FeedChar { id: number; name: string; rarity: number; icon: string; element: string; weapon: string; birthday?: [number, number]; release?: number; region?: string; strip?: string; [k: string]: any }
export interface Code { code: string; rewards?: string[]; primos?: number; start?: string; end?: string }
export interface Feed {
  characters: FeedChar[]; banners: any[]; events: any[]; challenges: { name: string; type: string; start: number; end: number; primos?: number }[];
  codes: Code[]; farm: Record<string, any>; expired: Code[]; endgame: any; next?: any; [k: string]: any;
}
/* eslint-enable @typescript-eslint/no-explicit-any */
let charPages = new Set<string>();
export const charSlug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const charHas = (name: string) => charPages.has(charSlug(name));
export const charHref = (name: string) => (charHas(name) ? '/genshin-impact/characters/' + charSlug(name) : '/genshin-impact/characters?q=' + encodeURIComponent(name));
let feedP: Promise<Feed> | null = null;
/** The name to use where a full one spills: "Sangonomiya Kokomi" is Kokomi. */
export const call = (n: string) => { const [a, b, c] = n.split(' '); return b && !c && a.length > 6 ? b : n; };
/** The feed, once the character page list is in too (so charHref is right). */
export const feed = (): Promise<Feed> => {
  if (feedP) return track(feedP);
  feedP = Promise.all([
    fresh<Feed>('/genshin-feed.json'),
    fresh<string[]>('/genshin-character-pages.json').catch(() => [] as string[]),
  ]).then(([f, pages]) => {
    charPages = new Set(pages);
    // Someone brand new is on their wish before the source's roster has them: every page shows them from the first day.
    (f.banners || []).forEach(b => (b.characters || []).forEach((c: FeedChar) => {
      if (!f.characters.some(x => x.name === c.name)) f.characters.push({ ...c, release: b.start, strip: c.splash?.replace('/splash/', '/strip/') });
    }));
    return f;
  });
  feedP.catch(() => (feedP = null));
  return feedP;
};

// ---- the nav (game-nav.json): the group pages' cards and every page's two More cards ----
export interface NavPage { name: string; link: string; icon: string; desc?: string; soon?: boolean; activePrefix?: string }
export interface NavGroup { name: string; link?: string; icon: string; pages?: NavPage[] }
export const NAV = (gameNav as unknown as Record<string, { groups: NavGroup[] }>)['genshin-impact'].groups;
export const navPath = (link: string) => link.replace(/\.html$/, '').replace(/\/$/, '');

/** Shrink a one-line title until it fits its column; the line box keeps its full-size height. */
export function fit(el: HTMLElement | null) {
  if (!el) return;
  el.style.fontSize = el.style.height = el.style.lineHeight = '';
  const h = el.offsetHeight;
  let size = parseFloat(getComputedStyle(el).fontSize);
  while (el.scrollWidth > el.clientWidth + 1 && size > 22) el.style.fontSize = (size -= 2) + 'px';
  el.style.height = el.style.lineHeight = h + 'px';
}

// ---- GLIDE: an eased scroll to `target` on whichever element scrolls, clear of the fixed bars, then
// .gi-arrive on the target (its title rises in, a red line sweeps under it). Reduced motion = a jump.
export const still = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const scroller = (el: Element) => {
  for (let p = el.parentElement; p; p = p.parentElement) {
    const o = getComputedStyle(p).overflowY;
    if ((o === 'auto' || o === 'scroll') && p.scrollHeight > p.clientHeight) return p;
  }
  return document.scrollingElement as HTMLElement;
};
let glideId = 0;
export function glide(target: HTMLElement, done?: () => void) {
  const box = scroller(target);
  const page = box === document.scrollingElement;
  const top0 = page ? 0 : box.getBoundingClientRect().top;
  const gap = window.matchMedia('(max-width: 970px)').matches ? 64 : 84;
  const from = box.scrollTop;
  const to = Math.max(0, Math.min(box.scrollHeight - box.clientHeight, from + target.getBoundingClientRect().top - top0 - gap));
  const id = ++glideId;
  const arrive = () => {
    target.classList.remove('gi-arrive');
    void target.offsetWidth; // restart the animation if it's the same section again
    target.classList.add('gi-arrive');
    done?.();
  };
  if (still() || Math.abs(to - from) < 2) {
    box.scrollTop = to;
    return arrive();
  }
  const dur = Math.min(1100, 450 + Math.abs(to - from) * 0.25);
  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  box.style.scrollBehavior = 'auto';
  const t0 = performance.now();
  const step = (n: number) => {
    if (id !== glideId) return;
    const t = Math.min(1, (n - t0) / dur);
    box.scrollTop = from + (to - from) * ease(t);
    if (t < 1) requestAnimationFrame(step);
    else {
      box.style.removeProperty('scroll-behavior');
      arrive();
    }
  };
  requestAnimationFrame(step);
}

// ---- SHEET DRAG (phones): drag the grip or the header down to close a bottom sheet; pulling the content
// down once it's at the top drags it too. `hide` = the page's animated close. Returns the clean-up.
export function sheetDrag(sheet: HTMLElement, handles: HTMLElement[], body: HTMLElement, hide: () => void) {
  const phone = () => matchMedia('(max-width: 970px)').matches;
  let drag: { y: number; dy: number; t: number } | null = null;
  let last: { x: number; y: number } | null = null;
  const start = (y: number) => {
    drag = { y, dy: 0, t: performance.now() };
    sheet.classList.add('is-dragging');
  };
  const move = (y: number) => {
    drag!.dy = Math.max(0, y - drag!.y);
    sheet.style.transform = `translateY(${drag!.dy}px)`;
  };
  const end = () => {
    last = null;
    if (!drag) return;
    const fast = drag.dy / (performance.now() - drag.t) > 0.6;
    sheet.classList.remove('is-dragging');
    if (drag.dy > 120 || (fast && drag.dy > 30)) hide();
    else sheet.style.transform = '';
    drag = null;
  };
  const off: (() => void)[] = [];
  const on = <K extends keyof HTMLElementEventMap>(el: HTMLElement, ev: K, f: (e: HTMLElementEventMap[K]) => void, o?: AddEventListenerOptions) => {
    el.addEventListener(ev, f, o);
    off.push(() => el.removeEventListener(ev, f, o));
  };
  handles.forEach(el => {
    on(el, 'pointerdown', e => {
      if ((e.target as Element).closest('button') || !phone()) return;
      start(e.clientY);
      el.setPointerCapture(e.pointerId);
    });
    on(el, 'pointermove', e => { if (drag) move(e.clientY); });
    on(el, 'pointerup', end);
    on(el, 'pointercancel', end);
  });
  on(body, 'touchstart', e => {
    last = e.touches.length === 1 && phone() ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
  }, { passive: true });
  on(body, 'touchmove', e => {
    if (!last) return;
    const { clientX: x, clientY: y } = e.touches[0];
    if (!drag && body.scrollTop <= 0 && y - last.y > Math.abs(x - last.x)) start(y);
    last = { x, y };
    if (!drag) return;
    if (e.cancelable) e.preventDefault();
    move(y);
  }, { passive: false });
  on(body, 'touchend', end);
  on(body, 'touchcancel', end);
  const dlg = sheet.closest('dialog');
  if (dlg) on(dlg, 'close', () => (sheet.style.transform = ''));
  return () => off.forEach(f => f());
}

/** Fisher-Yates, in place (same Math.random calls as the old pages, so the tester's seed matches). */
export function shuffle<T>(a: T[]): T[] {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
