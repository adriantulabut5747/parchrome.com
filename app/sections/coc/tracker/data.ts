// Where the player and clan pages get their history: wars and battles from ClashKing and the game, the war going on, and
// what Parchrome's own tracker recorded about a clan.
import { api, type Any } from './core';
import { apiTime, mergeBattles, outcome, realEvents, type Battle, type Event, type Hit, type Recorded, type War } from './maths';

/* ---- a player's wars and battles ---------------------------------------- */

// ClashKing (api.clashk.ing: no key, any site may call it) keeps the history the game doesn't, straight to the browser.
// It only has what its bot recorded. If it's down, only the parts that need it say so.
const ck = async (path: string): Promise<Any[]> => {
  const res = await fetch('https://api.clashk.ing/v2/player/%23' + path, { signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error('other');
  return (await res.json()).items || [];
};

const hit = (a: Any): Hit => ({ stars: a.stars, pct: Math.round(a.destructionPercentage), secs: a.duration, name: a.player.name, tag: a.player.tag, th: a.player.townhallLevel });
/** The last 100 wars, newest first. */
export const warsOf = async (tag: string): Promise<War[]> =>
  (await ck(tag + '/war/stats?limit=100'))
    .map(w => ({
      at: apiTime(w.endTime), kind: w.type, foe: w.opponent, size: w.teamSize, score: [w.clan.stars, w.opponent.stars] as [number, number],
      result: outcome(w.clan, w.opponent), attacks: (w.attacks || []).map(hit), defenses: (w.defenses || []).map(hit),
    }))
    .sort((a, b) => b.at - a.at);

export const clansOf = async (tag: string) =>
  (await ck(tag + '/join-leave/totals'))
    .map(c => ({ name: c.clan.name as string, tag: c.clan.tag as string, visits: c.visits as number, minutes: c.minutes as number }))
    .sort((a, b) => b.minutes - a.minutes);

const fromGame = (b: Any): Battle => {
  const got = (n: string) => (b.lootedResources || []).find((r: Any) => r.name === n)?.amount || 0;
  return {
    attack: !!b.attack, legend: b.battleType === 'legend', at: apiTime(b.battleTimestamp), stars: b.stars, pct: Math.round(b.destructionPercentage), secs: b.battleTime,
    foe: b.opponentPlayerTag ? { name: b.opponentName, tag: b.opponentPlayerTag, th: b.opponentTownHallLevel } : undefined,
    loot: [got('Gold'), got('Elixir'), got('DarkElixir')], code: b.armyShareCode || '',
  };
};
const fromClashKing = (b: Any): Battle => {
  const l = b.lootedResources || {};
  return {
    attack: true, legend: b.battleMode === 'legend', at: Date.parse(b.battleTime), stars: b.stars, pct: Math.round(b.destructionPercentage), secs: b.duration,
    loot: [l.gold || 0, l.elixir || 0, l.darkElixir || 0], code: b.shareCode || '',
  };
};
/** Battles come from the game (its last 50) and from ClashKing (older attacks, only of players its bot follows, 365 days
 * a request at most). Either may fail; both failing is an error. */
export async function battlesOf(tag: string): Promise<Battle[]> {
  const since = new Date(Date.now() - 364 * 864e5).toISOString().slice(0, 10);
  const [game, older] = await Promise.all([
    api('type=battlelog&tag=' + tag).then(b => (b.items || []).map(fromGame) as Battle[], () => null),
    ck(tag + '/battlelog/history?time%5Bafter%5D=' + since).then(l => l.map(fromClashKing), () => null),
  ]);
  if (!game && !older) throw new Error('other');
  return mergeBattles(game || [], older || []);
}

/* ---- Clan War League ------------------------------------------------------ */

/** fn over items, n at a time, each tried 3 times; null where it still failed. */
export async function pool<T>(items: string[], n: number, fn: (x: string) => Promise<T>): Promise<(T | null)[]> {
  const out: (T | null)[] = [];
  let next = 0;
  const one = async (x: string, left = 2): Promise<T | null> => fn(x).catch(() => (left ? new Promise(r => setTimeout(r, 600)).then(() => one(x, left - 1)) : null));
  const worker = async () => { while (next < items.length) { const i = next++; out[i] = await one(items[i]); } };
  await Promise.all(Array.from({ length: Math.min(n, items.length) }, worker));
  return out;
}

export type Now =
  | { is: 'war'; war: Any }
  | { is: 'cwl'; season: string; clans: Any[]; days: (Any | null)[]; wars: (Any | null)[] }
  | { is: 'none' | 'private' | 'failed' };
/** What the clan is fighting. League first: a clan in Clan War League shows "not in war" as its regular war. all: every
 * war of the league (up to 28 lookups, for the table); else only the two newest days (for the line in the header). */
export async function warNow(tag: string, all: boolean): Promise<Now> {
  const regular = api('type=war&tag=' + tag).then((war): Now => (war.state && war.state !== 'notInWar' ? { is: 'war', war } : { is: 'none' }), (e): Now => ({ is: e.message === 'private' ? 'private' : 'failed' }));
  const group = await api('type=cwlgroup&tag=' + tag).catch(() => null);
  if (group?.rounds && group.state !== 'notInWar') {
    const rounds: string[][] = group.rounds.map((r: Any) => r.warTags.filter((t: string) => t !== '#0'));
    const drawn = rounds.filter(r => r.length).length;
    const tags = (all ? rounds : rounds.slice(Math.max(0, drawn - 2), drawn)).flat();
    const wars = await pool(tags, 4, t => api('type=cwlwar&tag=' + t.slice(1)));
    const mine = (w: Any) => w && (w.clan.tag === '#' + tag || w.opponent.tag === '#' + tag);
    const days = rounds.map(r => wars.find((w, i) => r.includes(tags[i]) && mine(w)) || null);
    if (all || days.some(w => w && w.state !== 'warEnded')) return { is: 'cwl', season: group.season, clans: group.clans, days, wars };
  }
  return regular;
}
/* ---- clan history: Parchrome's own tracker --------------------------------- */

// Written every 15 minutes by scripts/track.mjs (GitHub Actions, in the old site's repo) into Firestore project
// parchrome-tracker; read here from its REST API: public, read-only. Visitors can write exactly two things (the rules in
// the Firebase console): start tracking a clan, and refresh when it was last viewed.
const FS_NAME = 'projects/parchrome-tracker/databases/(default)/documents';
const FS = 'https://firestore.googleapis.com/v1/' + FS_NAME;
const fsVal = (v: Any): Any =>
  'integerValue' in v ? +v.integerValue
    : 'timestampValue' in v ? Date.parse(v.timestampValue)
      : 'mapValue' in v ? fsFields(v.mapValue.fields)
        : 'arrayValue' in v ? (v.arrayValue.values || []).map(fsVal)
          : Object.values(v)[0];
const fsFields = (f: Any): Any => Object.fromEntries(Object.entries(f || {}).map(([k, v]) => [k, fsVal(v)]));
async function fsPost(path: string, body: Any) {
  const res = await fetch(FS + path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  if (!res.ok) throw new Error('other');
  return res.json();
}
const latest = async (clan: string, collection: string, field: string, limit: number): Promise<Any[]> =>
  (await fsPost(`/clans/${clan}:runQuery`, { structuredQuery: { from: [{ collectionId: collection }], orderBy: [{ field: { fieldPath: field }, direction: 'DESCENDING' }], limit } }))
    .filter((r: Any) => r.document).map((r: Any) => fsFields(r.document.fields));
/** Sets addedAt / lastViewed to the server's clock (the rules demand it). first: the clan must not be tracked yet. */
export const track = (tag: string, first: boolean) =>
  fsPost(':commit', { writes: [{
    update: { name: `${FS_NAME}/trackedClans/${tag}`, fields: {} },
    updateTransforms: (first ? ['addedAt', 'lastViewed'] : ['lastViewed']).map(fieldPath => ({ fieldPath, setToServerValue: 'REQUEST_TIME' })),
    currentDocument: { exists: !first },
    ...(first ? {} : { updateMask: { fieldPaths: [] } }),
  }] });

export type History = { tracked: boolean; events: Event[]; wars: Recorded[] };
export async function historyOf(tag: string, members: Set<string>): Promise<History> {
  const res = await fetch(`${FS}/trackedClans/${tag}`);
  if (res.status !== 404 && !res.ok) throw new Error('other');
  const [events, wars] = await Promise.all([latest(tag, 'events', 't', 60), latest(tag, 'wars', 'end', 40)]);
  return {
    tracked: res.ok,
    events: realEvents(events.map(e => ({ at: e.t, type: e.type, name: e.name, tag: String(e.tag), from: e.from, to: e.to, th: e.th })), members),
    wars: wars.flatMap(d => { try { const war = JSON.parse(d.json); return [{ at: apiTime(war.endTime), league: d.kind === 'cwl', war }]; } catch { return []; } }),
  };
}
/** Opening a tracked clan's page keeps it tracked (lastViewed, once a day on each device). */
export async function keepTracked(tag: string) {
  const seen = 'pt-seen-' + tag, today = new Date().toISOString().slice(0, 10);
  try {
    if (localStorage.getItem(seen) === today || !(await fetch(`${FS}/trackedClans/${tag}`)).ok) return;
    await track(tag, false);
    localStorage.setItem(seen, today);
  } catch { /* tracking only: the page works without it */ }
}
