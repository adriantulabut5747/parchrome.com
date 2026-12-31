// Black Flag Resynced: treasure maps, weapons, trinkets, outfits, the art collection and the Mayan stones. Numbers like "217, 571"
// are the coordinates the game's own map shows. Seconds are the chapters of the videos named on each page.
import type { Row } from '../Rows';

const map = (n: number, name: string, region: string, at: number, prize: string, found: string, dig: string, spot: string | undefined, late?: string): Row => ({ id: `map-${n}`, group: region, name, tag: /Quest|Restored/.test(region) ? spot : `${region}, ${spot}`, sub: prize, at, what: dig, facts: [['The map', found]], warn: late ? ['Not reachable yet?', late] : undefined, k: 'treasure map ' + found });
export const MAPS: Row[] = [
  map(1, 'Havana', 'Dry Tortuga', 0, 'Queen Anne’s figurehead plan', 'on a skeleton in the dry canal in south-east Havana, 217, 571', 'On the sandy shore below the tower at the corner of the city wall, beside a campfire.', '213, 564'),
  map(3, 'Map of Shipwreck', 'Dry Tortuga', 154, 'Guardian Beast Trinket', 'from the event Smelly Sailors in Havana, 225, 573', 'In a chest under water, in the middle of an island without a name.', '356, 701'),
  map(4, 'Cape Bonavista', 'Dry Tortuga', 224, 'Money', 'on a body at the entrance of the stela cave, 161, 585', 'Follow the big cave in the south to its end. Dig in the small pool.', '146, 587'),
  map(12, 'Matanzas', 'Dry Tortuga', 840, 'Mortar storage plan', 'on a skeleton on the shore of Tortuga, 851, 352', 'Behind the waterfall in the south-east corner, beside the Mayan stone.', '312, 617'),
  map(6, 'Abaco Island', 'Eleuthera', 383, 'Earth Monster Relief', 'on a body on the shore of Andreas Island, 543, 693', 'Between the palms near the back of the big shipwreck, on the north-east shore.', '586, 811'),
  map(8, 'Andreas Island', 'Eleuthera', 499, 'Harpoon strength plan', 'in a small cave on Mariguana Island, 847, 514', 'Beside the palms on the islet south of the island, across from your rowboat.', '544, 693'),
  map(9, 'Nassau', 'Eleuthera', 572, 'Elite Sails plan', 'at the bottom of a sloping cave on Great Inagua, 813, 448', 'Under the large rock behind the manor, in the west of the town.', '586, 755'),
  map(7, 'Salt Lagoon', 'Gibara', 445, 'Serpent figurehead plan', 'on the south-west of Abaco Island, 581, 804', 'At the foot of the largest rock on the north-west shore.', '719, 607'),
  map(10, 'Great Inagua', 'Gibara', 647, 'The Fortune, swords', 'yours after you hang all 11 portraits in the manor', 'On the south-west shore, beside the leaning palm.', '820, 430'),
  map(24, 'Jiguey', 'Gibara', 1733, 'Baroque Guitar', 'on the north-east coast of Île-à-Vache, 812, 113', 'Swim to the island in the cave. Dig to the right of the rowboat that lies upside down.', '534, 510'),
  map(2, 'Anotto Bay', 'Charlotte', 66, 'Crimson Cloak', 'the prize of the Havana warehouse', 'Dive into the tunnel, turn right at the first fork and swim up. Dig in front of the crates at the north wall.', '590, 245'),
  map(14, 'Pinos Isle', 'Castillo de Jagua', 967, 'Ivory Wheel plan', 'on the south-east shore of Cumberland Bay, 648, 345', 'In the main ruins, in the grass at the back on the right, beside a side entrance.', '304, 455'),
  map(16, 'Cayman Sound', 'Castillo de Jagua', 1096, 'Money', 'in the north of Pinos Isle, 307, 456', 'In the small clearing between the rocks and palms.', '304, 310'),
  map(15, 'Petite Caverne', 'Punta Guarico', 1032, 'Heavy shot storage plan', 'on the north-west shore of Cayman Sound, 298, 311', 'Go through to the dock with the boats, up the wooden ramp and stay right. Dig behind the rocks by the waterfall.', '863, 235'),
  map(23, 'Cumberland Bay', 'Punta Guarico', 1659, 'Money', 'the prize of the south-west Kingston warehouse', 'In front of the rowboat on the shore.', '645, 355'),
  map(17, 'San Juan', 'Cruz', 1154, 'Fire barrel strength plan', 'on a rock in the east of Santanillas, 191, 218. Climb the tree south of it', 'Swim in under water. After the first guard, dig right beside the wooden ramp.', '455, 462'),
  map(13, 'Tulum', 'Contoy', 904, 'Fire barrel storage plan', 'in the north-west of Petite Caverne, 862, 237', 'On the south side of the watchtower, straight south of the viewpoint.', '40, 372'),
  map(19, 'Ambergris Key', 'Chinchorro', 1374, 'Pirate Captain Outfit', 'on the north-east coast of Corozal, 11, 242', 'Swim through the cave, climb the first steps and turn left into the small cave with skeletons.', '30, 157'),
  map(5, 'Isla Providencia', 'Serranilla', 297, 'Governor’s Outfit', 'the prize of the Nassau warehouse', 'Beside the broken boat, near the palms.', '487, 11', 'You can go to Isla Providencia from Sequence 8.'),
  map(11, 'New Bone', 'Serranilla', 780, 'Maize Deity', 'on a skeleton on the north-east shore of Salt Lagoon, 723, 608', 'On the small island north of New Bone where your rowboat waits, in front of the palms.', '407, 94'),
  map(18, 'Misteriosa', 'Serranilla', 1293, 'Heavy shot strength plan', 'in a tunnel above the camp in the cave of Ambergris Key, 28, 160', 'Climb the ruins to the stone snake’s head. Dig to the left of the tree in front of it.', '271, 178'),
  map(20, 'Kingston', 'Navassa', 1434, 'Gilded Hull plan', 'in a chamber at the front of the ruins of Misteriosa, 272, 175', 'In the south-east, in front of the barrels by the door in the rock.', '631, 152'),
  map(21, 'Long Bay', 'Long Bay', 1505, 'Scottish Broadswords', 'in the south-east of Isla Providencia, 483, 19', 'In front of the hut across from the viewpoint, on the north-east beach.', '503, 230', 'Long Bay opens at the end of Sequence 10.'),
  map(22, 'Príncipe', 'Príncipe', 1588, 'Standard Bearer', 'in the south-east of Port Royal, 605, 132', 'At the foot of the palm that leans over the shore.', '113, 11', 'You reach Príncipe in Sequence 9. Later, use the white P at the right edge of the map.'),
  map(25, 'Blackbeard’s Treasure', 'Quest', 1835, 'Blackbeard’s portrait', 'the quest Blackbeard’s Treasure, after the first mission of Sequence 8', 'Dive at the broken diving bell by the cliff of Anotto Bay. Blow up both weak walls with the small barrels in the cave.', '590, 245'),
  map(26, 'Restored Weathered Map', 'Restored maps', 1992, 'Persian Scimitars and Gargoyle’s Breath', 'made from 6 pieces: chests at 453, 461 · 535, 511 · 865, 235 · 592, 246 · 28, 160, and one from the Treasure Dealer', 'On Mystery Island, in the south-east corner of the map.', '914, 124'),
  map(27, 'Restored Yellowed Map', 'Restored maps', 2067, 'Not proven yet: guides don’t agree', 'made from 10 pieces, by luck from Schooner trade missions of your fleet, and 100 aloe', 'The missions change at random, so this one takes the longest. You need it for nothing else.', undefined),
  map(28, 'Restored Digested Map', 'Restored maps', 2128, 'Hunter Outfit and Hunter’s Amulet', 'made from 2 pieces, from skinning the white jaguar on Great Inagua', 'On Santanillas. The jaguar comes back after a while and does not always carry a piece.', '188, 215'),
  map(29, 'Restored Tattered Map', 'Restored maps', 2197, 'Gilt-Lined Sails, Elite Wheel, Sleek Crew Attire', 'made from 3 pieces, from the safes of Hunter frigates and Man O’ Wars', 'On Florida. Those hunters come at wanted level 3 or 4. Board them and choose the captain’s safe.', '381, 803'),
  map(30, 'Restored Preserved Map', 'Restored maps', 2260, 'Shade and Shadow Robes and the Wooden Eyeball', 'made from 4 pieces, by luck from warehouses', 'On Sacrifice Island, in the north-west.', '14, 554'),
];

