// Who beats whom and who plays well together, from app/data/ml-pairs.json (scripts/ml-meta.mjs), and the draft's advice.
import raw from '~/data/ml-pairs.json';
import { few, H, win, type Lane, type Rank } from './data';

type Pair = [hero: number, wins: number];
const VS = raw.vs as unknown as Pair[][], MATES = raw.mates as unknown as Pair[][];
/** Moonton's own words: how to beat the hero, whom it beats, whom it plays well with. */
export const tips = raw.tips as [weak: string, strong: string, assist: string][];

/** Heroes this one does well against, best first. The number is wins in every 100 more than usual. */
export const beats = (i: number) => VS[i].filter(x => x[1] > 0);
/** Heroes that do well against this one, worst first; the number is what they gain. */
export const losesTo = (i: number): Pair[] => VS[i].filter(x => x[1] < 0).map(([h, v]) => [h, -v] as Pair).reverse();
/** Heroes this one wins more with on its own team, best first. Two who only play the same lane can't share a team. */
export const goesWith = (i: number) => MATES[i].filter(([h, v]) => v > 0 && H[h].l.some(a => H[i].l.some(b => a !== b)));

const of = (list: Pair[], h: number) => list.find(x => x[0] === h)?.[1] ?? 0; // no number means nothing stands out
export const against = (a: number, b: number) => of(VS[a], b);
export const beside = (a: number, b: number) => of(MATES[a], b);

/** Slots by lane for your team, in any order for the enemy's. */
export interface Draft { ally: (number | null)[]; enemy: (number | null)[]; ban: number[] }
export const DRAFT_RANK: Rank = 'mythic'; // enough matches for steady numbers on nearly every hero
export interface Reason { h: number; v: number; foe: boolean }
const there = (l: (number | null)[]) => l.filter(i => i !== null);
export const taken = (d: Draft) => new Set([...there(d.ally), ...there(d.enemy), ...d.ban]);

/** The best free heroes for a lane: the hero's own win rate, plus what it gains against their picks and next to yours. */
export function suggest(d: Draft, lane: Lane, slot: number, n = 5) {
  const out = taken(d), foes = there(d.enemy), mates = there(d.ally.filter((_, k) => k !== slot));
  return H.flatMap((h, i) => {
    if (out.has(i) || !h.l.includes(lane) || few(i, DRAFT_RANK)) return [];
    const why: Reason[] = [...foes.map(f => ({ h: f, v: against(i, f), foe: true })), ...mates.map(m => ({ h: m, v: beside(i, m), foe: false }))].filter(x => x.v);
    return [{ i, score: win(i, DRAFT_RANK) + why.reduce((s, x) => s + x.v, 0), why: why.sort((a, b) => Math.abs(b.v) - Math.abs(a.v)) }];
  }).sort((a, b) => b.score - a.score).slice(0, n);
}
/** The pairs across the two teams that matter most, strongest first. */
export const clashes = (d: Draft, n = 4) => there(d.ally).flatMap(a => there(d.enemy).map(e => ({ a, e, v: against(a, e) }))).filter(x => x.v).sort((x, y) => Math.abs(y.v) - Math.abs(x.v)).slice(0, n);
