// What San Andreas counts for 100%, apart from the missions (missionList.ts) and the cars for the ship (lists.ts). Facts: gta.wiki, "100% Completion".
type Row = readonly [name: string, how: string];
export const RACES: readonly Row[] = [
  ['Little Loop', 'Los Santos, on an NRG-500'], ['Backroad Wanderer', 'Los Santos, on an FCR-900'], ['City Circuit', 'Los Santos, on an FCR-900'], ['Vinewood', 'Los Santos, in a Sunrise'], ['Freeway', 'Los Santos, in a Super GT'], ['Into the Country', 'Los Santos, in a Bullet'],
  ['Dirtbike Danger', 'San Fierro, on a Sanchez'], ['Bandito County', 'San Fierro, in a Bandito'], ['Go-Go Karting', 'San Fierro, in a kart'], ['San Fierro Fastlane', 'San Fierro, in an Alpha'], ['San Fierro Hills', 'San Fierro, in a Phoenix'], ['Country Endurance', 'San Fierro, in a Bullet. The longest one'],
  ['SF to LV', 'Las Venturas, in a Banshee'], ['Dam Rider', 'Las Venturas, on an NRG-500'], ['Desert Tricks', 'Las Venturas, on an FCR-900'], ['LV Ringroad', 'Las Venturas, in a Turismo'],
];
export const FLIGHTS: readonly Row[] = [['World War Ace', 'In a Rustler'], ['Barnstorming', 'In a Stuntplane, very low'], ['Military Service', 'In a Hydra'], ['Chopper Checkpoint', 'In a Maverick'], ['Whirly Bird Waypoint', 'In a News Chopper'], ['Heli Hell', 'In a Hunter']];
/** `id`: the ones the Stats page ticks too. */
export const JOBS: readonly (readonly [...Row, id?: string])[] = [
  ['Paramedic, level 12', 'In an ambulance, all in one go. Angel Pine is the easiest town', 'perk-medic'], ['Firefighter, level 12', 'In a fire truck, all in one go', 'perk-fire'], ['Vigilante, level 12', 'In a police car, a tank or a Hunter, all in one go', 'perk-cop'], ['Taxi, 50 rides', 'You can stop and go on later', 'perk-taxi'],
  ['Pimping, level 10', 'In a Broadway'], ['Freight Train, level 2', 'In a freight train at any station, after Yay Ka-Boom-Boom'], ['Trucking, all 8', 'RS Haul in Flint Intersection, after Tanker Commander'], ['Quarry, all 7', 'Hunter Quarry near Las Venturas, after Explosive Situation'], ['Valet, level 5', 'The Vank Hoff Hotel in San Fierro, after 555 We Tip. Wear the uniform'],
  ['Courier in Los Santos', 'The bike at Roboi’s Food Mart in Commerce, level 4'], ['Courier in San Fierro', 'The Hippy Shopper in Queens, level 4'], ['Courier in Las Venturas', 'The Burger Shot in Redsands East, level 4'],
];
export const EVENTS: readonly Row[] = [
  ['8-Track', 'The stadium of Los Santos. Come first'], ['Blood Ring', 'The stadium of San Fierro. Get a full minute on the clock'], ['Kickstart', 'The stadium of Las Venturas, not on Mondays and Wednesdays. 26 points'], ['Dirt Track', 'The same stadium, Mondays and Wednesdays. Come first'],
  ['BMX Challenge', 'The skate park in Glen Park, Los Santos'], ['NRG-500 Challenge', 'The docks of Easter Basin, San Fierro'], ['Scotch Bonnet Yellow Route', 'The bike on top of Mount Chiliad, 7:00 to 18:00'], ['Birdseye Winder', 'Mount Chiliad, after the first one'], ['Cobra Run', 'Mount Chiliad, after the second one'],
];
export const GUNS: readonly Row[] = [['Pistol', 'Three rounds'], ['Micro SMG', 'Three rounds'], ['Shotgun', 'Three rounds'], ['AK47', 'Three rounds']];
export const FINDS: readonly (readonly [name: string, what: string, all: number, icon: string, how: string])[] = [['tags', 'Tags', 100, 'spray', 'Los Santos. Spray over them'], ['snaps', 'Snapshots', 50, 'camera', 'San Fierro. Take a photo'], ['shoes', 'Horseshoes', 50, 'horseshoe', 'Las Venturas. Walk into them'], ['oysters', 'Oysters', 50, 'oyster', 'Under water, everywhere']];
/** The 29 homes that are for sale: place, price, what it has. The free ones come with the story. */
export const HOMES: readonly (readonly [area: string, opens: string, rows: readonly (readonly [name: string, price: number, more?: string])[]])[] = [
  ['Los Santos', 'From the start', [['Jefferson', 10000], ['Verdant Bluffs', 10000, 'garage'], ['Verona Beach', 10000], ['Willowfield', 10000], ['Santa Maria Beach', 30000, 'garage'], ['Mulholland', 120000, 'garage']]],
  ['Countryside', 'After The Green Sabre', [['Blueberry', 10000], ['Palomino Creek', 35000, 'garage'], ['Dillimore', 40000, 'garage'], ['Flint County', 100000], ['Angel Pine', 20000]]],
  ['San Fierro', 'After Are You Going to San Fierro?', [['Chinatown', 20000], ['Doherty', 20000], ['Paradiso', 20000, 'garage'], ['Hashbury', 40000, 'garage'], ['Calton Heights', 100000, 'garage'], ['Vank Hoff in the Park, Queens', 50000, 'hotel']]],
  ['Desert', 'After Yay Ka-Boom-Boom', [['El Quebrados', 20000], ['Tierra Robada', 20000], ['Fort Carson', 30000, 'garage']]],
  ['Las Venturas', 'After Learning to Fly', [['Creek', 10000], ['Rockshore West', 20000, 'garage'], ['Redsands West', 30000, 'garage'], ['Whitewood Estates', 30000, 'garage'], ['Prickle Pine', 50000, 'garage'], ['Old Venturas Strip', 6000, 'hotel'], ['Pirates in Men’s Pants', 6000, 'hotel'], ['The Camel’s Toe', 6000, 'hotel'], ['The Clown’s Pocket', 6000, 'hotel']]],
];
export const GYMS: readonly Row[] = [['Boxing', 'The gym in Ganton, Los Santos'], ['Kung Fu', 'The Cobra gym in San Fierro'], ['Kickboxing', 'The gym in Redsands East, Las Venturas']];
