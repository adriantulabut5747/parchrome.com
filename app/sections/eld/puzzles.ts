// Every puzzle of the Lands Between and the Land of Shadow: the answer first, then where each part of it stands.
// The numbers of the steps are the numbers on the picture (data/spots.json, cut from the official map).
import type { Step } from '~/sections/aaa';

export type Got = readonly [icon: number, name: string];
export interface Riddle {
  /** Its pin on the map, and what is ticked off. */ id: string; group: 'towers' | 'fires' | 'shadow'; title: string; answer: string; landmark?: string; needs?: string; when?: string; gets?: readonly Got[];
  steps?: readonly Step[]; /** The name of its picture. */ spot?: string; /** Its pin, when the id has none. */ pin?: string; lose?: { title: string; before: string; text?: string };
}

export const RIDDLES: readonly Riddle[] = [
  // ---------- towers ----------
  { id: 'zoridys', group: 'towers', title: 'Oridys’s Rise', spot: 'oridys', answer: 'Read the note at the door, then hit three ghost turtles. The seal on the door breaks.',
    landmark: 'The tower on the east coast of the Weeping Peninsula.', gets: [[553, 'Memory Stone']],
    steps: [['On the road', 'It sits on the path straight across from the door.'], ['In the bushes', 'Look just left of the door.'], ['In the water', 'You can’t see this one. Watch the pond behind the tower, and hit the spot where the water splashes.']] },
  { id: 'ztestu', group: 'towers', title: 'Testu’s Rise', spot: 'testu', answer: 'Read the note at the door, then hit three ghost turtles. Slow ghosts rise when you read it, and you can just run past them.',
    landmark: 'The island north of the Academy of Raya Lucaria.', needs: 'A bow, a spell or throwing knives for the one in the tree', gets: [[553, 'Memory Stone']],
    steps: [['On the rocks', 'A few steps north of the door.'], ['Up a tree', 'East of the tower. Look up and shoot it.'], ['On the ledge', 'Below the edge on the south side of the tower.']] },
  { id: 'zchelona', group: 'towers', title: 'Chelona’s Rise', spot: 'chelona', answer: 'Three ghost turtles again, but they are spread over the whole plateau. Read the note first, then bring something that hits from far away.',
    landmark: 'The tower in the south of the Moonlight Altar.', needs: 'Ranni’s quest, which opens this plateau, and a bow or a spell', gets: [[6025, 'Ranni’s Dark Moon']],
    steps: [['On the cliff', 'Stand at the edge just west of the tower and look down. It clings to the rock.'], ['On the ledge', 'Ride east to the southern tip of the plateau. It sits on a small ledge below the edge.'], ['In the sky', 'Ride north to the Ringleader’s Evergaol and take the jet of wind south-east of it. Swing at the turtle on the way up.']] },
  { id: 'm60460', group: 'towers', title: 'Lenne’s Rise', spot: 'lenne', answer: 'The door never opens. Ride behind the tower and take the jet of wind up to the balcony.',
    landmark: 'The tower in the north of Dragonbarrow. A big stone ball rolls after you on the bridge.', needs: 'Torrent', gets: [[553, 'Memory Stone']] },
  { id: 'zheretical', group: 'towers', title: 'Heretical Rise', spot: 'heretical', answer: 'You get in over a bridge you can’t see. It starts on the far side of the ravine and ends at the balcony of the tower.',
    landmark: 'The ravine beside the Freezing Lake, in the Mountaintops of the Giants.', needs: 'Rainbow Stones or arrows, to see where the ground is', gets: [[6021, 'Founding Rain of Stars']],
    steps: [['Start on the north-west side', 'Walk to the edge across from the tower and drop a Rainbow Stone in front of you. It stays in the air where the bridge is. Go straight for about two thirds of the way, then turn left and go up to the balcony. Drop a stone every few steps.']] },
  { id: 'zmirage', group: 'towers', title: 'Mirage Rise', spot: 'mirage', answer: 'The tower isn’t there until you touch three red seals. Read the imp statue first, then find them.',
    landmark: 'The imp statue on the hill west of the Bower of Bounty, on the Altus Plateau.', gets: [[6702, 'Unseen Blade'], [6704, 'Unseen Form']],
    steps: [['Beside the statue', 'The first seal glows right next to it.'], ['Between the trees', 'A short walk south-west, just before the cliff. Imps guard it.'], ['Inside a rock', 'On the cliff to the east, near the great bridge. The boulder there is fake: hit it, and touch the seal inside.']] },
  { id: 'zalbinauric', group: 'towers', title: 'Albinauric Rise', spot: 'albinauric', answer: 'The door opens when one imp hits another imp. So make one of the two outside fight for you, or bring imps of your own.',
    landmark: 'The tower in the middle of the Consecrated Snowfield.', needs: 'A Bewitching Branch, or the Fanged Imp Ashes', gets: [[18411, 'Graven-Mass Talisman']],
    steps: [['The quick way', 'Use a Bewitching Branch on one of the two imps in front of the door, and wait until it hits the other.'], ['The sure way', 'Call the Fanged Imp Ashes. The Isolated Merchant west of the academy sells them for 2,000 runes.']] },
  { id: 'zconverted', group: 'towers', title: 'The two Converted Towers', spot: 'converted', pin: 'm60410', answer: 'Put on a glintstone crown and use the gesture Erudition in front of the statue. The same trick opens both towers.',
    landmark: 'One in the south-west of Liurnia, beside its own grace. The other in the north-east, near the Minor Erdtree.', needs: 'A glintstone crown and the gesture Erudition', gets: [[553, 'Memory Stone'], [6017, 'Cannon of Haima'], [6020, 'Gavel of Haima']],
    steps: [['Get the gesture', 'Find the second Academy Glintstone Key and give it to Thops at the Church of Irith. He teaches you Erudition. The key hangs on a chandelier inside the academy, and you reach it over the rooftops.'], ['Get a crown', 'The closest is the Karolos crown. After the Debate Parlor, take the left path in the courtyard and kill the crab in the grass. The Olivinus crown lies behind a fake bookshelf. The crowns of Azur, Lusat, Haima and Hierodas don’t work.'], ['Use it at both', 'The tower in the south-west has the Memory Stone. The one in the north-east has the two spells of Haima.']] },
  // ---------- fires and seals ----------
  { id: 'zsiofra', group: 'fires', title: 'The eight fires of Siofra River', spot: 'siofra', answer: 'Light eight fires, then touch the dead stag at the top of the stairs. It takes you to the Ancestor Spirit.',
    landmark: 'The stairs at Hallowhorn Grounds, straight ahead from the first grace. A fire goes on there for each one you light.', gets: [[119, 'Ancestral Follower Ashes']],
    steps: ['Between two trees, a few steps north-east of the Siofra River Bank grace.', 'North-west of that grace, up a slope with broken pillars below the cliffs.', 'On the small island in the river, between the two big bridges.', 'East of the third, between stone columns on the high ground.', 'Just south of the Worshippers’ Woods grace, past the north bridge.', 'Across the river to the west, at the foot of a cliff by a big tree.', 'North of the Worshippers’ Woods grace, along the cliff on the right.', 'West of the seventh, up the ledge.'] },
  { id: 'znokron', group: 'fires', title: 'The six fires of Nokron', spot: 'nokron', answer: 'Light six fires in the Ancestral Woods, then touch the dead stag. It takes you to the Regal Ancestor Spirit.',
    landmark: 'The Ancestral Woods, past the Mimic Tear and over the big bridge.', needs: 'Radahn beaten, which opens Nokron', gets: [[175, 'Remembrance of the Regal Ancestor']],
    steps: ['By the path, right where you come off the big bridge.', 'To the right of it, at the edge of the cliff.', 'Up the main path, behind a pillar.', 'In the small ruin at the end of the path.', 'In the west, behind the big tree. A pack of wolves lives here.', 'On raised ground in the corner furthest north.'] },
  { id: 'zsellia', group: 'fires', title: 'Sellia, Town of Sorcery', spot: 'sellia', answer: 'Light the fires on top of three towers, in any order. Every seal in the town breaks.',
    landmark: 'Stay on Torrent and ride over the roofs. You get up from the high ground at the north end, by the Golden Seed.', gets: [[3198, 'Imbued Sword Key'], [18501, 'Spelldrake Talisman +1'], [6038, 'Night Comet'], [11215, 'Lusat’s Glintstone Staff']],
    steps: [['The south-east tower', 'You can also get up here over the low roof in the south-east corner of the town.'], ['The south tower', 'Jump over from the roofs next to it.'], ['The north tower', 'The closest one to the high ground.'], ['Open the doors', 'The sword key lies in the east, the talisman in the north-west and Night Comet in the middle. The door in the east leads to two bosses, and the staff stands behind them.']] },
  { id: 'zordina', group: 'fires', title: 'The seal of Ordina', spot: 'ordina', answer: 'Touch the plate at the back of the town. In that dark copy of the town, light four figures, and the portal to the Haligtree opens.',
    landmark: 'The top of the stairs behind the Ordina grace.', needs: 'A Sentry’s Torch. It shows you the assassins you can’t see', gets: [[0, 'The way to Miquella’s Haligtree']],
    steps: [['The west', 'Go left from the balcony and down, then left again and up the ladder. It stands by the statue.'], ['Above the grace', 'Go past the stairs to the grace and follow the wall around the building. Two ladders lead up.'], ['The tower', 'Drop from the second one onto the roof in the east. Cross the roofs and climb the tower. Archers guard it.'], ['Below the tower', 'Go back down and around the right side of the next building. Two ladders lead up.']] },
  { id: 'zbelfries', group: 'fires', title: 'The Four Belfries', spot: 'belfries', answer: 'Three portals, and each one takes an Imbued Sword Key. There are three keys, so you can open them all.',
    landmark: 'The hill in the west of Liurnia with four bell towers.', needs: 'Three Imbued Sword Keys', gets: [[12087, 'Golden Beast Crest Shield'], [10046, 'Ornamental Straight Sword'], [18540, 'Pearldrake Talisman'], [18210, 'Mottled Necklace']],
    steps: [['The first key', 'In the chest at the top of the hill, under the highest bell.'], ['The second key', 'On the rooftops of the Academy of Raya Lucaria. Climb out from the Debate Parlor.'], ['The third key', 'In a chest in Sellia. Light the three fires there first.'], ['Precipice of Anticipation', 'Back to the chapel where the game began. This time you can beat the Grafted Scion, for the sword and the shield.'], ['Night Sky Unceasing', 'A ledge high above Nokron, with a Crucible Knight and the necklace.'], ['Crumbling Lands', 'A corner of Farum Azula with the Pearldrake Talisman.']] },
  { id: 'zstudy', group: 'fires', title: 'Turn the Carian Study Hall upside down', spot: 'study', pin: 'g73420', answer: 'Put the Carian Inverted Statue on the stand by the globe. The whole tower flips, and the ceiling becomes the floor.',
    landmark: 'The stand right beside the Study Hall Entrance grace, in the east of Liurnia.', needs: 'The Carian Inverted Statue, from Ranni’s quest', gets: [[3228, 'Cursemark of Death']],
    steps: ['Place the statue, then go down through the tower to the bridge.', 'Beat the Godskin Noble on the bridge.', 'Climb the Divine Tower behind it for the Cursemark of Death.', 'Take the statue off the stand to flip the hall back.'] },
  { id: 'zfringefolk', group: 'fires', title: 'The chariot in the Fringefolk Hero’s Grave', pin: 'b18000800', answer: 'Drop a jar on it. Three big jars hang over its track. Shoot the rope of one when the chariot drives under it.',
    landmark: 'The first door of the game, right beside the first grace. It takes two Stonesword Keys.', needs: 'A bow and two Stonesword Keys', gets: [[11083, 'Erdtree Greatbow'], [383, 'Golden Seed'], [471, 'Banished Knight Oleg']],
    steps: [['Get past it', 'Run from gap to gap in the wall. On the narrow ramp, drop off the side.'], ['Go up behind the track', 'Go past the pillar that spits fire, through the room with the bridge, and drop into the water. A lift there takes you up to a ledge above the track.'], ['Shoot the rope', 'The jar breaks the chariot, and the greatbow lies where it stood.']] },
  { id: 'zauriza', group: 'fires', title: 'The chariots in the Auriza Hero’s Grave', spot: 'auriza', pin: 'g73010', answer: 'Make them crash into each other. Step on the plate on the ramp, and a third chariot drives into the other two.',
    landmark: 'South-east of the Capital Rampart grace, outside the walls of the capital.', gets: [[13351, 'Tree Sentinel armor set']],
    steps: [['Raise the pillar', 'Go down past the ramps to the wooden beams, take the ladder and the tunnel, and hit the statue that spits fire. A pillar rises. Leave with few runes, because the way back is to die there.'], ['Step on the plate', 'Go back to the ramp with two chariots. The plate is on its flat part, and now a third chariot comes.'], ['Take the armor', 'All three are gone for good, and the set lies on the ramp.']] },
  // ---------- the Land of Shadow ----------
  { id: 'zmother', group: 'shadow', title: 'O Mother: the hidden way north', spot: 'hinterland', answer: 'Use the gesture O Mother in front of the Marika statue at the back gate of the Shadow Keep. The statue moves aside.',
    landmark: 'The statue at the end of the short path from the grace Shadow Keep, Back Gate.', needs: 'The gesture O Mother', gets: [[0, 'The way to the Hinterland']],
    steps: [['Learn the gesture', 'North of Bonny Village, look at the headless body in front of the long bridge.'], ['Reach the back gate', 'Go up through the storehouse of the Shadow Keep and out at the back.'], ['Use it at the statue', 'It opens the Hinterland and Shaman Village.']] },
  { id: 'zdam', group: 'shadow', title: 'Drain the Church District', spot: 'dam', answer: 'Pull the lever at the south end of the rooftops, and all the water runs out.',
    landmark: 'Number 1 is the Church District Entrance grace, in the Shadow Keep.', gets: [[0, 'The lower floors, and the lift to the Scadutree Avatar']],
    steps: [['Get there', 'From the Church District Highroad grace, take the tunnel to Church District Entrance. Never touch the water. It is too deep.'], ['Cross the roofs', 'Jump north-west from roof to roof, and climb the one that leans.'], ['Drop through the hole', 'Go down into the building, out through the arch, and jump south to the lever.']] },
  { id: 'zprayer', group: 'shadow', title: 'The Prayer Room', pin: 'g72106', answer: 'Beat Fire Knight Queelign twice. The second time gives you the key to the room below the church with a hole in its roof.',
    landmark: 'Under the church you drop into, once the water of the Church District is gone.', needs: 'The Prayer Room Key, from the fight at the Church of the Crusade', gets: [[12215, 'Queelign’s Greatsword'], [918, 'or Fire Knight Queelign']],
    steps: ['Give the knight in the room the Iris of Occultation to get the sword.', 'Give him the Iris of Grace to get him as a spirit instead. You can only choose one.'] },
  { id: 'ztaylew', group: 'shadow', title: 'Taylew’s Ruined Forge', pin: 'g74203', answer: 'Tip the big pipe over. A lever at the top makes it lean the other way, and then it leads to the altar.',
    landmark: 'North of the Ancient Ruins Base grace.', gets: [[912, 'Taylew the Golem Smith'], [2008, 'Ancient Dragon Smithing Stone'], [12232, 'Smithscript Axe']],
    steps: ['Walk up the pipe to the top. A second dragon stone lies on the left there.', 'Go right, through to the ladder, and pull the lever in the corner.', 'Walk back up the pipe, which leans the other way now, jump left and take the ladder to the altar.'] },
  { id: 'zstarfall', group: 'shadow', title: 'Ruined Forge of Starfall Past', pin: 'g74202', answer: 'Three levers. For the last one, stand on the gate while it rises, and it carries you up to the altar.',
    landmark: 'South-west of the Moorth Ruins.', gets: [[12210, 'Ancient Meteoric Ore Greatsword'], [2008, 'Ancient Dragon Smithing Stone'], [12272, 'Smithscript Cirque']],
    steps: ['Pull the first lever, across the first bridge. The gate below it opens.', 'Take the ladder, the ramp and the platform, then drop to the second lever by the bridge.', 'Pull the lever beside the last gate and step onto the gate before it lifts.'] },
  { id: 'zlava', group: 'shadow', title: 'Ruined Forge Lava Intake', pin: 'g74200', answer: 'Pull the lever on the upper floor. The pipe comes down and becomes your bridge to the altar.',
    landmark: 'In the Gravesite Plain, a few steps west of the Pillar Path Waypoint grace.', gets: [[12228, 'Anvil Hammer'], [2008, 'Ancient Dragon Smithing Stone']],
    steps: ['Pull the lever on the upper floor.', 'Cross the pipe and drop to the right at the top.'] },
];

