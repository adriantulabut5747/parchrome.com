// What a level costs and who you can meet online. The price is the game's own sum, and 1 to 713 adds up to the 1,692,566,842 the wikis list.
export const TOP = 713;
/** Runes from this level to the next. Whole numbers only, or a few levels come out one rune short. */
export const price = (level: number) => Math.floor(((Math.max(0, level - 11) * 2 + 10) * (level + 81) ** 2) / 100) + 1;
export const total = (from: number, to: number) => { let sum = 0; for (let l = from; l < to; l++) sum += price(l); return sum; };
/** The lowest and highest level the game matches with yours for co-op: a tenth of your level and ten more, both ways. */
export const near = (level: number) => { const gap = Math.floor(level / 10) + 10; return [Math.max(1, level - gap), Math.min(TOP, level + gap)] as const; };
/** What you can carry at this Endurance, without talismans: it climbs in three pieces, with a bend at 25 and one at 60. */
export const carry = (end: number) => Math.round((end <= 8 ? 45 : end <= 25 ? 45 + (27 * (end - 8)) / 17 : end <= 60 ? 72 + 48 * ((end - 25) / 35) ** 1.1 : 120 + (40 * (end - 60)) / 39) * 10) / 10;
/** The same for the best weapon you ever had, counted in normal upgrades. */
export const up = (plus: number) => [Math.max(0, plus - (plus < 10 ? 3 : plus < 17 ? 4 : 5)), Math.min(25, plus + (plus < 6 ? 3 : plus < 12 ? 4 : plus < 18 ? 5 : 6))] as const;