// ---------- Weapons, trinkets, outfits ----------
const S2 = 'General store on Great Inagua, level 2', S3 = 'General store on Great Inagua, level 3', TD = 'Treasure Dealer on Great Inagua, once you build his shop for 5,000', SECRET = 'The secret shop on the island at 551, 637, south of Andreas Island', KEYS = 'The Animus rift in your cabin';
const sw = (id: string, name: string, at: number | null, dmg: number, kills: number, from: string, extra?: string, price?: string): Row => ({ id: 'gear-' + id, group: 'Swords', name, sub: `${dmg} damage, ${kills} takedowns`, at: at == null ? undefined : { id: 'q5v-5T4MBP8', at, title: name, by: 'Backseat Guides' }, what: extra, facts: [['From', from], ...(price ? [['Price', price] as const] : [])], k: from });
const gun = (id: string, name: string, at: number | null, range: number, speed: string, from: string, extra?: string, price?: string): Row => ({ id: 'gear-' + id, group: 'Pistols', name, sub: `Range ${range}, draw ${speed}`, at: at == null ? undefined : { id: '4k3O9YysWOM', at, title: name, by: 'Backseat Guides' }, what: extra, facts: [['From', from], ...(price ? [['Price', price] as const] : [])], k: from });
const tr = (id: string, name: string, at: number | null, what: string, from: string, price?: string): Row => ({ id: 'gear-' + id, group: 'Trinkets', name, at: at == null ? undefined : { id: 'DodUx3FGkRA', at, title: name, by: 'Backseat Guides' }, what, facts: [['From', from], ...(price ? [['Price', price] as const] : [])], k: from });
const fit = (id: string, name: string, at: number | null, from: string, price?: string): Row => ({ id: 'gear-' + id, group: 'Outfits', name, at: at == null ? undefined : { id: '4phFpoRh_pQ', at, title: name, by: 'JorRaptor' }, what: from + '.', facts: price ? [['Price', price]] : undefined, k: 'outfit robes clothes' });
export const GEAR: Row[] = [
  sw('persian', 'Persian Scimitars', 881, 38, 4, 'The Restored Weathered Map', 'Brutes can’t stop your takedowns.'),
  sw('gold-order', 'Order of Gold', 835, 38, 3, S3, 'Fires a shot by itself after every perfect dodge.', '29,000'),
  sw('spring', 'Spring-Steel Swords', 1213, 38, 2, 'All 30 Assassin Contracts', 'Lets you parry gunshots.'),
  sw('bourgeoys', 'Le Bourgeoys Blades', 560, 38, 2, 'Bernard the butler, for 15 pieces in your manor', 'Fires one more shot after every heavy hit.'),
  sw('cleavers', 'Dual Cleavers', 298, 38, 2, S3, 'Hits harder when your health is low.', '19,000'),
  sw('corsair-s', 'Dark Animus Corsair Pistol Swords', 224, 38, 2, 'The rift True Purpose, after the story', 'A kill also hurts the enemies nearby.'),
  sw('pirate-sc', 'Pirate Scimitars', 936, 38, 3, S2, undefined, '11,000'),
  sw('drake-s', 'Captain Drake’s Swords', 169, 38, 2, 'A chest on Sacrifice Island, 15, 550'),
  sw('scottish', 'Scottish Broadswords', 1026, 38, 2, 'The Long Bay treasure map'),
  sw('masterwork', 'Masterwork Blades', 610, 29, 3, TD, 'Heavy hits give back some health.', '6 wild pig hide, 4 rabbit pelt, 30 aloe'),
  sw('naoe', 'Naoe’s Shadowblade', 734, 25, 4, KEYS, 'Perfect parries and dodges are easier.', 'Animus Keys'),
  sw('altair', 'Altaïr’s Swords', 0, 25, 4, KEYS, 'Takedowns give back health.', 'Animus Keys'),
  sw('golden', 'Matched Golden Swords', 674, 25, 4, TD, 'Takedowns in a row are easier and reach further.', '8 deer hide, 12 crocodile leather, 20 sugar'),
  sw('ezio', 'Ezio’s Swords', 421, 25, 3, KEYS, 'You can parry attacks that nobody can block.', 'Animus Keys'),
  sw('toledo', 'Blades of Toledo', 63, 25, 3, S3, 'Heavy hits give back a little health.', '24,000'),
  sw('uncrowned', 'Uncrowned Prince', null, 25, 3, 'The secret chest in Charlotte', 'Breaking a guard’s defense gives back health.'),
  sw('pistol-sw', 'Standard Pistol Swords', 1250, 25, 3, S2, undefined, '6,500'),
  sw('colonial', 'British Colonial Cutlasses', 106, 25, 3, S2, undefined, '6,500'),
  sw('privateer', 'Privateer’s Cutlasses', 978, 25, 2, 'A chest on Florida, 376, 791', 'The best you can have in the first hours for free.'),
  sw('french-court', 'French Court Swords', 461, 25, 2, S2, undefined, '6,500'),
  sw('german', 'German Rapiers', 528, 22, 2, 'A chest on Crooked Island, 778, 523'),
  sw('fortune', 'The Fortune', 1298, 20, 3, 'The Great Inagua treasure map, after all 11 portraits', 'Every kill with a heavy hit pays you.'),
  sw('french-dress', 'French Dress Swords', 509, 20, 2, 'Any general store', undefined, '1,200'),
  sw('officer-r', 'Officer’s Rapiers', 778, 17, 4, S2, undefined, '8,500'),
  sw('cup-hilt', 'Spanish Cup-hilt Rapiers', 1176, 17, 2, 'A chest in the fort of Havana, 205, 607'),
  sw('british', 'British Cutlasses', 150, 17, 2, 'The story, Sequence 2'),
  sw('espada', 'Espada Ancha', 339, 13, 4, 'A chest under water in The Black Trench'),
  sw('smallsword', 'Officer’s Smallswords', 818, 13, 2, 'You start with them'),
  gun('golden-gun', 'Golden Flintlock Pistols', 377, 28, '1.20', S3, 'A kill slows time for a moment.', '18,000'),
  gun('baldwin', 'Baldwin’s Golden Pistols', 0, 26, '1.00', 'Lucy Baldwin’s third mission, Plantain!'),
  gun('drake-gun', 'Captain Drake’s Flintlocks', null, 24, '1.20', SECRET, 'Kills captains in one shot, except bosses.', '22,000'),
  gun('spanish-gun', 'Spanish Officer Pistols', 560, 24, '1.00', S2, undefined, '5,500'),
  gun('corsair-gun', 'Dark Animus Corsair Flintlocks', 223, 22, '1.00', KEYS, 'Every shot jumps to a second enemy.', 'The project Eye in the Dark'),
  gun('cannon-gun', 'Cannon-Barrel Pistols', 48, 21, '1.12', 'A locked chest under water in Jiguey, 535, 511. The pirate leader on the beach has the key'),
  gun('gargoyle', 'Gargoyle’s Breath', 326, 20, '1.50', 'The Restored Weathered Map', 'Shots explode. Each one costs 100 reales.'),
  gun('wheellock', 'Captain’s Wheellock Pistols', 158, 20, '1.50', 'A chest on Great Inagua, 823, 448'),
  gun('morgan-gun', 'Captain Morgan’s Pistols', 106, 20, '1.50', 'A chest under water at Black Island, 917, 616'),
  gun('std-wheel', 'Standard Wheellock Pistols', 611, 20, '1.12', 'Any general store', undefined, '800'),
  gun('peaceful', 'Peaceful Means', 429, 20, '1.00', TD, 'Your shots are quieter.', '3 monkey pelt, 4 iguana leather, 20 rum'),
  gun('blunder', 'Pirate Blunderbusses', 483, 20, '1.00', S2, undefined, '6,000'),
  gun('flintlock', 'Common Flintlock Pistols', 204, 20, '1.00', 'You start with them'),
  tr('beast', 'Guardian Beast Trinket', 329, 'Your health slowly comes back outside of fights.', 'The Map of Shipwreck, from the event Smelly Sailors in Havana'),
  tr('eyeball', 'Wooden Eyeball', 665, 'A quick shot kills brutes at once.', 'The Restored Preserved Map'),
  tr('shark-teeth', 'Shark Teeth', 564, 'Brutes can’t stop takedowns in a row.', S3, '25,000'),
  tr('pearl', 'Black Pearl', 35, 'One more takedown in a row.', TD, '60 wine, 40 spice, 30 tobacco, 20 aloe'),
  tr('sigil', 'Hidden Ones Sigil', 384, 'Enemies notice you later while you crouch.', '15 of the 30 Assassin Contracts'),
  tr('obsidian', 'Obsidian Monolith', 512, 'Perfect dodges are easier.', KEYS + ', the project Eye in the Dark'),
  tr('shells', 'Exotic Sea Shells', 217, 'You get more from every animal you skin.', 'A chest in Havana, 214, 568'),
  tr('coin', 'Found Coin', 258, 'You earn more reales.', 'Bernard the butler, for 15 pieces in your manor'),
  tr('palm', 'Folded Palm', null, 'Money for every takedown.', 'The event Spiteful Soldier in Havana, 225, 589'),
  tr('hair', 'Lock of Hair', 412, 'A perfect parry gives back some health.', 'The rift Wayward Souls, after Sequence 4'),
  tr('anchor', 'Anchor Medallion', 0, 'Better loot from things floating at sea.', 'A chest on Sacrifice Island, 16, 544'),
  tr('totem', 'Jackdaw Totem', 403, 'Falls from high places don’t hurt.', 'The quests of A World Without Gold'),
  tr('lodestone', 'Lodestone', 455, 'Picks up loot around you by itself.', S2, '7,000'),
  tr('goblet', 'Small Goblet', 596, 'Food, drinks and medicine heal more.', 'All missions of the Padre'),
  tr('templar-cross', 'Templar Cross', 618, 'Melee hits hurt you less.', 'The quest An Exquisite Item, with the Templar keys'),
  tr('cross', 'Cross Pendant', 133, 'British soldiers hurt you less.', 'The event Tithes Paid in Kingston, 616, 178'),
  tr('medal', 'Bloody Spanish Medal', 85, 'Spanish soldiers hurt you less.', 'A chest in Kingston, 594, 175'),
  tr('rabbit', 'Rabbit’s Foot', 531, 'A parry can make the enemy stumble.', 'The Templar Hunt of Opía Apito'),
  tr('hunter', 'Hunter’s Amulet', null, 'Animals notice you later.', 'The Restored Digested Map'),
  tr('diamond', 'Diamond Trinket', 169, 'Your air lasts longer under water.', 'A chest on Cape Bonavista, 151, 586'),
  tr('earring', 'Gold Earring', 286, 'Piracy makes you less wanted.', 'A chest under water at Salt Key Bank, 465, 602'),
  tr('yax', 'Yax Tun Pendant', 704, 'No gunshot hurts you.', 'The quest Mayan Mysteries, all 16 stones'),
  fit('templar', 'Templar Armor', 205, 'All five Templar keys, used at the gate in the Great Inagua manor'),
  fit('mayan', 'Mayan Outfit', 234, 'All 16 Mayan stones, then the door in Tulum'),
  fit('haytham', 'Haytham Kenway’s Overcoat', 300, 'Hang all 11 portraits in the manor'),
  fit('legend', 'Edward the Legend', 191, 'The quest Former Glories on Great Inagua, then talk to the butler'),
  fit('master', 'Master Assassin Outfit', null, 'Bernard the butler, for 30 pieces in your manor'),
  fit('explorer', 'Explorer Outfit', null, 'A chest under water that no marker shows, north of Corozal, 28, 293. The Aveline Figurehead lies in it too'),
  fit('shade', 'Shade and Shadow Robes', 122, 'The Restored Preserved Map'),
  fit('stealth', 'Stealth Outfit', 224, '15 of the 30 Assassin Contracts'),
  fit('crimson', 'Crimson Cloak', 73, 'The Anotto Bay treasure map, from the Havana warehouse'),
  fit('governor', 'Governor’s Outfit', 92, 'The Isla Providencia treasure map, from the Nassau warehouse'),
  fit('captain', 'Pirate Captain Outfit', 108, 'The Ambergris Key treasure map, from Corozal'),
  fit('morgan', 'Captain Morgan’s Redingote', 0, 'A chest on Black Island, 915, 618'),
  fit('drake', 'Captain Drake’s Outfit', 0, 'A chest on Sacrifice Island, 23, 552'),
  fit('bonnet', 'Stede Bonnet’s Attire', 0, 'A chest on Mystery Island, 913, 123'),
  fit('officer-o', 'Officer’s Outfit', 0, 'A chest on Príncipe, 116, 11, from Sequence 9'),
  fit('brown', 'Brown Cloak', 0, 'A chest in Havana, 204, 573'),
  fit('hunter-o', 'Hunter Outfit', null, 'The Restored Digested Map'),
  fit('dealer', 'Whaler, Shark-Hunter and Feline Pelt', 149, 'The Treasure Dealer on Great Inagua, three outfits'),
  fit('politician', 'Politician, Privateer and Merchant', 176, S2 + ', three outfits', '3,000 each'),
  fit('pirate-cloak', 'Pirate Cloak', 176, 'Any general store', '600'),
  fit('legacy', 'Altaïr, Ezio and Connor', 474, KEYS + ', three outfits', '3,000 keys each'),
  fit('animus', 'Dark Animus Corsair Robes', 513, KEYS + ', the project Eye in the Dark'),
  fit('naoe-o', 'Naoe’s Robes and Yasuke’s Yoroi', 522, KEYS + ', the projects Riptides and Undertow'),
];

