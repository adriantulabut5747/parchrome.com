// The gun builds on /call-of-duty-mobile/attachments (and the lobby's build counts). Add or change a build here.
// Only real ones: our own are read off our Gunsmith screenshots, the rest off the named creator's video.
// A Gunsmith code names its slots: 1 Muzzle, 2 Barrel ... 9 Rear Grip, then a letter for the part, so a code must have
// exactly the slots in `parts` (tests/codm.test.mjs checks every one). No code shared = no `code`; never make one up.
export const SLOTS = ['Muzzle', 'Barrel', 'Optic', 'Stock', 'Perk', 'Laser', 'Underbarrel', 'Ammunition', 'Rear Grip'] as const;
export type Slot = (typeof SLOTS)[number];
export type Mode = 'multiplayer' | 'battleroyale';

export interface Source { by: string; when?: string; url?: string; shot?: string }
export interface Build extends Source { parts: Partial<Record<Slot, string>>; code?: string; note?: string }
export interface Gun {
  name: string; type: string;
  /** its picture on the Call of Duty Wiki (images/...), as Gun Stats shows it */
  img: string;
  /** our own picture of it, art/<name>.webp */
  art?: string;
  multiplayer?: Build; battleroyale?: Build;
}

/** The address's ?type= codes, in the page's order: [code, tab, heading, one gun, lobby icon]. */
export const TYPES = [
  ['ar', 'Assault', 'Assault rifles', 'Assault rifle', 'ar'], ['smg', 'SMG', 'SMGs', 'SMG', 'smg'],
  ['sr', 'Sniper', 'Snipers', 'Sniper rifle', 'sniper'], ['lmg', 'LMG', 'LMGs', 'LMG', 'lmg'],
  ['sg', 'Shotgun', 'Shotguns', 'Shotgun', 'shotgun'], ['marksman', 'Marksman', 'Marksman rifles', 'Marksman rifle', 'marksman'],
  ['pistol', 'Pistol', 'Pistols', 'Pistol', 'pistol'],
] as const;

const video = (id: string, by: string, when: string): Source => ({ by, when, url: 'https://www.youtube.com/watch?v=' + id });
const page = (path: string, when: string): Source => ({ by: 'BestLoadout', when, url: 'https://bestloadout.com/mobile/loadouts/' + path });
const ours = (file: string): Source => ({ by: 'Parchrome', shot: `/callofdutymobile-icons/${file}.jpg` });

const IFERG = video('aNYTlS8X4xI', 'iFerg', 'Season 11');
const BOBBY = video('4bchWINmpsQ', 'Bobby Plays', 'Season 11');
const STRANGE = video('82M_J4VqBYE', 'Strange One Gaming', 'Season 11');
const WORLDS = video('eY8vTtq8X6w', 'Space', 'World Championship');
const DARKLORD = video('2qsDYoUWe_w', 'DarkLord Plays', 'Season 10');
const EXPLOSIVE = video('HowrXDPYM4c', 'Explosive YT', 'Season 10');
const EXPLOSIVE_9 = video('lUmmFbMiyR8', 'Explosive YT', 'Season 9');
const aayush = (id: string, when: string) => video(id, 'UnknwnAayush', when);

const USS9: Build = {
  ...ours('uss9'), note: 'Fast firing, for close range rushes',
  parts: { Muzzle: 'Monolithic Suppressor', Barrel: 'FSS Carbine Pro', Optic: 'Classic Red Dot Sight', Stock: 'FORGE TAC Ultralight', Ammunition: '50 Round Reload' },
};
const TUNDRA: Build = {
  ...ours('tunra'), note: 'Aims fast and barely sways', code: 'LW3-Tundra-2C4B8A9A',
  parts: { Barrel: '26.5" Cavalry Lancer', Stock: 'Tactical Stock', Ammunition: '7 Rnd', 'Rear Grip': 'Rustle Grip Tape' },
};

