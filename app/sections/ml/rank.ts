// The Rank Tracker's sign-in and memory. A player proves the account is theirs with a code from their game mail; Rone
// Arena passes it to Moonton (which has no stats or match history since June 30 2026, only this profile). The pass and
// the ranks seen so far stay in this browser. Checked by tests/ml.test.mjs.

/** The same service twice: the second is asked when the first does not answer. */
const HOSTS = ['https://arena.fastapicloud.dev/api/user', 'https://arena.rone.dev/api/user'];

export type Fail = 'id' | 'code' | 'out' | 'slow' | 'busy' | 'offline' | 'down';
/** [when, the game's rank number], one for every change seen. */
export type Log = [number, number][];
export interface Who { id: number; zone: number; name: string; avatar: string; level: number; rank: number; high: number; country: string }
/** `pass` is empty once it ran out (about a week). The graphs are kept per account, so a second one can't mix in. */
export interface Saved { pass: string; who: Who | null; at: number; logs: Record<string, Log> }

const fail = (why: Fail) => new Error(why);
async function call(path: string, init: RequestInit): Promise<{ code?: number; data?: Record<string, unknown> }> {
  for (const host of HOSTS) {
    let res: Response;
    try {
      res = await fetch(host + path, { ...init, signal: AbortSignal.timeout(20000) });
    } catch (e) {
      if ((e as Error).name === 'TimeoutError') throw fail('slow');
      if (navigator.onLine === false) throw fail('offline');
      continue;
    }
    const body = await res.json().catch(() => ({}));
    if (res.status === 429) throw fail('busy');
    // When Moonton says no, Rone trips over the empty answer and sends this as a 500. It is a no, the service is fine.
    if (res.status === 401 || body.details?.type === 'ResponseValidationError') return { code: -1 };
    if (res.status < 500) return body;
  }
  throw fail('down');
}
const post = (path: string, body: object) => call(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });

export async function sendCode(id: number, zone: number) {
  if ((await post('/auth/send-vc', { role_id: id, zone_id: zone })).code !== 0) throw fail('id');
}
export async function signIn(id: number, zone: number, code: string): Promise<string> {
  const { code: ok, data } = await post('/auth/login', { role_id: id, zone_id: zone, vc: Number(code) });
  if (ok !== 0 || !data?.jwt) throw fail('code');
  return String(data.jwt);
}
const bearer = (pass: string) => ({ headers: { Authorization: 'Bearer ' + pass } });
export async function profile(pass: string): Promise<Who> {
  const { code, data: d } = await call('/info', bearer(pass));
  if (code !== 0 || !d) throw fail('out');
  const n = (v: unknown) => Number(v) || 0;
  return { id: n(d.roleId), zone: n(d.zoneId), name: String(d.name ?? ''), avatar: String(d.avatar ?? ''), level: n(d.level), rank: n(d.rank_level), high: n(d.history_rank_level), country: String(d.reg_country ?? '') };
}
/** Ends the pass at Moonton too. Signing out here works even when that fails. */
export const signOut = (pass: string) => call('/auth/logout', { method: 'POST', ...bearer(pass) }).catch(() => {});

const KEY = 'ml-rank';
export const NOBODY: Saved = { pass: '', who: null, at: 0, logs: {} };
export function read(): Saved {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || 'null');
    return s && typeof s.logs === 'object' ? { ...NOBODY, ...s } : NOBODY;
  } catch { return NOBODY; }
}
export function keep(s: Saved): Saved {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* private window: it lasts until the page closes */ }
  return s;
}

export const account = (w: Who) => `${w.id}-${w.zone}`;
/** What is remembered after a look at the profile. A rank that did not move adds nothing to the graph. */
export function seen(s: Saved, pass: string, who: Who, now: number): Saved {
  const k = account(who), log = s.logs[k] ?? [];
  // shortcut: the last 500 changes, about a year of daily play, move it to a database when graphs should follow the player
  return { pass, who, at: now, logs: !who.rank || log.at(-1)?.[1] === who.rank ? s.logs : { ...s.logs, [k]: [...log, [now, who.rank] as [number, number]].slice(-500) } };
}

/** Someone who types their rank instead of signing in. Their graph is kept beside the others. */
const HAND: Who = { id: 0, zone: 0, name: 'Your rank', avatar: '', level: 0, rank: 0, high: 0, country: '' };
const byHand = (s: Saved, log: Log, now: number): Saved => ({ ...s, pass: '', at: now, who: { ...HAND, rank: log.at(-1)![1], high: Math.max(...log.map(x => x[1])) }, logs: { ...s.logs, [account(HAND)]: log } });
export function typed(s: Saved, rank: number, now: number): Saved {
  const log = seen(s, '', { ...HAND, rank }, now).logs[account(HAND)];
  return byHand(s, log, now);
}
/** Takes back the last rank typed. Without the first one there is nobody again. */
export function undone(s: Saved, now: number): Saved {
  const { [account(HAND)]: log = [], ...logs } = s.logs;
  return log.length > 1 ? byHand(s, log.slice(0, -1), now) : { ...s, who: null, logs };
}
