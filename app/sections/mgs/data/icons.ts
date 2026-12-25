// Which painted icon stands for what, by id or by name. The icons themselves: public/aaa/metal-gear/icons/, drawn by scripts/mgs-icons.mjs.
type Names = Record<string, string>;

/** The Phantom Pain: the key items (by the last part of their id), the way to Mission 46, what to build first, buddies and jobs. */
export const KEY: Names = {
  'childrens-reward': 'water', 'first-aid': 'medic', machete: 'sword', conch: 'horn', memento: 'photo', 'man-on-fire': 'fire', 'quiet-report': 'letter', handkerchief: 'scope', emmerich: 'book',
  mark: 'binos', fulton: 'balloon', 'fulton-2': 'balloon', box: 'box', 'box-2': 'box', standard: 'medal', 'standard-2': 's-rank', elite: 'medal', 'elite-2': 'gold-medals', star: 'star-plus', codename: 'jacket',
};
export const TRUTH: Names = { story: 'book', m32: 'letter', m35: 'truck', m38: 'film', m41: 'tank', side: 'side-ops', m43: 'moon', tapes: 'tape', scene: 'helipad', m46: 'file-46' };
export const BUILD: Names = { fulton: 'balloon', scope: 'binos', suppressor: 'mk22', sneaking: 'suit', cargo: 'truck', sniper: 'scope', cigar: 'cigar', wormhole: 'door' };
export const BUDDY: Names = { horse: 'horse', dog: 'dog', quiet: 'scope', walker: 'walker' };
export const JOB: Names = { sneak: 'box', find: 'plant', ride: 'map', tank: 'tank', duel: 'aim', srank: 's-rank' };

/** Snake Eater Delta: the areas of the no-alert run and the foods. */
export const STOP: Names = {
  v1: 'bag', v2: 'croc', v3: 'plant', v4: 'nest', v5: 'house', j1: 'again', j2: 'hand', j3: 'grenade', j4: 'swim', b1: 'mine', b2: 'heli', b3: 'revolver', b4: 'hornet',
  g1: 'swim', g2: 'scope', g3: 'steps', g4: 'crossbow', g5: 'dog', g6: 'card', g7: 'staff', f1: 'plant', f2: 'tower', f3: 'house', f4: 'moon', m1: 'mountain', m2: 'heli', m3: 'mountain', m4: 'fire', m5: 'flashlight',
  z1: 'truck', z2: 'soldier', z3: 'dog', z4: 'card', z5: 'door', z6: 'water', e1: 'flower', e2: 'soldier', e3: 'c4', e4: 'shagohod', e5: 'medic', e6: 'binos',
};
const FOODS: Names = {
  'tree-frog': 'frog', 'dart-frog': 'frog', otton: 'frog', gavial: 'croc', arowana: 'fish', maroon: 'fish', trevally: 'fish', crab: 'crab', hornets: 'nest', 'pain-nest': 'nest', ration: 'ration', calorie: 'food', noodles: 'noodles',
  rat: 'rabbit', squirrel: 'rabbit', rabbit: 'rabbit', markhor: 'bear', bat: 'bat', tarantula: 'worm', scorpion: 'worm', inkcap: 'mushroom', oyster: 'mushroom', glowcap: 'mushroom', 'fly-agaric': 'mushroom', spatsa: 'mushroom', baikal: 'mushroom', ural: 'mushroom',
  mango: 'fruit', golova: 'fruit', yabloko: 'fruit', melon: 'fruit',
};
const SORT: Names = { snake: 'snake', animal: 'rabbit', bird: 'bird', water: 'fish', plant: 'fruit', pack: 'ration' };
export const foodIcon = (id: string, sort: string) => FOODS[id.replace('d-food-', '')] ?? SORT[sort];

