// What each level costs. Levels up to the top were checked in two places; New Game+ levels, hides and the trapper's prices are from the fan wiki.
export const NAME = { supplies: 'Supplies', iron: 'Iron', steel: 'Steel', gold: 'Gold', bamboo: 'Bamboo', yew: 'Yew', wax: 'Wax', linen: 'Linen', leather: 'Leather', silk: 'Silk' };
type Mat = keyof typeof NAME;
type Cost = Partial<Record<Mat, number>>;
export type Lv = readonly [level: string, cost: Cost];
export interface Gear { id: string; name: string; pic: string; alt: string; does: string; who: string; at: string; lv: readonly Lv[]; plus: Lv }

const SMITH = 'Komatsu Forge, Golden Temple, Akashima, Yarikawa Stronghold, Umugi Cove, Jogaku Temple.', BOWYER = 'Azamo Bay, Golden Temple, Hiyoshi Springs, Akashima, Jogaku Temple.';
export const COSTS: readonly Gear[] = [
  { id: 'katana', name: 'Katana', pic: 'up-katana', alt: 'Jin raises his katana against a ronin', does: 'More damage with every level. Put your steel and gold here: nothing else needs them.', who: 'Swordsmith', at: SMITH,
    lv: [['II', { supplies: 150, iron: 10 }], ['III', { supplies: 300, iron: 25, steel: 5 }], ['IV', { supplies: 450, iron: 40, steel: 10, gold: 1 }], ['V', { supplies: 600, iron: 65, steel: 20, gold: 2 }], ['VI', { supplies: 750, iron: 80, steel: 40, gold: 4 }], ['VII', { supplies: 1000, iron: 100, steel: 80, gold: 6 }]],
    plus: ['VIII, New Game+', { supplies: 1200, iron: 120, steel: 90, gold: 8 }] },
  { id: 'tanto', name: 'Tanto', pic: 'up-tanto', alt: 'Jin crouches beside a guard he killed at night', does: 'The short blade you assassinate with. Each level makes it faster and quieter. Cheap, so do it early.', who: 'Swordsmith', at: SMITH,
    lv: [['II', { supplies: 150, iron: 30 }], ['III', { supplies: 300, iron: 70 }]], plus: ['New Game+: nothing more', {}] },
  { id: 'half-bow', name: 'Half bow', pic: 'up-bowyer', alt: 'The bowyer at the Golden Temple with the half bow', does: 'You draw and load much faster, and hit a bit harder.', who: 'Bowyer', at: BOWYER,
    lv: [['II', { supplies: 150, bamboo: 25 }], ['III', { supplies: 300, bamboo: 50, yew: 15 }], ['IV', { supplies: 450, bamboo: 100, yew: 30, wax: 2 }], ['V', { supplies: 600, bamboo: 150, yew: 75, wax: 4 }]],
    plus: ['VI, New Game+', { supplies: 850, bamboo: 200, yew: 100, wax: 5 }] },
  { id: 'longbow', name: 'Longbow', pic: 'heavy-arrow', alt: 'The Longbow with heavy arrows', does: 'Much more damage, range and zoom. You get the bow from the Mythic Tale The Curse of Uchitsune.', who: 'Bowyer', at: BOWYER,
    lv: [['II', { supplies: 200, bamboo: 50 }], ['III', { supplies: 400, bamboo: 100, yew: 20 }], ['IV', { supplies: 600, bamboo: 150, yew: 40, wax: 2 }], ['V', { supplies: 800, bamboo: 200, yew: 60, wax: 4 }]],
    plus: ['VI, New Game+', { supplies: 1000, bamboo: 250, yew: 80, wax: 6 }] },
  { id: 'armor', name: 'Any armor', pic: 'up-armor', alt: 'The last level of the Traveler’s Attire in the game: 750 supplies, 30 linen, 20 leather, 6 silk', does: 'Every set with four levels costs the same. Silk is rare, so finish one set before you start the next. In New Game+ a few sets cost a little more or less.', who: 'Armorer', at: 'Komatsu Forge, Azamo Bay, Golden Temple, Akashima, Yarikawa Stronghold, Jogaku Temple.',
    lv: [['II', { supplies: 250, linen: 10 }], ['III', { supplies: 500, linen: 20, leather: 10 }], ['IV', { supplies: 750, linen: 30, leather: 20, silk: 6 }]], plus: ['V, New Game+', { supplies: 1000, linen: 40, leather: 30, silk: 8 }] },
];
export const sum = (lv: readonly Lv[]) => lv.reduce<Cost>((t, [, c]) => { for (const k in c) t[k as Mat] = (t[k as Mat] ?? 0) + c[k as Mat]!; return t; }, {});

export const HIDES: readonly (readonly [what: string, two: number, three: number, plus: number])[] = [
  ['Arrows', 12, 16, 20], ['Flaming arrows', 6, 8, 10], ['Heavy arrows', 6, 8, 10], ['Explosive arrows', 4, 6, 8], ['Kunai', 4, 5, 6], ['Smoke bombs', 2, 3, 4], ['Sticky bombs', 3, 4, 5], ['Black powder bombs', 3, 4, 5], ['Blowgun darts', 3, 4, 5], ['Sword oil', 3, 4, 5], ['Wind chimes', 6, 8, 10], ['Firecrackers', 3, 4, 5],
];
/** Supplies for one: what the trapper asks and what he pays. */
export const MARKET: readonly (readonly [what: string, buy: number | null, sell: number | null])[] = [
  ['Bamboo', 5, 1], ['Yew wood', 25, 5], ['Wax wood', 300, null], ['Iron', 30, 15], ['Steel', 75, null], ['Gold', 300, null], ['Linen', 30, 15], ['Leather', 75, null], ['Silk', 300, null], ['Predator hide', null, 10],
];
