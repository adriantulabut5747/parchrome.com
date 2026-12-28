// The hideout: what each building costs, what it gives, and the order guides agree on. Prices by Game8 and Gamer Guides (update 1.1.11).
export type Cost = { crops: number; wood: number; minerals: number; mon: number };
export interface Room { id: string; name: string; what: string; /** Its level when you get the hideout. */ from: 0 | 1; up: readonly (Cost & { gives: string })[]; where?: string }
const c = (crops: number, wood: number, minerals: number, gives: string, mon = 0) => ({ crops, wood, minerals, mon, gives });
export const ROOMS: readonly Room[] = [
  { id: 'stables', name: 'Stables', what: 'Scouts bring in what you find', from: 1, up: [c(70, 50, 20, 'One scout can carry each stockpile you mark'), c(350, 260, 90, '20% more from everything your scouts bring in')] },
  { id: 'kakurega', name: 'Kakurega Room', what: 'Safehouses and contracts', from: 0, up: [c(60, 30, 5, 'One more scout, travel to safehouses, and contracts'), c(580, 440, 150, 'Rumors, and scouts can clear your Wanted level'), c(930, 700, 230, 'More safehouses, all of them 30% cheaper')] },
  { id: 'study', name: 'Study', what: 'Scouts search for targets', from: 0, up: [c(60, 40, 10, 'One more scout'), c(350, 260, 90, 'One more scout, and they search a 25% smaller area'), c(810, 610, 200, 'One more scout, and a 60% smaller area')] },
  { id: 'forge', name: 'Forge', what: 'Better gear and engravings', from: 0, up: [c(40, 30, 10, 'Gear up to level 20'), c(350, 260, 90, 'Gear up to level 40, and engravings'), c(700, 520, 170, 'Gear up to level 60, and legendary engravings')] },
  { id: 'dojo', name: 'Dojo', what: 'Allies who fight with you', from: 0, up: [c(350, 260, 90, 'Allies reach the second rank'), c(470, 350, 120, 'Take two allies with you'), c(700, 520, 170, 'Allies reach the best rank')] },
  { id: 'tera', name: 'Tera', what: 'The temple', from: 0, up: [c(740, 550, 180, '10% more XP from everything', 1930)], where: 'You can build it once you have Yasuke.' },
  { id: 'jinja', name: 'Jinja', what: 'The shrine', from: 0, up: [c(690, 510, 170, 'Shrine blessings are 20% stronger for 15 minutes', 1800)] },
  { id: 'nando', name: 'Nando', what: 'The storage room', from: 0, up: [c(440, 330, 110, 'New scouts cost 140 mon and not 200', 1160)] },
  { id: 'zashiki', name: 'Zashiki', what: 'The guest room', from: 0, up: [c(370, 280, 90, '20% more health from rations', 960)], where: 'The plan comes from Merchant Tamao in Kyoto, one of the Iron Hand Guild.' },
  { id: 'tea', name: 'Tea Room', what: 'Tea with Rikyu', from: 0, up: [c(640, 480, 160, '20% more health from rations', 1670)], where: 'The plan comes from the quest Tea Bowls for Rikyu.' },
  { id: 'gallery', name: 'Gallery', what: 'Your gear on show', from: 0, up: [c(490, 370, 120, 'Save sets of gear and change between them', 1280)] },
  { id: 'small', name: 'Small room', what: 'Empty, to decorate', from: 0, up: [c(610, 460, 150, 'A room to fill as you like', 1610)] },
  { id: 'mid', name: 'Medium room', what: 'Empty, to decorate', from: 0, up: [c(740, 550, 180, 'A room to fill as you like', 1930)] },
  { id: 'large', name: 'Large room', what: 'Empty, to decorate', from: 0, up: [c(980, 740, 250, 'A room to fill as you like', 2570)] },
];
/** Room and level, best first. The empty rooms do nothing, so they come last. */
export const ORDER: readonly (readonly [room: string, level: number])[] = [
  ['kakurega', 1], ['study', 1], ['forge', 1], ['stables', 2], ['forge', 2], ['study', 2], ['tera', 1], ['stables', 3], ['zashiki', 1], ['tea', 1], ['dojo', 1], ['kakurega', 2], ['nando', 1], ['study', 3], ['dojo', 2],
  ['forge', 3], ['jinja', 1], ['kakurega', 3], ['dojo', 3], ['gallery', 1], ['small', 1], ['mid', 1], ['large', 1],
];
export const GOODS = [['crops', 'Crops'], ['wood', 'Wood'], ['minerals', 'Minerals'], ['mon', 'Mon']] as const;
export const MAX = (r: Room) => r.from + r.up.length;
export const levelsOf = (raw: string) => { const p = raw.split('.'); return ROOMS.map((r, i) => Math.min(MAX(r), Math.max(r.from, Number(p[i]) || 0))); };
export const left = (lv: readonly number[]): Cost => {
  const sum = { crops: 0, wood: 0, minerals: 0, mon: 0 };
  ROOMS.forEach((r, i) => r.up.slice(lv[i] - r.from).forEach(u => GOODS.forEach(([k]) => { sum[k] += u[k]; })));
  return sum;
};
/** The next things to build, in ORDER. */
export const next = (lv: readonly number[], n = 4) => ORDER.map(([id, to]) => ({ i: ROOMS.findIndex(r => r.id === id), to })).filter(({ i, to }) => lv[i] < to).slice(0, n).map(({ i, to }) => ({ room: ROOMS[i], to, up: ROOMS[i].up[to - 1 - ROOMS[i].from] }));
