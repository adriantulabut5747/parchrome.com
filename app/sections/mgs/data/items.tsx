// What every item is for, in both games. V: Gamer Guides' and SegmentNext's lists for costs, CheatCC, Gosu Noob and GameSkinny for what they do.
// Delta: Altema, Game8, the Metal Gear Wiki and Samurai Gamers.
import type { ReactNode } from 'react';
import { Hush } from '~/sections/aaa';
import { HOME, onMap } from '../core';
import DELTA_PINS from './map-delta.json';
import V_PINS from './map-v.json';
import { KEYS } from './unlocks';

export interface Thing { name: string; /** Its pin, for the photo. */ id?: string; kind: string; use: ReactNode; from?: ReactNode; keep?: 'keep' | 'sell' | 'use'; also?: string; href?: string; link?: string }
interface Pin { id: string; kind: string; name: string; area?: string; how: string; gets?: string }
const T = HOME + '/tools/';

/** The blueprints with no place on the map: nine from dispatch missions, two from Side Ops at home. */
export const MORE_BLUEPRINTS = ([
  ['stun-arm', 'Stun Arm', 'Side Op 06.', 'the Stun Arm, a bionic arm that knocks people out'], ['ir-sensor', 'IR-Sensor', 'Side Op 07.', 'IR sensors for Mother Base'],
  ['geist', 'Geist P3', 'Dispatch mission “Break Through the Blockade”.', 'the Geist P3 handgun'], ['wu-s333', 'WU S333', 'Dispatch mission “Restore the DMZ”.', 'the WU S333 handgun'], ['zeev', 'Ze’ev', 'Dispatch mission “Search and Destroy Remaining Forces”.', 'the Ze’ev submachine gun'],
  ['fb-mr', 'FB MR R-Launcher', 'Dispatch mission “Liberate the Tanker”.', 'the FB MR rocket launcher'], ['am-mrs-71', 'AM MRS-71', 'Dispatch mission “Destroy the New Fighter Aircraft”.', 'the AM MRS-71 sniper rifle'], ['lpg-61', 'LPG-61', 'Dispatch mission “Recapture the Port Facilities”.', 'the LPG-61 machine gun'],
  ['hail', 'Hail MGR-4', 'Dispatch mission “Destroy the Uranium Centrifuges”.', 'the Hail MGR-4 grenade launcher'], ['zorn', 'Zorn-KP', 'Dispatch mission “Defend the Pipeline”.', 'the Zorn-KP, a grenade pistol'], ['bullhorn', 'Bullhorn SG', 'Dispatch mission “Prevent the Coup d’état”.', 'the Bullhorn shotgun'],
] as const).map(([id, name, from, makes]) => ({ id: 'v-blu-' + id, name, from, makes }));

