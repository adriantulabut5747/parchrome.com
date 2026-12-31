// What the search page (tabs/wires/coc-tracker.wire.ts) and the player and clan pages (player.ts, clan.ts) share.
// Players and clans come from our Cloudflare Worker (cloudflare/coc-api/worker.js; it holds the API key and keeps
// each answer for 5 minutes).

import { withBase } from '~/shell/paths';
import { rankClans, type Lookup } from '../lookup';
import { key } from './maths';

/* eslint-disable @typescript-eslint/no-explicit-any */
/** Straight from an API: every field may be missing. */
export type Any = any;

// GitHub Pages can't rewrite /coc/player/<TAG> to the one page that serves every tag, so links there use ?tag=.
const ON_PAGES = typeof location !== 'undefined' && location.hostname.endsWith('github.io');
const API = import.meta.env?.DEV ? '/api/coc' : 'https://parchrome-coc.adriantulabut5747.workers.dev/api/coc';
export const playerHref = (tag: string) => withBase(ON_PAGES ? '/coc/player/?tag=' : '/coc/player/') + tag.replace('#', '');
export const clanHref = (tag: string) => withBase(ON_PAGES ? '/coc/clan/?tag=' : '/coc/clan/') + tag.replace('#', '');

/** GET /api/coc?<query>. Rejects with Error('notFound' | 'maintenance' | 'private' | 'down' | 'server' | 'slow' |
 * 'offline'), so the visitor is told WHICH link broke (MESSAGES): down = the Worker answered but Supercell's API didn't;
 * server = our Worker; slow / offline = the visitor's own connection. */
export async function api(query: string): Promise<Any> {
  let res: Response;
  try {
    res = await fetch(API + '?' + query, { signal: AbortSignal.timeout(20000) });
  } catch (e) {
    throw new Error(await diagnose(e as Error));
  }
  // A Worker error is always JSON with an "error"; anything else (an HTML error page) means the Worker itself broke.
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(['notFound', 'maintenance', 'private'].includes(body.error) ? body.error : body.error ? 'down' : 'server');
  return body;
}
// The call never came back: work out whose end it is. The Worker turns an unknown type down at once without asking
// Supercell, so it answering = our server is up; our own site answering = the visitor's internet is up.
async function diagnose(err: Error) {
  if (navigator.onLine === false) return 'offline';
  const timedOut = err.name === 'TimeoutError' || err.name === 'AbortError', t0 = Date.now();
  const ping = (url: string) => fetch(url, { cache: 'no-store', signal: AbortSignal.timeout(8000) });
  try {
    await ping(API + '?type=ping');
    return !timedOut ? 'server' : Date.now() - t0 > 3000 ? 'slow' : 'down'; // a quick answer = the hang was Supercell's
  } catch (e) {
    if ((e as Error).name === 'TimeoutError') return 'slow';
    return ping('/sidebar.json?ping=' + Date.now()).then(() => 'server', () => 'offline');
  }
}

/** What a search finds (readLookup's answer): the player and the clan with that tag, the clans by that name (closest
 * first), and err, why a call failed. */
export async function find(q: Pick<Lookup, 'tag' | 'name'>): Promise<{ player?: Any; clan?: Any; clans: Any[]; err?: string }> {
  const attempt = (query: string | null): Promise<{ d?: Any; err?: string }> =>
    query ? api(query).then(d => ({ d }), (e: Error) => (e.message === 'notFound' ? {} : { err: e.message })) : Promise.resolve({});
  const [player, clan, named] = await Promise.all([
    attempt(q.tag && 'type=player&tag=' + q.tag),
    attempt(q.tag && 'type=clan&tag=' + q.tag),
    attempt(q.name && 'type=clansearch&name=' + encodeURIComponent(q.name)),
  ]);
  return { player: player.d, clan: clan.d, clans: rankClans(named.d?.items || [], q.name || ''), err: player.err || clan.err || named.err };
}

export const esc = (s: unknown) =>
  String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
export const num = (n: number) => (n || 0).toLocaleString('en-US');
export const roleName = (r: string) => ({ leader: 'Leader', coLeader: 'Co-leader', admin: 'Elder', member: 'Member' })[r] || '';

export type Recent = { kind?: 'player' | 'clan'; tag: string; name: string; icon?: string; th?: number }; // no kind = a player
const RECENT_KEY = 'pt-recent';
export function readRecent(): Recent[] {
  try {
    const list = JSON.parse(localStorage.getItem(RECENT_KEY) || '[]');
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}
export function saveRecent(p: Recent) {
  try {
    localStorage.setItem(RECENT_KEY, JSON.stringify([p, ...readRecent().filter(r => r.tag !== p.tag)].slice(0, 8)));
  } catch { /* private window: no list */ }
}

/** Town Hall art: /icons (TH8-19) or the building pictures (TH1-7). A newer hall has none until its picture is added
 * here: '' = show its number instead. */
export const thIcon = (th: number) =>
  th >= 8 && th <= 19 ? `/icons/th${th}icon.${th === 18 ? 'png' : 'webp'}` : th >= 1 && th <= 7 ? `/clashofclans/buildings/town-hall/${th}.webp` : '';

// Error text per page kind; the rest read the same for both.
const BAD_TAG = 'Tags start with # and only use the characters 0 2 8 9 P Y L Q G R J C U V.';
export const MESSAGES: Record<string, string> = {
  playerBadTag: 'That isn&rsquo;t a player tag. ' + BAD_TAG,
  playerNotFound: 'No player has this tag. Copy it from the in-game profile and try again.',
  clanBadTag: 'That isn&rsquo;t a clan tag. ' + BAD_TAG,
  clanNotFound: 'No clan has this tag. Copy it from the clan&rsquo;s in-game profile and try again.',
  maintenance: 'Clash of Clans is on a maintenance break, so its data is unavailable. Try again when the game is back.',
  down: 'Supercell&rsquo;s Clash of Clans API isn&rsquo;t answering right now, so no game data can be loaded. Your connection is fine. Try again in a few minutes.',
  server: 'Parchrome&rsquo;s tracker server can&rsquo;t be reached right now. Your connection is fine. Try again in a few minutes.',
  slow: 'Your connection is too slow to load this right now. Try again on a stronger signal.',
  offline: 'You&rsquo;re offline. Check your internet connection and try again.',
  other: 'This couldn&rsquo;t be loaded. Check your connection and try again.',
};
export const message = (what: 'player' | 'clan', kind: string) =>
  MESSAGES[what + kind[0].toUpperCase() + kind.slice(1)] || MESSAGES[kind] || MESSAGES.other;

export type UnitInfo = { group: string; name: string; img: string; super?: boolean; epic?: boolean; hero?: number; id?: number };
export type UnitIndex = Record<string, UnitInfo>;
export const GROUPS = ['heroes', 'equipment', 'pets', 'troops', 'spells', 'sieges'];
export function indexArmy(data: Any): UnitIndex {
  const idx: UnitIndex = {};
  for (const group of GROUPS) for (const u of data[group] || []) idx[key(u.name)] = { ...u, group, img: data.imageDir + u.img };
  return idx;
}
const files: Record<string, Promise<Any>> = {};
/** A data file of ours, read once; a failed read gets another go. */
export const file = (path: string): Promise<Any> =>
  (files[path] ||= fetch(path).then(r => (r.ok ? r.json() : Promise.reject(new Error('other')))).catch(e => { delete files[path]; throw e; }));
