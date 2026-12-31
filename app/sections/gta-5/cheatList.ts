// Every cheat of GTA 5's story. The button codes were checked against the game's own test (cheat_controller in its scripts), the
// words and phone numbers against PC Gamer and GamesRadar.
export type Group = 'You' | 'Fighting' | 'Wanted level' | 'World' | 'Cars and bikes' | 'Aircraft and boats' | 'Extras';
export interface Cheat {
  word: string; /** Its painted picture. */ icon: string; name: string; does: string; group: Group;
  /** The buttons in short: X cross, C circle, S square, T triangle, 1 L1, 2 L2, 3 R1, 4 R2, U D L R the D-pad. None = only typed or phoned. */ code?: string;
  /** What must be done first. */ first?: string; /** Not a word but a number. */ dial?: string; also?: string;
}
export const CHEATS: Cheat[] = [
  { word: 'TURTLE', icon: 'heart', name: 'Full health and armor', does: 'Also repairs your car.', group: 'You', code: 'C1T4XSCRS111', also: 'heal life max' },
  { word: 'PAINKILLER', icon: 'shield', name: 'Invincible for 5 minutes', does: 'A clock counts down on screen.', group: 'You', code: 'RXRLR3RLXT', also: 'god mode immortal' },
  { word: 'POWERUP', icon: 'power', name: 'Refill special ability', does: 'The yellow bar.', group: 'You', code: 'XXS31XRLX', also: 'ability recharge' },
  { word: 'CATCHME', icon: 'run', name: 'Run faster', does: '', group: 'You', code: 'TLRR21S', also: 'fast run speed' },
  { word: 'GOTGILLS', icon: 'swim', name: 'Swim faster', does: '', group: 'You', code: 'LL1RR4L2R', also: 'fast swim' },
  { word: 'HOPTOIT', icon: 'jump', name: 'Super jump', does: 'Hold jump to go higher. Not indoors.', group: 'You', code: 'LLTTRRLRS34', also: 'high jump' },
  { word: 'SKYDIVE', icon: 'parachute', name: 'Parachute', does: 'It lands on your back.', group: 'You', code: 'LR12344LLR1', also: 'chute' },
  { word: 'SKYFALL', icon: 'fall', name: 'Fall from the sky', does: 'No parachute. Tilt forward and land on your belly, and you live.', group: 'You', code: '1234LRLR1234LRLR', also: 'freefall' },
  { word: 'LIQUOR', icon: 'drunk', name: 'Drunk', does: 'The view sways and you stumble.', group: 'You', code: 'TRRLRSCL', also: 'drunk mode' },
  { word: 'TOOLUP', icon: 'guns', name: 'Weapons and ammo', does: 'Knife, SMG, rifle, shotgun, sniper, 5 grenades and 5 rockets.', group: 'Fighting', code: 'T4L1XRTDS111', also: 'guns weapon' },
  { word: 'HIGHEX', icon: 'blast', name: 'Explosive bullets', does: '', group: 'Fighting', code: 'RSXL34LRR111', also: 'bang bang ammo rounds' },
  { word: 'INCENDIARY', icon: 'fire', name: 'Fire bullets', does: '', group: 'Fighting', code: '13S3L43LSR11', also: 'fire ammo rounds' },
  { word: 'HOTHANDS', icon: 'fist', name: 'Explosive punches', does: 'They push you back too.', group: 'Fighting', code: 'RLXT3CCC2', also: 'melee fist' },
  { word: 'DEADEYE', icon: 'aim', name: 'Slow motion aim', does: 'Enter it up to 3 times for more. The 4th time turns it off.', group: 'Fighting', code: 'S23TLS2RX', also: 'slowmo slow-mo' },
  { word: 'LAWYERUP', icon: 'star-minus', name: 'One star less', does: 'Not when the game itself gave you the stars.', group: 'Wanted level', code: '33C4RLRLRL', also: 'police cops lower stars' },
  { word: 'FUGITIVE', icon: 'star-plus', name: 'One star more', does: '', group: 'Wanted level', code: '33C4LRLRLR', also: 'police cops raise stars' },
  { word: 'MAKEITRAIN', icon: 'weather', name: 'Change the weather', does: 'The next kind each time. Snow comes last.', group: 'World', code: '4X11222S', also: 'rain snow thunder sun' },
  { word: 'SLOWMO', icon: 'slow', name: 'Slow motion', does: 'Enter it up to 3 times for more. The 4th time turns it off.', group: 'World', code: 'TLRRS43', also: 'slow-mo time' },
  { word: 'FLOATER', icon: 'moon', name: 'Moon gravity', does: 'Cars float when they leave the ground.', group: 'World', code: 'LL131RL1L', also: 'low gravity' },
  { word: 'SNOWDAY', icon: 'ice', name: 'Cars slide like on ice', does: '', group: 'World', code: 'T33L3141', also: 'drift slippery' },
  { word: 'COMET', icon: 'sports', name: 'Sports car (Comet)', does: '', group: 'Cars and bikes', code: '3C4R12XXS3', also: 'pfister sports car' },
  { word: 'RAPIDGT', icon: 'coupe', name: 'Sports car (Rapid GT)', does: '', group: 'Cars and bikes', code: '41CR13RLC4', also: 'dewbauchee sports car' },
  { word: 'VINEWOOD', icon: 'limo', name: 'Limousine (Stretch)', does: '', group: 'Cars and bikes', code: '4R2LL31CR', also: 'limo limousine' },
  { word: 'TRASHED', icon: 'truck', name: 'Garbage truck (Trashmaster)', does: '', group: 'Cars and bikes', code: 'C3C3LL31CR', also: 'garbage truck' },
  { word: 'HOLEIN1', icon: 'cart', name: 'Golf cart (Caddy)', does: '', group: 'Cars and bikes', code: 'C1L32X31CX', also: 'golf cart' },
  { word: 'OFFROAD', icon: 'dirtbike', name: 'Dirt bike (Sanchez)', does: 'The best way up a hill.', group: 'Cars and bikes', code: 'CX1CC1C34211', also: 'dirt bike motorcycle' },
  { word: 'ROCKET', icon: 'streetbike', name: 'Fast bike (PCJ-600)', does: '', group: 'Cars and bikes', code: '3RLR4LRSR211', also: 'motorcycle' },
  { word: 'BANDIT', icon: 'bmx', name: 'Bicycle (BMX)', does: '', group: 'Cars and bikes', code: 'LLRRLRSCT34', also: 'bike bicycle' },
  { word: 'DEATHCAR', icon: 'muscle', name: 'Armored car (Duke O’Death)', does: '', group: 'Cars and bikes', first: 'Finish the random event Duel first.', also: 'armored duke' },
  { word: 'BUZZOFF', icon: 'heli', name: 'Attack helicopter (Buzzard)', does: 'With guns and rockets.', group: 'Aircraft and boats', code: 'CC1CCC123TCT', also: 'attack helicopter chopper' },
  { word: 'BARNSTORM', icon: 'stunt', name: 'Stunt plane', does: '', group: 'Aircraft and boats', code: 'CR12L311LLXT', also: 'mallard' },
  { word: 'FLYSPRAY', icon: 'duster', name: 'Crop plane (Duster)', does: '', group: 'Aircraft and boats', code: 'RL333LTTXC11', also: 'plane' },
  { word: 'EXTINCT', icon: 'seaplane', name: 'Sea plane (Dodo)', does: '', group: 'Aircraft and boats', first: 'Finish the random event Sea Plane first.', also: 'seaplane' },
  { word: 'BUBBLES', icon: 'sub', name: 'Submarine (Kraken)', does: 'Only in deep water.', group: 'Aircraft and boats', first: 'Finish the Wildlife Photography Challenge first.', also: 'submarine sub' },
  { word: 'JRTALENT', icon: 'director', name: 'Director Mode', does: 'Make your own scenes. Save first, it leaves your game.', group: 'Extras', also: 'director movie' },
  { word: 'EMPDROP', icon: 'phone', name: 'Black phones', does: 'A phone blows up in the sky and everyone near gets a black one.', group: 'Extras', dial: '1-999-367-3767', also: 'black cellphones emp drop' },
];
export const GROUPS = [...new Set(CHEATS.map(c => c.group))];

const KEYPAD = 'abc2def3ghi4jkl5mno6pqrs7tuv8wxyz9';
/** The in-game phone number: 1-999 and the word on the keypad. */
export const dial = (c: Cheat) => {
  if (c.dial) return c.dial;
  const n = [...c.word.toLowerCase()].map(l => (/\d/.test(l) ? l : KEYPAD.slice(KEYPAD.indexOf(l)).match(/\d/)![0])).join('');
  return '1-999-' + n.slice(0, 3) + '-' + n.slice(3);
};
const PS: Record<string, string> = { X: 'cross', C: 'circle', S: 'square', T: 'triangle', 1: 'L1', 2: 'L2', 3: 'R1', 4: 'R2', U: 'up', D: 'down', L: 'left', R: 'right' };
/** The code as <Btn> wants it: "circle L1 triangle". */
export const buttons = (code: string) => [...code].map(k => PS[k]).join(' ');
