// The 100% list, line by line as the game itself counts it (its own table of 320 entries): six groups with a fixed share each.
// The ids are the map's pin ids where a thing has a pin, so a tick on the map is a tick here.
import type { SaveGroup, SaveItem } from '~/sections/aaa';
import { PINS } from './places';

const M = 'Michael', F = 'Franklin', T = 'Trevor';
const STORY: [name: string, who: string, how?: string][] = [
  ['Prologue', `${M} and ${T}`], ['Franklin and Lamar', F], ['Repossession', F], ['Complications', F], ['Father/Son', `${M} and ${F}`], ['Marriage Counseling', `${M} and ${F}`], ['Daddy’s Little Girl', M], ['Chop', F], ['The Long Stretch', F], ['Friend Request', M],
  ['Casing the Jewel Store', M], ['The setup for the jewel store', `${M} or ${F}`, 'Carbine Rifles, or Bugstars Equipment and BZ Gas Grenades'], ['The Jewel Store Job', `${M} and ${F}`], ['Mr. Philips', T], ['Trevor Philips Industries', T], ['Nervous Ron', T], ['Crystal Maze', T], ['Friends Reunited', T],
  ['Fame or Shame', `${M} and ${T}`], ['Dead Man Walking', M], ['Three’s Company', 'All three'], ['Did Somebody Say Yoga?', M], ['Hood Safari', `${F} and ${T}`], ['Scouting the Port', T], ['Minisub', T], ['The Merryweather Heist', 'All three'], ['By the Book', `${M} and ${T}`], ['The Hotel Assassination', F],
  ['Trash Truck', 'Anyone', 'Setup for Blitz Play'], ['Tow Truck', 'Anyone', 'Setup for Blitz Play'], ['Masks', 'Anyone', 'Setup for Blitz Play, bought in a store'], ['Boiler Suits', 'Anyone', 'Setup for Blitz Play, bought in a store'], ['Getaway Vehicle', 'Anyone', 'Setup for Blitz Play'], ['Blitz Play', 'All three'],
  ['Mr. Richards', M], ['I Fought the Law', 'All three'], ['Eye in the Sky', `${F} and ${T}`], ['Caida Libre', `${M} and ${T}`], ['Deep Inside', F], ['Minor Turbulence', T], ['Paleto Score Setup', `${M} and ${T}`], ['Military Hardware', T], ['The Paleto Score', 'All three'], ['Predator', 'All three'], ['Derailed', `${M} and ${T}`], ['Monkey Business', 'All three'],
  ['Hang Ten', T], ['Surveying the Score', 'All three'], ['Bury the Hatchet', M], ['Pack Man', 'All three'], ['Fresh Meat', F], ['The Ballad of Rocco', M], ['Cleaning out the Bureau', `${M} and ${F}`], ['Architect’s Plans', F], ['The Bureau Raid', `${M} and ${F}`], ['The Wrap Up', `${M} and ${T}`], ['Reuniting the Family', M], ['Legal Trouble', M], ['Lamar Down', 'All three'], ['Meltdown', M],
  ['Big Score setup 1', 'Anyone', 'They depend on your plan. The heist planner names them.'], ['Big Score setup 2', 'Anyone'], ['Big Score setup 3', 'Anyone'], ['The Big Score', 'All three'],
  ['The ending', F, 'Whichever of the three you choose'], ['The Multi Target Assassination', F], ['The Vice Assassination', F], ['The Bus Assassination', F], ['The Construction Assassination', F],
];
const pinName = (id: string) => PINS.find(p => p.id === id)?.name ?? id;
const SF = ['tonya1', 'tonya2', 'tonya3', 'tonya4', 'tonya5', 'hao1', 'paparazzo1', 'paparazzo2', 'paparazzo3', 'paparazzo4', 'omega1', 'omega2', 'dreyfuss1', 'extreme1', 'extreme2', 'extreme3', 'extreme4', 'barry3', 'barry4', 'fanatic3'];
const NOPIN: Record<string, [string, string]> = { tonya3: ['Pulling Favors Again', 'Tonya calls Franklin. Pick up the phone.'], tonya4: ['Still Pulling Favors', 'Tonya calls Franklin again.'] };
const many = (id: string, names: string[], how: string): SaveItem[] => names.map((name, i) => ({ id: `${id}-${i + 1}`, name, how }));
export const HOBBIES: SaveItem[] = [
  ...many('hob-street', ['South Los Santos', 'City Circuit', 'Airport', 'Freeway', 'Vespucci Canals'].map(x => 'Street race: ' + x), 'Finish in the first three. Hao opens them for Franklin, at night.'),
  ...many('hob-off', ['Canyon Cliffs', 'Ridge Run', 'Mine Ward Spiral', 'Valley Trail', 'Lakeside Splash', 'Eco Friendly'].map(x => 'Off-road race: ' + x), 'Finish in the first three.'),
  ...many('hob-sea', ['East Coast', 'North East Coast', 'Raton Canyon', 'Los Santos'].map(x => 'Sea race: ' + x), 'Finish in the first three. A boat waits at the start.'),
  ...many('hob-tri', ['Vespucci Canals', 'Alamo Sea', 'Coyote Cross Country'].map(x => 'Triathlon: ' + x), 'Finish in the first three. Tap the run button in a steady beat, don’t hold it.'),
  ...many('hob-range', ['Handguns', 'Submachine guns', 'Assault rifles', 'Shotguns', 'Light machine guns', 'Heavy weapons'].map(x => 'Shooting range: ' + x), 'Bronze in all three challenges of this gun.'),
  ...many('hob-fly', ['Training Take Off', 'Runway Landing', 'Inverted Flight', 'Knife Flight', 'Flat Hatting', 'Touch Down', 'Loop the Loop', 'Helicopter Course', 'Helicopter Speed Run', 'Skydiving', 'Drop Zone', 'Earn Your Wings'].map(x => 'Flight school: ' + x), 'Bronze is enough.'),
  { id: 'hob-jumps', name: 'Parachute jumps', how: 'All the base jumps.' }, { id: 'hob-sky', name: 'Skydives', how: 'All the jumps out of a helicopter. Together with the base jumps there are 13.' },
  { id: 'hob-golf', name: 'Golf', how: 'Nine holes at par or better.' }, { id: 'hob-tennis', name: 'Tennis', how: 'Win one match.' }, { id: 'hob-darts', name: 'Darts', how: 'Win one match.' }, { id: 'hob-strip', name: 'Strip club', how: 'Pay for one private dance, $40.' },
];
export interface Share { id: string; name: string; share: number; /** How many of them you need. */ need: number; items: string[] }
const STORY_ITEMS: SaveItem[] = STORY.map(([name, who, how], i) => ({ id: `st-${i + 1}`, name, how: how ? `${who}. ${how}` : who }));
const SF_ITEMS: SaveItem[] = SF.map(s => NOPIN[s] ? { id: 'sf-' + s, name: NOPIN[s][0], how: NOPIN[s][1] } : { id: 'sf-' + s, name: pinName('sf-' + s), how: PINS.find(p => p.id === 'sf-' + s)?.needs, href: '/gta-5/map?pin=sf-' + s });
const EVENTS: SaveItem[] = PINS.filter(p => p.kind === 'event' || p.id === 'sf-packie' || p.id === 'sf-taliana').map(p => ({ id: p.id, name: p.name.replace(' (random event)', ''), how: p.how, href: '/gta-5/map?pin=' + p.id }));
export const MISC: SaveItem[] = [
  { id: 'mi-parts', name: 'All 50 spaceship parts', href: '/gta-5/map?kind=part' }, { id: 'mi-scraps', name: 'All 50 letter scraps', href: '/gta-5/map?kind=scrap' }, { id: 'mi-bridges', name: '25 of the 50 bridges', how: 'Fly under them.', href: '/gta-5/map?kind=bridge' }, { id: 'mi-jumps', name: '25 of the 50 stunt jumps', href: '/gta-5/map?kind=jump' }, { id: 'mi-knife', name: '8 of the 15 knife flights', how: 'Fly between two buildings on your side.', href: '/gta-5/map?kind=knife' },
  { id: 'mi-five', name: 'Five properties that earn money', how: 'Garages don’t count.', href: '/gta-5/guides/money' }, { id: 'mi-web', name: 'One vehicle from a website', how: 'Order it on the phone’s internet.' }, { id: 'mi-chop', name: 'A walk with Chop', how: 'As Franklin, take the dog out and throw the ball.' }, { id: 'mi-booty', name: 'A booty call', how: 'Fill the meter in the strip club, then call the dancer.' }, { id: 'mi-hire', name: 'A prostitute', how: 'At night, in a car. Any of the three can do it.' }, { id: 'mi-store', name: 'One store robbery', href: '/gta-5/map?kind=store' }, { id: 'mi-film', name: 'A film at the cinema', how: 'Alone, and to the end.' },
];
/** Pins that add up to one line of the list: [the line, the kind of pin, how many]. */
export const SUMS = [['mi-parts', 'part', 50], ['mi-scraps', 'scrap', 50], ['mi-bridges', 'bridge', 25], ['mi-jumps', 'jump', 25], ['mi-knife', 'knife', 8]] as const;
const FRIENDS: SaveItem[] = [['bar', 'A bar with a friend'], ['cinema', 'The cinema with a friend'], ['darts', 'Darts with a friend'], ['strip', 'The strip club with a friend']].map(([id, name]) => ({ id: 'fr-' + id, name, how: 'Call one of the other two or Lamar, pick him up and drive there.' }));

export const GROUPS: SaveGroup[] = [
  { id: 'story', name: 'Story missions', sub: '55% of the game', items: STORY_ITEMS }, { id: 'misc', name: 'Collectibles and firsts', sub: '15%', items: MISC }, { id: 'sf', name: 'Strangers and Freaks', sub: '10%, all as Franklin', items: SF_ITEMS },
  { id: 'hobby', name: 'Hobbies and pastimes', sub: '10%', items: HOBBIES }, { id: 'event', name: 'Random events', sub: '5%, any 14 of these are enough', items: EVENTS }, { id: 'friend', name: 'Out with a friend', sub: '5%', items: FRIENDS },
];
export const SHARES: Share[] = ([['story', 55, 0], ['misc', 15, 0], ['sf', 10, 0], ['hobby', 10, 0], ['event', 5, 14], ['friend', 5, 0]] as const).map(([id, share, need]) => { const g = GROUPS.find(x => x.id === id)!; return { id, name: g.name, share, need: need || g.items.length, items: g.items.map(x => x.id) }; });
