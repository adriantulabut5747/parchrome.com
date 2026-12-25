// The bosses nobody gets around on the way to an ending. In its own small file, so a page can count them without the whole boss list.
/** The eight in the main game, in the order you meet them. */
export const MUST_BASE = ['b11000850', 'b11000800', 'b1052520800', 'b13000850', 'b13000800', 'b11050850', 'b11050800', 'b19000800'] as const;
/** The same eight, and the three in the expansion. */
export const MUST: ReadonlySet<string> = new Set([...MUST_BASE, 'b21010800', 'b2044450800', 'b20010800']);
