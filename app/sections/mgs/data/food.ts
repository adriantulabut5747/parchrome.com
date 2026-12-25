// Snake Eater Delta: what each of the 48 foods does. Where it is comes from the map (map-delta.json).
// STAMINA: GameRevolution's and Samurai Gamers' Snake Eater food lists. Poison, sleep, battery and cures: the Metal Gear Wiki, GameRevolution and Gamer Guides.
import PINS from './map-delta.json';

export type Sort = 'snake' | 'animal' | 'bird' | 'water' | 'plant' | 'pack';
/** How much STAMINA: 1 a little, 2 some, 3 a lot, 4 nearly all of it. 0 = it makes you ill. */
export interface Food { id: string; name: string; sort: Sort; fill: 0 | 1 | 2 | 3 | 4; note?: string; area: string; how: string; only?: string }
type Raw = [id: string, sort: Sort, fill: Food['fill'], note?: string, name?: string];
const RAW: Raw[] = [
  ['tree-frog', 'water', 1], ['inkcap', 'plant', 1, 'Tastes bad.'], ['oyster', 'plant', 1, 'Tastes bad.'], ['python', 'snake', 4], ['anaconda', 'snake', 4],
  ['mango', 'plant', 3, 'Tasty. Its seeds become Digestive Medicine.'], ['gavial', 'water', 2], ['hornets', 'pack', 4, 'Tasty, and the honey becomes Ointment for burns.'], ['golova', 'plant', 4], ['thrush', 'bird', 2],
  ['yabloko', 'plant', 1, 'Tastes bad.'], ['magpie', 'bird', 1], ['rat', 'animal', 2], ['squirrel', 'animal', 2], ['green-python', 'snake', 2], ['cobra', 'snake', 3], ['markhor', 'animal', 3], ['rabbit', 'animal', 2],
  ['coral', 'snake', 3], ['milk', 'snake', 1], ['otton', 'water', 2], ['dart-frog', 'water', 0, 'Poison: your stomach cramps.'], ['arowana', 'water', 3, 'Tasty.'], ['ration', 'pack', 2, 'Tastes awful, but never goes bad.'],
  ['calorie', 'pack', 4, 'Tastes great and never goes bad.'], ['crab', 'water', 3], ['tw-cobra', 'snake', 2], ['glowcap', 'plant', 1, 'Recharges your battery.'], ['bat', 'animal', 1], ['maroon', 'water', 3, 'Quite tasty.'],
  ['trevally', 'water', 1, 'Guides disagree: some say it upsets your stomach.'], ['tarantula', 'animal', 1], ['noodles', 'pack', 4, 'Tastes great and never goes bad.'], ['fly-agaric', 'plant', 0, 'Poison: your stomach cramps.'], ['avadavat', 'bird', 1],
  ['tsuchinoko', 'snake', 4, 'Don’t eat it if you want the Infinity face paint.'], ['spatsa', 'plant', 1, 'Puts you to sleep.'], ['melon', 'plant', 3, 'Quite tasty.'], ['baikal', 'plant', 1, 'Cures food poisoning.'], ['ural', 'plant', 0, 'Poison: your stomach cramps.'],
  ['parrot', 'bird', 1], ['thai', 'snake', 2], ['vulture', 'bird', 4], ['scorpion', 'animal', 0, 'Poison: your stomach cramps.'], ['pain-nest', 'pack', 4, 'Fills all of it and never goes bad.'],
  ['snakes', 'snake', 4, 'Fills all of it.', 'Snake Liquid'], ['snakes', 'snake', 4, 'Fills all of it.', 'Snake Solid'], ['snakes', 'snake', 4, 'Fills all of it.', 'Snake Solidus'],
];
type Pin = { id: string; name: string; area: string; how: string; lose?: { before?: string } };
export const FOODS: Food[] = RAW.map(([k, sort, fill, note, name]) => {
  const p = (PINS as Pin[]).find(x => x.id === 'd-food-' + k)!;
  return { id: p.id, name: name ?? p.name, sort, fill, note, area: p.area, how: p.how, only: k === 'tsuchinoko' ? undefined : p.lose?.before?.split(':')[0] };
});
export const SORTS = [['', 'All'], ['snake', 'Snakes'], ['animal', 'Animals'], ['bird', 'Birds'], ['water', 'In water'], ['plant', 'Plants'], ['pack', 'Packs and nests']] as const;
