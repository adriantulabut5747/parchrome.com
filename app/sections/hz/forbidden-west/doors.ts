// Every locked door with a number pad. Each code was seen typed in on the video it links to, and stands in at least one written guide too.
import type { Clip } from '~/sections/aaa';

export interface Door { id: string; code: string; name: string; group: string; where: string; /** The relic doors: the code alone is not enough. */ module?: true; note?: string; /** Its photo and its map in public/aaa/horizon/forbidden-west/g/, with what they show. */ pics?: readonly (readonly [file: string, alt: string])[]; at: Omit<Clip, 'title'> }
const A = (at: number) => ({ id: 'mkKJwCyoMQo', by: 'WoW Quests', at }), PS5 = 'PS5Trophies';

export const DOORS: Door[] = [
  { id: 'deaths-door', code: '7482', name: 'Death’s Door', group: 'Main quests', where: 'The red door on the north side of the lab.', pics: [['deaths-door', 'The number pad with 7482 typed in']], at: A(0) },
  { id: 'cradle-of-echoes', code: '237', name: 'Cradle of Echoes', group: 'Main quests', where: 'The console across the room from where you came in.', at: A(25) },
  { id: 'forbidden-legacy-1', code: '102023', name: 'Forbidden Legacy, first door', group: 'Side quests', where: 'The first door Alva can’t open.', note: 'Some lists say 1020243. That is one digit too many.', at: A(65) },
  { id: 'forbidden-legacy-2', code: '402625', name: 'Forbidden Legacy, second door', group: 'Side quests', where: 'At the top of the shaft behind the Firegleam.', note: 'Some lists say 4020625. That is one digit too many.', at: A(109) },
  { id: 'nights-of-lights', code: '739135', name: 'Nights of Lights', group: 'Side quests', where: 'At the back of the ruin under Hidden Ember.', pics: [['ember-map', 'Hidden Ember on the map']], at: A(150) },
  { id: 'the-daunt', code: '1705', name: 'The Daunt', group: 'Relic Ruins', where: 'The door on the north side, where you start.', pics: [['daunt-map', 'The ruin on the map']], module: true, at: A(204) },
  { id: 'no-mans-land', code: '2204', name: 'No Man’s Land', group: 'Relic Ruins', where: 'At the top of the yellow ledges.', pics: [['nomans', 'The door glows red, up on the left'], ['nomans-map', 'The ruin on the map']], at: A(234) },
  { id: 'restless-weald', code: '1923', name: 'Restless Weald', group: 'Relic Ruins', where: 'The door upstairs.', pics: [['weald-map', 'The ruin on the map']], module: true, at: A(270) },
  { id: 'isle-of-spires-9', code: '109', name: 'Isle of Spires, 9th floor', group: 'Relic Ruins', where: 'The first locked door.', pics: [['isle-spires', 'The tower from the beach'], ['isle-map', 'The ruin on the map']], at: A(316) },
  { id: 'isle-of-spires-7', code: '2109', name: 'Isle of Spires, 7th floor', group: 'Relic Ruins', where: 'The second locked door.', pics: [['isle-in', 'The way into the ruin']], at: A(340) },
  { id: 'isle-of-spires-6', code: '2109109', name: 'Isle of Spires, 6th floor', group: 'Relic Ruins', where: 'The relic door by the water. It is the two codes above in one.', pics: [['isle-6-door', 'The relic door behind the moss'], ['isle-6', 'The number pad with 2109109 typed in']], module: true, at: A(365) },
  { id: 'the-spinebreak', code: '2054', name: 'The Spinebreak', group: 'No quest needed', where: 'The locked door in the eastern part of the blocked tunnel. There is a safe with valuables behind it.', pics: [['spinebreak-pad', 'The number pad with 2054 typed in'], ['spinebreak-map', 'The place on the map']], at: { id: 'd91vnlFtL7w', by: 'GameSpoilers', at: 140 } },
  { id: 'the-base', code: '9626118', name: 'The Base', group: 'No quest needed', where: 'The secret room, through the open hatch. Five messages to read inside.', note: 'It only opens after you talked to GAIA at the end of The Eye of the Earth and picked your next quest.', at: A(411) },
  { id: 'heaven-and-earth', code: '3285', name: 'Heaven and Earth', group: 'Burning Shores', where: 'One digit for each of the four logs. With the code you can skip the search.', pics: [['heaven', 'The number pad with 3285 typed in']], at: { id: 'NVHl_96HNHc', by: PS5, at: 60 } },
  { id: 'the-fandom-zone', code: '111464', name: 'The Fandom Zone', group: 'Burning Shores', where: 'The island across from the Hollywood sign, no quest needed. A Pangea figurine is inside.', pics: [['fandom', 'The shop, with the number pad beside the door']], at: { id: '6zlqIxOEgt8', by: PS5, at: 138 } },
  { id: 'murmuring-hollow', code: '1315', name: 'Murmuring Hollow', group: 'Burning Shores', where: 'The door behind the train cars. An ornament and a key module are inside.', pics: [['murmuring-map', 'The ruin on the map']], at: { id: 'zqmOtaPsgCg', by: PS5, at: 168 } },
  { id: 'friend-in-the-dark-1', code: '117', name: 'A Friend in the Dark, first code', group: 'Burning Shores', where: 'In the ruins of Murmuring Hollow, once Gildun is with you.', pics: [['friend-1', 'The number pad with 117 typed in']], at: { id: 'JUK3BGwkjCo', by: 'PerfectParadox', at: 8 } },
  { id: 'friend-in-the-dark-2', code: '1247', name: 'A Friend in the Dark, second code', group: 'Burning Shores', where: 'The last door of the quest.', pics: [['friend-2', 'The number pad, still empty']], module: true, at: { id: 'JUK3BGwkjCo', by: 'PerfectParadox', at: 24 } },
];

/** The quiz in Pangea Park, from the left console to the right one. */
export const DINO = ['6837', '4331', '378', '785', '1051'];
export const DINO_AT: Clip = { id: '6zlqIxOEgt8', by: PS5, at: 340, title: 'Dino Digits, all five answers' };
