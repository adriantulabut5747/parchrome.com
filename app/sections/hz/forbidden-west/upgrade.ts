// The sums behind the Upgrade Planner: what each weapon and outfit asks for per level, and what a player's own list still needs.
// upgrades.json holds 160 pieces of gear and 137 parts, from two lists that agree on 641 of 688 levels; the rest was settled by the
// part's own page, and the six levels that couldn't be are marked with `ask` (tests/hz.test.mjs).
import data from './upgrades.json' with { type: 'json' };

export interface Part {
  n: string; /** off = gone when the machine dies, so shoot it off first; whole = only in the body while its sac is unbroken; body = in the body; any = not from one machine. */ how: 'off' | 'whole' | 'body' | 'any';
  /** The machine that has it. */ m?: string; /** Where on the machine. */ at?: string; /** Only the Apex version has it. */ apex?: 1; /** Chance in 100; with two, the second is the Apex version's. */ pct?: number[];
  /** Price, what it is paid in, and who sells it. A price of 0: the two sources differ. */ buy?: [number, 'shards' | 'blocks' | 'box', string];
}
/** One level: metal shards, then [number of the part, how many]. */
export type Up = [number, ...[number, number][]];
export interface Gear { n: string; t: string; r: 'Legendary' | 'Very Rare' | 'Rare' | 'Uncommon'; /** Only in Burning Shores. */ dlc?: 1; up: Up[]; /** The level the sources disagree on, and how. */ ask?: [number, string] }
export const PARTS = data.parts as unknown as Part[], GEAR = data.gear as unknown as Gear[];

export const idOf = (n: string) => n.toLowerCase().replace(/[’']/g, '').replace(/[^a-z]+/g, '-');
const BY = new Map(GEAR.map(g => [idOf(g.n), g]));
export const gearOf = (id: string) => BY.get(id);

export interface Plan { /** The level each picked piece has. */ at: Record<string, number>; /** Parts already in the pouch, by their number. */ have: Record<string, number>; /** Only the next level of each piece. */ next: boolean }
/** Shown until the first piece is picked. */
export const EXAMPLE: Plan = { at: { 'forgefall': 0, 'tenakth-vanquisher': 2 }, have: {}, next: false };
const whole = (v: unknown, max: number) => Math.min(max, Math.max(0, Math.floor(Number(v)) || 0));
/** What the device kept, with anything that isn't a real piece, level or part left out. */
export function planOf(raw: unknown): Plan {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Partial<Plan>, rows = (o: unknown) => (o && typeof o === 'object' ? Object.entries(o) : []);
  return {
    at: Object.fromEntries(rows(r.at).filter(([k]) => BY.has(k)).map(([k, v]) => [k, whole(v, BY.get(k)!.up.length)])),
    have: Object.fromEntries(rows(r.have).filter(([k]) => PARTS[+k]).map(([k, v]) => [k, whole(v, 99)])), next: r.next === true,
  };
}

export interface Use { gear: Gear; level: number; n: number }
/** Shards and parts the list still needs, and what each part is for. `have` isn't taken off here. */
export function needOf({ at, next }: Plan) {
  const parts = new Map<number, Use[]>(); let shards = 0;
  for (const [id, lv] of Object.entries(at)) {
    const gear = BY.get(id)!;
    gear.up.slice(lv, next ? lv + 1 : undefined).forEach(([s, ...need], i) => {
      shards += s;
      for (const [p, n] of need) parts.set(p, [...(parts.get(p) ?? []), { gear, level: lv + i + 1, n }]);
    });
  }
  return { shards, parts };
}
export const sum = (uses: readonly Use[] = []) => uses.reduce((a, u) => a + u.n, 0);
/** Everything in the game that uses a part. */
export const usesOf = (p: number): Use[] => GEAR.flatMap(gear => gear.up.flatMap(([, ...need], i) => need.filter(x => x[0] === p).map(x => ({ gear, level: i + 1, n: x[1] }))));

/** Sets a piece to a level. Going up spends the parts you had for it. */
export function raise(plan: Plan, id: string, to: number): Plan {
  const lv = plan.at[id] ?? 0, have = { ...plan.have };
  for (const [, ...need] of BY.get(id)!.up.slice(lv, Math.max(lv, to))) for (const [p, n] of need) if (have[p]) have[p] = Math.max(0, have[p] - n);
  return { ...plan, at: { ...plan.at, [id]: to }, have };
}

export const SELLERS: Record<string, string> = { Larend: 'West of Barren Light, in No Man’s Land', 'Handa or Runda': 'Handa in the Greenswell, Runda in the Stillsands', Handa: 'In the Greenswell', Danur: 'In the Raintrace' };
/** How to get a part, in one or two short sentences. */
export function howTo(p: Part): string {
  const [std, apex] = p.pct ?? [], odds = std ? `${std} in 100 bodies have it${apex ? `, ${apex} in 100 on an Apex` : ''}.` : 'Every body has it.';
  const get = p.how === 'off' ? `Shoot off the ${p.at!.toLowerCase()} before the kill${std ? `. ${std} in 100 hold it` : p.at!.endsWith('s') ? ', or they are gone' : ', or it is gone'}.`
    : p.how === 'whole' ? `Don’t break the ${p.at!.toLowerCase()}, then loot the body.`
    : p.apex ? `Only an Apex ${p.m} has it${std ? `, ${std} in 100` : ''}.` : odds;
  const [price, coin, who] = p.buy ?? [];
  return get + (coin === 'blocks' ? ` Or trade ${price} Processed Metal Block${price === 1 ? '' : 's'} with ${who}.` : coin === 'box' ? ' Untalla swaps one for a Black Box.' : '');
}
export const COMMON: Record<string, string> = {
  'Braided Wire': 'Any machine.', 'Sturdy Hardplate': 'Any machine.', 'Small Machine Core': 'Small machines, like Burrowers and Scroungers. Or 75 shards from a salvager.',
  'Medium Machine Core': 'Middle-sized machines. Best odds on Scorchers and Waterwings. Or 225 shards from a salvager.', 'Large Machine Core': 'The big ones, like Thunderjaws, 70 in 100 bodies. Or 375 shards from a salvager.',
  'Luminous Brainstem': 'Every big Apex machine has one. Without Apex it is 28 in 100 bodies.', Brimshine: 'Lies around in the Burning Shores only.',
  ...Object.fromEntries(['Sliver', 'Fragment', 'Chunk', 'Cluster', 'Slab'].map(x => ['Greenshine ' + x, 'Green crystals on land and under water. None in the Burning Shores.'])),
};
