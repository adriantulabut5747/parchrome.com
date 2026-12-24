// Experience, the game's own sums (Player.getXpNeededForNextLevel).
/** All the points a level takes from 0. */
export const total = (level: number) => (level > 31 ? 4.5 * level * level - 162.5 * level + 2220 : level > 16 ? 2.5 * level * level - 40.5 * level + 360 : level * level + 6 * level);
/** Points -> the level they reach, and what is left over. */
export function levelOf(points: number): { level: number; over: number } {
  let level = 0;
  while (total(level + 1) <= points) level++;
  return { level, over: points - total(level) };
}
