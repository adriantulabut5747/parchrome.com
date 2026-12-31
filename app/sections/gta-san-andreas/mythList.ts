// The myths of San Andreas: four that aren't in the game, and twelve odd things that are, each with its place.
export type Myth = { id: string; name: string; at: string; say: string; fact: string };

export const FALSE: Myth[] = [
  { id: 'bigfoot', name: 'Bigfoot', at: 'Said to live in the woods of Back o’ Beyond and Mount Chiliad', say: 'The game files hold no Bigfoot. Rockstar’s Terry Donovan said in 2005: “There is no Bigfoot, just like in real life.”', fact: 'The growl people hear is CJ’s empty stomach. You do meet him in GTA V.' },
  { id: 'leatherface', name: 'Leatherface', at: 'Said to walk around The Panopticon at night', say: 'Nobody has ever shown him in a plain game. The videos are fakes or use a mod.', fact: 'A real chainsaw does lie there, next to the chopped trees.' },
  { id: 'mother', name: 'The ghost of CJ’s mother', at: 'Said to stand in the Johnson House on Grove Street', say: 'She isn’t there at any hour. Someone from Rockstar said so to the magazine EGM.', fact: 'You only see her in the photo CJ picks up at the start.' },
  { id: 'aliens', name: 'Aliens', at: 'Said to land at the Big Ear and at Area 69', say: 'No ship ever lands. The fast lights in the night sky are only lights, with nothing behind them.', fact: 'The speakers of Area 69 do joke about aliens.' },
];

export const REAL: Myth[] = [
  { id: 'cars', name: 'Cars that drive alone', at: 'Back o’ Beyond, on a steep hill just south of the horseshoe-shaped rock', say: 'Old, dented Glendales roll through the woods with nobody inside.', fact: 'They appear on the slope, so they roll down.' },
  { id: 'moon', name: 'The moon changes size', at: 'Anywhere on a clear night', say: 'Shoot the moon with a sniper rifle. Each shot makes it bigger, then it starts small again.', fact: 'The artists couldn’t agree on its size, so a programmer let you pick.' },
  { id: 'graffiti', name: 'Writing that comes at night', at: 'Vinewood Cemetery, on the wall behind the mausoleum', say: 'Words show up on the wall and are gone in the morning. Some people read 666.', fact: 'It says Families 4 Life. You see it from 20:00 to 06:00.' },
  { id: 'bridge', name: 'The sign on the bridge', at: 'Gant Bridge, San Fierro, on top of the middle tower, east side', say: '“There are no Easter Eggs up here. Go away.”', fact: 'Fly up with a jetpack or a helicopter.' },
  { id: 'zombies', name: 'The zombie lab', at: 'Zombotech tower, in the middle of San Fierro', say: 'Walk in and look at the signs. One lift is for the “Zombie lab only”.', fact: 'A joke about the Resident Evil games. One of the 50 snapshots hangs over the big DNA.' },
  { id: 'grave', name: 'The mass grave', at: 'The desert, north-west of Area 69 and south-west of the airfield', say: 'A pit with filled body bags, and a Bobcat parked in front of it.', fact: 'No mission or person in the game explains it.' },
  { id: 'probe', name: 'The UFO bar', at: 'The Lil’ Probe Inn, next to the dry lake near Area 69', say: 'The walls are full of UFO photos, next to a map with marks on it.', fact: 'The map is an early version of the game’s own map. The marks lead to nothing.' },
  { id: 'photos', name: 'They walk into the sea', at: 'Flint County, on the coast road across from Los Santos', say: 'People with a camera take a photo, then walk into the water and drown.', fact: 'The game seems to give them no path after the photo, so they walk straight on.' },
  { id: 'wheelchair', name: 'The empty wheelchair', at: 'Fisher’s Lagoon near Palomino Creek, at the end of the pier', say: 'It looks out over the water next to an empty cabin that can glow red at night.', fact: 'Rockstar took the wheelchair from its game Manhunt.' },
  { id: 'brujas', name: 'The ghost town', at: 'Las Brujas, between the Sherman Dam and El Castillo del Diablo', say: 'Empty wooden houses and a graveyard. The name is Spanish for “The Witches”.', fact: 'The town is real. Nobody has shown the ghost people talk about.' },
  { id: 'rooms', name: 'Rooms in the sky', at: 'Ganton Gym: fly a jetpack through the roof next to the door', say: 'You come out in an empty sky where the shops and houses of the whole game float.', fact: 'Every room you enter hangs high above the map. Save first, you can get stuck.' },
  { id: 'woman', name: 'A woman with a known face', at: 'The rich parts of Los Santos and Las Venturas', say: 'She has the face from the photo of CJ’s mother.', fact: 'She is a normal passer-by. Rockstar used her face for the photo.' },
];