/** In the page's order: by type, ours first, then the newest season. */
export const GUNS: Gun[] = [
  {
    name: 'AK117', type: 'ar', img: '3/32/AK117_Gunsmith_CoDM.png', art: 'gun-ak117',
    multiplayer: {
      ...ours('ak117'), note: 'Fast, and accurate at mid range', code: 'AK117-1A2A4A8B9C',
      parts: { Muzzle: 'Tactical Suppressor', Barrel: 'MIP Light Barrel (Short)', Stock: 'No Stock', Ammunition: '48 Round Extended Mag', 'Rear Grip': 'Stippled Grip Tape' },
    },
    battleroyale: { ...EXPLOSIVE, code: 'AK117-1G2C6C7D8B', parts: { Muzzle: 'MIP Light Muzzle Brake', Barrel: 'OWC Marksman', Laser: 'OWC Laser - Tactical', Underbarrel: 'Ranger Foregrip', Ammunition: '48 Round Extended Mag' } },
  },
  {
    name: 'AK-47', type: 'ar', img: '5/5e/AK-47_Gunsmith_CoDM.png',
    multiplayer: { ...BOBBY, parts: { Barrel: 'OWC Ranger', Stock: 'No Stock', Laser: 'OWC Laser - Tactical', Ammunition: '5.45 Caliber Ammo', 'Rear Grip': 'Granulated Grip Tape' } },
    battleroyale: { ...video('ZK8AeH2LVjs', 'DeepanshuCODYT', 'Season 11'), parts: { Barrel: 'Grip Barrel', Stock: 'MIP Strike Stock', Laser: 'OWC Laser - Tactical', Ammunition: '5.45 Caliber Ammo', 'Rear Grip': 'Granulated Grip Tape' } },
  },
  {
    name: 'BAL-27', type: 'ar', img: '5/51/BAL-27_Gunsmith_CoDM.png',
    multiplayer: { ...WORLDS, code: 'BAL-27-1C2C4A5A8A', parts: { Muzzle: 'Polarfire-S', Barrel: 'Crown-H3 Barrel', Stock: 'Clarent Light Stock', Perk: 'FMJ', Ammunition: '60 Round Reload' } },
    battleroyale: { ...EXPLOSIVE, code: 'BAL-27-1J2C4C7R8A', parts: { Muzzle: 'Quartermaster Suppressor', Barrel: 'Crown-H3 Barrel', Stock: 'Sandbar Heavy Stock', Underbarrel: 'Bruen Warrior Grip', Ammunition: '60 Round Reload' } },
  },
  {
    name: 'BP50', type: 'ar', img: '2/2c/BP50_model_CoDMobile.png',
    multiplayer: { ...page('ar/bp50-new-version-for-cod-mobile-season-11', 'Season 11'), code: 'BP50-1D2C4B8B9H', parts: { Muzzle: 'Maxim Silencer', Barrel: 'LEROY 438mm Rapid', Stock: 'LEROY Custom', Ammunition: '.30 Russian Short 60 Round Drums', 'Rear Grip': 'Stippled Grip' } },
  },
  {
    name: 'ISO Hemlock', type: 'ar', img: '6/6a/ISO_Hemlock_Gunsmith_CoDM.png',
    multiplayer: { ...STRANGE, parts: { Muzzle: 'Polarfire-S', Barrel: 'Fielder-T50', Stock: 'ISO Stockless MOD', Laser: 'Corio LAZ-44 V3', Ammunition: '45 Round Mags' } },
    battleroyale: { ...EXPLOSIVE, code: 'ISO Hemlock-1C2E3U7O8A', parts: { Muzzle: 'Polarfire-S', Barrel: 'Fielder-T50', Optic: 'Schlager 3.4X', Underbarrel: 'Bruen Warrior Grip', Ammunition: '45 Round Mags' } },
  },
  {
    name: 'Kilo 141', type: 'ar', img: '7/78/Kilo_141_Gunsmith_CoDM.png',
    multiplayer: { ...DARKLORD, parts: { Muzzle: 'Monolithic Suppressor', Stock: 'No Stock', Laser: 'OWC Laser - Tactical', Ammunition: 'Large Extended Mag', 'Rear Grip': 'Granulated Grip Tape' } },
    battleroyale: { ...EXPLOSIVE, code: 'Kilo 141-1C2B6C7D8B', parts: { Muzzle: 'Monolithic Suppressor', Barrel: 'OWC Marksman', Laser: 'OWC Laser - Tactical', Underbarrel: 'Ranger Foregrip', Ammunition: 'Large Extended Mag' } },
  },
  {
    name: 'Peacekeeper MK2', type: 'ar', img: '7/78/Peacekeeper_MK2_model_CoDMobile.png',
    multiplayer: { ...DARKLORD, parts: { Muzzle: 'Agency Suppressor', Barrel: 'Taskforce Barrel', Stock: 'Agile Stock', Ammunition: 'Double Stack Mag', 'Rear Grip': 'Firm Grip Tape' } },
  },
  {
    name: 'Maddox', type: 'ar', img: '8/8c/Maddox_model_CoDMobile.png',
    multiplayer: { ...aayush('rLBfOPFWxHs', 'Season 9'), code: 'Maddox-2B4A6C8E9C', parts: { Barrel: 'Reinforced Heavy Barrel', Stock: 'YKM Combat Stock', Laser: 'Aim Assist Laser', Ammunition: 'Fast Extended Mag A', 'Rear Grip': 'Task Force Grip' } },
  },
  {
    name: 'M4', type: 'ar', img: 'b/b6/M4_Gunsmith_CoDM.png',
    multiplayer: { ...aayush('ftaEfIVu7Sk', 'Season 8'), code: 'M4-1C2C4A6C8A', parts: { Muzzle: 'Monolithic Suppressor', Barrel: 'OWC Ranger', Stock: 'No Stock', Laser: 'OWC Laser - Tactical', Ammunition: '40 Round Extended Mag' } },
    battleroyale: { ...video('cchL3HtRT7Y', 'DeepanshuCODYT', 'Season 10'), parts: { Muzzle: 'MIP Light Flash Guard', Barrel: 'OWC Marksman', Laser: 'OWC Laser - Tactical', Underbarrel: 'Ranger Foregrip', Ammunition: '40 Round Extended Mag' } },
  },
  {
    name: 'Type 19', type: 'ar', img: '0/07/Type_19_model_CoDMobile.png',
    multiplayer: { ...page('ar/type-19-type-19-cod-mobile-loadout', 'July 2026'), code: 'Type 19-1D2A4C7G9C', parts: { Muzzle: 'North-Industry Heavyweight Suppressor', Barrel: 'Accurate/Supportive Long Barrel', Stock: 'Steady Stock', Underbarrel: 'Laser Integrated Foregrip', 'Rear Grip': 'Polymer Grip' } },
  },
  {
    name: 'Lachmann-556', type: 'ar', img: 'b/b5/Lachmann-556_Gunsmith_CoDM.png',
    multiplayer: { ...page('ar/lachmann-556-lachmann-556-cod-mobile-loadout', 'July 2026'), code: 'Lachmann-556-1C2B4A6C7S', parts: { Muzzle: 'Polarfire-S', Barrel: 'Lachmann Nova Barrel', Stock: 'LM-S Factory G79 Stock', Laser: 'Corio LAZ-44 V3', Underbarrel: 'Cornerstone Bipod' } },
  },
  {
    name: 'Oden', type: 'ar', img: 'd/d1/Oden_Gunsmith_CoDM.png',
    battleroyale: { ...EXPLOSIVE, code: 'Oden-1D2C6C7D8D', parts: { Muzzle: 'Monolithic Suppressor', Barrel: 'OWC Marksman', Laser: 'OWC Laser - Tactical', Underbarrel: 'Ranger Foregrip', Ammunition: 'Large Extended Mag B' } },
  },
  { name: 'USS 9', type: 'smg', img: 'b/b4/USS_9_model_CoDMobile.png', art: 'gun-uss9', multiplayer: USS9, battleroyale: USS9 },
  {
    name: 'Static-HV', type: 'smg', img: 'a/a2/Static-HV_Gunsmith_CoDM.png',
    multiplayer: { ...IFERG, parts: { Muzzle: 'Polarfire-S', Barrel: 'Garrote-8 Long Barrel', Laser: 'Kimura RYL33 Laser Light', Underbarrel: 'Chewk Angled Grip', 'Rear Grip': 'SK24 Grip' } },
    battleroyale: { ...EXPLOSIVE, code: 'Static-HV-1J2B4B5I7O', parts: { Muzzle: 'Quartermaster Suppressor', Barrel: 'Garrote-8 Long Barrel', Stock: 'SL Tac Hive V.4 Stock', Perk: 'Akimbo', Underbarrel: 'OP-X9 Foregrip' } },
  },
  {
    name: 'Switchblade X9', type: 'smg', img: 'a/a0/Switchblade_X9_model_CoDMobile.png',
    multiplayer: { ...IFERG, parts: { Barrel: 'MIP Extended Light Barrel', Stock: 'OWC Skeleton Stock', Laser: 'OWC Laser - Tactical', Ammunition: 'Extended Mag A', 'Rear Grip': 'Granulated Grip Tape' } },
    battleroyale: { ...page('smg/switchblade-x9-top-meta-tier-s-loadout-close-range-for-cod-mobile-br', 'October 2026'), code: 'Switchblade X9-1C2C6C7C9B', parts: { Muzzle: 'Monolithic Suppressor', Barrel: 'MIP Extended Light Barrel', Laser: 'OWC Laser - Tactical', Underbarrel: 'Ranger Foregrip', 'Rear Grip': 'Rubberized Grip Tape' } },
  },
  {
    name: 'VMP', type: 'smg', img: '9/91/VMP_Gunsmith_CoDM.png',
    multiplayer: { ...BOBBY, parts: { Barrel: 'Heavy Barrel', Perk: 'Rapid Fire', Underbarrel: 'VX Pineapple Grip', Ammunition: 'Fast Extended Mag', 'Rear Grip': 'Phoenix Grip Set' } },
  },
  {
    name: 'Fennec', type: 'smg', img: '3/3e/Fennec_model_CoDMobile.png',
    multiplayer: { ...aayush('Kx2m7KTfmcE', 'November 2026'), code: 'Fennec-1C6C7C8A9A', parts: { Muzzle: 'Monolithic Suppressor', Laser: 'OWC Laser - Tactical', Underbarrel: 'Operator Foregrip', Ammunition: 'Extended Mag A', 'Rear Grip': 'Granulated Grip Tape' } },
  },
  {
    name: 'FSS Hurricane', type: 'smg', img: '3/36/FSS_Hurricane_Gunsmith_CoDM.png',
    multiplayer: { ...STRANGE, parts: { Muzzle: 'Polarfire-S', Barrel: 'FTAC Coldforge 16" Barrel', Stock: 'Demo Quicksilver Stock', Perk: 'Sleight of Hand', Underbarrel: 'Merc Foregrip' } },
  },
  { name: 'LW3-Tundra', type: 'sr', img: '6/69/LW3-Tundra_model_CoDMobile.png', art: 'gun-tundra', multiplayer: TUNDRA, battleroyale: TUNDRA },
  {
    name: 'Signal 50', type: 'sr', img: '9/96/Signal_50_Gunsmith_CoDM.png',
    multiplayer: { ...aayush('sAQRUjiLTw8', 'Season 10'), code: 'Signal 50-5A6D7J8A9C', parts: { Perk: 'FMJ', Laser: '1mW Quick Fire Laser', Underbarrel: 'Paracord Grip', Ammunition: '7 Round Mags', 'Rear Grip': 'SA Finesse Grip' } },
  },
  {
    name: '3-Line Rifle', type: 'sr', img: '0/0f/3-Line_Rifle_Gunsmith_CoDM.png',
    multiplayer: { ...page('sniper/3-line-3-line-loadout-cod-mobile', 'July 2026'), code: '3-Line Rifle-1A2B4A7C8C', parts: { Muzzle: 'MK.2 Stabilizer', Barrel: 'Kovalevskaya 820mm R1MN', Stock: 'Empress Marksman', Underbarrel: 'SMLE Pistol Grip', Ammunition: '.30-06 20 Round Mags' } },
  },
  {
    name: 'DL Q33', type: 'sr', img: 'd/d0/DL_Q33_Gunsmith_CoDM.png',
    battleroyale: { ...EXPLOSIVE_9, code: 'DL Q33-2A4C5B6A8C', parts: { Barrel: 'MIP Light', Stock: 'MIP Strike Stock', Perk: 'Sleight of Hand', Laser: 'OWC Laser - Tactical', Ammunition: 'Maevwat Omega-1' } },
  },
  {
    name: 'DP27', type: 'lmg', img: '8/85/DP27_Gunsmith_CoDM.png',
    multiplayer: { ...IFERG, parts: { Muzzle: 'Recoil Booster', Barrel: 'Kovalevskaya 604mm', Stock: 'ZAC S2M', Ammunition: '.30-06 63 Round Pans', 'Rear Grip': 'Granular Grip' } },
  },
  {
    name: 'Hades', type: 'lmg', img: '1/14/Hades_model_CoDMobile.png',
    battleroyale: { ...EXPLOSIVE, code: 'Hades-1F2B5E6C7A', parts: { Muzzle: 'RTC Muzzle Brake', Barrel: 'Rapid Fire Barrel', Perk: 'Disable', Laser: 'Aim Assist Laser', Underbarrel: 'Crossbar' } },
  },
  {
    name: 'KRM-262', type: 'sg', img: '', art: 'gun-krm262',
    multiplayer: {
      ...ours('krm'), note: 'One-shot slugs, quicker reload', code: 'KRM-262-1C2A4A5E6B',
      parts: { Muzzle: 'Marauder Suppressor', Barrel: 'RTC Light Extended Barrel', Stock: 'No Stock', Perk: 'Speed Up Kill', Laser: 'MIP Laser 5mW' },
    },
  },
  {
    name: 'BY15', type: 'sg', img: '4/4f/BY15_Gunsmith_CoDM.png',
    multiplayer: { ...IFERG, parts: { Muzzle: 'Marauder Suppressor', Barrel: 'RTC Extended Light Barrel', Laser: 'OWC Laser - Tactical', Ammunition: '500gr Slug', 'Rear Grip': 'Granulated Grip Tape' } },
    battleroyale: { ...EXPLOSIVE_9, code: 'BY15-1C2A4A6B9A', parts: { Muzzle: 'Marauder Suppressor', Barrel: 'RTC Extended Light Barrel', Stock: 'No Stock', Laser: 'MIP Laser 5mW', 'Rear Grip': 'Granulated Grip Tape' } },
  },
  {
    name: 'HS0405', type: 'sg', img: 'c/cd/HS0405_model_CoDMobile.png',
    multiplayer: { ...WORLDS, parts: { Muzzle: 'Choke', Barrel: 'RTC Extended Light Barrel', Stock: 'No Stock', Perk: 'Speed Up Kill', 'Rear Grip': 'Granulated Grip Tape' } },
  },
  {
    name: 'Striker', type: 'sg', img: '7/72/Striker_Gunsmith_CoDM.png',
    battleroyale: { ...EXPLOSIVE, code: 'Striker-1F2D5D6B8A', parts: { Muzzle: 'Choke', Barrel: 'OWC Marksman', Perk: 'Disable', Laser: 'MIP Laser 5mW', Ammunition: '16 Round Extended Reload Case' } },
  },
  {
    name: 'SKS', type: 'marksman', img: '9/9e/SKS_Gunsmith_CoDM.png',
    multiplayer: { ...WORLDS, code: 'SKS-1A2B4C5A8A', parts: { Muzzle: 'Tactical Suppressor', Barrel: 'MIP Extended Light Barrel', Stock: 'MIP Stalker Stock', Perk: 'FMJ', Ammunition: 'Extended Mag A' } },
  },
  {
    name: 'Type 63', type: 'marksman', img: '7/7d/Type_63_model_CoDMobile.png',
    multiplayer: { ...IFERG, parts: { Barrel: '21.5" Task Force', Stock: 'Bandit Stock', Underbarrel: 'Spetsnaz Ergonomic Grip', Ammunition: '30 Rnd', 'Rear Grip': 'Firm Grip Tape' } },
  },
  {
    name: 'J358', type: 'pistol', img: 'b/bc/J358_Gunsmith_CoDM.png',
    multiplayer: { ...page('pistol/j358-j358-cod-mobile-loadout', 'July 2026'), code: 'J358-1B2C6A8B9F', parts: { Muzzle: 'MIP Light Flash Guard', Barrel: 'J358 Long', Laser: 'RTC Laser 1mW', Ammunition: 'Stopping Power Reload', 'Rear Grip': 'Hammer Grip' } },
  },
];

/** "USS-9", "uss 9" and "USS9" are the same gun. */
export const flat = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

/** Guns with a build in this mode, of this type ('' = all), that match what was typed (a gun, a part or a creator). */
export function findGuns(mode: Mode, type: string, query: string): Gun[] {
  const q = flat(query);
  return GUNS.filter(g => {
    const b = g[mode];
    return !!b && (!type || g.type === type) && (!q || [g.name, b.by, ...Object.values(b.parts)].some(s => flat(s).includes(q)));
  });
}
