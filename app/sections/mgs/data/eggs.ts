// Snake Eater Delta: the stages of its two bonus modes (Game8), with how many you catch and when each one opens.
export type Stage = readonly [name: string, count: number, opens: string];
export const MONKEY: Stage[] = [
  ['Escape From the Jungle', 10, 'From the start.'], ['Dragnet of the Apes', 17, 'Finish the Virtuous Mission.'], ['Dawn of the Apes', 25, 'Finish the Virtuous Mission.'], ['Ape Fear', 21, 'Beat Ocelot.'],
  ['Gone With the Apes', 24, 'Meet Granin.'], ['Return of the Living Apes', 25, 'Reach the main wing of the weapons lab.'], ['The Apes of Wrath', 16, 'Finish the story.'],
];
export const BOMB: Stage[] = [
  ['Close Encounters of the Bomb Kind', 14, 'From the start.'], ['Bomb Attacks!', 18, 'Finish the Virtuous Mission.'], ['Independence Bomb', 23, 'Finish the Virtuous Mission.'], ['Men in Bomb', 27, 'Beat Ocelot.'],
  ['The Bomb Who Fell to Earth', 21, 'Meet Granin.'], ['Bomb & Snake', 30, 'Reach the main wing of the weapons lab.'], ['The Day the Bomb Stood Still', 20, 'Finish the story.'],
];
