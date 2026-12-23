// The round economy of a standard match, and what a buy leaves for the next round (checked by tests/valorant.test.mjs).
export const WIN = 3000;
export const LOSS = [1900, 2400, 2900]; // first, second, third loss in a row and on; a win resets it
export const LIVED = 1000; // lost the round but stayed alive: attackers who never planted, defenders after the spike went off
export const KILL = 200;
export const PLANT = 300; // to every attacker, whoever wins
export const CAP = 9000;
export const FULL = 3900; // Vandal or Phantom 2,900 + heavy shield 1,000; abilities are extra

export interface Round { left: number; won: boolean; losses: number; kills?: number; plant?: boolean; lived?: boolean }

/** Credits at the start of the next round. `losses` = losses in a row before this round. */
export function nextCredits({ left, won, losses, kills = 0, plant = false, lived = false }: Round): number {
  const round = won ? WIN : lived ? LIVED : LOSS[Math.min(losses, LOSS.length - 1)];
  return Math.min(CAP, left + round + kills * KILL + (plant ? PLANT : 0));
}

/** What to do with these credits before the round, going by a loss with no kills (the worst normal case). */
export function advice(credits: number, losses: number): { call: 'full' | 'save' | 'force'; spare: number; afterLoss: number } {
  const afterLoss = nextCredits({ left: credits, won: false, losses });
  if (credits >= FULL) return { call: 'full', spare: credits - FULL, afterLoss };
  // spare = what you can spend now and still full buy next round after a loss
  return afterLoss >= FULL ? { call: 'save', spare: afterLoss - FULL, afterLoss } : { call: 'force', spare: 0, afterLoss };
}
