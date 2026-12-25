// Every cheat of GTA 5's story. The button codes were checked against the game's own test (cheat_controller in its scripts), the
// words and phone numbers against PC Gamer and GamesRadar.
export type Group = 'You' | 'Fighting' | 'Wanted level' | 'World' | 'Cars and bikes' | 'Aircraft and boats' | 'Extras';
export interface Cheat {
  word: string; /** Its painted picture. */ icon: string; name: string; does: string; group: Group;
  /** The buttons in short: X cross, C circle, S square, T triangle, 1 L1, 2 L2, 3 R1, 4 R2, U D L R the D-pad. None = only typed or phoned. */ code?: string;
  /** Turn it off by entering it again. */ off?: boolean; /** What must be done first. */ first?: string; /** Not a word but a number. */ dial?: string; also?: string;
}
export const CHEATS: Cheat[] = [
  { word: 'TURTLE', icon: 'heart', name: 'Full health and armor', does: 'Fills both at once. It also repairs the car you sit in.', group: 'You', code: 'C1T4XSCRS111', also: 'heal life max' },
  { word: 'PAINKILLER', icon: 'shield', name: 'Invincible', does: 'Nothing hurts you for five minutes. A clock counts down on screen.', group: 'You', code: 'RXRLR3RLXT', also: 'god mode immortal' },
  { word: 'POWERUP', icon: 'power', name: 'Refill special ability', does: 'The yellow bar is full again.', group: 'You', code: 'XXS31XRLX', also: 'ability recharge' },
  { word: 'CATCHME', icon: 'run', name: 'Run faster', does: 'Sprint at a silly speed.', group: 'You', code: 'TLRR21S', off: true, also: 'fast run speed' },
  { word: 'GOTGILLS', icon: 'swim', name: 'Swim faster', does: 'The same in the water.', group: 'You', code: 'LL1RR4L2R', off: true, also: 'fast swim' },
  { word: 'HOPTOIT', icon: 'jump', name: 'Super jump', does: 'Hold jump to go higher. Not indoors.', group: 'You', code: 'LLTTRRLRS34', off: true, also: 'high jump' },
  { word: 'SKYDIVE', icon: 'parachute', name: 'Parachute', does: 'Puts one on your back.', group: 'You', code: 'LR12344LLR1', also: 'chute' },
  { word: 'SKYFALL', icon: 'fall', name: 'Fall from the sky', does: 'Drops you from very high, with no parachute. Tilt forward and land on your belly, and you live.', group: 'You', code: '1234LRLR1234LRLR', also: 'freefall' },
  { word: 'LIQUOR', icon: 'drunk', name: 'Drunk', does: 'The view sways and you stumble.', group: 'You', code: 'TRRLRSCL', off: true, also: 'drunk mode' },
  { word: 'TOOLUP', icon: 'guns', name: 'Weapons and ammo', does: 'Knife, SMG, assault rifle, pump shotgun and sniper rifle with ammo, 5 grenades and 5 rockets.', group: 'Fighting', code: 'T4L1XRTDS111', also: 'guns weapon' },
  { word: 'HIGHEX', icon: 'blast', name: 'Explosive bullets', does: 'Every bullet blows up where it lands.', group: 'Fighting', code: 'RSXL34LRR111', off: true, also: 'bang bang ammo rounds' },
  { word: 'INCENDIARY', icon: 'fire', name: 'Flaming bullets', does: 'Every bullet sets things on fire.', group: 'Fighting', code: '13S3L43LSR11', off: true, also: 'fire ammo rounds' },
  { word: 'HOTHANDS', icon: 'fist', name: 'Explosive punches', does: 'One punch is a bomb. It pushes you back too.', group: 'Fighting', code: 'RLXT3CCC2', off: true, also: 'melee fist' },
  { word: 'DEADEYE', icon: 'aim', name: 'Slow motion aim', does: 'Time slows down while you aim. Enter it up to three times for more, a fourth time turns it off.', group: 'Fighting', code: 'S23TLS2RX', also: 'slowmo slow-mo' },
  { word: 'LAWYERUP', icon: 'star-minus', name: 'Lose a star', does: 'One star less. Not when the game itself gave you the stars.', group: 'Wanted level', code: '33C4RLRLRL', also: 'police cops lower stars' },
  { word: 'FUGITIVE', icon: 'star-plus', name: 'Gain a star', does: 'One star more.', group: 'Wanted level', code: '33C4LRLRLR', also: 'police cops raise stars' },
  { word: 'MAKEITRAIN', icon: 'weather', name: 'Change the weather', does: 'The next weather each time: very sunny, clear, cloudy, smoggy, overcast, rain, thunder, clearing up, and snow at the end.', group: 'World', code: '4X11222S', also: 'rain snow thunder sun' },
  { word: 'SLOWMO', icon: 'slow', name: 'Slow motion', does: 'The whole world slows down. Enter it up to three times for more, a fourth time turns it off.', group: 'World', code: 'TLRRS43', also: 'slow-mo time' },
  { word: 'FLOATER', icon: 'moon', name: 'Moon gravity', does: 'Cars float when they leave the ground.', group: 'World', code: 'LL131RL1L', off: true, also: 'low gravity' },
  { word: 'SNOWDAY', icon: 'ice', name: 'Slidey cars', does: 'Every car drives as if it were on ice.', group: 'World', code: 'T33L3141', off: true, also: 'drift slippery' },
  { word: 'COMET', icon: 'sports', name: 'Comet', does: 'A fast sports car.', group: 'Cars and bikes', code: '3C4R12XXS3', also: 'pfister sports car' },
  { word: 'RAPIDGT', icon: 'coupe', name: 'Rapid GT', does: 'A fast sports car with a big front.', group: 'Cars and bikes', code: '41CR13RLC4', also: 'dewbauchee sports car' },
  { word: 'VINEWOOD', icon: 'limo', name: 'Stretch', does: 'A long limousine.', group: 'Cars and bikes', code: '4R2LL31CR', also: 'limo limousine' },
  { word: 'TRASHED', icon: 'truck', name: 'Trashmaster', does: 'A garbage truck. Good for a roadblock.', group: 'Cars and bikes', code: 'C3C3LL31CR', also: 'garbage truck' },
  { word: 'HOLEIN1', icon: 'cart', name: 'Caddy', does: 'A golf cart.', group: 'Cars and bikes', code: 'C1L32X31CX', also: 'golf cart' },
  { word: 'OFFROAD', icon: 'dirtbike', name: 'Sanchez', does: 'A dirt bike, the best way up a hill.', group: 'Cars and bikes', code: 'CX1CC1C34211', also: 'dirt bike motorcycle' },
  { word: 'ROCKET', icon: 'streetbike', name: 'PCJ-600', does: 'A fast street bike.', group: 'Cars and bikes', code: '3RLR4LRSR211', also: 'motorcycle' },
  { word: 'BANDIT', icon: 'bmx', name: 'BMX', does: 'A bicycle for tricks.', group: 'Cars and bikes', code: 'LLRRLRSCT34', also: 'bike bicycle' },
  { word: 'DEATHCAR', icon: 'muscle', name: 'Duke O’Death', does: 'An armored muscle car.', group: 'Cars and bikes', first: 'Finish the random event Duel first. Some older versions only have it for returning players.', also: 'armored duke' },
  { word: 'BUZZOFF', icon: 'heli', name: 'Buzzard', does: 'A helicopter with guns and rockets.', group: 'Aircraft and boats', code: 'CC1CCC123TCT', also: 'attack helicopter chopper' },
  { word: 'BARNSTORM', icon: 'stunt', name: 'Stunt plane', does: 'A small plane that turns fast.', group: 'Aircraft and boats', code: 'CR12L311LLXT', also: 'mallard' },
  { word: 'FLYSPRAY', icon: 'duster', name: 'Duster', does: 'An old crop plane.', group: 'Aircraft and boats', code: 'RL333LTTXC11', also: 'plane' },
  { word: 'EXTINCT', icon: 'seaplane', name: 'Dodo', does: 'A plane that lands on water.', group: 'Aircraft and boats', first: 'Finish the random event Sea Plane first. Some older versions only have it for returning players.', also: 'seaplane' },
  { word: 'BUBBLES', icon: 'sub', name: 'Kraken', does: 'A small submarine. Only in deep water.', group: 'Aircraft and boats', first: 'Finish the Wildlife Photography Challenge first. Some older versions only have it for returning players.', also: 'submarine sub' },
  { word: 'JRTALENT', icon: 'director', name: 'Director Mode', does: 'Makes your own scenes, as any character or animal. Save first, it leaves your game.', group: 'Extras', also: 'director movie' },
  { word: 'EMPDROP', icon: 'phone', name: 'Black phones', does: 'A phone blows up in the sky and everyone nearby gets a black phone. Only by phone.', group: 'Extras', dial: '1-999-367-3767', also: 'black cellphones emp drop' },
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
