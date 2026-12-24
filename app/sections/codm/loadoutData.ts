// THE CODM LOADOUTS (checked Dec 23 2026). SWAP BY HAND when a season changes the guns.
// Every build is one a creator showed on video: `by`, the season it is for, the video. The attachment lists were written
// down by bestloadout.com/mobile. Never add a build without its video, and never an import code nobody copied from the game.
// Perks, lethal, tactical (KITS) and the Battle Royale perk and class are OUR picks. Perk colours: callofduty.fandom.com.
// Order in a group = how many of the Season 11 lists name the gun. `gun` = its name in codm-weapons.json, for the picture.

export type Slot = 'Muzzle' | 'Barrel' | 'Optic' | 'Stock' | 'Laser' | 'Underbarrel' | 'Ammunition' | 'Rear Grip' | 'Perk';
export type Parts = Partial<Record<Slot, string>>;
export interface Build { by: string; season: number; video: string; parts: Parts }
export type Kind = 'SMG' | 'Assault rifle' | 'LMG' | 'Shotgun' | 'Marksman' | 'Sniper';
export type Range = 'Close range' | 'Mid range' | 'Long range';
export interface Gun { gun: string; kind: Kind; builds: Build[] }
export interface Loadout extends Gun { id: string; range: Range; say: string; second?: Gun; perk?: [name: string, why: string]; role?: [name: string, why: string] }

export const CHECKED = 'December 23';

const from = (by: string, season: number, video: string) => (parts: Parts): Build => ({ by, season, video, parts });
const iferg = from('iFerg', 11, 'aNYTlS8X4xI'), bobby = from('Bobby Plays', 11, '4bchWINmpsQ'), strange = from('Strange One', 11, '82M_J4VqBYE');
const explosive = from('Explosive YT', 10, 'HowrXDPYM4c');

/** Perks (red, green, blue), lethal and tactical for a Multiplayer class, by how far you fight. */
export const KITS: Record<Range, [string, string, string, string, string]> = {
  'Close range': ['Lightweight', 'Quick Fix', 'Dead Silence', 'C4', 'Stim Shot'],
  'Mid range': ['Flak Jacket', 'Toughness', 'Dead Silence', 'Frag Grenade', 'Trophy System'],
  'Long range': ['Flak Jacket', 'Toughness', 'Alert', 'Trip Mine', 'Heartbeat Sensor'],
};

