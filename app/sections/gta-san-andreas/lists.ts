// What San Andreas has and where: the thirty cars for the ship, the special vehicles, the ones nothing can hurt, the school prizes.
export interface Car { id: string; pic: string; name: string; list: 1 | 2 | 3; pay: number; /** Where one waits while it is on the board. */ at: string; /** Where else to look. */ also?: string }
const c = (list: Car['list'], name: string, pay: number, at: string, also?: string): Car => { const pic = name.toLowerCase().replace(/\W+/g, '-'); return { id: 'x-' + pic, pic, name, list, pay, at, also }; };

/** The board at the docks of Easter Basin. Prices are for a car without a scratch. */
export const EXPORTS: readonly Car[] = [
  c(1, 'Patriot', 40000, 'Easter Bay Chemicals, by the airport of San Fierro', 'The army has more, but you get five stars there.'),
  c(1, 'Sanchez', 10000, 'Angel Pine, behind the bin next to No. 1 Desert Home Furnishings', 'All over the countryside.'),
  c(1, 'Stretch', 40000, 'San Fierro, behind the showroom of Wang Cars', 'Drives through Vinewood and Richman.'),
  c(1, 'Feltzer', 35000, 'Flint County, the rest stop near Back o’ Beyond', 'Los Santos, the car park by the Santa Maria motorway.'),
  c(1, 'Remington', 30000, 'Los Santos, Unity Station, where the lowrider contest is', 'Drives through the south of Los Santos.'),
  c(1, 'Buffalo', 35000, 'San Fierro, the Xoomer petrol station in Easter Basin', 'Fern Ridge, at the cabin in the woods.'),
  c(1, 'Sentinel', 35000, 'Los Santos, behind the offices of the film studio in Vinewood', 'Sometimes drives through Doherty.'),
  c(1, 'Infernus', 95000, 'San Fierro, outside a house in the north-east of Paradiso', 'Sometimes drives through Richman and Prickle Pine.'),
  c(1, 'Camper', 26000, 'San Fierro, the car park of the diner in Juniper Hollow', 'The top of Mount Chiliad.'),
  c(1, 'Admiral', 35000, 'Los Santos, the Papercuts car park by the conference center', 'Drives through Doherty and Queens.'),
  c(2, 'Slamvan', 19000, 'Los Santos, behind the Nude & XXX shop in El Corona', 'Las Venturas, parked along The Strip.'),
  c(2, 'Blista Compact', 35000, 'San Fierro, the radar station by the airport entrance', 'Drives around the airport.'),
  c(2, 'Stafford', 35000, 'San Fierro, the door of the Vank Hoff Hotel in Queens', 'Drives along The Strip.'),
  c(2, 'Sabre', 19000, 'San Fierro, the north end of the car park across from Zero’s shop', 'Drives through Garcia, Doherty and Jefferson.'),
  c(2, 'FCR-900', 10000, 'Las Venturas, behind the Pizza Stack in Roca Escalante', 'Outside the Bike School, with silver in every lesson.'),
  c(2, 'Cheetah', 105000, 'Las Venturas, outside a house in Prickle Pine', 'Sometimes drives along The Strip.'),
  c(2, 'Rancher', 40000, 'Red County, EasterBoard Farm in Blueberry Acres', 'All over the countryside. The one from the cheat doesn’t count.'),
  c(2, 'Stallion', 19000, 'San Fierro, in front of the Supa Save in Juniper Hill', 'Drives through Garcia and Doherty.'),
  c(2, 'Tanker', 35000, 'Next to the diner on the motorway east of Bayside', 'The depot in Fallen Tree.'),
  c(2, 'Comet', 35000, 'San Fierro, the tennis courts of the Avispa Country Club'),
  c(3, 'Blade', 19000, 'Los Santos, down the street from the safehouse in El Corona', 'Next to Cesar’s house.'),
  c(3, 'Freeway', 10000, 'Los Santos, in front of a house in Temple', 'All over the countryside.'),
  c(3, 'Mesa', 25000, 'The foot of Mount Chiliad, where the bike race ends', 'All over the countryside.'),
  c(3, 'ZR-350', 45000, 'Las Venturas, The Clown’s Pocket', 'By the airport of Las Venturas.'),
  c(3, 'Euros', 35000, 'Las Venturas, under the sphinx of The Camel’s Toe'),
  c(3, 'Banshee', 45000, 'Las Venturas, the car park of the Come-A-Lot', 'San Fierro, next to the Cobra gym, in blue and black.'),
  c(3, 'Super GT', 105000, 'Las Venturas, east of the Auto Bahn showroom', 'Outside the Driving School, with bronze in every lesson.'),
  c(3, 'Journey', 22000, 'El Quebrados, across the street from the safehouse', 'The top of Mount Chiliad.'),
  c(3, 'Huntley', 40000, 'San Fierro, in front of the Driving School', 'Is a Hotknife there? Drive it a few streets away and come back.'),
  c(3, 'BF Injection', 15000, 'Los Santos, the east end of Santa Maria Beach, by the weights', 'The beach south of Angel Pine.'),
];
/** For the last car of each list. */
export const BONUS = [50000, 100000, 200000];

