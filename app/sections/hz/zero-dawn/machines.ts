// The 27 machines of Zero Dawn and The Frozen Wilds that you can fight. Everything of the base game was read off the game's own Machine
// Catalogue (a film of every page of it) and held against the Horizon Wiki; the three of The Frozen Wilds are the wiki's.
// The seconds are the chapters of Jambomus's video, each looked at. Tallnecks can't be hurt and are left out.
import type { Kind, Machine, Words } from '../hunter';

const k = (n: string, weak: string, strong: string, cans = '', one?: 1): Kind => ({ n, weak, strong, cans, one });

export const WORDS: Words = {
  el: { F: 'Fire', Z: 'Freeze', S: 'Shock', C: 'Corruption' },
  can: { F: 'Blaze Canister', Z: 'Freeze Canister', S: 'Power Cell' },
  parts: {
    'Alarm Signal Antenna': 'It can’t call other machines.', Beak: 'It can’t pick loot off dead machines.', 'Cargo Sac': 'No more ice or fire from far away. It blows up when it breaks.', Cannon: 'No more cannon shots.', 'Concussion Sac': 'No more sonic blasts. The blast of air it lets out tears parts off machines close by.', 'Crate Holders': 'The cargo falls off.',
    'Dart Gun': 'No more darts.', 'Digging Arm': 'It can’t dig itself into the ground any more.', 'Disc Launcher': 'No more flying discs.', 'Drill Horns': 'No more attacks with the horns.', Engine: 'It can’t dive at you.', 'Excavation Horns': 'No more attacks with the horns.', 'Fire Sac': 'No more fire on its claws.', 'Fire Unit': 'No more fire, besides its claws.',
    'Flame Thrower': 'No more fire.', 'Force Loader': 'It can’t lift you or throw rocks.', 'Freeze Sac': 'No more ice from far away. It blows up when it breaks.', 'Frostclaw Freeze Sac': 'No more ice on its claws.', 'Freeze Unit': 'No more ice, besides its claws.', 'Fuel Sac': 'It can’t spit any more. The sac blows up when it breaks.', 'Grenade Launcher': 'No more grenades.', 'Gun Turret': 'A heavy machine gun.', Gullet: 'It can’t spit any more. The gullet blows up when it breaks.',
    'Heavy Cannon Turret': 'No more heavy cannon shots.', Horns: 'It can’t charge at you.', 'Lightning Gun': 'No more shock shots.', 'Mine Launcher': 'No more mines.', 'Power Generator': 'No more shock attacks and no shield. It blows up when it breaks.', 'Scorcher Power Generator': 'It blows up and hurts it badly.', 'Processing Unit': 'No more fire. It blows up when it breaks.',
    Radar: 'It can’t scan for you.', 'Ravager Cannon': 'No more cannon shots.', 'Repeater Cannon Turret': 'No more bursts from its cannons.', 'Rotor Blades': 'No more attacks with the horns.', 'Shield Claw': 'No more shield.', 'Spike Launcher': 'No more spikes from far away.', 'Stealth Generator': 'It can’t turn invisible.', 'Swarm Launcher': 'No more swarms of rockets.', Tail: 'No more tail attacks.', Wing: 'It can’t charge at you.',
  },
  spots: { 'Cooling Rods': 'Only open when it overheats. Fire makes that happen.', Core: 'Only open when it overheats.', 'Data Nexus': '', 'Exhaust Port': '', Eye: '', Heart: '', 'Heat Core': 'Only open when it overheats. Fire makes that happen.', Stabilizer: 'The machine falls on its side.' },
};

