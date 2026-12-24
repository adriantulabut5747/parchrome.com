// Build-time only: the emblem sets Mythic players take on each hero, from the builds, so the page doesn't carry every build.
import builds from '~/data/ml-builds.json';
import { H, type Lane } from './data';
import { emblem, read, same, write, type Set4 } from './emblems';

type Row = [items: number[], emblem: number, talents: number[], spell: number, wins: number, picks: number];
/** A hero in one lane and the sets it is played with, most used first: the set, its best win rate, and how many use it. */
export type Taker = [hero: number, lane: Lane, sets: [set: Set4, wins: number, picks: number][]];

export function readTakers(): { takers: Taker[]; taken: string } {
  const all = builds.heroes as unknown as Record<Lane, Row[]>[];
  return { taken: builds.taken, takers: H.flatMap((h, i) => h.l.map((l): Taker => {
    const sets: Taker[2] = [];
    for (const [, e, t, , wins, picks] of all[i][l].filter(b => b[4] >= 40)) { // as on the hero's own page: fewer wins is a hero in the wrong lane
      const set = [e, ...t] as Set4, had = sets.find(s => same(s[0], set) === 4);
      if (!emblem(e) || !read(write(set))) throw new Error(`Mobile Legends: no emblem set ${set} (emblems.ts)`);
      if (had) { had[1] = Math.max(had[1], wins); had[2] = +(had[2] + picks).toFixed(1); } else sets.push([set, wins, picks]);
    }
    return [i, l, sets.sort((a, b) => b[2] - a[2])];
  })) };
}