export const MP: Loadout[] = [
  { id: 'static-hv', gun: 'Static-HV', kind: 'SMG', range: 'Close range', say: 'Season 11 cut its range and aim assist, so keep the fight close.', builds: [
    iferg({ Muzzle: 'Polarfire-S', Barrel: 'Garrote-8 Long Barrel', Laser: 'Kimura RYL33 Laser Light', Underbarrel: 'Chewk Angled Grip', 'Rear Grip': 'SK24 Grip' }),
    bobby({ Muzzle: 'Polarfire-S', Barrel: 'Garrote-8 Long Barrel', Stock: 'Spry 34 Light Stock', Laser: '1mW Quick Fire Laser', 'Rear Grip': 'Warcat 90 Grip' }),
    strange({ Muzzle: 'Polarfire-S', Barrel: 'Garrote-8 Long Barrel', Stock: 'FSS Guardian Stock', Laser: 'Corio LAZ-44 V3', Underbarrel: 'Merc Foregrip' }),
  ] },
  { id: 'switchblade-x9', gun: 'Switchblade X9', kind: 'SMG', range: 'Close range', say: 'It fires fast and runs dry fast, so both builds add a bigger magazine.', builds: [
    iferg({ Barrel: 'MIP Extended Light Barrel', Stock: 'OWC Skeleton Stock', Laser: 'OWC Laser - Tactical', Ammunition: 'Extended Mag A', 'Rear Grip': 'Granulated Grip Tape' }),
    bobby({ Muzzle: 'Monolithic Suppressor', Barrel: 'MIP Extended Light Barrel', Stock: 'OWC Skeleton Stock', Ammunition: 'Extended Mag A', 'Rear Grip': 'Granulated Grip Tape' }),
  ] },
  { id: 'uss-9', gun: 'USS 9', kind: 'SMG', range: 'Close range', say: 'Hits hard for an SMG. Three chest shots kill up close.', builds: [
    iferg({ Muzzle: 'Monolithic Suppressor', Barrel: 'FSS Carbine Pro', Stock: 'No Stock', Ammunition: '.41 AE 32-Round Mags', 'Rear Grip': 'Granulated Grip Tape' }),
    bobby({ Muzzle: 'Monolithic Suppressor', Barrel: 'OWC Marksman', Stock: 'YKM Light Stock', Ammunition: '32 Round Fast Reload', 'Rear Grip': 'Granulated Grip Tape' }),
  ] },
  { id: 'fss-hurricane', gun: 'FSS Hurricane', kind: 'SMG', range: 'Close range', say: 'Holds 50 bullets without a magazine attachment.', builds: [
    strange({ Muzzle: 'Polarfire-S', Barrel: 'FTAC Coldforge 16" Barrel', Stock: 'Demo Quicksilver Stock', Underbarrel: 'Merc Foregrip', Perk: 'Sleight of Hand' }),
  ] },
  { id: 'vmp', gun: 'VMP', kind: 'SMG', range: 'Close range', say: 'Rapid Fire speeds up its shots. Best when you are right next to them.', builds: [
    bobby({ Barrel: 'Heavy Barrel', Underbarrel: 'VX Pineapple Grip', Ammunition: 'Fast Extended Mag', 'Rear Grip': 'Phoenix Grip Set', Perk: 'Rapid Fire' }),
  ] },
  { id: 'krm-262', gun: 'KRM-262', kind: 'Shotgun', range: 'Close range', say: 'The long barrel gives the shotgun a little more reach.', builds: [
    iferg({ Muzzle: 'Marauder Suppressor', Barrel: 'RTC Light Extended Barrel', Stock: 'No Stock', Laser: 'MIP Laser 5mW', Perk: 'Speed Up Kill' }),
  ] },
  { id: 'by15', gun: 'BY15', kind: 'Shotgun', range: 'Close range', say: 'Fires one heavy slug instead of pellets, so aim every shot.', builds: [
    iferg({ Muzzle: 'Marauder Suppressor', Barrel: 'RTC Extended Light Barrel', Laser: 'OWC Laser - Tactical', Ammunition: '500gr Slug', 'Rear Grip': 'Granulated Grip Tape' }),
  ] },
  { id: 'bal-27', gun: 'BAL-27', kind: 'Assault rifle', range: 'Mid range', say: 'The 60 round magazine doubles what it holds.', builds: [
    iferg({ Muzzle: 'Gauge-9 Mono', Barrel: 'Crown-H3 Barrel', Underbarrel: 'Chewk Angled Grip', Ammunition: '60 Round Reload', 'Rear Grip': 'Tidal Tac Grip' }),
    bobby({ Muzzle: 'Polarfire-S', Barrel: 'Crown-H3 Barrel', Stock: 'Clarent Light Stock', Laser: 'SZ 1mW PEQ', Ammunition: '60 Round Reload' }),
  ] },
  { id: 'dp27', gun: 'DP27', kind: 'LMG', range: 'Mid range', say: 'Season 11 made it reload and sprint faster.', builds: [
    iferg({ Muzzle: 'Recoil Booster', Barrel: 'Kovalevskaya 604mm', Stock: 'ZAC S2M', Ammunition: '.30-06 63 Round Pans', 'Rear Grip': 'Granular Grip' }),
    bobby({ Muzzle: 'Recoil Booster', Barrel: 'Kovalevskaya 604mm', Underbarrel: 'Carver Foregrip', Ammunition: '7.62x54mmR 105 Round Pans', Perk: 'Disable' }),
  ] },
  { id: 'ak-47', gun: 'AK-47', kind: 'Assault rifle', range: 'Mid range', say: 'Its 5.45 ammo hits harder since Season 11.', builds: [
    bobby({ Barrel: 'OWC Ranger', Stock: 'No Stock', Laser: 'OWC Laser - Tactical', Ammunition: '5.45 Caliber Ammo', 'Rear Grip': 'Granulated Grip Tape' }),
  ] },
  { id: 'type-63', gun: 'Type 63', kind: 'Marksman', range: 'Long range', say: 'Two chest shots kill at any distance.', builds: [
    iferg({ Barrel: '21.5" Task Force', Stock: 'Bandit Stock', Underbarrel: 'Spetsnaz Ergonomic Grip', Ammunition: '30 Rnd', 'Rear Grip': 'Firm Grip Tape' }),
    bobby({ Muzzle: 'GRU Silencer', Barrel: '16.4" Titanium', Stock: 'KGB Pad', 'Rear Grip': 'Airborne Elastic Wrap', Perk: 'FMJ' }),
  ] },
  { id: 'sks', gun: 'SKS', kind: 'Marksman', range: 'Long range', say: 'Two chest shots kill at any distance, a touch faster than the Type 63.', builds: [
    iferg({ Barrel: 'MIP Extended Light Barrel', Stock: 'MIP Stalker Stock', Ammunition: 'Extended Mag A', 'Rear Grip': 'Granulated Grip Tape', Perk: 'Disable' }),
  ] },
  { id: 'signal-50', gun: 'Signal 50', kind: 'Sniper', range: 'Long range', say: 'The free sniper from the Season 10 Battle Pass.', builds: [
    bobby({ Barrel: '21.5" Fluted Fifty', Stock: 'SO Inline Stock', Laser: '1mW Quick Fire Laser', 'Rear Grip': 'SA Finesse Grip', Perk: 'FMJ' }),
  ] },
];

