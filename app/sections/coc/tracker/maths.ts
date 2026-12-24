// The sums behind the player and clan pages: who won, what a Town Hall allows, league tables, top attackers. Nothing is
// fetched or drawn here, so node can test it (tests/coc.test.mjs).
import type { Any, UnitIndex } from './core';

/** API names -> the army maker's names, where they differ beyond case, spaces, dots and the word "Spell". */
const ALIAS: Record<string, string> = { hogriderpuppet: 'hogriderdoll' };
export function key(name: string) {
  const k = name.toLowerCase().replace(/ spell$/, '').replace(/[^a-z0-9]/g, '');
  return ALIAS[k] || k;
}

/** "20261004T210926.000Z" -> milliseconds; 0 when there is none. */
export const apiTime = (s?: string) => {
  const m = /^(\d{4})(\d\d)(\d\d)T(\d\d)(\d\d)(\d\d)/.exec(s || '');
  return m ? Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]) : 0;
};

export type Result = 'w' | 'l' | 'd';
/** Who won: stars first, then destruction. */
export const outcome = (us: Any, them: Any): Result =>
  us.stars !== them.stars ? (us.stars > them.stars ? 'w' : 'l')
    : us.destructionPercentage === them.destructionPercentage ? 'd' : us.destructionPercentage > them.destructionPercentage ? 'w' : 'l';
/** Ours first, whichever side the API put us on. */
export const sides = (w: Any, tag: string): [Any, Any] => (w.clan.tag === tag ? [w.clan, w.opponent] : [w.opponent, w.clan]);

export type Hit = { stars: number; pct: number; secs: number; name: string; tag: string; th: number };
export type War = { at: number; kind: string; foe: Any; size: number; score: [number, number]; result: Result; attacks: Hit[]; defenses: Hit[] };
export type Battle = {
  attack: boolean; legend: boolean; at: number; stars: number; pct: number; secs: number;
  foe?: { name: string; tag: string; th: number }; loot: [number, number, number]; code: string;
};

export type Shot = Hit & { war: War };
/** Every war attack (or defense) of a player, newest first. */
export const shots = (wars: War[], side: 'attacks' | 'defenses'): Shot[] => wars.flatMap(war => [...war[side]].reverse().map(h => ({ ...h, war })));
export type Lead = { at: number; foe: Any; size: number; score: [number, number]; by: number; result: Result };
/** A clan's finished wars and by how many stars each was decided. Its log also lists whole league seasons, which have no opponent. */
export const leads = (log: Any[]): Lead[] =>
  log.filter(x => x.result && x.opponent?.name).map(x => ({
    at: apiTime(x.endTime), foe: x.opponent, size: x.teamSize, score: [x.clan.stars, x.opponent.stars], by: Math.abs(x.clan.stars - x.opponent.stars), result: outcome(x.clan, x.opponent),
  }));

/** The game's own log and ClashKing's, newest first, each battle once (the game's copy names the opponent). */
export function mergeBattles(game: Battle[], older: Battle[]): Battle[] {
  const mine = game.filter(b => b.attack);
  return [...game, ...older.filter(b => !mine.some(a => a.stars === b.stars && Math.abs(a.at - b.at) < 60000))].filter(b => b.at).sort((a, b) => b.at - a.at);
}

/* ---- units and Town Hall progress ---------------------------------------- */

/** cap: the most this hall allows. prev: the most the hall before it did (0 = it didn't have the unit). */
export type Unit = { name: string; img: string; level: number; cap: number; prev: number; epic?: boolean; hero?: number; gear?: Unit[] };
export type Village = {
  groups: Record<string, Unit[]>; // what the player owns
  done: Record<string, [number, number]>; // levels done, of how many
  total: [number, number];
  behind: Unit[]; // below the last hall's most, the furthest first (level 0 = not unlocked)
  rushed: number | null; // in percent; null = no way to tell
};

const NICE: Record<string, string> = { 'L.A.S.S.I': 'Lassi' };
/** p: the player. caps: coc-max-levels.json (the most every unit can be at each hall, from the wiki; scripts/
 * build-max-levels.py), or null: then "the most" is the game's own and there is no progress. */
export function homeVillage(p: Any, idx: UnitIndex, caps: Any): Village {
  const byKey = (table: Any) => Object.fromEntries(Object.entries(table || {}).map(([n, v]) => [key(n), v as number]));
  const now = byKey(caps?.th[p.townHallLevel]), prev = byKey(caps?.th[p.townHallLevel - 1]);
  const unit = (u: Any): Unit => {
    const k = key(u.name), i = idx[k];
    return { name: NICE[u.name] || u.name.replace(/ Spell$/, ''), img: i?.img || '', level: u.level, cap: now[k] || u.maxLevel, prev: prev[k] || 0, epic: i?.epic, hero: i?.hero };
  };
  const groups: Record<string, Unit[]> = {}, have: Record<string, number> = {};
  for (const u of [...(p.heroes || []), ...(p.heroEquipment || []), ...(p.troops || []), ...(p.spells || [])] as Any[]) {
    const k = key(u.name), i = idx[k];
    // Super troops are left out: the API lists every one at level 1 (a boost uses the base troop's level).
    if (u.village !== 'home' || 'superTroopIsActive' in u || i?.super) continue;
    have[k] = Math.max(have[k] || 0, u.level);
    (groups[i?.group || 'troops'] ||= []).push({ ...unit(u), ...(i?.group === 'heroes' ? { hero: i.id, gear: (u.equipment || []).map(unit) } : {}) });
  }
  const done: Village['done'] = {}, total: [number, number] = [0, 0], behind: Unit[] = [];
  let missing = 0, needed = 0;
  for (const k in now) {
    const i = idx[k];
    // Equipment counts only what the player owns: many pieces came from past events and can't be had any more.
    if (!i || (i.group === 'equipment' && !have[k])) continue;
    const level = Math.min(have[k] || 0, now[k]), row = (done[i.group] ||= [0, 0]);
    row[0] += level; row[1] += now[k]; total[0] += level; total[1] += now[k];
    if (!prev[k] || i.group === 'equipment') continue; // equipment waits for ore, not for a builder: never "rushed"
    needed += prev[k];
    if (level < prev[k]) { missing += prev[k] - level; behind.push({ name: i.name, img: i.img, level, cap: now[k], prev: prev[k] }); }
  }
  behind.sort((a, b) => b.prev - b.level - (a.prev - a.level));
  return { groups, done, total, behind, rushed: needed ? Math.ceil((missing / needed) * 100) : null };
}

