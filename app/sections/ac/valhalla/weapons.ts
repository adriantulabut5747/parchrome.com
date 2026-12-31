// Everything on Legendary Gear told in full: pictures, numbers, what you need first, and what each step gives. The steps are in hunts.ts.

export interface Weapon {
  /** The big picture beside the numbers, or two tall ones side by side, and what it shows. */ photo: string | readonly [string, string]; alt: string; /** In place of the hunt's own line. */ does?: string;
  /** Name, not upgraded, fully upgraded. Without a third one there is only the fully upgraded number. */ stats: readonly (readonly [string, number, number?])[]; note: string;
  need?: { title: string; sub: string; pieces: readonly { leg: string; name: string; from: string; armor: number; pic: string }[] };
  /** By the step's id: its picture (a map, if `alt` doesn't say something else), a photo of the place, and what you get. */ steps: Record<string, { pic: string; alt?: string; /** A thing, not a map. */ whole?: boolean; spot?: string; gets: string; icon: string }>;
  /** The video's picture. */ poster: string; /** Parts of the video, when they are not the steps. */ parts?: readonly (readonly [string, number])[];
}
const NOTE = 'Listed for a character at power 1, so yours can be higher.';

/** An armor set. A piece: name, place in short, armor, evasion, light and heavy resistance, all fully upgraded. In the order of its steps. */
type Piece = readonly [name: string, from: string, armor: number, evasion: number, light: number, heavy: number];
function set(key: string, weight: number, pieces: readonly Piece[], own: Partial<Weapon> = {}): Weapon {
  const sum = (i: 2 | 3 | 4 | 5) => pieces.reduce((n, p) => n + p[i], 0);
  return {
    photo: [key + '-a', key + '-b'], alt: 'Eivor in the full set, once with the helmet or mask and once with the hood',
    stats: [['Armor', sum(2)], ['Evasion', sum(3)], ['Light resistance', sum(4)], ['Heavy resistance', sum(5)], ['Weight', weight * 5]], note: 'All five pieces added up. ' + NOTE,
    need: { title: 'The five pieces', sub: 'Armor of each one, fully upgraded.', pieces: pieces.map(([name, from, armor], i) => ({ leg: `gear-${key}-${i + 1}`, name, from, armor, pic: `${key}-${i + 1}` })) },
    steps: Object.fromEntries(pieces.map((p, i) => [`gear-${key}-${i + 1}`, { pic: `${key}-${i + 1}-map`, spot: `${key}-${i + 1}-spot`, gets: numbers(p), icon: `${key}-${i + 1}` }])),
    poster: key + '-1-spot', ...own,
  };
}
const numbers = (p: Piece) => `Armor ${p[2]}, evasion ${p[3]}, light resistance ${p[4]}, heavy resistance ${p[5]}`;
/** A piece nobody has to look for: its own picture in place of a map. */
const given = (key: string, i: number, p: Piece) => ({ pic: `${key}-${i}`, whole: true, gets: numbers(p), icon: `${key}-${i}` });

const tablet = (key: string) => ({ pic: 'ex-' + key, spot: `ex-${key}-in`, gets: 'You get one of the eleven tablets', icon: 'tablet' });
const DUBLIN: readonly Piece[] = [['Bracers', 'From Azar', 40, 20, 41, 35], ['Cloak', 'From Azar', 37, 20, 35, 41], ['Helmet', 'From Azar', 42, 20, 38, 38], ['Breeches', 'Downpatrick Head', 38, 20, 36, 40], ['Armor', 'Giant’s Causeway', 43, 20, 40, 36]];
const REAPER: readonly Piece[] = [['Pants', '400 deniers', 34, 23, 37, 37], ['Helm', '450 deniers', 33, 22, 37, 37], ['Cloak', '450 deniers', 33, 22, 37, 37], ['Bracers', 'Free, from Pierre', 33, 22, 37, 37], ['Torso', '750 deniers', 35, 22, 37, 37]];
const VINLAND: readonly Piece[] = [['Headgear', '100 iron ore, 55 leather, 1 ingot', 44, 10, 41, 41], ['Cloak', '60 iron ore, 155 leather, 2 ingots', 44, 10, 42, 42], ['Outfit', '70 iron ore, 100 leather, 2 ingots', 44, 10, 41, 41], ['Bracers', '40 iron ore, 55 leather', 20, 10, 20, 20], ['Pants', '55 iron ore, 70 leather', 44, 10, 41, 41]];

