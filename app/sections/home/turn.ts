// Whose turn it is on the home page's banner on PCs: one character a visit (a tab), the other one on the next.
const KEY = 'pc-home-hero';
type Star = 'jett' | 'queen';

export function whoseTurn(visit: () => Storage = () => sessionStorage, always: () => Storage = () => localStorage): Star {
  try {
    const now = visit().getItem(KEY);
    if (now) return now === 'queen' ? 'queen' : 'jett';
    const next: Star = always().getItem(KEY) === 'jett' ? 'queen' : 'jett';
    visit().setItem(KEY, next);
    always().setItem(KEY, next);
    return next;
  } catch { return 'jett'; } // storage switched off
}
