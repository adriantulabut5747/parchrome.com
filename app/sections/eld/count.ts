// What a pile of upgrade items is worth: Golden Seeds for flask charges, Scadutree Fragments for blessings.
/** How far `have` takes you when every step has its price, and how many more the next step needs (0 at the top). */
export function climb(have: number, price: (step: number) => number, from: number, top: number): readonly [at: number, more: number] {
  let at = from;
  while (at < top && have >= price(at + 1)) have -= price(++at);
  return [at, at < top ? price(at + 1) - have : 0];
}
/** The seeds for the 5th to the 14th charge: 1 1 2 2 3 3 4 4 5 5, 30 in all. */
export const charges = (seeds: number) => climb(seeds, n => Math.ceil((n - 4) / 2), 4, 14);
/** The fragments for a blessing: 1 for the first, 2 up to level 9, then 3, 50 in all. */
export const blessing = (fragments: number) => climb(fragments, n => (n === 1 ? 1 : n < 10 ? 2 : 3), 0, 20);
/** What a flask gives at +0 to +12. */
export const RED = [250, 345, 430, 505, 570, 625, 670, 700, 730, 755, 780, 795, 810] as const, BLUE = [80, 95, 110, 125, 140, 150, 160, 170, 180, 190, 200, 210, 220] as const;
