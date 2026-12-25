// What a save has done: turns one character into the ids the map, the quests and the lists tick.
// data/saveids.json is written by our build script: `f` is where each id's flag stands in the save, `i` which item gives which id, `s` the pieces of every armor set.
import { CUPS } from './cups';
import { GEAR } from './gear';
import { mustIds, QUESTS } from './questList';
import type { Character } from './save';

export interface SaveIds { f: Record<string, number | number[]>; i: Record<string, string | string[]>; s: Record<string, number[][]> }
const many = <T,>(v: T | T[]) => (Array.isArray(v) ? v : [v]);
/** The game writes a weapon's kind and level into its number, and a spirit's level too. Off with both. */
export const plainItem = (key: string) => {
  const n = +key.slice(1);
  if (key[0] === 'w') return 'w' + Math.floor(n / 10000) * 10000;
  if (key[0] === 'g' && ((n >= 200000 && n < 300000) || (n >= 2200000 && n < 2300000))) return 'g' + Math.floor(n / 1000) * 1000;
  return key;
};
const SOMBER = new Set(GEAR.filter(g => g.kind === 'weapon' && g.u === 2).map(g => g.id));
/** The journey this character is on: 1 is the first. */
export const journey = (c: Character, ids: SaveIds) => { for (let n = 9; n > 1; n--) { const f = ids.f['journey-' + n]; if (f !== undefined && many(f).some(c.flag)) return n; } return 1; };

/** The last steps the save says nothing about. Ticked by hand, they stay ticked. */
export const UNREAD = ['q-boc-7'];
export function doneIn(c: Character, ids: SaveIds): Set<string> {
  const done = new Set<string>();
  for (const id in ids.f) if (!id.startsWith('journey-') && many(ids.f[id]).some(c.flag)) done.add(id);
  for (const key of c.items) for (const id of many(ids.i[plainItem(key)] ?? [])) done.add(id);
  for (const id in ids.s) if (ids.s[id].every(piece => piece.some(n => c.items.has('p' + n)))) done.add(id); // an altered piece counts too
  if (bestLevel(c, ids) === 25) done.add('xarm');
  // A quest's later step proves the ones before it.
  for (const q of QUESTS) {
    const must = mustIds(q), last = must.reduce((n, id, i) => (done.has(id) ? i : n), -1);
    must.slice(0, last + 1).forEach(id => done.add(id));
  }
  for (const x of CUPS) if (x.of && x.of.filter(id => done.has(id)).length >= (x.any ?? x.of.length)) done.add(x.id);
  if (CUPS.every(x => x.id === 'xall' || done.has(x.id))) done.add('xall');
  return done;
}
/** The best weapon's level, counted to 25: a somber weapon at +10 is as far as a normal one at +25. */
export function bestLevel(c: Character, ids: SaveIds) {
  let best = 0;
  for (const key of c.items) if (key[0] === 'w') {
    const hits = ids.i[plainItem(key)], up = +key.slice(1) % 100;
    if (hits) best = Math.max(best, many(hits).some(id => SOMBER.has(id)) ? up * 2.5 : up);
  }
  return Math.min(25, Math.floor(best));
}