/** The Builder Base's pictures sit in the same folder as bb-<name>.webp. */
const bbImg = (name: string) => '/clashofclans/coctools/units/bb-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.webp';
export function builderVillage(p: Any, caps: Any): { units: Unit[]; total: [number, number] } {
  const now = caps?.bh?.[p.builderHallLevel] || {};
  const own = [...(p.heroes || []), ...(p.troops || [])].filter((u: Any) => u.village === 'builderBase');
  const units = own.map((u: Any) => ({ name: u.name, img: bbImg(u.name), level: u.level, cap: now[u.name] || u.maxLevel, prev: 0 }));
  const total: [number, number] = [0, 0];
  for (const n in now) { total[0] += Math.min(own.find((u: Any) => u.name === n)?.level || 0, now[n]); total[1] += now[n]; }
  return { units, total };
}

/* ---- wars of a clan ------------------------------------------------------- */

export type Standing = { clan: Any; stars: number; dest: number; w: number; l: number; d: number };
/** Every clan's stars (+10 for each war won, once it has ended), then destruction: the game's own ranking rule. */
export function standings(clans: Any[], wars: (Any | null)[]): Standing[] {
  const t: Record<string, Standing> = Object.fromEntries(clans.map(c => [c.tag, { clan: c, stars: 0, dest: 0, w: 0, l: 0, d: 0 }]));
  for (const w of wars) {
    if (!w || (w.state !== 'inWar' && w.state !== 'warEnded')) continue;
    for (const [a, b] of [[w.clan, w.opponent], [w.opponent, w.clan]]) {
      const row = t[a.tag];
      if (!row) continue;
      row.stars += a.stars;
      row.dest += a.destructionPercentage * w.teamSize;
      if (w.state !== 'warEnded') continue;
      const r = outcome(a, b);
      row[r]++;
      if (r === 'w') row.stars += 10;
    }
  }
  return Object.values(t).sort((a, b) => b.stars - a.stars || b.dest - a.dest);
}

/** How many clans go up and down in each war league, from the wiki's medal table. Groups under 8 clans demote fewer, so
 * nobody is marked as going down there. */
export function cwlZones(league: string, n: number): { up: number; down: number } {
  const m = /^(\w+) League(?: (I{1,3}))?$/.exec(league || '');
  if (!m) return { up: 0, down: 0 };
  const tier = m[1], div = (m[2] || '').length; // III = 3 ... I = 1
  let up = 2, down = 2;
  if (tier === 'Bronze') { up = 3; down = div === 3 ? 0 : 1; }
  else if (tier === 'Silver' && div === 3) down = 1;
  else if ((tier === 'Master' && div === 1) || tier === 'Champion' || tier === 'Titan') up = 1;
  else if (tier === 'Legend') up = 0;
  return { up, down: n >= 8 ? down : 0 };
}

/** The day to open on: the one being fought, else the newest finished, else the first drawn. */
export function dayNow(days: (Any | null)[]) {
  const live = days.findIndex(w => w?.state === 'inWar'), over = days.findLastIndex(w => w?.state === 'warEnded');
  return live >= 0 ? live : over >= 0 ? over : Math.max(0, days.findIndex(w => w));
}

export type Event = { at: number; type: string; name: string; tag: string; from: Any; to: Any; th?: number };
export type Recorded = { at: number; league: boolean; war: Any };
/** A leave of someone who is in the clan now, with no join after it, was the tracker's slip: it isn't shown. */
export const realEvents = (events: Event[], members: Set<string>) =>
  events.filter(e => e.type !== 'leave' || !members.has(e.tag) || events.some(x => x.type === 'join' && x.tag === e.tag && x.at >= e.at));

export type Attacker = { tag: string; name: string; attacks: number; stars: number; triples: number; chances: number; pct: number };
/** Stars each member took in the recorded wars, the most first. */
export function topAttackers(wars: Recorded[], tag: string): Attacker[] {
  const by: Record<string, Attacker> = {};
  for (const { war } of wars) {
    if (war.state === 'preparation') continue;
    for (const m of sides(war, tag)[0].members || []) {
      const h = (by[m.tag] ||= { tag: m.tag, name: m.name, attacks: 0, stars: 0, triples: 0, chances: 0, pct: 0 });
      h.chances += war.attacksPerMember || 1;
      for (const a of m.attacks || []) { h.attacks++; h.stars += a.stars; h.pct += a.destructionPercentage; if (a.stars === 3) h.triples++; }
    }
  }
  return Object.values(by).filter(h => h.attacks).map(h => ({ ...h, pct: Math.round(h.pct / h.attacks) })).sort((a, b) => b.stars - a.stars || b.triples - a.triples);
}