export interface Painting { id: string; name: string; /** The game's own number of its picture. */ icon: number; dlc?: 1; art: string; painter: string; gets: readonly Got[]; lose?: string }
export const PAINTINGS: readonly Painting[] = [
  { id: 'homing', name: 'Homing Instinct', icon: 3066, art: 'In the Artist’s Shack of Limgrave, beside its own grace.', painter: 'East of the Stranded Graveyard, by a few graves and a stone arch at the edge of the cliff.', gets: [[0, 'Incantation Scarab']] },
  { id: 'prophecy', name: 'Prophecy', icon: 3210, art: 'In Stormveil Castle, in a small room on the west side of the courtyard with the fire machines. Start at Liftside Chamber.', painter: 'On the cliff just north of the Church of Pilgrimage, by a piece of ruin.', gets: [[456, 'Warhawk Ashes']] },
  { id: 'resurrection', name: 'Resurrection', icon: 3207, art: 'In the Artist’s Shack of Liurnia, beside its own grace.', painter: 'In the graveyard above the ravine, south-east of the grace Behind Caria Manor.', gets: [[14771, 'Juvenile Scholar set'], [3864, 'Larval Tear']] },
  { id: 'redmane', name: 'Redmane', icon: 3212, art: 'In Sellia. From Sellia Under-Stair go up the stairs, right, then left, and look under the broken arch.', painter: 'From Dragonbarrow Fork go east to the Minor Erdtree, then down the cliff over roots and broken arches.', gets: [[8385, 'Ash of War: Rain of Arrows']] },
  { id: 'champion', name: 'Champion’s Song', icon: 3208, art: 'In the Shaded Castle. From the Ramparts grace go north-east along the wall to the broken part, into the wooden hut.', painter: 'On the bluff above the Sainted Hero’s Grave. Go up from the Rampartside Path grace.', gets: [[11003, 'Harp Bow']] },
  { id: 'bird', name: 'Flightless Bird', icon: 3211, art: 'In the capital, on the wall of the Fortified Manor, in the same room as the grace.', painter: 'South-east of the Windmill Village, behind a ruined house at the edge of the cliff.', gets: [[6060, 'Fire’s Deadly Sin']], lose: 'you beat the last boss of Crumbling Farum Azula' },
  { id: 'sorcerer', name: 'Sorcerer', icon: 3209, art: 'In Castle Sol. Go left past the spikes, up the stairs, through the door with the torch and up the ladder, then along the wall to the tower room.', painter: 'On the bridge over the frozen river, west of the Snow Valley Ruins Overlook grace.', gets: [[15000, 'Greathood']] },
  { id: 'incursion', name: 'Incursion', icon: 3831, dlc: 1, art: 'In the Artist’s Shack at the south end of the cliff, above the Cliffroad Terminus grace.', painter: 'West of the grace Greatbridge, North. Cross the water with the Ghostflame Dragon to the archway.', gets: [[12286, 'Serpent Crest Shield']] },
  { id: 'sacred', name: 'The Sacred Tower', icon: 3834, dlc: 1, art: 'In a small cave north-east of the Scorched Ruins.', painter: 'Near the Northern Nameless Mausoleum. Go west from Ancient Ruins Base, smash the stone pillar on the cliff to free the jet of wind, ride up, then go south to the edge.', gets: [[12294, 'Spiraltree Seal']] },
  { id: 'dragons', name: 'Domain of Dragons', icon: 3835, dlc: 1, art: 'In the Shadow Keep. At the burning boats take the ladder on the side and walk through the waterfall.', painter: 'From Jagged Peak Mountainside go west along the cliff and take the jet of wind down to the dead dragon.', gets: [[788, 'Rock Heart']] },
];