/** What the ship sells for sure on each day: name, picture, price, when. */
export const WEEK: readonly (readonly [day: string, name: string, pay: number, when: string])[] = [
  ['Sunday', 'Vortex', 20800, 'After five cars of list 3'], ['Monday', 'Turismo', 76000, 'After list 2'], ['Tuesday', 'Bandito', 12000, 'After five cars of list 2'], ['Wednesday', 'Windsor', 28000, 'After list 1'],
  ['Thursday', 'Monster', 32000, 'After five cars of list 1'], ['Friday', 'Jester', 28000, 'From the start'], ['Saturday', 'Bullet', 84000, 'After list 3'],
];

export interface Ride { pic: string; name: string; when: string; at: string; /** Its code on the Cheats page. */ cheat?: string }
export const RIDES: readonly Ride[] = [
  { pic: 'jetpack', name: 'Jetpack', when: 'After Green Goo', at: 'At your airfield, Verdant Meadows. It is there again each time you come back.', cheat: 'YECGAA' },
  { pic: 'hydra', name: 'Hydra', when: 'After Vertical Bird', at: 'In a hangar at your airfield. With 100% there is one on Sweet’s roof too.', cheat: 'JUMPJET' },
  { pic: 'rhino', name: 'Rhino', when: 'After buying the airfield', at: 'Two stand in the hangars of Area 69. You get five stars, so drive in through the fence and straight out again. With 100% one waits under the bridge by Grove Street.', cheat: 'AIWPRTON' },
  { pic: 'hunter', name: 'Hunter', when: 'Gold in all of Pilot School', at: 'At your airfield. Come from the west, or a Leviathan stands there.', cheat: 'OHDUDE' },
  { pic: 'sea-sparrow', name: 'Sea Sparrow', when: 'As soon as you reach the desert', at: 'The south-east end of Sherman Dam, or the old dock north of the airfield. It has a machine gun and lands on water.' },
  { pic: 'rustler', name: 'Rustler', when: 'After Learning to Fly', at: 'In a small hangar at your airfield. It has machine guns.' },
  { pic: 'vortex', name: 'Vortex', when: 'From the start', at: 'Los Santos: on the pier at the end of the short river in Marina. It drives on land and water.', cheat: 'KGGGDKP' },
  { pic: 'nrg-500', name: 'NRG-500', when: 'From the start', at: 'Los Santos: on the second floor and on the roof of the car park in East Beach. The fastest bike.' },
  { pic: 'monster', name: 'Monster', when: 'As soon as you leave Los Santos', at: 'Sometimes in the trailer park near Flint Intersection. You may also keep the one from the mission Monster.', cheat: 'AGBDLCID' },
  { pic: 'bullet', name: 'Bullet', when: 'As soon as you reach San Fierro', at: 'Doherty, in the gap next to the Solarin building, beside a police bribe.' },
  { pic: 'hotknife', name: 'Hotknife', when: 'Gold in all of Driving School', at: 'In front of the school. In the Definitive Edition one stands in The Four Dragons Casino as well.' },
  { pic: 'bloodring-banger', name: 'Bloodring Banger', when: 'After Blood Ring', at: 'San Fierro, by the statue in front of the stadium.', cheat: 'CQZIJMB' },
];

