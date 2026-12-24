// The home page's clocks: what ends next in each game, the daily resets, and which of today's jobs are
// ticked. Pure (the time comes in as `now`, in ms), so tests/home.test.mjs can check any day.

export const DAY = 864e5;
const U = Date.UTC;

export interface GameEvent {
  /** its art, and React's key */
  id: string;
  name: string;
  game: string;
  link: string;
  start: number;
  end: number;
  /** the end is an estimate: shown as "about" */
  est?: boolean;
  /** pictures to use instead of the baked art */
  pics?: string[];
}

/** Supercell's calendar, which repeats: the same rules as /coc/'s Timers (app/tabs/wires/coc-events.wire.ts). */
export function supercell(now: number): GameEvent[] {
  const q = new Date(now), y = q.getUTCFullYear(), m = q.getUTCMonth();
  const next = (f: (month: number) => [number, number]) => (f(m)[1] > now ? f(m) : f(m + 1));
  let fri = U(y, m, q.getUTCDate() - ((q.getUTCDay() + 2) % 7), 7);
  if (fri + 3 * DAY <= now) fri += 7 * DAY;
  // Clash Royale: the first Monday, 08:00 UTC
  const mon = (month: number) => U(y, month, 1 + ((8 - new Date(U(y, month, 1)).getUTCDay()) % 7), 8);
  const cr = mon(m) > now ? m : m + 1;
  const [cg0, cg1] = next(b => [U(y, b, 22, 8), U(y, b, 28, 8)]);
  const [wl0, wl1] = next(b => [U(y, b, 1, 8), U(y, b, 9, 8)]);
  const bp = U(y, m, 1, 8) <= now ? m : m - 1;
  const coc = { game: 'Clash of Clans', link: '/coc/' };
  return [
    { ...coc, id: 'clan-games', name: 'Clan Games', link: '/articles/coc/clan-games', start: cg0, end: cg1 },
    { ...coc, id: 'raid', name: 'Raid Weekend', start: fri, end: fri + 3 * DAY },
    { ...coc, id: 'war-league', name: 'War League', start: wl0, end: wl1 },
    { ...coc, id: 'battle-pass', name: 'Battle Pass', start: U(y, bp, 1, 8), end: U(y, bp + 1, 1, 8) },
    { id: 'clash-royale', name: 'Monthly season', game: 'Clash Royale', link: '/clash-royale/', start: mon(cr - 1), end: mon(cr) },
  ];
}

// Riot has no public act calendar. Change this line when an act starts; the ticket leaves by itself when the date passes.
export const VALORANT: GameEvent = { id: 'valorant', name: 'V26 Act VI', game: 'Valorant', link: '/valorant/', start: U(2026, 9, 14), end: U(2027, 0, 6), est: true };

/** Running or still to come, the next change first (an end for what's on, a start for what isn't). */
export const upcoming = (list: GameEvent[], now: number) => list.filter(e => e.end > now).sort((a, b) => change(a, now) - change(b, now));
export const change = (e: GameEvent, now: number) => (e.start > now ? e.start : e.end);
/** The phone's list: events one of today's jobs already names (`told`) are left out, the rest split at a week from now. */
export function weekAndLater(list: GameEvent[], now: number, told: (string | undefined)[]) {
  const rest = upcoming(list, now).filter(e => !told.includes(e.id)), soon = (e: GameEvent) => change(e, now) - now < 7 * DAY;
  return { week: rest.filter(soon), later: rest.filter(e => !soon(e)) };
}

const p2 = (n: number) => String(n).padStart(2, '0');
/** "2d 21h", "5h 07m", or "about 15d" for an estimate */
export function left(ms: number, est?: boolean) {
  const s = Math.max(0, Math.floor(ms / 1000)), d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60);
  if (est) return 'about ' + Math.max(1, Math.round(s / 86400)) + 'd';
  return d ? d + 'd ' + h + 'h' : h ? h + 'h ' + p2(m) + 'm' : m + 'm';
}
/** "22:06:24" */
export function hms(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return p2(Math.floor(s / 3600)) + ':' + p2(Math.floor((s % 3600) / 60)) + ':' + p2(s % 60);
}

/** The next time a daily reset at this UTC hour lands. */
export function nextDaily(now: number, hour: number) {
  const q = new Date(now), t = U(q.getUTCFullYear(), q.getUTCMonth(), q.getUTCDate(), hour);
  return t > now ? t : t + DAY;
}

/** What a tick saves: when it clears (ms), or the codes that were live (a new code clears it). */
export type Tick = number | string[];
export type Ticks = Record<string, Tick>;
export const isDone = (t: Tick | undefined, now: number, codes?: string[]) =>
  Array.isArray(t) ? !codes || codes.every(c => t.includes(c)) : typeof t === 'number' && t > now;