/** Both games: what you carry. */
const THING: Names = {
  GMP: 'cash', 'Fuel Resources': 'generator', 'Biological Material': 'plant', 'Common Metal': 'wrench', 'Minor Metal': 'bolt', 'Precious Metal': 'diamond',
  'African Peach': 'fruit', 'Digitalis (Purpurea)': 'flower', 'Digitalis (Lutea)': 'flower', 'Phantom Cigar': 'cigar', Pentazemin: 'syringe', Noctocyanin: 'syringe', Acceleramin: 'syringe', 'Cardboard Box': 'box', 'Night Vision Goggles': 'goggles', 'Int-Scope': 'binos', 'Stealth Camo.PP': 'stealth', 'Parasite (Mist)': 'rain', 'Parasite (Camo)': 'ghost', 'Parasite (Armor)': 'shield',
  'UN-ARC blueprint': 'rifle', 'PB Shield blueprint': 'shield', 'UA-Drone blueprint': 'camera', 'Stun Grenade blueprint': 'grenade', 'Brennan LRS-46 blueprint': 'scope', 'Flamethrower blueprint': 'fire', 'Antitheft Device blueprint': 'key', 'Gun-Cam Defender blueprint': 'camera', 'Stun Arm blueprint': 'hand', 'IR-Sensor blueprint': 'sonar',
  'Motion Detector': 'sonar', 'Active Sonar': 'sonar', 'Anti-Personnel Sensor': 'phone', 'Mine Detector': 'mine', 'Thermal Goggles': 'goggles', Compass: 'map', Binoculars: 'binos', Battery: 'battery',
  'Fake Death Pill': 'ghost', 'Revival Pill': 'pillbox', 'Life Medicine': 'heart', 'Bug Juice': 'bottle',
  'Survival Knife': 'sword', Fork: 'food', Cigar: 'cigar', 'Suture Kit': 'cure', Disinfectant: 'bottle', Styptic: 'medic', Bandage: 'bandana', Splint: 'medic', Ointment: 'nest', Serum: 'syringe', Antidote: 'syringe', 'Digestive Medicine': 'pillbox', 'Cold Medicine': 'pillbox',
  'Crocodile Cap': 'croc', 'Cardboard Box A': 'box', 'Cardboard Box B': 'box', 'Cardboard Box C': 'box', 'Stealth Camo': 'stealth', 'Ghillie Suit (AT-Camo)': 'ghillie',
  Book: 'book', 'Empty Magazine': 'rifle', Mousetrap: 'mine', Handkerchief: 'bandana', 'Cigarette Gas Spray': 'cigar', Torch: 'fire', TNT: 'c4', Camera: 'camera',
};
const KIND: Names = { Materials: 'generator', Plants: 'plant', Gear: 'bag', Blueprints: 'blueprint', 'Key items': 'key', 'Story keys': 'card' };
/** `key` is the id of a key item, when the thing is one. */
export const thingIcon = (name: string, kind: string, key?: string) => (key && KEY[key.replace('v-key-', '')]) || THING[name] || KIND[kind];

/** Trophies of both games. */
const TROPHY: Names = {
  'd-platinum': 'achievements', 'd-foxhound': 'medal', 'd-peace': 'hand', 'd-skins': 'camo', 'd-gastronome': 'food', 'd-green': 'frog', 'd-duck': 'duck', 'd-tsuchinoko': 'snake', 'd-boss-win': 'bosses', 'd-wax': 'mk22', 'd-young': 'revolver', 'd-pain': 'hornet', 'd-fear': 'crossbow', 'd-end': 'scope',
  'd-fury': 'fire', 'd-sorrow': 'water', 'd-volgin': 'bolt', 'd-shagohod': 'shagohod', 'd-patriot': 'flower', 'd-snooze': 'mk22', 'd-early': 'stopwatch', 'd-paradox': 'clock', 'd-ocelot': 'revolver', 'd-kerotan': 'frog', 'd-gako': 'duck', 'd-foodie': 'food', 'd-eater': 'snake', 'd-keep': 'rabbit',
  'd-new': 'aim', 'd-legacy': 'tape', 'd-see': 'camo', 'd-good-man': 'guard', 'd-mama': 'medic', 'd-tell': 'mic', 'd-cares': 'hand', 'd-bee': 'nest', 'd-poison': 'worm', 'd-cinephile': 'film', 'd-serenity': 'radio', 'd-friendly': 'soldier', 'd-because': 'eye', 'd-ralph': 'cure', 'd-sides': 'steps', 'd-mostly': 'ghost', 'd-mud': 'swim', 'd-photo': 'camera',
  'v-legend': 'achievements', 'v-elite': 's-rank', 'v-loaded': 'gear', 'v-accomplished': 'medal', 'v-executed': 'steps', 'v-achieved': 'medal', 'v-deployment': 'truck', 'v-undertaken': 'side-ops', 'v-captured': 'tower', 'v-apprentice': 'soldier', 'v-cleared': 'mine', 'v-intruder': 'door',
  'v-awakening': 'eye', 'v-limb': 'hand', 'v-beekeeper': 'nest', 'v-gears': 'wrench', 'v-caravan': 'truck', 'v-voices': 'mic', 'v-immortal': 'ghost', 'v-skull': 'bosses', 'v-disappearance': 'ghost', 'v-truth': 'file-46', 'v-speechless': 'hush', 'v-havoc': 'dog', 'v-steed': 'horse', 'v-friend': 'dog', 'v-war': 'heart',
  'v-army': 'staff', 'v-reinforcement': 'staff', 'v-architect': 'house', 'v-conservation': 'bear', 'v-collector': 'key', 'v-hero': 'medal', 'v-extraction': 'balloon', 'v-interrogation': 'mic', 'v-rescue': 'prisoner', 'v-platoon': 'staff', 'v-battalion': 'staff', 'v-enhancement': 'wrench', 'v-prosperity': 'cash', 'v-reminiscence': 'photo', 'v-deterrence': 'c4', 'v-disarmament': 'hand',
};
export const trophyIcon = (id: string) => TROPHY[id] ?? 'achievements';

/** Snake Eater Delta: a camouflage (c) or a face paint (f) as a small shirt or face in its own pattern. Two in a row show the first. */
export const swatch = (kind: 'c' | 'f', name: string) => name.startsWith('Any') ? (name.includes('Crocodile') ? 'croc' : kind === 'c' ? 'camo' : 'paint') : `${kind}-${name.split(', then')[0].toLowerCase().replace(/[^a-z]+/g, '-').replace(/-$/, '')}`;
