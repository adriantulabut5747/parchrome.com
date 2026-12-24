// The chance of a 5-star and a 4-star on wish number n since the last one. The community model on the wiki's Character / Weapon
// Event Wish pages (bilibili's 9.45M-wish estimate). Base 0.6% / 0.7%, soft pity from 74 / 63 (+6% / +7% a wish), 4-star 5.1% / 6%
// with the jump on the 9th / 8th and a sure one by the 10th / 9th. The game's own hard pity is 90 / 80; the weapon model reaches
// 100% at 77. Standard = the character numbers. Used by the Wish Simulator and the home page's ten wishes.
type Odds = Record<'char' | 'weapon' | 'std', (n: number) => number>;

const five = (n: number) => (n >= 90 ? 1 : n <= 73 ? 0.006 : Math.min(1, 0.006 + 0.06 * (n - 73)));
export const P5: Odds = { char: five, std: five, weapon: n => (n >= 77 ? 1 : n <= 62 ? 0.007 : Math.min(1, 0.007 + 0.07 * (n - 62))) };

const four = (n: number) => (n >= 10 ? 1 : n === 9 ? 0.561 : 0.051);
export const P4: Odds = { char: four, std: four, weapon: n => (n >= 9 ? 1 : n === 8 ? 0.66 : 0.06) };

/** Wishes since the last 5-star and 4-star, whether the next one is sure to be the featured one, and the losses that lead to Capturing Radiance. */
export interface Luck { n: number; p5: number; p4: number; sure5: boolean; sure4: boolean; lost: number }
export const NEW_LUCK: Luck = { n: 0, p5: 0, p4: 0, sure5: false, sure4: false, lost: 0 };
export interface Drop { stars: 3 | 4 | 5; featured: boolean; pity: number }
/** One wish on a character banner: the Wish Simulator's rules (gi/WishSim.wire.ts, pull). */
export function wish(was: Luck, rnd: () => number = Math.random): [Luck, Drop] {
  const s = { ...was, n: was.n + 1, p5: was.p5 + 1, p4: was.p4 + 1 };
  const five = P5.char(s.p5), four = P4.char(s.p4), roll = rnd(), pity = s.p5;
  if (roll < five) {
    const radiance = !s.sure5 && s.lost >= 3, featured = s.sure5 || radiance || rnd() < 0.5;
    if (!featured) s.lost++;
    else if (radiance) s.lost = 1;
    else if (!s.sure5) s.lost = Math.max(0, s.lost - 1);
    s.sure5 = !featured;
    s.p5 = 0;
    return [s, { stars: 5, featured, pity }];
  }
  if (roll < five + Math.min(four, 1 - five)) {
    const featured = s.sure4 || rnd() < 0.5;
    s.sure4 = !featured;
    s.p4 = 0;
    return [s, { stars: 4, featured, pity }];
  }
  return [s, { stars: 3, featured: false, pity }];
}
