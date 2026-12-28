// The big hunts of Valhalla, step by step. Ticks are shared: a Zealot killed for Excalibur is also ticked in The Order.
export interface Leg { id: string; name: string; where: string; /** Power to have. */ power?: number; how?: string; at?: readonly [id: string, second: number, by: string] }
export interface Hunt { id: string; name: string; group: string; /** What it does, in one line. */ gives: string; /** When you can do it. */ when: string; tip?: string; legs: readonly Leg[]; }

const AR = 'Arekkz Gaming', HN = 'HarryNinetyFour', JR = 'JorRaptor';
const brit = (s: number) => ['6T-QBG1Z6Ec', s, HN] as const, set = (s: number) => ['M8j_vI5qSJo', s, JR] as const;
export const WITCHES: readonly Leg[] = [
  { id: 'boss-goneril', name: 'Beat Goneril', where: 'Grantebridgescire', power: 90, how: 'She vanishes and makes copies. Keep dodging and hit her with light attacks.', at: ['fDq_Kif0kek', 90, AR] },
  { id: 'boss-regan', name: 'Beat Regan', where: 'East Anglia', power: 110, how: 'Fights like Goneril. Throw axes at her, and mind the fire once she is at half health.', at: ['fDq_Kif0kek', 90, AR] },
  { id: 'boss-cordelia', name: 'Beat Cordelia', where: 'East Anglia', power: 340, how: 'Poison and quick daggers work well. Never let your stamina run out. You can lower the difficulty for this one.', at: ['fDq_Kif0kek', 90, AR] },
];
export const TREASURES: readonly Leg[] = ([
  ['grimes', 'Grime’s Graves', 'East Anglia', 0, 'Jump into the deep hole and follow the only way. The tablet is in a vase on the table.'],
  ['cellar', 'Old Cellar', 'Essexe', 140, 'Shoot the locks off the big barrels. The wine rises and lifts the tablet up to you.'],
  ['trials', 'Cavern of Trials', 'Cent', 301, 'The video shows the way.'],
  ['santlache', 'Santlache Mine', 'Suthsexe', 644, 'Bring the Incendiary Powder Trap for the walls. At the big wheel, dive.'],
  ['lichen', 'Red Lichen Cavern', 'Hamtunscire', 871, 'The video shows the way.'],
  ['wocig', 'Wocig', 'Hamtunscire', 997, 'The video shows the way.'],
  ['wiccan', 'Wiccan’s Cave', 'Eurvicscire', 1108, 'Break the ice wall in the witch’s room, then shoot the oil jar from the room with the chickens.'],
  ['deoraby', 'Deoraby Spar Cavern', 'Snotinghamscire', 1261, 'Squeeze through the gap. The key hangs beside it.'],
] as const).map(([id, name, where, at, how]) => ({ id: 'tre-' + id, name, where, how, at: brit(at) }));