const START = 'From the story', SIGMA = 'Cauldron SIGMA', RHO = 'Cauldron RHO', XI = 'Cauldron XI', ZETA = 'Cauldron ZETA', EPSILON = 'Cauldron EPSILON, in The Frozen Wilds';
export const MACHINES: Machine[] = [
  { n: 'Behemoth', at: 3078, over: XI, kinds: [k('Behemoth', '', 'S', 'ZS')], stop: ['Force Loader', 'Crate Holders'] },
  { n: 'Broadhead', at: 642, over: START + ', and you can ride it', kinds: [k('Broadhead', '', '', 'F')], stop: ['Horns'], k: 'bull mount' },
  { n: 'Charger', at: 1681, over: START + ', and you can ride it', kinds: [k('Charger', '', '', 'F')], stop: ['Horns'], k: 'ram mount' },
  { n: 'Corruptor', at: 2170, kinds: [k('Corruptor', 'F', 'C')], stop: ['Grenade Launcher', 'Spike Launcher'], spots: ['Heat Core'] },
  { n: 'Deathbringer', at: 3834, kinds: [k('Deathbringer', 'FS', 'C')], stop: ['Repeater Cannon Turret', 'Heavy Cannon Turret', 'Swarm Launcher', 'Grenade Launcher', 'Flame Thrower'], gun: ['Gun Turret'], spots: ['Cooling Rods', 'Core', 'Stabilizer'], k: 'boss hades' },
  { n: 'Fire Bellowback', at: 1541, over: XI, kinds: [k('Fire Bellowback', 'Z', 'F', 'F')], stop: ['Gullet', 'Cargo Sac'] },
  { n: 'Fireclaw', over: EPSILON, kinds: [k('Fireclaw', 'Z', 'F', 'S')], stop: ['Fire Unit', 'Fire Sac'], k: 'frozen wilds bear' },
  { n: 'Freeze Bellowback', at: 1541, over: XI, kinds: [k('Freeze Bellowback', 'F', 'Z', 'Z')], stop: ['Gullet', 'Cargo Sac'] },
  { n: 'Frostclaw', over: EPSILON, kinds: [k('Frostclaw', 'F', 'Z', 'S')], stop: ['Freeze Unit', 'Freeze Sac'], k: 'frozen wilds bear' },
  { n: 'Glinthawk', at: 2032, over: XI, kinds: [k('Glinthawk', 'F', 'Z')], stop: ['Freeze Sac', 'Beak'], k: 'bird vulture' },
  { n: 'Grazer', at: 362, over: SIGMA, kinds: [k('Grazer', '', '', 'F')], stop: ['Rotor Blades'], k: 'deer' },
  { n: 'Lancehorn', at: 774, over: SIGMA, kinds: [k('Lancehorn', '', '', 'Z')], stop: ['Drill Horns'], k: 'deer goat' },
  { n: 'Longleg', at: 876, over: RHO, kinds: [k('Longleg', 'S', '', 'S')], stop: ['Alarm Signal Antenna', 'Concussion Sac', 'Wing'], k: 'bird ostrich' },
  { n: 'Ravager', at: 2304, over: RHO, kinds: [k('Ravager', 'F', 'S', 'ZS')], gun: ['Ravager Cannon'], k: 'cat' },
  { n: 'Redeye Watcher', over: START, kinds: [k('Redeye Watcher', '', '')], spots: ['Eye'] },
  { n: 'Rockbreaker', at: 2686, over: ZETA, kinds: [k('Rockbreaker', 'Z', 'F')], stop: ['Digging Arm', 'Fuel Sac'], spots: ['Exhaust Port'], k: 'mole' },
  { n: 'Sawtooth', at: 1259, over: SIGMA, kinds: [k('Sawtooth', 'F', '', 'F')], k: 'cat tiger' },
  { n: 'Scorcher', over: EPSILON, kinds: [k('Scorcher', 'Z', 'F', 'F')], stop: ['Power Generator'], gun: ['Mine Launcher'], k: 'frozen wilds wolf fox' },
  { n: 'Scrapper', at: 496, over: SIGMA, kinds: [k('Scrapper', '', '', 'S')], stop: ['Radar'], k: 'hyena' },
  { n: 'Shell-Walker', at: 1396, over: RHO, kinds: [k('Shell-Walker', '', 'S')], stop: ['Power Generator', 'Shield Claw', 'Lightning Gun', 'Crate Holders'], k: 'crab' },
  { n: 'Snapmaw', at: 2487, over: RHO, kinds: [k('Snapmaw', 'F', 'Z', 'F')], stop: ['Freeze Sac'], k: 'crocodile alligator' },
  { n: 'Stalker', at: 1792, over: XI, kinds: [k('Stalker', 'S', '')], stop: ['Stealth Generator', 'Dart Gun', 'Mine Launcher'], k: 'invisible' },
  { n: 'Stormbird', at: 3641, over: ZETA, kinds: [k('Stormbird', '', 'S', 'FZ')], stop: ['Lightning Gun', 'Engine'], k: 'eagle' },
  { n: 'Strider', at: 220, over: START + ', and you can ride it', kinds: [k('Strider', '', '', 'F')], k: 'horse mount' },
  { n: 'Thunderjaw', at: 3320, over: ZETA, kinds: [k('Thunderjaw', '', 'S', 'FZS')], stop: ['Cannon', 'Tail', 'Radar'], gun: ['Disc Launcher'], spots: ['Data Nexus', 'Heart'], k: 't-rex trex redmaw' },
  { n: 'Trampler', at: 1065, over: RHO, kinds: [k('Trampler', 'Z', 'F', 'S')], stop: ['Processing Unit', 'Excavation Horns'], k: 'bull bison' },
  { n: 'Watcher', at: 80, over: START, kinds: [k('Watcher', '', '')], spots: ['Eye'] },
];