/* ---------- Battle Royale: a gun for open ground and one for up close ---------- */
const STATIC: Gun = { gun: 'Static-HV', kind: 'SMG', builds: [explosive({ Muzzle: 'Quartermaster Suppressor', Barrel: 'Garrote-8 Long Barrel', Stock: 'SL Tac Hive V.4 Stock', Underbarrel: 'OP-X9 Foregrip', Perk: 'Akimbo' })] };
const STRIKER: Gun = { gun: 'Striker', kind: 'Shotgun', builds: [explosive({ Muzzle: 'Choke', Barrel: 'OWC Marksman', Laser: 'MIP Laser 5mW', Ammunition: '16 Round Extended Reload Case', Perk: 'Disable' })] };
const AK117: Gun = { gun: 'AK117', kind: 'Assault rifle', builds: [explosive({ Muzzle: 'MIP Light Muzzle Brake', Barrel: 'OWC Marksman', Laser: 'OWC Laser - Tactical', Underbarrel: 'Ranger Foregrip', Ammunition: '48 Round Extended Mag' })] };
// the classes: one player a squad can take each
const REFITTER: [string, string] = ['Refitter', 'Drops armor for the squad'], REWIND: [string, string] = ['Rewind', 'Jumps back to where you stood 8 seconds ago'];
const TRAPS: [string, string] = ['Trap Master', 'Slows and hurts whoever walks in'], SHOCK: [string, string] = ['Shock Wave', 'Knocks players and vehicles back'];

