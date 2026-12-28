// The Jackdaw's upgrades in Resynced: what each level costs, and the twelve ultimate plans. The prices add up to the totals three
// guides give for the whole ship (tests/ac-games.test.mjs).
export interface Level { /** The harbormaster level it asks for. */ harbor: number; reales: number; metal: number; wood: number; cloth: number; /** The id of its ultimate plan. */ plan?: string }
export interface Part { id: string; name: string; group: string; /** The level the ship comes with: 1, or 0 for a part you have to buy. */ from: 0 | 1; up: Level[]; /** Worth having at its top before the legendary ships. */ need?: true }
const l = (harbor: number, reales: number, metal = 0, wood = 0, cloth = 0, plan?: string): Level => ({ harbor, reales, metal, wood, cloth, plan });
export const HARBOR = [500, 2500, 5000];
/** In the order worth buying: staying afloat first, then the guns that win fights. */
export const PARTS: readonly Part[] = [
  { id: 'hull', name: 'Armored hull', group: 'Ship', from: 1, need: true, up: [l(0, 1000), l(1, 4000, 100, 200), l(2, 15000, 200, 500), l(3, 30000, 400, 750, 0, 'hull')] },
  { id: 'cannons', name: 'Broadside cannons', group: 'Ship', from: 1, need: true, up: [l(0, 0, 70), l(1, 2000, 150), l(2, 4000, 150), l(2, 800, 350), l(3, 12000, 500), l(3, 20000, 650, 0, 0, 'cannons')] },
  { id: 'mortar', name: 'Mortar', group: 'Weapons', from: 0, need: true, up: [l(0, 800), l(1, 3500, 200), l(2, 8000, 300), l(3, 25000, 650, 0, 0, 'mortar')] },
  { id: 'round', name: 'Round and heated shot', group: 'Weapons', from: 1, need: true, up: [l(1, 900), l(2, 4000), l(3, 12000), l(3, 35000, 0, 0, 0, 'round')] },
  { id: 'barrels', name: 'Barrel launcher', group: 'Weapons', from: 1, need: true, up: [l(2, 3000), l(3, 8000, 0, 0, 0, 'barrels')] },
  { id: 'barrel-store', name: 'Barrel storage', group: 'Storage', from: 1, need: true, up: [l(1, 500), l(2, 1500), l(3, 400, 0, 0, 0, 'barrel-store')] },
  { id: 'heavy', name: 'Heavy shot', group: 'Weapons', from: 0, up: [l(0, 900), l(2, 6000), l(3, 25000, 0, 0, 0, 'heavy')] },
  { id: 'swivel', name: 'Swivel guns', group: 'Weapons', from: 1, up: [l(1, 700, 25), l(2, 5000, 200), l(3, 15000, 400, 0, 0, 'swivel')] },
  { id: 'chasers', name: 'Bow chasers', group: 'Weapons', from: 1, up: [l(2, 2500), l(3, 6000)] },
  { id: 'ram', name: 'Ram', group: 'Ship', from: 0, up: [l(1, 500, 0, 25), l(1, 2000, 0, 75), l(2, 5000, 150, 250), l(3, 15000, 200, 600, 0, 'ram')] },
  { id: 'front', name: 'Front cannons', group: 'Ship', from: 1, up: [l(2, 300, 60, 100)] },
  { id: 'mortar-store', name: 'Mortar storage', group: 'Storage', from: 1, up: [l(1, 800), l(2, 2000), l(3, 5000, 0, 0, 0, 'mortar-store')] },
  { id: 'heavy-store', name: 'Heavy shot storage', group: 'Storage', from: 1, up: [l(1, 500), l(2, 1500), l(3, 4000, 0, 0, 0, 'heavy-store')] },
  { id: 'crew', name: 'Crew quarters', group: 'Ship', from: 1, up: [l(2, 800, 0, 0, 100), l(3, 3500, 0, 0, 450)] },
  { id: 'bell', name: 'Diving bell', group: 'Ship', from: 0, up: [l(0, 5000)] },
  { id: 'rowboat', name: 'Rowboat armor', group: 'Harpooning', from: 1, up: [l(2, 600, 0, 50), l(3, 1800, 0, 200)] },
  { id: 'harpoon', name: 'Harpoon', group: 'Harpooning', from: 1, up: [l(2, 1000), l(3, 4000, 0, 0, 0, 'harpoon')] },
  { id: 'harpoon-store', name: 'Harpoon storage', group: 'Harpooning', from: 1, up: [l(2, 500), l(3, 1500)] },
];
export interface Plan { id: string; name: string; kind: 'Shipwreck' | 'Treasure map'; where: string; at: number; what: string; map?: string }
export const PLANS: readonly Plan[] = [
  { id: 'hull', name: 'Hull armor', kind: 'Shipwreck', where: 'San Ignacio Wreck', at: 115, what: 'In one of the chests on the wreck, at 348, 745 in Dry Tortuga.' },
  { id: 'mortar', name: 'Mortars', kind: 'Shipwreck', where: 'Atocha Wreck', at: 190, what: 'In one of the chests on the wreck, at 600, 636 between Dry Tortuga and Eleuthera.' },
  { id: 'cannons', name: 'Broadside cannons', kind: 'Shipwreck', where: 'The Blue Hole', at: 545, what: 'In one of the chests, at 440, 145 in the south.' },
  { id: 'round', name: 'Round shot strength', kind: 'Shipwreck', where: 'Kabah Ruins', at: 640, what: 'In one of the chests in the sunken ruins, at 738, 120.' },
  { id: 'swivel', name: 'Swivel guns', kind: 'Shipwreck', where: 'Devil’s Eye Caverns', at: 470, what: 'In one of the chests in the caves, at 456, 332.' },
  { id: 'ram', name: 'Ram', kind: 'Shipwreck', where: 'La Concepción Wreck', at: 435, what: 'In one of the chests on the wreck, at 150, 271 in the west.' },
  { id: 'barrels', name: 'Fire barrel strength', kind: 'Treasure map', where: 'San Juan', at: 685, what: 'Take the map from the skeleton on the rock in Santanillas. In the San Juan cave, dig right beside the wooden ramp, before the second guard.', map: 'San Juan' },
  { id: 'barrel-store', name: 'Fire barrel storage', kind: 'Treasure map', where: 'Tulum', at: 750, what: 'The map lies in Petite Caverne. Dig on the south side of the watchtower in south-east Tulum.', map: 'Tulum' },
  { id: 'heavy', name: 'Heavy shot strength', kind: 'Treasure map', where: 'Misteriosa', at: 312, what: 'The map is in the cave of Ambergris Key. Dig on top of the ruins of Misteriosa, in front of the snake’s head.', map: 'Misteriosa' },
  { id: 'heavy-store', name: 'Heavy shot storage', kind: 'Treasure map', where: 'Petite Caverne', at: 385, what: 'The map lies on Cayman Sound. Dig behind the rocks beside the waterfall in Petite Caverne.', map: 'Petite Caverne' },
  { id: 'mortar-store', name: 'Mortar storage', kind: 'Treasure map', where: 'Matanzas', at: 215, what: 'The map lies on the shore of Tortuga. Dig behind the waterfall in the south-east of Matanzas.', map: 'Matanzas' },
  { id: 'harpoon', name: 'Harpoon strength', kind: 'Treasure map', where: 'Andreas Island', at: 570, what: 'The map is in a small cave on Mariguana Island. Dig beside the palms on the islet south of Andreas Island.', map: 'Andreas Island' },
];
export const MAX = (p: Part) => p.from + p.up.length;
/** The levels kept on the device ("1.1.0…"), each inside its part's range. */
export const levelsOf = (raw: string) => { const v = raw.split('.'); return PARTS.map((p, i) => Math.min(MAX(p), Math.max(p.from, Math.floor(+v[i]) || p.from))); };
export const harborOf = (raw: string) => Math.min(3, Math.max(0, Math.floor(+raw) || 0));
export function need(levels: readonly number[], harbor: number) {
  const sum = { reales: HARBOR.slice(harbor).reduce((a, b) => a + b, 0), metal: 0, wood: 0, cloth: 0, plans: 0 };
  PARTS.forEach((p, i) => p.up.slice(levels[i] - p.from).forEach(u => { sum.reales += u.reales; sum.metal += u.metal; sum.wood += u.wood; sum.cloth += u.cloth; if (u.plan) sum.plans++; }));
  return sum;
}
/** The next things worth buying: the harbormaster when he holds the good parts back, then the next level of the best parts. */
export function nextBuys(levels: readonly number[], harbor: number, have: (plan: string) => boolean) {
  const open: { part: Part; to: number; up: Level }[] = [], held: typeof open = [];
  PARTS.forEach((part, i) => { const up = part.up[levels[i] - part.from]; if (up) (up.harbor > harbor || (up.plan && !have(up.plan)) ? held : open).push({ part, to: levels[i] + 1, up }); });
  return { buy: open.slice(0, 3), harbor: harbor < 3 && held.some(x => x.up.harbor > harbor) && !open.some(x => x.part.need) ? HARBOR[harbor] : undefined, plan: held.find(x => x.up.harbor <= harbor && x.up.plan)?.up.plan };
}
