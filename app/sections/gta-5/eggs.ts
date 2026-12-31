// The secrets of the story mode, in the order of the page. `id` is the visitor's tick (egg-* are the map's pins): never rename one.
import { CLIPS } from './clips';
import type { PlaceData } from './Place';

export const UFOS: readonly PlaceData[] = [
  { id: 'egg-sunken-ufo', name: 'The UFO under water', at: 'North coast, east of Paleto Bay', photo: 'gr-egg-ufo-sea', clip: CLIPS.ufoSea, map: 'egg-sunken-ufo', what: 'A crashed UFO lies on the sea floor, broken in two. It is the only one you can see from the first day.',
    steps: ['Get a submarine. The Sonar Collections Dock comes with one.', 'Drive it out north of the small islands.', 'Dive down to 110 m. Scuba gear alone kills you that deep.'], facts: [['When', 'Any time'], ['You need', 'A submarine']] },
  { id: 'egg-chiliad-ufo', name: 'The UFO on Mount Chiliad', at: 'The lookout on the top', clip: CLIPS.ufoChiliad, still: 1, map: 'egg-chiliad-ufo', what: 'It hangs right above the wooden deck behind the cable car station.',
    steps: ['Finish 100% of the story mode.', 'Take the cable car up and save there first.', 'Be on the deck by 2:30 at night. Franklin sleeps eight hours, so go to bed at about 18:00.', 'It has to rain. Wait for it, or use the weather cheat. Cheats switch off achievements until you load your save.', 'Look up at 3:00. It is gone at 4:00.'], facts: [['When', '3:00 to 4:00, in rain or thunder'], ['You need', '100% of the story mode']] },
  { id: 'egg-zancudo-ufo', name: 'The UFO over Fort Zancudo', at: '1,450 m above the control tower', clip: CLIPS.ufoZancudo, still: 3, map: 'egg-zancudo-ufo', what: 'It is huge, and it doesn’t move. It pushes you around when you come close.',
    steps: ['Finish 100% of the story mode.', 'Take a helicopter and climb high before you reach the base. Low over it you get four stars.', 'Fly up over the control tower until the clouds are below you.'], facts: [['When', 'Any time'], ['You need', '100%, and something that flies']] },
  { id: 'egg-hippy-ufo', name: 'The UFO over the painted hill', at: '2,400 m above Beam Me Up', clip: CLIPS.ufoSandy, still: 2, map: 'egg-hippy-ufo', what: 'The highest of the four. The hippies below painted its picture on the rocks.',
    steps: ['Finish 100% of the story mode.', 'Fly to the painted hill on the coast road north of Sandy Shores.', 'Go straight up, almost as high as a helicopter can.'], facts: [['When', 'Any time'], ['You need', '100%, and something that flies']] },
];
export const PEAKS: readonly PlaceData[] = [
  { id: 'egg-mural', name: 'The mural of Mount Chiliad', at: 'Inside the cable car station at the top', photo: 'gr-egg-mural', clip: CLIPS.mural, map: 'egg-mural', what: 'The mountain with a UFO, an egg and a man with a jetpack. Players have looked for its meaning since 2013. In the story mode only the UFO is real. Nobody ever found the jetpack or the egg.',
    steps: ['Take the cable car from the foot of the mountain.', 'Turn around in the station at the top. It is painted on the wall.'], facts: [['When', 'Any time'], ['You need', 'Nothing']] },
  { id: 'egg-gordo-ghost', name: 'The ghost of Mount Gordo', at: 'The cliffs north of the lighthouse', photo: 'gr-egg-ghost', clip: CLIPS.ghost, map: 'egg-gordo-ghost', what: 'A white woman floats over a rock, with the name JOCK in blood below her. She is Jolene Cranley-Evans, who fell from this cliff. Her husband Jock Cranley now wants to be governor.',
    steps: ['Be on the cliff before 23:00.', 'Stay well away from the rock. She is gone when you walk up.', 'Look through a sniper scope or the camera of your phone.'], facts: [['When', '23:00 to midnight'], ['You need', 'A scope, or the phone']] },
];
export const SEA: readonly PlaceData[] = [
  { id: 'egg-hatch', name: 'The glowing hatch', at: 'Far out in the east, 170 m down', clip: CLIPS.hatch, still: 0, map: 'egg-hatch', what: 'A light on the sea floor, like the hatch in the TV show Lost. Come close and you hear knocking. It is a code, and it says: “Hey, you never call, how’d you fancy going bowling?” That is Roman from GTA IV.',
    warn: ['Too deep, and the pressure kills you at once', 'Save first, and stop when the screen starts to crack.'], steps: ['Take a submarine to the coast below the Davis Quartz quarry.', 'Go east, out to the edge of the map.', 'Look for the light from above and listen. You can’t open it.'], facts: [['When', 'Any time'], ['You need', 'A submarine']] },
  { id: 'egg-sea-monster', name: 'The sea monster', at: 'Off the beach houses of Chumash', photo: 'gr-egg-bones', clip: CLIPS.bones, map: 'egg-sea-monster', what: 'The bones of a giant animal, 25 m down. When the water is calm you can see them from a boat.', facts: [['When', 'Any time'], ['You need', 'Scuba gear or a submarine']] },
];
export const KILLER: PlaceData = {
  id: 'sec-killer', name: 'The Infinity Killer', at: 'Sandy Shores, the desert, the prison and the sea', photo: 'gr-kill-rock1', shot: 'gr-kill-sea', shotSay: 'The eight bodies, north of Paleto Bay', what: 'Merle Abrahams of Sandy Shores was locked up for the murder of eight joggers. He died in prison and never said where they are. The game never mentions it, but he left the answer on the walls. There is no reward.',
  steps: ['Read the newspaper about his death in the empty house on the west side of Sandy Shores.', 'Go to his burnt house in the north-east of the town. “There will be 8” stands on the wall, over a drawing.', 'Find the two white rocks with his rhymes in the desert, west of the painted UFO hill.', 'The last clue is on a wall in the yard of Bolingbroke prison. Go in by helicopter, and expect a fight.', 'The drawing is the coast north of Paleto Bay. Dive around the small islands there. All eight lie on the sea floor, wrapped in plastic.'],
  facts: [['When', 'Any time'], ['You need', 'Scuba gear']],
  shots: [['gr-kill-map', '1 to 3: the houses. 4 and 5: the rocks'], ['gr-kill-rock2', 'The second rock'], ['gr-kill-prison', 'The wall in the prison yard'], ['gr-kill-body', 'One of the eight']],
};
export const STORY: readonly PlaceData[] = [
  { id: 'sec-alien', name: 'A frozen alien', at: 'In the prologue, by car', photo: 'gr-egg-alien', clip: CLIPS.alien, what: 'Turn off to the right before the railway crossing, down to the frozen river, and look at the ice under the bridge. Be quick, or the mission fails. You can replay it from the pause menu.' },
  { id: 'sec-bigfoot', name: 'Bigfoot in the woods', at: 'In the mission Predator', photo: 'gr-egg-bigfoot', clip: CLIPS.bigfoot, what: 'You look for two brothers from a helicopter, with a scope that shows heat. A third warm shape stands in the lower right. It is gone after a few seconds.' },
  { id: 'sec-hunt', name: 'The real hunt for Bigfoot', at: 'After 100%, as Franklin', clip: CLIPS.hunt, still: 1, map: 'sf-thelastone', what: 'A new stranger waits in the woods near Mount Chiliad. The mission is called The Last One, and it is the end of the game for people who did everything.' },
  { id: 'sec-deal', name: 'A deal gone wrong', at: 'A random event near Mount Chiliad', photo: 'gr-egg-deal', clip: CLIPS.deal, map: 're-deal', what: 'Four cars and dead men, north-east of the highway bridge, like the start of No Country for Old Men. A case with $25,000 lies down the hill. Take it and leave fast, because more men are on their way.' },
];
export const TOWN: readonly PlaceData[] = [
  { id: 'sec-snowman', name: 'The snowman', at: 'Fridgit cold storage, La Mesa', photo: 'gr-egg-snowman', clip: CLIPS.snowman, what: 'One door of the cold store stands open a little. Shoot away the boxes behind it and look in.' },
  { id: 'sec-party', name: 'The party at the mansion', at: 'Richman, every night', photo: 'gr-egg-party', clip: CLIPS.party, what: 'The big house in the north-west of the city looks like the Playboy Mansion. Walk in through the gate at night and go round to the pool at the back.' },
  { id: 'sec-dog', name: 'The dog at the grave', at: 'Hill Valley church, 10:00 to 14:00', clip: CLIPS.dog, still: 2, what: 'A dog sits down by one grave of this cemetery in Pacific Bluffs, like Greyfriars Bobby, who waited for his owner for years.' },
  { id: 'sec-cliff', name: 'Two women and a cliff', at: 'Near the Altruist camp, around 19:00', clip: CLIPS.cliff, still: 2, what: 'Fly there in the evening. With luck the police surround an open car, and it drives off the edge, like the end of Thelma and Louise.' },
  { id: 'sec-suits', name: 'Two soldiers in green', at: 'The Walk of Fame, Vinewood', photo: 'gr-egg-suits', what: 'Two men in green space armor pose for photos about halfway down the street. They look a lot like the hero of Halo.' },
  { id: 'sec-book', name: 'The book by J. Marston', at: 'Franklin’s house in Vinewood Hills', photo: 'gr-egg-book', what: 'Look at the bookshelf with the camera of your phone. One blue book is called Red Dead, and the man who wrote it is the hero of Red Dead Redemption.' },
  { id: 'sec-gw', name: '1.21 gigawatts', at: 'The satellite dishes, Grand Senora Desert', photo: 'gr-egg-gw', what: 'A sticker on the power box says 1.21 GW. That is what the car in Back to the Future needs to travel through time.' },
  { id: 'sec-jb700', name: 'The car of a famous spy', at: 'Legendary Motorsport, after Deep Inside', photo: 'gr-egg-jb700', what: 'You steal the JB 700 from a film set in the mission Deep Inside. After it the website sells one for $475,000. The guns behind the lights are gone.' },
];
export const EGGS = [...UFOS, ...PEAKS, ...SEA, KILLER, ...STORY, ...TOWN];