export const BR: Loadout[] = [
  { id: 'ak-47', gun: 'AK-47', kind: 'Assault rifle', range: 'Mid range', say: 'The newest build here, on the 5.45 ammo Season 11 made stronger.', second: STATIC, perk: ['Flinch Reduction', 'Less recoil and flinch'], role: REFITTER, builds: [
    from('DeepanshuCODYT', 11, 'ZK8AeH2LVjs')({ Barrel: 'Grip Barrel', Stock: 'MIP Strike Stock', Laser: 'OWC Laser - Tactical', Ammunition: '5.45 Caliber Ammo', 'Rear Grip': 'Granulated Grip Tape' }),
  ] },
  { id: 'ak117', ...AK117, range: 'Mid range', say: 'Fast and steady at mid range, with two guns in hand for the buildings.', second: STATIC, perk: ['Tracking Ammo', 'Marks whoever you hit'], role: REWIND },
  { id: 'hades', gun: 'Hades', kind: 'LMG', range: 'Mid range', say: 'Hold an angle and keep shooting while the squad moves.', second: STATIC, perk: ['Sustained Fire Correction', 'Steadier the longer you shoot'], role: SHOCK, builds: [
    explosive({ Muzzle: 'RTC Muzzle Brake', Barrel: 'Rapid Fire Barrel', Laser: 'Aim Assist Laser', Underbarrel: 'Crossbar', Perk: 'Disable' }),
  ] },
  { id: 'bal-27', gun: 'BAL-27', kind: 'Assault rifle', range: 'Mid range', say: '60 bullets for the open, a shotgun for the stairs.', second: STRIKER, perk: ['Flinch Reduction', 'Less recoil and flinch'], role: REWIND, builds: [
    explosive({ Muzzle: 'Quartermaster Suppressor', Barrel: 'Crown-H3 Barrel', Stock: 'Sandbar Heavy Stock', Underbarrel: 'Bruen Warrior Grip', Ammunition: '60 Round Reload' }),
  ] },
  { id: 'kilo-141', gun: 'Kilo 141', kind: 'Assault rifle', range: 'Mid range', say: 'Season 10 gave it more range and less flinch.', second: STATIC, perk: ['ADS Movement Speed', 'Move faster while you aim'], role: REFITTER, builds: [
    explosive({ Muzzle: 'Monolithic Suppressor', Barrel: 'OWC Marksman', Laser: 'OWC Laser - Tactical', Underbarrel: 'Ranger Foregrip', Ammunition: 'Large Extended Mag' }),
  ] },
  { id: 'oden', gun: 'Oden', kind: 'Assault rifle', range: 'Mid range', say: 'Slow shots that hit hard. Aim first, then fire.', second: STRIKER, perk: ['Precise Shot', 'More range and precision damage'], role: REFITTER, builds: [
    explosive({ Muzzle: 'Monolithic Suppressor', Barrel: 'OWC Marksman', Laser: 'OWC Laser - Tactical', Underbarrel: 'Ranger Foregrip', Ammunition: 'Large Extended Mag B' }),
  ] },
  { id: 'iso-hemlock', gun: 'ISO Hemlock', kind: 'Assault rifle', range: 'Long range', say: 'The only rifle here with a scope, for fights across a field.', second: STRIKER, perk: ['Ballistic Calibration', 'Your bullets fly faster'], role: TRAPS, builds: [
    explosive({ Muzzle: 'Polarfire-S', Barrel: 'Fielder-T50', Optic: 'Schlager 3.4X', Underbarrel: 'Bruen Warrior Grip', Ammunition: '45 Round Mags' }),
  ] },
  { id: 'dl-q33', gun: 'DL Q33', kind: 'Sniper', range: 'Long range', say: 'Its Omega-1 rounds daze whoever lives through the hit.', second: AK117, perk: ['Sniper Expert', 'Keeps the scope still'], role: TRAPS, builds: [
    from('Explosive YT', 9, 'lUmmFbMiyR8')({ Barrel: 'MIP Light', Stock: 'MIP Strike Stock', Laser: 'OWC Laser - Tactical', Ammunition: 'Maevwat Omega-1', Perk: 'Sleight of Hand' }),
  ] },
];

const TOP: Slot[] = ['Muzzle', 'Barrel', 'Optic', 'Stock'], UNDER: Slot[] = ['Laser', 'Underbarrel', 'Ammunition', 'Rear Grip'];
/** The game's Gunsmith layout: what sits over the gun and under it, muzzle to stock. The perk joins the shorter row, so five parts are always 3 and 2. */
export function rows(parts: Parts): [Slot[], Slot[]] {
  const top = TOP.filter(s => parts[s]), under = UNDER.filter(s => parts[s]);
  if (parts.Perk) (top.length <= under.length ? top : under).push('Perk');
  return [top, under];
}

/** A build as text, for a squad chat. */
export const asText = (g: Gun, b: Build) => [`${g.gun} (${b.by}, Season ${b.season})`, ...rows(b.parts).flat().map(s => `${s}: ${b.parts[s]}`)].join('\n');
