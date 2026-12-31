// Which photo shows a place, an animal or a thing, by the id of its pin (public/aaa/metal-gear/g/). Shared by the map, the save check, the item page and the unlocks.
// Delta: Gameranx, with the game's own map of each area. The Phantom Pain: Gamer Guides, Steam guides and players' screenshots. No photo: nothing, never another thing.
import { PICS } from '../Rows';
import { CAMOS, camoPic, facePic } from './camo';

type Pic = readonly [file: string, alt: string];
/** Animals the guide has the game's own map of. */
const HABITAT = new Set('griffon karakul cashmere wild-ass gray-wolf white-stork brown-bear sand-cat red-fox blanford-fox martial-eagle honey-badger wild-dog pika caracal nubian boer zebra jackal lappet hyrax bullfrog pangolin okapi civet mongoose tsuchinoko'.split(' '));
/** The Phantom Pain's key items: the thing itself, or the place where you get it. */
export const KEY_PIC: Record<string, string> = {
  'childrens-reward': 'mgv-g-key-5', 'first-aid': 'mgv-key-2', machete: 'mgv-m29-6', conch: 'mgv-g-key-6', memento: 'mgv-so141-2', 'man-on-fire': 'mgv-so141-4', 'quiet-report': 'mgv-so111-1', handkerchief: 'mgv-m11-1', emmerich: 'mgv-m43-1',
  mark: 'mgv-g-keys-1', fulton: 'mgv-st14', 'fulton-2': 'mgv-st26', box: 'mgv-inv-1', 'box-2': 'mgv-c-box-6', standard: 'mgv-score-1', 'standard-2': 'mgv-g-ts-12', elite: 'mgv-m33-1', 'elite-2': 'mgv-m31-2', star: 'mgv-m46-1', codename: 'mgv-g-key-7',
};
/** Places of The Phantom Pain with a photo that surely shows them. */
const V_PIC: Record<string, readonly Pic[]> = {
  'v-blu-un-arc': [['mgv-g-bp-2', 'The UN-ARC blueprint']], 'v-blu-geist': [['mgv-g-bp-1', 'The Geist P3 blueprint']], 'v-blu-am-mrs-71': [['mgv-g-bp-3', 'The AM MRS-71 blueprint']], 'v-blu-stun-arm': [['mgv-g-bp-4', 'The Stun Arm blueprint']],
  'v-so-01': [['mgv-so001-1', 'The interpreter through the binoculars'], ['mgv-so001-2', 'The small house he walks into']], 'v-so-11': [['mgv-so011-1', 'The sniper on the cliff'], ['mgv-so011-2', 'From behind, with his men around him']],
  'v-so-27': [['mgv-so021-3', 'The game’s map of the post'], ['mgv-so021-4', 'Snake outside the radio building']], 'v-so-58': [['mgv-so051-7', 'The game’s map of Lufwa Valley']],
  'v-plant-haoma': [['mgv-m03-4', 'Haoma on the game’s map']], 'v-plant-digitalis-lutea': [['mgv-m15-4', 'Digitalis (Lutea) on the game’s map']], 'v-plant-african-peach': [['mgv-m24-3', 'African Peach on the game’s map']], 'v-plant-digitalis-purpurea': [['mgv-m25-5', 'Digitalis (Purpurea) on the game’s map']],
  'v-mb-quiet': [['mgv-so111-1', 'The stairs down to the cells']], 'v-mb-paz': [['mgv-paz-2', 'The wall with the photos']], 'v-mb-shower': [['mgv-c-shower-7', 'The shower cabin']], 'v-mb-birthday': [['mgv-c-birthday-5', 'The birthday cake']], 'v-mb-box': [['mgv-inv-1', 'A loading plate with its sign']],
};
const isMap = (p: Pic) => /-map/.test(p[0]);
/** Everything there is of a place: the photo first, then the game's own map. */
export function photos(id: string): readonly Pic[] {
  if (id.startsWith('v-ani-')) { const k = id.slice(6); return [[`mgv-ani-${k}`, 'The animal in the game’s own list'], ...(HABITAT.has(k) ? [[`mgv-ani-${k}-map`, 'Where it lives on the game’s map'] as const] : [])]; }
  if (id.startsWith('v-key-')) return KEY_PIC[id.slice(6)] ? [[KEY_PIC[id.slice(6)], 'What it is, or where you get it']] : [];
  const p = (PICS[id] ?? []) as readonly Pic[];
  return V_PIC[id] ?? [...p.filter(x => !isMap(x)), ...p.filter(isMap)];
}
/** The one small picture beside a name: a uniform on Snake, an animal, or the spot. */
export function thumb(id: string, name = ''): string | undefined {
  if (id.startsWith('d-camo-') && CAMOS.some(c => c.id === id && c.name === name)) return camoPic(name);
  if (id.startsWith('d-face-') && facePic(name)) return facePic(name);
  return photos(id).find(x => !isMap(x))?.[0];
}
