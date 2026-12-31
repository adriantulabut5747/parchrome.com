// The photo of each kind of boss: official screenshots and frames of the official trailers, each one looked at. A kind that isn't here has none, and shows its map large.
import type { Pic } from '~/sections/ac/Rows';
import type { Boss } from './bossList';

const KIND: Record<string, Pic> = {
  margit: ['boss-margit', 'Margit in front of Stormveil Castle'], godrick: ['boss-godrick', 'Godrick with a golden axe and many arms'], dragon: ['boss-dragon', 'A flying dragon over the lake at night'],
  golem: ['boss-golem', 'A Guardian Golem swings at a Tarnished'], troll: ['boss-troll', 'A troll on a stone road'], 'glint-dragon': ['boss-glint', 'A Glintstone Dragon in the mist of Liurnia'],
  elemer: ['boss-briar', 'A knight in red thorns lifts a huge sword'], 'bell-hunter': ['boss-briar', 'A knight in red thorns lifts a huge sword'], 'ancient-dragon': ['boss-ancient', 'Ancient Dragon Lansseax with red lightning'],
  wormface: ['boss-wormface', 'The face of a Wormface'], rykard: ['boss-rykard', 'The great serpent over the lava'], radahn: ['boss-radahn', 'Radahn turns to a Tarnished under a red sky'], astel: ['boss-astel', 'Astel spreads wings full of stars'],
  ancestor: ['boss-ancestor', 'An Ancestor Spirit with glowing antlers'], regal: ['boss-ancestor', 'An Ancestor Spirit with glowing antlers'], maliketh: ['boss-maliketh', 'The white mane and black blade of Maliketh'],
  malenia: ['boss-malenia', 'Malenia puts on her helmet'], lion: ['boss-lion', 'The Divine Beast Dancing Lion'], rellana: ['boss-rellana', 'Rellana with a blade of magic and a blade of fire'], 'black-knight': ['boss-black', 'A Black Knight breaks through a shield'],
  messmer: ['boss-messmer', 'Messmer holds a flame', 'top'], bayle: ['boss-bayle', 'Bayle breathes fire at a Tarnished'], putrescent: ['boss-putrescent', 'The Putrescent Knight on a hill of bones'], gaius: ['boss-gaius', 'Commander Gaius on a boar'],
  hippo: ['boss-hippo', 'The Golden Hippopotamus comes out of the water'], sunflower: ['boss-scadutree', 'The Scadutree Avatar under golden sap'], midra: ['boss-midra', 'Midra with a golden sword', 'top'],
};
export const photoOf = (b: Boss) => KIND[b.k];
export const mapPic = (id: string, name: string): Pic => [id, `Map: ${name}`];
/** For the big fights without a photo: the statue of that boss's achievement, on its map. */
export const STATUE: Record<string, string> = { rennala: 'rennala', morgott: 'morgott', mohg: 'mohg', 'hoarah-loux': 'godfrey', 'elden-beast': 'elden', 'fire-giant': 'firegiant', 'godskin-duo': 'godskin', placidusax: 'placidusax' };
