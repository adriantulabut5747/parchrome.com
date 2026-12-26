// What the Valorant lobby asks for while you look at it: the act and the guns (our daily file), the ranked queue and the leaderboard
// (HenrikDev through our Worker), and the pro matches, results, events and news (VLR.gg).
// Real numbers only (Adrian): a source that fails says so, never a hand-typed stand-in.
import { useEffect, useState } from 'react';
import { u } from './format';

const API = 'https://parchrome-valorant.adriantulabut5747.workers.dev/api/valorant?', VLR = 'https://vlr.orlandomm.net/api/v1/';
/** null: still asking. */
export type Load<T> = T | null | 'fail';
export const got = <T,>(x: Load<T>): T | undefined => (x && x !== 'fail' ? x : undefined);

const json = <T,>(url: string, ms = 8000): Promise<T> => fetch(url, { signal: AbortSignal.timeout(ms) }).then(r => (r.ok ? r.json() : Promise.reject(new Error(url + ' ' + r.status))));
/** Asks once when the page opens, and again when `again` changes. */
function useAsk<T>(what: string, ask: () => Promise<T>, again = 0): Load<T> {
  const [x, set] = useState<Load<T>>(null);
  useEffect(() => {
    let on = true;
    set(null);
    ask().then(v => { if (on) set(v); }, e => { console.warn(what + ' unavailable:', e); if (on) set('fail'); });
    return () => { on = false; };
  }, [again]); // eslint-disable-line react-hooks/exhaustive-deps
  return x;
}
const some = <T,>(list: T[] | undefined, what: string): T[] => { if (!list?.length) throw new Error('no ' + what); return list; };

export interface Act { name: string; ep?: string; start: string; end: string }
export interface Gun { id: string; name: string; shop: string; cost: number; icon: string; pellets: number; mag: number; fire: number; skins: number; ranges: { from: number; to: number; head: number; body: number; leg: number }[] }
export const useArmory = () => useAsk('Act and guns', async () => {
  const d = await json<{ acts?: Act[]; patch?: { branch?: string }; guns?: Gun[] }>(u('/valorant-weapons.json')), t = Date.now();
  return { act: d.acts?.find(x => Date.parse(x.start) <= t && t < Date.parse(x.end)), patch: d.patch?.branch, guns: some(d.guns, 'guns') };
});

/* the last pool the queue gave, so a failed check can still show real (dated) maps */
const KEPT = 'vl-pool';
interface Pool { names: string[]; t: number; old?: boolean }
function kept(): Pool | null {
  try {
    const s = JSON.parse(localStorage.getItem(KEPT) || 'null');
    return s && Array.isArray(s.names) && s.names.length && s.names.every((n: unknown) => typeof n === 'string') && typeof s.t === 'number' ? { ...s, old: true } : null;
  } catch { return null; }
}
export const usePool = (again: number) => useAsk<Pool>('Map pool', async () => {
  try {
    const q = await json<{ data?: { mode_id: string; maps?: { enabled: boolean; map: { name: string } }[] }[] }>(API + 'type=queue&region=na');
    const pool = { names: some(q.data?.find(m => m.mode_id === 'competitive')?.maps?.filter(m => m.enabled).map(m => m.map.name).sort(), 'ranked maps'), t: Date.now() };
    try { localStorage.setItem(KEPT, JSON.stringify(pool)); } catch { /* private mode: no memory, still fine */ }
    return pool;
  } catch (e) { const old = kept(); if (old) return old; throw e; }
}, again);

export interface Player { rank: number; name?: string; tag?: string; tier: number; rr: number; wins?: number; card?: string }
export const TIERS: [number, string][] = [[27, 'Radiant'], [26, 'Immortal 3'], [25, 'Immortal 2'], [24, 'Immortal 1']];
export interface Ladder { top: Player[]; rows: { id: number; name: string; count: number }[] }
export const useLadder = () => useAsk<Ladder>('Leaderboard', async () => {
  const j = await json<{ thresholds?: { tier?: { id: number }; start_index: number }[]; total: number; players?: Player[] }>(API + 'type=leaderboard&region=na');
  // start_index = the place a tier starts at (Radiant first), so the gap to the next one is that tier's size; the last runs to the end of the board
  const th = (j.thresholds || []).map(t => ({ id: Number(t.tier?.id), start: Number(t.start_index) })).filter(t => Number.isFinite(t.id) && Number.isFinite(t.start)).sort((a, b) => a.start - b.start);
  const rows = th.map((t, i) => ({ id: t.id, name: TIERS.find(x => x[0] === t.id)?.[1] ?? '', count: Math.max(0, th[i + 1] ? th[i + 1].start - t.start : Number(j.total) - (t.start - th[0].start)) })).filter(t => t.name);
  return { top: some((j.players || []).filter(p => Number.isFinite(p.rank)), 'players'), rows };
});

interface Team { name: string; score: string | null; won?: boolean; logo?: string }
export interface Match { id: string; teams: Team[]; status: string; event: string; tournament: string; utc?: string; ago?: string }
const known = (m: Match) => m.teams?.length === 2 && m.teams.every(t => t.name && t.name !== 'TBD');
export const live = (m: Match) => /live|ongoing/i.test(m.status);
/** What is on now first, then the next ones. Games whose teams aren't known yet say nothing. */
export const useMatches = () => useAsk('Matches', async () => some((await json<{ data?: Match[] }>(VLR + 'matches')).data?.filter(known).sort((a, b) => +live(b) - +live(a)).slice(0, 6), 'matches'));
export const useResults = () => useAsk('Results', async () => some((await json<{ data?: Match[] }>(VLR + 'results')).data?.filter(known).slice(0, 6), 'results'));

export interface Ev { id: string; name: string; status: string; dates?: string; prizepool?: string; country?: string; img?: string }
const BIG = /^(VCT|Valorant (Masters|Champions))\b/; // Riot's own circuit, as VLR names it: the feed alone fills the list with small cups
export const useEvents = () => useAsk('Events', async () => {
  const [on, up] = await Promise.all(['ongoing', 'upcoming'].map(s => json<{ data?: Ev[] }>(`${VLR}events?page=1&region=all&status=${s}`)));
  return some([...(on.data || []), ...(up.data || [])].sort((a, b) => +BIG.test(b.name) - +BIG.test(a.name)).slice(0, 5), 'events');
});

export interface News { title: string; on: number; link: string }
// VLR sends no CORS header, so the Worker fetches the feed
export const useNews = () => useAsk('News', async () => {
  const r = await fetch(API + 'type=news', { signal: AbortSignal.timeout(8000) });
  if (!r.ok) throw new Error('news ' + r.status);
  const text = (el: Element, t: string) => el.querySelector(t)?.textContent?.trim() || '';
  return some([...new DOMParser().parseFromString(await r.text(), 'text/xml').querySelectorAll('item')].slice(0, 5).map((it): News => {
    const link = text(it, 'link');
    return { title: text(it, 'title'), on: Date.parse(text(it, 'pubDate')), link: /^https:\/\//.test(link) ? link : 'https://www.vlr.gg/news' };
  }), 'news');
});
