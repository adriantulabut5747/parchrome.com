// Snake Eater Delta: what each of the 48 foods does. Where it is comes from the map (map-delta.json).
// STAMINA: GameRevolution's and Samurai Gamers' Snake Eater food lists. Poison, sleep, battery and cures: the Metal Gear Wiki, GameRevolution and Gamer Guides.
import PINS from './map-delta.json';

export type Sort = 'snake' | 'animal' | 'bird' | 'water' | 'plant' | 'pack';
/** How much STAMINA: 1 a little, 2 some, 3 a lot, 4 nearly all of it, 5 all of it. 0 = it makes you ill. */
export interface Food { id: string; name: string; sort: Sort; fill: 0 | 1 | 2 | 3 | 4 | 5; note?: string; area: string; how: string; only?: string; /** Another place, when the photo is from the first one. */ also?: string; steps?: string[] }
type Raw = [id: string, sort: Sort, fill: Food['fill'], note?: string];
const RAW: Raw[] = [
  ['tree-frog', 'water', 1], ['inkcap', 'plant', 1, 'Tastes bad.'], ['oyster', 'plant', 1, 'Tastes bad.'], ['python', 'snake', 4], ['anaconda', 'snake', 4],
  ['mango', 'plant', 3, 'Tasty. Its seeds become Digestive Medicine.'], ['gavial', 'water', 2], ['hornets', 'pack', 4, 'Tasty, and the honey becomes Ointment for burns.'], ['golova', 'plant', 4], ['thrush', 'bird', 2],
  ['yabloko', 'plant', 1, 'Tastes bad.'], ['magpie', 'bird', 1], ['rat', 'animal', 2], ['squirrel', 'animal', 2], ['green-python', 'snake', 2], ['cobra', 'snake', 3], ['markhor', 'animal', 3], ['rabbit', 'animal', 2],
  ['coral', 'snake', 3], ['milk', 'snake', 1], ['otton', 'water', 2], ['dart-frog', 'water', 0, 'Poison: your stomach cramps.'], ['arowana', 'water', 3, 'Tasty.'], ['ration', 'pack', 2, 'Tastes awful, but never goes bad.'],
  ['calorie', 'pack', 4, 'Tastes great and never goes bad.'], ['crab', 'water', 3], ['tw-cobra', 'snake', 2], ['glowcap', 'plant', 1, 'Recharges your battery.'], ['bat', 'animal', 1], ['maroon', 'water', 3, 'Quite tasty.'],
  ['trevally', 'water', 1, 'Guides disagree: some say it upsets your stomach.'], ['tarantula', 'animal', 1], ['noodles', 'pack', 4, 'Tastes great and never goes bad.'], ['fly-agaric', 'plant', 0, 'Poison: your stomach cramps.'], ['avadavat', 'bird', 1],
  ['tsuchinoko', 'snake', 4, 'Don’t eat it if you want the Infinity face paint.'], ['spatsa', 'plant', 1, 'Puts you to sleep.'], ['melon', 'plant', 3, 'Quite tasty.'], ['baikal', 'plant', 1, 'Cures food poisoning.'], ['ural', 'plant', 0, 'Poison: your stomach cramps.'],
  ['parrot', 'bird', 1], ['thai', 'snake', 2], ['vulture', 'bird', 4], ['scorpion', 'animal', 0, 'Poison: your stomach cramps.'], ['pain-nest', 'pack', 5, 'Never goes bad.'],
  ['snakes', 'snake', 5], ['solid', 'snake', 5], ['solidus', 'snake', 5],
];
/** Where the photo was taken, when that is another area than the pin's: Gameranx. */
const SPOT: Record<string, [area: string, how: string, also?: string]> = {
  magpie: ['Dremuchij South', 'In the tall grass on top of the hill, on the east side.', 'Dremuchij North, in the big grass below the north exit'],
  thai: ['Chyornaya Peschera Cave Entrance', 'It crawls around the second open spot of the path.', 'Krasnogorje Mountain Base, in the grass after the first ledge'],
  spatsa: ['Graniny Gorki Lab', 'At the foot of the tree in the small open yard in the middle.', 'Svyatogornyj South, at the first tree'],
  baikal: ['Dremuchij East', 'On the fallen trunk by the west wall of the middle part.', 'the trees of Svyatogornyj and Sokrovenno'],
  maroon: ['Chyornaya Peschera Cave Branch', 'The only fish in the water at the southwest end.', 'Ponizovje South, at the start of the river'],
  thrush: ['Dremuchij North', 'In the grass under the Golova tree, near the first guards.', 'the roof of the building in Rassvet'],
  glowcap: ['Chyornaya Peschera Cave Branch', 'It glows in the dead end on the right, by the skeleton.', 'Groznyj Grad Underground Tunnel'],
  parrot: ['Sokrovenno South', 'The End’s parrot sits on a stump at the start of the fight. Save, eat it, then load, so it can still show you where he is.'],
};
const STEPS: Record<string, string[]> = {
  tsuchinoko: ['Put all your mousetraps on the cliff path in the south, where it goes to the warehouse.', 'Walk into Ponizovje Warehouse and back, then save.', 'Walk into the traps. If it is not in one, load the save and look again.', 'When you are caught it runs away. Catch it again in Tikhogornyj, on the left as you come out of the waterfall.'],
  'pain-nest': ['Bring a normal Hornets’ Nest into the fight.', 'Hold it like a weapon and wait until his hornets cover you.', 'It turns into the rare one in your bag.'],
};
type Pin = { id: string; name: string; area: string; how: string; lose?: { before?: string } };
export const FOODS: Food[] = RAW.map(([k, sort, fill, note]) => {
  const p = (PINS as Pin[]).find(x => x.id === 'd-food-' + k)!;
  return { id: p.id, name: p.name, sort, fill, note, area: SPOT[k]?.[0] ?? p.area, how: SPOT[k]?.[1] ?? p.how, also: SPOT[k]?.[2], steps: STEPS[k], only: k === 'tsuchinoko' ? undefined : p.lose?.before?.split(':')[0] };
});
export const SORTS = [['', 'All'], ['snake', 'Snakes'], ['animal', 'Animals'], ['bird', 'Birds'], ['water', 'In water'], ['plant', 'Plants'], ['pack', 'Packs and nests']] as const;