const piece = (key: string, at: number, rows: readonly (readonly [string, string, string])[]): Leg[] => rows.map(([name, where, how], i) => ({ id: `gear-${key}-${i + 1}`, name, where, how, at: i ? undefined : set(at) }));
const W = 'Weapons of legend', A = 'Armor sets', X = 'From the expansions';
export const HUNTS: readonly Hunt[] = [
  { id: 'mjolnir', name: 'Mjolnir and Thor’s armor', group: W, gives: 'The hammer sends out a blast that stuns everyone near you. The armor makes you faster each time you stun someone.', when: 'Start early, finish after the story', legs: [
    ...WITCHES,
    { id: 'gear-thor-helmet', name: 'Thor’s Helmet', where: 'East Anglia, under the ground', how: 'Put the three daggers of the witches into the back of the statue. It moves away, and the chest is down the stairs.' },
    { id: 'gear-thor-cloak', name: 'Thor’s Cloak', where: 'Hytham, Ravensthorpe', how: 'Kill all 45 of the Order and bring him the medallions.', at: ['fDq_Kif0kek', 174, AR] },
    { id: 'gear-mjolnir', name: 'Pull Mjolnir out of the rock', where: 'Hordafylke, the far north of Norway', power: 280, how: 'Wear all five pieces, or you can’t touch it. The north opens when the story takes you back to Norway.', at: ['fDq_Kif0kek', 242, AR] },
  ] },
  { id: 'excalibur', name: 'Excalibur', group: W, gives: 'A great sword, and one of the best weapons in the game.', when: 'Any time, best above 250', tip: 'You need eleven tablets: eight from caves, three from Zealots.', legs: [
    ...TREASURES,
    { id: 'ord-woden', name: 'Kill Woden', where: 'Cent, riding on the roads', how: 'A white helmet shows on the map when he is near.', at: brit(1418) },
    { id: 'ord-heike', name: 'Kill Heike', where: 'Essexe, riding on the roads', how: 'Often east of Brentwood Outpost.', at: brit(1469) },
    { id: 'ord-hrothgar', name: 'Kill Hrothgar', where: 'Suthsexe, on foot in the woods', how: 'West of Crawleah.', at: brit(1371) },
    { id: 'gear-excalibur', name: 'Pull out Excalibur', where: 'Myrddin’s Cave under Stonehenge, Hamtunscire', how: 'Dive through the pool, jump over the ruins and put all eleven tablets on the stones.', at: brit(1515) },
  ] },
  { id: 'gungnir', name: 'Gungnir', group: W, gives: 'Odin’s spear. A force field makes it reach further than any other spear.', when: 'As soon as you have four adrenaline slots', tip: 'No fight at all. The easiest of the great weapons.', legs: [
    { id: 'gear-gungnir-slots', name: 'Unlock all four adrenaline slots', where: 'The skill tree', how: 'They are spread over the raven, bear and wolf branches. You have enough points at about power 200.' },
    { id: 'gear-gungnir', name: 'Take Gungnir', where: 'Hordafylke, a cave in the far north of Norway', how: 'At the fork go left and squeeze through the crack. It sticks in the wall.', at: ['E8A8qzCsA9Q', 25, 'Legacy Gaming'] },
  ] },
  { id: 'noden', name: 'Noden’s Arc', group: W, gives: 'A bow made by the Isu, the ones who came before.', when: 'Any time, on an island in Eurvicscire', legs: [
    { id: 'gear-noden-rock', name: 'Find the rock that won’t break', where: 'The small island in the lake in the north of Eurvicscire, near Brunton Turret', how: 'Hit it as often as you want. Nothing happens, and that is how you know it is the right one.', at: ['UqCyJ7EjmTs', 0, 'pulpytonight'] },
    { id: 'gear-noden', name: 'Break it', where: 'The same place', how: 'With Excalibur: hit it at the moment the sun goes down. Without: hit it until your stamina is gone, save, load, and repeat two or three times. The bow then lies in your bag.', at: ['UqCyJ7EjmTs', 37, 'pulpytonight'] },
  ] },

  { id: 'hidden', name: 'Hidden Ones', group: A, gives: 'More assassination damage after ten seconds crouched and unseen. Full set: more headshot damage.', when: 'First piece at power 20', tip: 'The set for playing like an assassin. Every piece is in an old bureau or close to one.', legs: piece('hidden', 513, [
    ['Gloves', 'Ratae Bureau, Ledecestrescire', 'Shoot the hook that holds the block. It breaks the floor.'], ['Mask', 'Londinium Bureau, Lunden', 'Climb the circle of poles, jump into the water, then dive again and look left for a panel to break.'], ['Hood', 'Essexe', 'Beside the ingot you reach through the same locked door.'], ['Robes', 'Jorvik', 'In the room with the key for the ingot chest.'], ['Leggings', 'Temple of Ceres, Glowecestrescire', 'Carry an oil jar to the second barricade. Odin’s Sight helps in the dark.']]) },
  { id: 'huntsman', name: 'Huntsman', group: A, gives: 'More bow damage from 20 meters and further. Full set: more speed.', when: 'All of it at power 20', tip: 'The best start for bow players: five pieces in the first two regions.', legs: piece('huntsman', 95, [
    ['Helm', 'Ledecestrescire', 'The key is in the longhouse. It opens the secret passage.'], ['Cloak', 'Templebrough Fort, Ledecestrescire', 'Watchtower at the north-west edge: shoot the hooks and jump into the hole.'], ['Vambraces', 'Grantebridgescire', 'Do Skal to Your Wealth in Ledecestrescire. You wake up beside the chest.'], ['Armor', 'Ravensburg, Grantebridgescire', 'In the building next to the ability book.'], ['Breeches', 'Soham Hideout, Grantebridgescire', 'In a hut.']]) },
  { id: 'magister', name: 'Magister’s', group: A, gives: 'More melee damage at night. Full set: more bow damage at night.', when: 'From power 55', legs: piece('magister', 180, [
    ['Cloak', 'Serpent’s Landing, East Anglia', 'The key lies on a table outside the other red tent.'], ['Mask', 'King’s Bury, East Anglia', 'Force the door of the church during the raid.'], ['Vambraces', 'Buckingham, Oxenefordscire', 'The church key is on the bench in front of it. Shoot the pulley to lower the ladder.'], ['Robes', 'Leah Villa Garrison, Oxenefordscire', 'Throw a fire pot at the breakable wall. There is one in the building behind it.'], ['Trousers', 'The church tower of Oxeneforda', 'Go in through the stained glass and shoot the chandelier down to free the barricade.']]) },
  { id: 'brigandine', name: 'Brigandine', group: A, gives: 'More armor when more than two enemies surround you. Full set: more melee damage.', when: 'From power 130', tip: 'Made for raids.', legs: piece('brigandine', 262, [
    ['Cape', 'Sciropescire', 'Shoot the oil jars in the boat at the foot of the cliff.'], ['Helm', 'Wenlocan, Sciropescire', 'In the cave, behind a boulder you can push.'], ['Trousers', 'Dover Fortress, Cent', 'Blow open the floor by the docks. Fire pots are just down the stairs.'], ['Armor', 'Canterbury Cathedral, Cent', 'Shoot through the wooden railing to break the lock. Bring the Incendiary Powder Trap for the floor.'], ['Gauntlets', 'Beamasfield, Cent', 'Two keys: one in the house next door, one at the logging stand.']]) },
  { id: 'galloglach', name: 'Galloglach', group: A, gives: 'More melee resistance with every finisher. Full set: more melee damage.', when: 'From power 160', legs: piece('galloglach', 425, [
    ['Bracers', 'Lincolnscire', 'Marked in gold on the map.'], ['Trousers', 'Lincolnscire', 'In the first part of the castle.'], ['Armor', 'Lincolnscire', 'In a locked hut. Find the one with the key with Odin’s Sight.'], ['Helm', 'Essexe', 'Shoot the lock through the metal bars in the ground.'], ['Cape', 'Essexe', 'In a small hut. The key is near the cages.']]) },
  { id: 'mentor', name: 'Mentor’s', group: A, gives: 'More attack after critical hits. Full set: more speed after them.', when: 'From power 160', tip: 'Goes well with two daggers: many hits, many critical ones.', legs: piece('mentor', 348, [
    ['Robes', 'Guildford, Suthsexe', 'Take the lift up the side of the church and shoot the load down.'], ['Vambraces', 'Suthsexe, under the ground', 'Slide under three gaps, then blow up the wall. Bring the Incendiary Powder Trap.'], ['Cloak', 'Snotinghamscire', 'In the small hut north of the big one, in the camp with the ingot.'], ['Mask', 'Sherwood Hideout, Snotinghamscire', 'Through the gap in the fence on the south side.'], ['Trousers', 'Wincestre', 'In the building marked on the map.']]) },
  { id: 'thegn', name: 'Thegn’s', group: A, gives: 'More critical chance after a parry. Full set: more critical damage too.', when: 'From power 190', legs: piece('thegn', 616, [
    ['Bracers', 'Eurvicscire', 'In the inner part of the fort. The key is on the enemy with the ingot.'], ['Heavy Tunic', 'Eurvicscire', 'Dive, and follow the opening further down.'], ['Breeches', 'Aelfwood, Glowecestrescire', 'The enemy with the key stands right above the door.'], ['Great Helm', 'Wincestre Minster', 'Three keys: by the writing desks, on top of the steeple, and on a wooden beam in the main aisle.'], ['Cloak', 'Wincestre', 'Upstairs in the marked building. Move the shelf, then shoot the lock.']]) },
  { id: 'vinland', name: 'Vinland', group: A, gives: 'More bow damage near full health. Full set: your health comes back slowly up to half.', when: 'After Lunden, any power', tip: 'You can wear it only in Vinland.', legs: [
    { id: 'gear-vinland-go', name: 'Sail to Vinland', where: 'Randvi’s map, at the very bottom', how: 'Opens when Hytham sends you after Gorm.' }, { id: 'gear-vinland', name: 'Trade for the five pieces', where: 'The traders all over Vinland', how: 'They want what you gather and hunt there, not silver.', at: set(712) }] },

  { id: 'dublin', name: 'Dublin Champion', group: X, gives: 'The secret set of Ireland, and the achievement Decked Out.', when: 'Wrath of the Druids', legs: ([
    ['Bracers', 'Dublin, renown 2', 'Take trade posts and give the goods to Azar.'], ['Cloak', 'Dublin, renown 4', 'More of the same.'], ['Helmet', 'Dublin, renown 5', 'The last level.'], ['Breeches', 'Downpatrick Head, Connacht', 'Beat the Lost Drengr on the small island.'], ['Armor', 'North-east coast of Ulster', 'Beat the other Lost Drengr.']] as const).map(([name, where, how], i) => ({ id: `gear-dublin-${i + 1}`, name, where, how, at: i ? undefined : (['JblWLWNeKVE', 0, 'PowerPyx'] as const) })) },
  { id: 'reaper', name: 'Reaper', group: X, gives: 'The secret set of Francia. Kill with a scythe while you wear it for the achievement Vendange.', when: 'The Siege of Paris', tip: 'Take archers on rebel missions. They hardly ever get hit, and each one alive pays more.', legs: ([
    ['Pants', 'Pierre, infamy 2', 'Do rebel missions for him, then buy them with deniers.'], ['Helm', 'Pierre, infamy 3', 'Buy it.'], ['Cloak', 'Pierre, infamy 3', 'Buy it.'], ['Bracers', 'Pierre, infamy 3', 'You get them for taking his next quest. The game doesn’t tell you, so look in your bag.'], ['Torso', 'Pierre, infamy 4', 'Buy it.']] as const).map(([name, where, how], i) => ({ id: `gear-reaper-${i + 1}`, name, where, how })) },
  { id: 'gae', name: 'Gae Bolg', group: X, gives: 'A mythical spear.', when: 'Wrath of the Druids', legs: [
    { id: 'gear-gae-ten', name: 'Kill the ten Children of Danu', where: 'All over Ireland', how: 'Five die in the story. Finish that first, then hunt the others.', at: ['yZrf9IMGb6U', 0, 'PowerPyx'] }, { id: 'gear-gae', name: 'Bring the amber to Deirdre', where: 'Asfinn, Connacht' }] },
  { id: 'skye', name: 'Hero’s Sword and Spear of Leonidas', group: X, gives: 'A short sword and a spear that are already mythical.', when: 'Isle of Skye, free', legs: [
    { id: 'gear-skye-sword', name: 'Hero’s Sword', where: 'Isle of Skye', how: 'Two keys: an enemy at the north end of the camp has one, the other is in the red tent by the shore.', at: ['QK4bEDG1Z4A', 1296, 'Lord Fenton Gaming'] }, { id: 'gear-skye-spear', name: 'Spear of Leonidas', where: 'Isle of Skye', how: 'Kill Macbeth for the key. The chest is in the hut next to him.', at: ['QK4bEDG1Z4A', 768, 'Lord Fenton Gaming'] }] },
];
export const LEGS = [...new Map(HUNTS.flatMap(h => h.legs).map(l => [l.id, l])).values()];
