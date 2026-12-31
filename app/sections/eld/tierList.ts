// The twenty big bosses from hardest to easiest: our own order, the level each one suits (areaList.ts), how many players on Steam beat it (cups.ts), and the visitors' answers once there are enough.
import { LANDS, SHADOW } from './areaList';
import { BOSSES } from './bossList';
import { CUPS } from './cups';
import { FIGHTS } from './guides/list';

export const TIERS = ['S', 'A', 'B', 'C', 'D'] as const;
export type Tier = (typeof TIERS)[number];
export const SAY: Record<Tier, string> = { S: 'Hardest', A: 'Very hard', B: 'Hard', C: 'Medium', D: 'Easier' };
export const TRIES = ['1', '2 to 5', '6 to 15', '16 to 40', 'More'] as const;
/** So many answers before the visitors' word counts. */
export const ENOUGH = 20;

/** Ours, hardest first, with the area whose level fits. */
const OURS: Record<Tier, readonly (readonly [slug: string, area: string])[]> = {
  S: [['malenia', 'haligtree'], ['last-dlc-boss', 'enir']],
  A: [['bayle', 'jagged'], ['messmer', 'keep'], ['gaius', 'scaduview'], ['maliketh', 'farum'], ['elden-beast', 'ashen']],
  B: [['rellana', 'ensis'], ['mohg', 'mohgwyn'], ['placidusax', 'farum'], ['hoarah-loux', 'ashen'], ['godskin-duo', 'farum'], ['radahn', 'caelid']],
  C: [['dancing-lion', 'belurat'], ['margit', 'stormhill'], ['fire-giant', 'mountaintops'], ['morgott', 'leyndell']],
  D: [['rykard', 'gelmir'], ['godrick', 'stormveil'], ['rennala', 'academy']],
};
export interface Big { slug: string; pin: string; n: string; veil?: string; k: string; area: string; dlc: boolean; lo: number; hi: number; /** The weapon to come with. */ up?: string; /** Players on Steam who beat it, in percent. Steam doesn't count the expansion or the last boss. */ pct?: number; ours: Tier; /** In our order. */ place: number }
/** "120 to 150" or "15 or more". */
const span = (s: string, top: number): [number, number] => { const [a, b] = s.match(/\d+/g)!.map(Number); return [a, b ?? top]; };
export const BIG: Big[] = TIERS.flatMap(t => OURS[t].map(([slug, id]) => {
  const [, pin, n] = FIGHTS.find(f => f[0] === slug)!, b = BOSSES.find(x => x.id === pin)!, a = [...LANDS, ...SHADOW].find(x => x.id === id)!, dlc = !a.lv, [lo, hi] = span(a.lv ?? a.bless!, 20);
  return { slug, pin, n, veil: b.veil, k: b.k, area: a.n, dlc, lo, hi, up: a.up, pct: CUPS.find(c => c.id === 'x' + pin)?.pct, ours: t };
})).map((b, place) => ({ ...b, place }));
export const big = (slug: string) => BIG.find(b => b.slug === slug)!;
/** Those Steam counts, most beaten first. */
export const ROAD = BIG.filter(b => b.pct).sort((a, b) => b.pct! - a.pct!);

/** How often each was fought by March 2023, in millions (Bandai Namco). */
export const FOUGHT = [['malenia', 329], ['margit', 281], ['', 277], ['elden-beast', 148], ['radahn', 139]] as const;
/** The runners' own videos, with the times in their titles. Speedrun.com's lists may not be copied. */
export const RUNS = [
  { id: 'e-3AMKuHX94', time: '3:42', title: 'The whole game, any trick allowed', by: 'Wormdog' }, { id: 'MIE7-UMH7X4', time: '51:49', title: 'The whole game, no glitches', by: 'N1ghtglow_' },
  { id: 'Jtltzl1sAck', time: '1:03:51', title: 'At level 1, no glitches', by: 'NuclearPastaTom' }, { id: 'UGPxykHvGOE', time: '1:17:47', title: 'All remembrances, with the runner talking', by: 'catalystz' },
] as const;

/** Are you strong enough? `v` is your level, or your blessing in the expansion. */
export function ready(b: Big, v: number): readonly [say: string, why: string] {
  const suits = `This fight suits ${b.dlc ? 'Scadutree blessing' : 'level'} ${b.lo} to ${b.hi}`, more = b.up ? ` with a weapon at ${b.up}` : '', short = b.lo - v;
  return short > 0 ? ['Get stronger first', `You are ${short} ${b.dlc ? 'blessing' : 'level'}${short > 1 ? 's' : ''} short. ${suits}${more}.`]
    : v > b.hi ? ['You are strong enough', `${suits}, and you are above it.`] : ['You are ready', `${suits}${more}.`];
}

/** What visitors said about one boss: how many put it in each tier, came at each level (ten by ten, or each blessing) and needed how many tries. */
export interface Said { t: number[]; lv: Record<string, number>; n: number[] }
export interface Votes { b: Record<string, Said>; fav: Record<string, number> }
export const sum = (l: readonly number[]) => l.reduce((a, b) => a + b, 0);
/** 4 is S and 0 is D. Nothing while there are too few votes. */
export const score = (s?: Said) => { const n = sum(s?.t ?? []); return n < ENOUGH ? undefined : s!.t.reduce((a, x, i) => a + x * (4 - i), 0) / n; };
export const tierOf = (b: Big, v?: Votes | null): Tier => { const s = score(v?.b[b.slug]); return s === undefined ? b.ours : TIERS[4 - Math.round(s)]; };
/** A tier's bosses, hardest first: by votes where there are enough, by our order for the rest. */
export const inTier = (t: Tier, v?: Votes | null) => { const at = (b: Big) => score(v?.b[b.slug]) ?? 4 - TIERS.indexOf(b.ours); return BIG.filter(b => tierOf(b, v) === t).sort((a, b) => at(b) - at(a) || a.place - b.place); };
/** Half of them won within this many tries. */
export const half = (n: readonly number[]) => { let left = sum(n) / 2; return TRIES[n.findIndex(x => (left -= x) <= 0)]; };
