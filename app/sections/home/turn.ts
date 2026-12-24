// Whose turn it is on the home page's banner on PCs: one character a visit (a tab), the next in this order on the next.
const KEY = 'pc-home-hero';
const STARS = ['jett', 'queen', 'arlecchino'] as const;
export type Star = (typeof STARS)[number];

export function whoseTurn(visit: () => Storage = () => sessionStorage, always: () => Storage = () => localStorage): Star {
  try {
    const at = (s: Storage) => STARS.indexOf(s.getItem(KEY) as Star); // -1: nobody yet
    if (at(visit()) >= 0) return STARS[at(visit())];
    const next = STARS[(at(always()) + 1) % STARS.length];
    visit().setItem(KEY, next);
    always().setItem(KEY, next);
    return next;
  } catch { return 'jett'; } // storage switched off
}
