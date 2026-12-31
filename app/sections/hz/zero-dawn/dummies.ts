// The 23 training dummies of the trophy, by place, in the order of the video. `at` is where its map of that place comes up.
export interface Place { id: string; name: string; n: number; at: number; what: string; steps: string[]; warn?: [string, string] }
const BANDITS: [string, string] = ['Bandits live here', 'You don’t have to clear the camp for it, but it is easier once it is yours.'];
export const DUMMIES: Place[] = [
  { id: 'dummies-rost', name: 'Rost’s House', n: 7, at: 0, what: 'All around the house where Aloy grew up. This is the biggest group.', steps: ['Two stand near the campfire, left of the gate.', 'Three stand on the other side of it, between the two ways out.', 'Two are at the house: one beside it, one on the ledge just below.'] },
  { id: 'dummies-heart', name: 'Mother’s Heart', n: 2, at: 72, what: 'Both near the main gate of the village.', steps: ['One is right by the campfire at the gate.', 'The other is behind the lodge beside it.'] },
  { id: 'dummies-watch', name: 'Mother’s Watch', n: 2, at: 106, what: 'Outside the gate, before you go in.', steps: ['One stands on the left of the gate.', 'One stands on the right of it.'] },
  { id: 'dummies-cradle', name: 'Mother’s Cradle', n: 2, at: 142, what: 'Both in the village, but far apart.', steps: ['One is in the middle of the village, near the bonfire and the merchant.', 'The other is in front of Karst’s house, the lonely one along the southern path.'] },
  { id: 'dummies-hunting', name: 'Nora Hunting Grounds', n: 2, at: 204, what: 'Behind the hut at the campfire, where the path up splits in two.', steps: ['One stands beside the left path.', 'One stands beside the right path.'] },
  { id: 'dummies-rise', name: 'Mother’s Rise', n: 2, at: 237, what: 'One outside, up on the rocks, and one inside the village.', steps: ['From the campfire, climb the rock wall on the left. It is on the cliff above.', 'The other is inside, against the rocks at the northern end.'] },
  { id: 'dummies-thirst', name: 'Devil’s Thirst', n: 1, at: 286, what: 'By the wooden wall at the south gate of the bandit camp.', steps: ['From the campfire in the camp, go to the south gate and look along the wall.'], warn: BANDITS },
  { id: 'dummies-crown', name: 'Mother’s Crown', n: 2, at: 310, what: 'Both by the gate near the campfire, side by side.', steps: ['Walk in and look to your right. They stand in front of the ladder to the lookout where Aloy meets Sona.'] },
  { id: 'dummies-gathering', name: 'Hunter’s Gathering', n: 2, at: 344, what: 'Both close to the campfire, near the rocks.', steps: ['One is north of the campfire.', 'The other is a bit to the left of it, where a path goes up the rocks.'] },
  { id: 'dummies-teeth', name: 'Two-Teeth', n: 1, at: 379, what: 'In the corner on the upper level of the bandit camp.', steps: ['Climb to the upper level, north of the campfire.', 'Look below the big wooden building that hangs on the cliff.'], warn: BANDITS },
];
