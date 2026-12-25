// Every picture of the game that a page shows by name.
/** A picture's address: a number is an item from the game, a word is one of the cut out ones in nav/. */
export const at = (i: number | string) => `/aaa/elden-ring/${typeof i === 'number' ? 'items' : 'nav'}/${i}.webp`;
/** The painted signs for PC parts and screens. They are GTA 5's files, so every game shows the same ones. */
export const hard = (n: string) => `/aaa/gta-5/icons/${n}.svg`;