const low = (s: string) => s.charAt(0).toLowerCase() + s.slice(1);
const plant = (id: string, use: string, from: string): Thing => { const p = (V_PINS as Pin[]).find(x => x.id === 'v-plant-' + id)!; return { id: p.id, name: p.name, kind: 'Plants', use, from, href: onMap(p.id), link: 'On the map' }; };
export const V_THINGS: Thing[] = [
  { name: 'GMP', kind: 'Materials', use: 'Money. It pays for research, platforms, the gear you take along and every Fulton you send up.', from: 'Missions, Side Ops and dispatch missions. Your Combat Unit earns it while you play.', href: T + 'gear', link: 'Raise Mother Base fast' },
  { name: 'Fuel Resources', kind: 'Materials', use: 'Builds platforms, and some weapons ask for it.', from: 'Containers in outposts. The airport in Mission 21 has about 9,000 in one trip.' },
  { name: 'Biological Material', kind: 'Materials', use: 'Goes into support weapons, medicine and platforms.', from: 'Containers in outposts. The airport in Mission 21 is the quickest: more than 15,000 in one trip.' },
  { name: 'Common Metal', kind: 'Materials', use: 'Weapons, vehicles and platforms. You need the most of this one.', from: 'Wakh Sind Barracks in Mission 5 has about 2,250. The second part of Mission 30 has 15,000.' },
  { name: 'Minor Metal', kind: 'Materials', use: 'Better gear: the first Stealth Camo takes 1,000.', from: 'Wakh Sind Barracks in Mission 5 has about 4,000.' },
  { name: 'Precious Metal', kind: 'Materials', use: 'The best gear: 1,000 for the full Stealth Camo and 2,000 for the Battle Dress. Your base also turns it into a lot of money.', from: 'Rare containers: 500 in the cave of Mission 12, which needs the wormhole Fulton, and 1,000 at the end of Mission 30.', keep: 'keep' },
  plant('wormwood', 'Phantom Cigar: 30 for the best one.', 'Sunny grass and dry ground in both lands.'), plant('black-carrot', 'Bait Bottles and Capture Cages.', 'Both lands. It is the wild carrot you see most.'), plant('golden-crescent', 'Stronger tranquilizer rounds.', 'All over Afghanistan, never in Africa.'),
  plant('tarragon', 'Pentazemin and Acceleramin.', 'In the grass of Afghanistan, never in Africa.'), plant('haoma', 'Noctocyanin and Acceleramin.', 'In the sand of Afghanistan, never in Africa.'), plant('african-peach', 'Sleeping gas: grenades and mines.', 'Africa only.'),
  { ...plant('digitalis-purpurea', 'Stronger tranquilizer rounds and sleep mines. The Raiden suit takes 70 and the Cyborg Ninja suit 40.', 'Africa only, high up on hills.'), keep: 'keep' }, { ...plant('digitalis-lutea', 'Better sleeping darts and sleep grenades. The Raiden suit takes 20 and the Cyborg Ninja suit 10.', 'Africa only, near rocks.'), keep: 'keep' },
  { name: 'Phantom Cigar', kind: 'Gear', use: 'Makes time fly. Smoke until it is night, or until the guards change shift.', from: 'You get one early. Better ones last longer.' },
  { name: 'Pentazemin', kind: 'Gear', use: 'Steadies your hands, for long shots with a sniper rifle.', from: 'Your Medical Unit makes it, from Tarragon.' },
  { name: 'Noctocyanin', kind: 'Gear', use: 'Shows guards far away as glowing outlines. It does not mark them, and it costs you no points.', from: 'Needs a Drug Developer on your staff, and Haoma.' },
  { name: 'Acceleramin', kind: 'Gear', use: 'Slow motion when you want it, like Reflex Mode. It works where Reflex Mode is off, and it costs you no points.', from: 'Needs a Drug Developer on your staff, plus Tarragon and Haoma.' },
  { name: 'Cardboard Box', kind: 'Gear', use: 'Hide in it, slide down hills in it, or stand on a delivery point and travel. Put a poster on it and guards fall for it.', from: 'From the start. Colors for desert, forest, red ground and city, a wet-weather one and a smoke one come later.', href: HOME + '/map?game=v&kind=invoice', link: 'All delivery points' },
  { name: 'Night Vision Goggles', kind: 'Gear', use: 'People, animals and machines glow in the dark. The best way to find somebody in a building.', from: 'Grade 2 needs R&D and Intel at level 8.' },
  { name: 'Int-Scope', kind: 'Gear', use: 'Marks soldiers from afar. From grade 2 on it shows what each one is good at, so you know whom to take home.', from: 'Grade 2 needs R&D at level 7.', keep: 'keep' },
  { name: 'Stealth Camo.PP', kind: 'Gear', use: 'You are invisible until it runs out or somebody hits you. Using it caps your rank at A.', from: 'R&D level 30 and a Metamaterials Specialist.', href: T + 'unlocks', link: 'How to get it' },
  { name: 'Parasite (Mist)', kind: 'Gear', use: 'Puts you and everyone near you in thick fog. Using it caps your rank at A.', from: 'The Parasite Suit, and parasites from the Skulls of Missions 1 and 6.' },
  { name: 'Parasite (Camo)', kind: 'Gear', use: 'Makes you invisible for a while. Using it caps your rank at A.', from: 'The Parasite Suit, and parasites from the Skulls of Missions 28 and 48.' },
  { name: 'Parasite (Armor)', kind: 'Gear', use: 'Covers you in rock, so bullets do less. Using it caps your rank at A.', from: 'The Parasite Suit, and parasites from the Skulls of Missions 16, 29, 37 and 42.' },
  ...(V_PINS as Pin[]).filter(p => p.kind === 'blueprint').map(p => ({ id: p.id, name: p.name, kind: 'Blueprints', use: p.gets, from: p.how, href: onMap(p.id), link: 'On the map' })),
  ...MORE_BLUEPRINTS.map(b => ({ id: b.id, name: b.name + ' blueprint', kind: 'Blueprints', use: `R&D can build ${b.makes}.`, from: b.from })),
  ...KEYS.map(k => ({ id: k.id, name: k.name, kind: 'Key items', use: `Opens this: ${low(k.gets).replace(/^(naked|gray|sniper|raiden|cyborg|furicorn|task|tactical|fulton|infinity)/, m => m.charAt(0).toUpperCase() + m.slice(1))}.`, from: k.hush ? <Hush>{k.how}</Hush> : k.how, href: k.pin ? onMap(k.id) : T + 'unlocks#keys', link: k.pin ? 'On the map' : 'All key items' })),
];