// ---------- The manor: 41 art pieces, 11 portraits, 12 paintings, 20 ship models ----------
const B = (at: number, title: string) => ({ id: 'auQV6rtkH5w', at, title, by: 'Backseat Guides' });
const art = (name: string, sub: string, at: number, what: string): Row => ({ id: 'art-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, ''), group: sub === 'Fleet' ? 'From your fleet' : sub.startsWith('General') ? 'Sold in every general store' : 'Art pieces', name, sub: sub === 'Fleet' ? `${what.split(', ')[1]}, in the ${what.split(', ')[0].toLowerCase()}` : sub, at: B(at, name), what: sub === 'Fleet' || sub.startsWith('General') ? undefined : what });
export const ART: Row[] = [
  art('Bat-Nosed Figurine', 'General store, 500', 0, 'Buy it in any general store.'), art('Eagle Figurine', 'General store, 1,000', 0, 'Buy it in any general store.'), art('Taino Bust', 'General store, 1,300', 0, 'Buy it in any general store.'), art('Jar with Ritual Scene', 'General store, 1,750', 0, 'Buy it in any general store.'), art('Pectoral Disk', 'General store, 2,100', 0, 'Buy it in any general store.'), art('Seated Zemi Figure', 'General store, 2,400', 0, 'Buy it in any general store.'),
  art('Deity Figurine', 'Nassau, 599, 758', 62, 'The event Black Market Shopping.'), art('Earth Monster Relief', 'Abaco Island, 586, 811', 99, 'The Abaco Island treasure map.'), art('Bust of a Water Deity', 'Corozal, 2, 241', 139, 'A chest under water.'), art('Maize Deity', 'New Bone, 407, 94', 176, 'The New Bone treasure map.'), art('Pedestal Bowl', 'Cumberland Bay, 644, 352', 217, 'A chest in a tent, in the middle.'), art('Standard Bearer', 'Príncipe, 113, 11', 241, 'The Príncipe treasure map.'), art('Tripod Vessel with Date Glyph', 'Cayman Sound, 295, 308', 292, 'A chest under water in the west.'), art('Triptych', 'Kingston, 618, 173', 332, 'A chest in the pavilion in the middle of the town.'), art('Vulture Vessel', 'New Bone, 399, 89', 361, 'Climb the pillar at the end of the jungle path.'), art('Baroque Guitar', 'Jiguey, 534, 510', 394, 'The Jiguey treasure map.'), art('Beaver Pelt', 'Santanillas, 182, 217', 437, 'The event Divine Secret Kept. Swim in from the south-west.'), art('Bracelet', 'Long Bay, 507, 223', 478, 'A chest in the upper cave, from the end of Sequence 10.'), art('Cabinet', 'Tulum, 37, 392', 510, 'A chest in the north, after Overrun and Outnumbered in Sequence 4.'), art('Chalice', 'Great Inagua, 830, 444', 549, 'A chest south-east of the manor. The game’s own note says Havana, and that is wrong.'), art('Turkish Copper Field Flask', 'Nassau, 593, 767', 624, 'The event A Moment of Freedom.'), art('Yoke-Form Vessel', 'Grand Cayman, 357, 298', 1025, 'Buy five drinks in the tavern. You wake up next to the chest.'),
  ...([['Clock', 'West, Profitable War', 581], ['Commode', 'South-west, Treacherous Isles', 599], ['Drum', 'West, Sneaky Traders', 708], ['Goa Stone Container', 'North-east, Big Mistake', 728], ['Head of an Oba', 'North-east, Trespassers', 734], ['Jar with Four Faces', 'South-east, Welcome Chaos', 752], ['Joined Armchair with Cushion', 'North-west, Sail North', 771], ['Kast Cupboard', 'South-east, Helping Hand', 791], ['Mirror Back', 'South-east, Easy Profit', 810], ['Oboe', 'West, Sneaky Traders', 835], ['Parade Helmet à l’Antique', 'South-west, Good Deeds', 861], ['Scherer’s 1700 Globe', 'North-west, Lively Havana', 883], ['British Silver Teapot', 'South-west, Easy Prey', 905], ['Silver Two-handed Bowl', 'West, Fair Share', 923], ['Trumpet', 'North-east, A Pound of Gold', 940], ['Violoncello', 'West, Fair Share', 956], ['Whydah Galley-style Bell', 'South-east, Right in the Middle', 976], ['Statue of St. Adrian', 'West, Heavy Burden', 992], ['Statue of St. Livertin', 'North-east, Easy Prey', 1015]] as const).map(([n, w, at]) => art(n, 'Fleet', at, w)),
];
const P = (at: number, title: string) => ({ id: '7wKrvHYyrzs', at, title, by: '100% Guides' }), por = (id: string, name: string, sub: string, at: number, what: string): Row => ({ id: 'portrait-' + id, group: 'Portraits', name, sub, at: P(at, name), what });
export const PORTRAITS: Row[] = [
  por('casse', 'Julien du Casse', 'Great Inagua, 827, 443', 408, 'In the manor, in the room with the weapon cases.'), por('torres', 'Laureano de Torres', 'Havana, 224, 595', 571, 'In the north-west tower of the castle. Climb down to the open window from above.'), por('tiburon', 'El Tiburón', 'Havana, 204, 608', 550, 'Inside the castle in the north. Take the scaffold at the corner to the open window.'), por('chamberlaine', 'Commodore Chamberlaine', 'Nassau, 589, 757', 378, 'On the top floor of the manor in the west. Go in through the window.'), por('rogers', 'Woodes Rogers', 'Kingston, 618, 171', 534, 'In the manor in the middle, from Sequence 12.'), por('prins', 'Laurens Prins', 'Kingston, 594, 174', 491, 'In the plantation manor in the west, from Sequence 5.'), por('hornigold', 'Benjamin Hornigold', 'Santanillas, 191, 223', 433, 'On the shipwreck in the north-east corner.'), por('roberts', 'Bartholomew Roberts', 'Príncipe, 113, 20', 515, 'In a tent in the north-east. It only shows up in Sequence 12.'), por('blackbeard', 'Blackbeard', 'Quest', 10, 'The quest Blackbeard’s Treasure at Anotto Bay, after the first mission of Sequence 8.'), por('bonnet', 'Stede Bonnet', 'Quest', 331, 'The quest Captain Stede Bonnet, from the manor, after the third mission of Sequence 8.'), por('maynard', 'Robert Maynard', 'Quest', 449, 'The quests of A World Without Gold, after Sequence 11.'),
];
const pai = (id: string, name: string, sub: string, at: number, what: string): Row => ({ id: 'painting-' + id, group: 'Paintings', name, sub, at: B(at, name), what });
export const PAINTINGS: Row[] = [
  pai('world', 'Map of the World', 'Tortuga warehouse', 1108, 'The key is in a banana crate, a little west of the middle of the plantation.'), pai('vanitas', 'Vanitas Still-life', 'Kingston warehouse, north', 1145, 'A guard who walks around the manor in the north-east has the key.'), pai('barbary', 'An English Ship in Action', 'New Bone warehouse', 1182, 'The guard at the Mayan stone in the north-west has the key.'), pai('harbor', 'Harbor Scene at Sunset', 'Nassau warehouse', 1217, 'The guard on the beach in the south-west has the key.'), pai('merry', 'Merry Company', 'Matanzas warehouse', 1244, 'The key is on a body behind the crocodile pond, in the south-west.'), pai('nymphs', 'Nymphs by a Fountain', 'Kingston warehouse, south', 1279, 'A guard straight north of the big barn has the key.'), pai('jerome', 'Saint Jerome as Cardinal', 'Havana warehouse', 1314, 'A guard in the north-west corner of the plantation has the key.'), pai('james', 'The Burning of the Royal James', 'Cat Island warehouse', 1348, 'You get it in the story, in Sequence 3.'), pai('egypt', 'The Flight into Egypt', 'Black Island warehouse', 1374, 'The guard at the campfire on the way to the south-west beach has the key.'),
  pai('student', 'Der Liederliche Student', 'Secret shop, 2,000', 1392, 'The shop on the island at 551, 637.'), pai('vanitas-2', 'Vanitas Still-life by Pieter Claesz', 'Secret shop, 2,000', 1145, 'The shop on the island at 551, 637. It counts apart from the warehouse one.'), pai('harbor-2', 'Harbour Scene at Sunset by Claude Lorrain', 'Secret shop, 2,000', 1217, 'The shop on the island at 551, 637. It counts apart from the warehouse one.'),
];
export const MODELS: Row[] = ([['The Jackdaw', 'Story'], ['Nosso Senhor da Compreensão', 'Story'], ['The Revenge', 'Story'], ['The El Dorado', 'Story'], ['Queen Anne’s Revenge', 'Story'], ...['Spanish', 'English'].flatMap(n => [[`${n} Cutter`, 'Small ships in the north, Dry Tortuga'], [`${n} Schooner`, 'The north: Dry Tortuga, Gibara'], [`${n} Brig`, 'Gibara and Cruz'], [`${n} Frigate`, 'The south: Chinchorro, Serranilla'], [`${n} Man O’ War`, 'The south: Chinchorro, Serranilla']]), ['El Impoluto', 'Legendary ship'], ['HMS Prince', 'Legendary ship'], ['La Dama Negra', 'Legendary ship'], ['Brothers in Arms', 'Legendary ships'], ['HMS Ipswich', 'Quest']] as [string, string][])
  .map(([name, sub], i): Row => ({ id: `model-${i + 1}`, group: 'Ship models', name, sub, at: B(1415, name), what: sub === 'Story' ? 'You get it by playing the story.' : sub === 'Quest' ? 'The last mission of A World Without Gold.' : sub.startsWith('Legendary') ? 'Sink the ship once.' : `Beat one. Look in ${sub.replace('The south: ', 'the south, in ').replace('The north: ', 'the north, in ').replace('Small ships in the north, ', '')}.` }));

const st = (n: number, name: string, tag: string, group: string, at: number | undefined, what: string, late?: string): Row => ({ id: `stone-${n}`, group, name, tag, at, what, warn: late ? ['Not reachable yet?', late] : undefined });
export const STONES: Row[] = [
  st(1, 'The first one', '', 'North', undefined, 'You solve it in the story, in the first mission of Sequence 4.'),
  st(2, 'Cape Bonavista', '159, 584', 'North', 261, 'Line up the big circle with the pillar below, then make the pattern smaller until it fits.'), st(3, 'Matanzas', '311, 617', 'North', 160, 'Line up the big circle with the tree on the left.'), st(4, 'Cat Island', '703, 670', 'North', 83, 'Line up the big circle with the rock on the left, then change the size until it fits.'),
  st(5, 'Tortuga', '846, 352', 'Middle', 363, 'In the west of the island. The three circles make a bent line on the sand.'), st(6, 'Pinos Isle, the wall', '311, 454', 'Middle', 584, 'On top of the wall you see when you arrive. Two circles below, one square shape above.'), st(7, 'Pinos Isle, the west', '303, 452', 'Middle', 657, 'In the west, near the viewpoint. The lines make a V over the two near pillars and the statues behind.'), st(8, 'Sacrifice Island', '18, 548', 'Middle', 441, 'Right in front of the southern viewpoint. The triangle goes over the ruins.'), st(9, 'Tulum', '30, 381', 'Middle', 497, 'In the west, in front of a ruin. The two lines cross over three pillars.', 'The north of Tulum opens after The Sage’s Buried Secret in Sequence 4.'),
  st(10, 'Santanillas', '187, 221', 'South', 721, 'The lines cross over the three pillars.'), st(11, 'Misteriosa, first', '273, 175', 'South', 792, 'Make a triangle on the three rocks on the beach.'), st(12, 'Misteriosa, second', '265, 171', 'South', 854, 'On the south-west shore. The lines go on the carved wall: the shapes over the carvings, the two circles on the heads below.'), st(13, 'New Bone', '400, 92', 'South', 1023, 'In the north-west corner of the island. Put the lines on the pillars left and right and on the steps between them.'), st(14, 'Isla Providencia, first', '476, 16', 'South', 1136, 'Below the western viewpoint. The cross lies on the floor of the ruin.', 'You can go there from Sequence 8.'), st(15, 'Isla Providencia, second', '487, 33', 'South', 1198, 'In the north-east. The cross goes over the four pillars.', 'You can go there from Sequence 8.'), st(16, 'Long Bay', '502, 216', 'South', 958, 'In the south. The square shapes go over the three big blocks.', 'Long Bay opens at the end of Sequence 10.'),
];
