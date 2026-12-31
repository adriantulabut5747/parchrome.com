// The two locks of the Ancient Armory. Each ring's note is the number on the wall, and the number proves the answer
// (tests/hz.test.mjs): the first lock shows hours on a 24-hour clock, the second turns in degrees.
export const SAY = { Up: 0, Right: 90, Down: 180, Left: 270 } as const;
type Ring = readonly [to: keyof typeof SAY, note: string];
export const LOCKS: readonly { name: string; cells: string; rings: readonly Ring[]; why: string; at: number; shows: string }[] = [
  { name: 'First lock: the door', cells: 'Put in 2 power cells', rings: [['Up', '12:00'], ['Right', '15:00'], ['Down', '18:00'], ['Left', '21:00'], ['Up', '00:00']], why: 'The panel on the right shows five times of the day. Point each ring at that hour, like the hand of a clock.', at: 384, shows: 'The first lock' },
  { name: 'Second lock: the armor', cells: 'Put in the other 3 power cells', rings: [['Right', '90'], ['Left', '270'], ['Up', '360'], ['Right', '450'], ['Left', '630']], why: 'The panel on the left shows how far to turn, in degrees. A full round is 360, so 450 is one round and 90 more.', at: 424, shows: 'The second lock and the armor' },
];