const gear = (id: string, x: Omit<Thing, 'kind' | 'name' | 'from'> & { name?: string; from?: string; kind?: string }): Thing => { const p = (DELTA_PINS as Pin[]).find(q => q.id === id)!; return { id, name: p.name, kind: 'Gear', from: `${p.area}. ${p.how}`, href: onMap(id), link: 'On the map', ...x }; };
const START = 'In your backpack from the start.';
export const DELTA_THINGS: Thing[] = [
  { name: 'Motion Detector', kind: 'Sensors', use: 'Shows people and animals that move. It uses the battery.', from: 'From the start on Very Easy, Easy and Normal. Harder levels don’t have it.' },
  { name: 'Active Sonar', kind: 'Sensors', use: 'Sends out a ping and shows everyone around you, also the ones who stand still. Guards can hear the ping.', from: 'From the start on Very Easy, Easy and Normal.' },
  { name: 'Anti-Personnel Sensor', kind: 'Sensors', use: 'Your controller shakes when a person is near. The faster it shakes, the closer they are.', from: 'From the start on every level up to Hard.' },
  gear('d-gear-mine', { kind: 'Sensors', use: 'Beeps when you walk toward a mine.' }), gear('d-gear-thermal', { kind: 'Sensors', use: 'People, animals, food, traps and mines glow. You want it for The Fear and The End. It uses the battery.', keep: 'keep' }),
  gear('d-gear-nvg', { kind: 'Sensors', use: 'Lights up dark caves and tunnels. It does not show traps. It uses the battery.' }), { name: 'Compass', kind: 'Sensors', use: 'Points the way to where you have to go.', from: START }, { name: 'Binoculars', kind: 'Sensors', use: 'Look at guards from far away before you walk in. You can’t move while you use them.', from: START },
  gear('d-gear-battery-1', { name: 'Battery', kind: 'Sensors', use: 'Goggles and sensors run longer. The battery fills up again by itself when nothing uses it, faster while you move.', from: 'Three to find: Chyornaya Peschera Cave, the Graniny Gorki lab and the tunnel of The Fury.' }),
  { name: 'Fake Death Pill', kind: 'Medicine', use: 'You drop down as if dead, and guards leave you alone. Then take the Revival Pill in time, or you really die. The Boss doesn’t fall for it.', from: START, keep: 'use' },
  { name: 'Revival Pill', kind: 'Medicine', use: 'Wakes you after a Fake Death Pill. Pick it from your items on the death screen. It also ends the walk with The Sorrow.', from: START + ' You never run out.' },
  { name: 'Life Medicine', kind: 'Medicine', use: 'Gives back part of your LIFE at once. FOX and FOXHOUND ranks don’t allow it.', from: 'Eight places in the story, like the nook under the bridge at Dolinovodno.', keep: 'use' },
  { name: 'Pentazemin', kind: 'Medicine', use: 'Stops your hands from shaking while you aim. Full STAMINA does the same.', from: 'Under the north end of the bridge at Dolinovodno.' },
  { name: 'Bug Juice', kind: 'Medicine', use: 'Leeches, bees and other insects stay away for a while.', from: 'Swamps and caves, like Dremuchij Swampland and Cave Branch.' },
  { name: 'Survival Knife', kind: 'Cure kit', use: 'Digs a bullet out of a wound.', from: START }, gear('d-gun-saa', { name: 'Fork', kind: 'Cure kit', use: 'Digs a bullet out like the knife. Stab food with it and you eat it at once.' }),
  { name: 'Cigar', kind: 'Cure kit', use: 'Burns off leeches, and gives a little light in the dark. It costs LIFE while it is in your mouth.', from: START },
  { name: 'Suture Kit', kind: 'Cure kit', use: 'Closes cuts.', from: START }, { name: 'Disinfectant', kind: 'Cure kit', use: 'Cleans cuts and bullet wounds.', from: START }, { name: 'Styptic', kind: 'Cure kit', use: 'Stops the blood of cuts and bullet wounds.', from: START }, { name: 'Bandage', kind: 'Cure kit', use: 'For cuts, bullet wounds, burns and broken bones. You need it more than anything else in the kit.', from: START },
  { name: 'Splint', kind: 'Cure kit', use: 'Holds a broken bone. Put a Bandage over it.', from: START }, { name: 'Ointment', kind: 'Cure kit', use: 'Cools burns. Put a Bandage over it.', from: START + ' Baltic hornet’s nests turn into more of it.' }, { name: 'Serum', kind: 'Cure kit', use: 'Against poison, like a snake bite.', from: START },
  { name: 'Antidote', kind: 'Cure kit', use: 'Against food poisoning.', from: START }, { name: 'Digestive Medicine', kind: 'Cure kit', use: 'Against a sore stomach from bad food.', from: START + ' Russian False Mangoes turn into more of it.' }, { name: 'Cold Medicine', kind: 'Cure kit', use: 'Cures a cold.', from: START },
  gear('d-gear-croc', { kind: 'Disguise', use: 'Guards take you for a crocodile while you swim, and dogs keep away.' }), gear('d-gear-box-a', { kind: 'Disguise', use: 'Hide in it indoors. On the back of a truck in Groznyj Grad it takes you to the East Wing.' }), gear('d-gear-box-b', { kind: 'Disguise', use: 'On the back of a truck in Groznyj Grad it takes you to the Shagohod’s hangar.' }), gear('d-gear-box-c', { kind: 'Disguise', use: 'Hide in it like in the others. Nobody can read its label, so a truck takes you somewhere else.' }),
  { name: 'Stealth Camo', kind: 'Disguise', use: 'Guards don’t see you at all, but they still hear you and bump into you. It rules out the FOXHOUND rank.', from: 'All 64 Kerotan frogs, or the end of the story with no alert.', href: T + 'no-alert', link: 'Ways to get it' }, { name: 'Ghillie Suit (AT-Camo)', kind: 'Disguise', use: 'Doubles how well you blend in, and FOXHOUND still counts.', from: 'All 64 GA-KO ducks.', href: HOME + '/map?game=delta&kind=gako', link: 'All 64 ducks' },
  gear('d-gun-book', { kind: 'Tricks', use: 'Put it on the floor. A guard who walks by stops and reads.' }), { name: 'Empty Magazine', kind: 'Tricks', use: 'Throw it, and guards look where it lands.', from: 'Shoot until a magazine is empty. Each one stays with you.' }, gear('d-gun-mousetrap', { kind: 'Tricks', use: 'Catches small animals alive while you do something else. Live animals don’t go bad.' }),
  gear('d-gun-handkerchief', { kind: 'Tricks', use: 'Hold it over a guard’s mouth and they sleep. No sound, and no kill.' }), gear('d-gun-gas-spray', { kind: 'Tricks', use: 'Looks like a cigarette, and puts one person to sleep.' }), gear('d-gun-torch', { kind: 'Tricks', use: 'Light for the cave. It also burns leeches off you.' }), gear('d-gun-tnt', { kind: 'Tricks', use: 'Blow up a food store and the guards nearby go hungry. Blow up their ammo and they run out.' }),
  gear('d-gear-camera', { kind: 'Tricks', use: 'Takes photos and keeps them in an album.' }),
  { name: 'Key A', kind: 'Story keys', use: 'Opens the warehouse door on the way to the lab.', from: 'Granin gives it to you.' }, { name: 'Key B', kind: 'Story keys', use: 'Opens the locked door in the mountains, under the ruins.', from: 'EVA gives it to you at the ruins on the mountaintop.' }, { name: 'Key C', kind: 'Story keys', use: 'Opens the hangar with the Shagohod.', from: 'EVA gives it to you behind the waterfall.' },
];
