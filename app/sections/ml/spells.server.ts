// Build-time only: which spell Mythic players take on each hero, from the builds, so the page doesn't carry every build.
import builds from '~/data/ml-builds.json';
import { H, type Lane } from './data';
import { SPELLS } from './spells';

type Row = [items: number[], emblem: number, talents: number[], spell: number, wins: number, picks: number];
/** A hero in one lane, and every spell of its builds, most used first: which of SPELLS, its best win rate, and how many use it. */
export type Taker = [hero: number, lane: Lane, spells: [spell: number, wins: number, picks: number][]];

export function readTakers(): { takers: Taker[]; taken: string } {
  const all = builds.heroes as unknown as Record<Lane, Row[]>[];
  return { taken: builds.taken, takers: H.flatMap((h, i) => h.l.map((l): Taker => {
    const by = new Map<number, [number, number, number]>();
    for (const [, , , id, wins, picks] of all[i][l].filter(b => b[4] >= 40)) { // as on the hero's own page: fewer wins is a hero in the wrong lane
      const s = SPELLS.findIndex(x => x.id === id), had = by.get(s); if (s < 0) throw new Error(`Mobile Legends: no spell ${id}`);
      by.set(s, had ? [s, Math.max(had[1], wins), +(had[2] + picks).toFixed(1)] : [s, wins, picks]);
    }
    return [i, l, [...by.values()].sort((a, b) => b[2] - a[2])];
  })) };
}