/** A walking mausoleum or a stone coffin: each one copies one Remembrance. */
export const COPIES: readonly { id: string; name: string; where: string; bell?: boolean; dlc?: 1 }[] = [
  { id: 'zmausoleum-1', name: 'Weeping Peninsula', where: 'On the hills south of the Fourth Church of Marika.', bell: true },
  { id: 'zmausoleum-2', name: 'Bellum Highway', where: 'Below the cliffs in the north of Liurnia. Jump onto it from the cliff: its skulls are on the roof.', bell: true },
  { id: 'zmausoleum-3', name: 'Mausoleum Compound, south', where: 'In the pond.', bell: false },
  { id: 'zmausoleum-4', name: 'Mausoleum Compound, north', where: 'North of the pond.', bell: false },
  { id: 'zmausoleum-5', name: 'Castle Sol', where: 'Beside the castle in the Mountaintops of the Giants.', bell: true },
  { id: 'zmausoleum-6', name: 'Consecrated Snowfield', where: 'Near the Apostate Derelict. It fires magic at you.', bell: true },
  { id: 'zmausoleum-7', name: 'Deeproot Depths', where: 'North of The Nameless Eternal City. Jump onto it from the big roots.', bell: true },
  { id: 'zcoffin-1', name: 'Coffin at Manus Metyr', where: 'Near the Cathedral of Manus Metyr.', dlc: 1 },
  { id: 'zcoffin-2', name: 'Coffin at Rhia', where: 'North-east of the Finger Ruins of Rhia.', dlc: 1 },
  { id: 'zcoffin-3', name: 'Coffin at Fingerstone Hill', where: 'East of Fingerstone Hill.', dlc: 1 },
];