/** The four schools: what each medal in every lesson puts outside. */
export const SCHOOLS: readonly (readonly [name: string, where: string, lessons: number, prizes: readonly [string, string, string]])[] = [
  ['Driving School', 'Doherty, San Fierro', 12, ['Super GT', 'Bullet', 'Hotknife']], ['Bike School', 'Blackfield, Las Venturas', 6, ['Freeway', 'FCR-900', 'NRG-500']],
  ['Boat School', 'Bayside Marina', 5, ['Marquis', 'Squalo', 'Jetmax']], ['Pilot School', 'Verdant Meadows', 10, ['Rustler', 'Stuntplane', 'Hunter']],
];

/** Mission cars that keep what the mission gave them. `how` ends in your garage. */
export const TOUGH: readonly { pic: string; name: string; mission: string; safe: string; how: string }[] = [
  { pic: 'pcj-600', name: 'PCJ-600', mission: 'OG Loc', safe: 'Everything', how: 'Stop before Freddy sees you. Shoot OG Loc, then Freddy, and take his bike to a garage.' },
  { pic: 'tahoma', name: 'Tahoma', mission: 'House Party', safe: 'Bullets', how: 'Win the mission. Two locked ones are left on Grove Street. Push one into the garage with another car.' },
  { pic: 'savanna', name: 'Savanna', mission: 'High Stakes, Low-Rider', safe: 'Bullets', how: 'Stay close to Cesar in the race. After it, hit his car until he gets out, scare him off and push the car into a garage.' },
  { pic: 'forklift', name: 'Forklift', mission: 'Robbing Uncle Sam', safe: 'Bullets', how: 'Open the gate for Ryder, then shoot him. The forklift is in the warehouse.' },
  { pic: 'tampa', name: 'Tampa', mission: 'Nines and AKs', safe: 'Bullets, fire and dents', how: 'When Smoke shoots the first bottle, push the car to the street before Emmet talks about the tank. The hardest one.' },
  { pic: 'tanker', name: 'Tanker', mission: 'Tanker Commander', safe: 'Bullets', how: 'Get in the truck and out again. When Catalina is out too, shoot her and drive it home.' },
  { pic: 'camper', name: 'Camper', mission: 'Are You Going to San Fierro?', safe: 'Explosions', how: 'After the helicopter is down, shoot The Truth and drive his painted van to a garage.' },
  { pic: 'walton', name: 'Walton', mission: 'Madd Dogg', safe: 'Everything', how: 'Save him first. Then drive the truck to your garage and crash it until the mission fails. The easiest one.' },
  { pic: 'maverick', name: 'Maverick', mission: 'Misappropriation', safe: 'Everything', how: 'Kill the man with the papers before he reaches the helicopter on the rock. You need a tow truck to bring it home.' },
  { pic: 'patriot', name: 'Patriot', mission: 'The couriers, Mondays and Fridays', safe: 'Bullets, fire and explosions', how: 'Come with a tow truck, drive in front of them until they get out, and hook the car.' },
  { pic: 'swat', name: 'S.W.A.T. tank', mission: 'End of the Line', safe: 'Bullets and fire', how: 'Take it in the last mission, park it in a garage and blow it up inside. The mission fails, and the garage gives it back whole.' },
];