export const WEAPONS: Record<string, Weapon> = {
  mjolnir: {
    photo: 'rock', alt: 'Mjolnir stuck between the rocks of Hordafylke',
    does: 'Every hit has a chance to stun all the enemies around you. With Thor’s armor on, each stun also makes you faster.',
    stats: [['Attack', 96, 115], ['Stun', 102, 119], ['Critical chance', 68, 75], ['Speed', 43, 43], ['Weight', 14, 14], ['Rune slots', 3, 3]],
    note: 'Listed for a character at power 1, so yours can be higher.',
    need: { title: 'You need all of Thor’s armor first', sub: 'Without all five pieces on, you can’t pull the hammer out.', pieces: [
      { leg: 'boss-goneril', name: 'Breeches', from: 'From Goneril', armor: 43, pic: 'breeches' },
      { leg: 'boss-regan', name: 'Battle Plate', from: 'From Regan', armor: 48, pic: 'plate' },
      { leg: 'boss-cordelia', name: 'Gauntlets', from: 'From Cordelia', armor: 45, pic: 'gauntlets' },
      { leg: 'gear-thor-helmet', name: 'Helmet', from: 'Under Lerion’s estate', armor: 47, pic: 'helmet' },
      { leg: 'gear-thor-cloak', name: 'Cape', from: 'From Hytham', armor: 42, pic: 'cape' },
    ] },
    steps: {
      'boss-goneril': { pic: 'map-goneril', gets: 'You get the Breeches and the first dagger', icon: 'breeches' },
      'boss-regan': { pic: 'map-regan', gets: 'You get the Battle Plate and the second dagger', icon: 'plate' },
      'boss-cordelia': { pic: 'map-cordelia', gets: 'You get the Gauntlets and the third dagger', icon: 'gauntlets' },
      'gear-thor-helmet': { pic: 'map-crypt', gets: 'You get the Helmet', icon: 'helmet' },
      'gear-thor-cloak': { pic: 'cape', whole: true, gets: 'You get the Cape', icon: 'cape' },
      'gear-mjolnir': { pic: 'map-mjolnir', gets: 'You get Mjolnir and the achievement Worthy', icon: 'hammer-icon' },
    },
    poster: 'lift', parts: [['From the start', 0], ['The witches', 90], ['The Order', 174], ['The hammer', 242]],
  },
  excalibur: {
    photo: 'excalibur-on', alt: 'Eivor pulls Excalibur out of the stone',
    stats: [['Attack', 103, 122], ['Stun', 69, 86], ['Critical chance', 59, 65], ['Speed', 40, 40], ['Weight', 18, 18], ['Rune slots', 3, 3]], note: NOTE,
    steps: { ...Object.fromEntries(['grimes', 'cellar', 'trials', 'santlache', 'lichen', 'wocig', 'wiccan', 'deoraby'].map(k => ['tre-' + k, tablet(k)])), 'ord-woden': tablet('woden'), 'ord-heike': tablet('heike'), 'ord-hrothgar': tablet('hroth'),
      'gear-excalibur': { pic: 'ex-cave', spot: 'ex-cave-in', gets: 'You get Excalibur and the achievement Caladfwlch', icon: 'excalibur-icon' } },
    poster: 'excalibur',
  },
  gungnir: {
    photo: 'gungnir-on', alt: 'Eivor holds Gungnir',
    stats: [['Attack', 106], ['Stun', 91], ['Critical chance', 84], ['Speed', 48], ['Weight', 17], ['Rune slots', 3]], note: 'It is almost fully upgraded when you find it. ' + NOTE,
    steps: {
      'gear-gungnir-slots': { pic: 'gungnir-skill', alt: 'The skill tree', gets: 'Now you can pull out the spear', icon: 'gungnir-icon' },
      'gear-gungnir': { pic: 'gungnir-map', spot: 'gungnir-in', gets: 'You get Gungnir', icon: 'gungnir-icon' },
    },
    poster: 'gungnir',
  },
  noden: {
    photo: 'noden-on', alt: 'Eivor beside the rock that holds the bow',
    stats: [['Attack', 106], ['Stun', 85], ['Critical chance', 81], ['Headshot damage', 79], ['Speed', 45], ['Weight', 15]], note: NOTE,
    steps: {
      'gear-noden-rock': { pic: 'noden-map', spot: 'noden-tower', gets: 'You found the right rock', icon: 'noden-icon' },
      'gear-noden': { pic: 'noden-in', alt: 'Eivor breaks the rock', gets: 'You get Nodens’ Arc', icon: 'noden-icon' },
    },
    poster: 'noden-in',
  },
  hidden: set('hidden', 10, [['Gloves', 'Ratae Bureau', 35, 25, 41, 35], ['Mask', 'Londinium Bureau', 37, 25, 38, 38], ['Hood', 'Camulodunum Bureau', 32, 25, 35, 41], ['Robes', 'Eboracum Bureau', 38, 25, 40, 36], ['Leggings', 'Temple of Ceres', 33, 25, 36, 40]]),
  huntsman: set('huntsman', 14, [['Helm', 'Tonnastadir', 42, 20, 38, 38], ['Cloak', 'Templebrough Fort', 37, 20, 35, 41], ['Vambraces', 'Besuncen Tor', 40, 20, 41, 35], ['Armor', 'Ravensburg', 43, 20, 40, 36], ['Breeches', 'Soham Hideout', 38, 20, 36, 40]]),
  magister: set('magister', 13, [['Cloak', 'Serpent’s Landing', 35, 22, 40, 36], ['Mask', 'King’s Bury', 40, 22, 41, 35], ['Vambraces', 'Buckingham', 38, 22, 36, 40], ['Robes', 'Leah Villa Garrison', 41, 22, 38, 38], ['Trousers', 'Oxeneforda', 36, 22, 35, 41]]),
  brigandine: set('brigandine', 17, [['Cape', 'Cave near Quatford', 41, 16, 36, 40], ['Helm', 'Wenlocan Outpost', 46, 16, 40, 36], ['Trousers', 'Dover Fortress', 42, 16, 41, 35], ['Armor', 'Canterbury Cathedral', 47, 16, 35, 41], ['Gauntlets', 'Beamasfield', 44, 16, 38, 38]]),
  galloglach: set('galloglach', 15, [['Bracers', 'Lincoln', 41, 19, 40, 36], ['Trousers', 'Bolingbroc Castle', 39, 19, 38, 38], ['Armor', 'Spalding Bandit Lair', 44, 19, 36, 40], ['Helm', 'Halstead Outpost', 43, 19, 35, 41], ['Cape', 'Brentwood Outpost', 38, 19, 41, 35]]),
  mentor: set('mentor', 11, [['Robes', 'Guildford', 39, 24, 35, 41], ['Vambraces', 'Anderitum Hideout', 36, 24, 38, 38], ['Cloak', 'Loch Clunbre Hideout', 33, 24, 36, 40], ['Mask', 'Sherwood Hideout', 38, 24, 40, 36], ['Trousers', 'Wincestre Garrison', 34, 24, 41, 35]]),
  thegn: set('thegn', 16, [['Bracers', 'Stenwege Camp', 43, 17, 35, 41], ['Heavy Tunic', 'Temple of Brigantia', 46, 17, 41, 35], ['Breeches', 'Aelfwood', 41, 17, 40, 36], ['Great Helm', 'The Old Minster', 45, 17, 36, 40], ['Cloak', 'Bishop’s Residence', 40, 17, 38, 38]]),
  vinland: set('vinland', 14, VINLAND, {
    need: { title: 'The five pieces and what they cost', sub: 'Ask any trader in Vinland. In the game the set is called Arenhare’kó:wa. The ingots are carbon ingots.', pieces: VINLAND.map(([name, from, armor], i) => ({ leg: 'gear-vinland', name, from, armor, pic: `vinland-${i + 1}` })) },
    steps: {
      'gear-vinland-go': { pic: 'vinland-map', spot: 'vinland-in', gets: 'You reach Vinland', icon: 'vinland-1' },
      'gear-vinland': { pic: 'vinland-3', whole: true, gets: 'You get all five pieces', icon: 'vinland-1' },
    },
    poster: 'vinland-in',
  }),
  dublin: set('dublin', 14, DUBLIN, {
    photo: 'dublin-on', alt: 'Eivor in the Dublin Champion set',
    steps: {
      'gear-dublin-1': { pic: 'dublin-1-map', spot: 'dublin-azar', gets: numbers(DUBLIN[0]), icon: 'dublin-1' }, 'gear-dublin-2': given('dublin', 2, DUBLIN[1]), 'gear-dublin-3': given('dublin', 3, DUBLIN[2]),
      'gear-dublin-4': { pic: 'dublin-4-map', spot: 'dublin-4-spot', gets: numbers(DUBLIN[3]), icon: 'dublin-4' }, 'gear-dublin-5': { pic: 'dublin-5-map', spot: 'dublin-5-spot', gets: numbers(DUBLIN[4]), icon: 'dublin-5' },
    },
    parts: [['Bracers', 0], ['Cloak', 69], ['Helmet', 117], ['Breeches', 166], ['Armor', 287]],
  }),
  reaper: set('reaper', 10, REAPER, {
    photo: 'reaper-on', alt: 'Eivor in the Reaper set',
    need: { title: 'The five pieces and what they cost', sub: 'You buy them from Pierre. Deniers are the coins of the rebels.', pieces: REAPER.map(([name, from, armor], i) => ({ leg: `gear-reaper-${i + 1}`, name, from, armor, pic: `reaper-${i + 1}` })) },
    steps: { 'gear-reaper-1': { pic: 'reaper-pierre', alt: 'Pierre, the leader of the rebels', spot: 'reaper-town', gets: numbers(REAPER[0]), icon: 'reaper-1' }, ...Object.fromEntries([2, 3, 4, 5].map(i => ['gear-reaper-' + i, given('reaper', i, REAPER[i - 1])])) },
    poster: 'reaper-on',
  }),
  gae: {
    photo: 'gae-on', alt: 'Eivor takes Gae Bolg',
    stats: [['Attack', 111], ['Stun', 90], ['Critical chance', 82], ['Speed', 50], ['Weight', 14], ['Rune slots', 3]], note: NOTE,
    steps: {
      'gear-gae-ten': { pic: 'gae-danu', alt: 'The Children of Danu', gets: 'You get ten pieces of bloody amber', icon: 'gae' },
      'gear-gae': { pic: 'gae-hut', alt: 'Deirdre’s hut', spot: 'gae-stone', gets: 'You get Gae Bolg', icon: 'gae' },
    },
    poster: 'gae-danu', parts: [['The Wren', 0], ['The Cursed', 114], ['The Deer', 140], ['The Seed', 233], ['The Oak', 377], ['The Spider', 442], ['The Ash', 551], ['The Whisper', 659], ['The Blaze', 748], ['The Mist', 850], ['The spear', 951]],
  },
  hero: {
    photo: 'hero-on', alt: 'The Hero’s Sword in Eivor’s hand',
    stats: [['Attack', 101], ['Stun', 100], ['Critical chance', 73], ['Speed', 65], ['Weight', 10]], note: NOTE,
    steps: { 'gear-skye-sword': { pic: 'hero-camp', alt: 'Duntulm Camp on the cliffs of Skye', gets: 'You get the Hero’s Sword', icon: 'hero' } },
    poster: 'hero-camp',
  },
  leonidas: {
    photo: 'leonidas-on', alt: 'Dun Ardtreck, the camp with the chest',
    stats: [['Attack', 111], ['Stun', 90], ['Critical chance', 82], ['Speed', 50], ['Weight', 14], ['Rune slots', 3]], note: NOTE,
    steps: { 'gear-skye-spear': { pic: 'leonidas-map', spot: 'leonidas-in', gets: 'You get the Spear of Leonidas', icon: 'leonidas' } },
    poster: 'leonidas-in',
  },
};
