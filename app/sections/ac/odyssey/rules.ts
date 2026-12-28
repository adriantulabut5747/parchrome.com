// The nine family endings of Odyssey. Three lists agree on them (Screen Rant, TheGamer, Gamers Decide): which one you get is who sits
// at the last dinner, and six choices decide that.
export interface Picks { spare: boolean; promise: boolean; send: boolean; mercy: boolean; doubt: boolean; peace: boolean }
export const BEST: Picks = { spare: true, promise: true, send: true, mercy: true, doubt: true, peace: true };

export type Who = 'myrrine' | 'deimos' | 'nikolaos' | 'stentor';
/** What becomes of each, and `sure: false` where the guides don't agree. */
export function endOf(p: Picks) {
  const nikolaos = p.spare, stentor = nikolaos && p.send && p.mercy, deimos = p.peace && p.doubt;
  const fate: Record<Who, string> = {
    nikolaos: nikolaos ? '' : 'You killed him',
    stentor: stentor ? '' : !p.spare ? 'Gone, without his father' : !p.send ? 'Nobody stops your fight' : 'You killed him',
    deimos: deimos ? '' : p.peace ? 'Attacks, and dies' : 'You killed them',
    myrrine: p.peace ? (deimos ? '' : 'Killed by Deimos') : p.promise ? 'Leaves you for the broken promise' : '',
  };
  const home = (Object.keys(fate) as Who[]).filter(w => !fate[w]);
  return { fate, home, key: keyOf(home), sure: !(deimos && !p.promise) };
}
export const keyOf = (home: readonly Who[]) => (['myrrine', 'deimos', 'nikolaos', 'stentor'] as const).filter(w => home.includes(w)).map(w => w[0]).join('') || 'alone';

export interface Dinner { key: string; name: string; /** What happens at the table. */ what: string; /** Seconds in the video of all nine. */ at: number; end: number; /** One way to get it. */ picks: Picks }
const but = (p: Partial<Picks>): Picks => ({ ...BEST, ...p });
/** Best first. */
export const DINNERS: readonly Dinner[] = [
  { key: 'mdns', name: 'The whole family', what: 'Deimos and Stentor start a friendly fight, and you get more wine.', at: 366, end: 412, picks: BEST },
  { key: 'mdn', name: 'Everyone but Stentor', what: 'Nikolaos asks Deimos to go hunting tomorrow, and Deimos says yes.', at: 415, end: 453, picks: but({ mercy: false }) },
  { key: 'md', name: 'Your mother and Deimos', what: 'Deimos says you eat like a wild animal. Your mother agrees.', at: 454, end: 482, picks: but({ spare: false, send: false, mercy: false }) },
  { key: 'mns', name: 'Everyone but Deimos', what: 'Nikolaos is glad you are all together. Not all of us, says Myrrine.', at: 621, end: 655, picks: but({ promise: false, peace: false }) },
  { key: 'mn', name: 'Your two parents', what: 'Polite words over dinner. Myrrine calls it bittersweet.', at: 581, end: 620, picks: but({ promise: false, mercy: false, peace: false }) },
  { key: 'm', name: 'Your mother', what: 'The two of you talk about your childhood in this house.', at: 656, end: 688, picks: but({ spare: false, promise: false, send: false, mercy: false, peace: false }) },
  { key: 'ns', name: 'Nikolaos and Stentor', what: 'You ask Stentor for the wine. He drinks the last of it.', at: 781, end: 820, picks: but({ peace: false }) },
  { key: 'n', name: 'Nikolaos', what: 'The house feels smaller than you both remember, and emptier.', at: 821, end: 846, picks: but({ mercy: false, peace: false }) },
  { key: 'alone', name: 'Nobody', what: 'You leave your food and go outside, where only Ikaros waits.', at: 1008, end: 1050, picks: { spare: false, promise: false, send: false, mercy: false, doubt: false, peace: true } },
];
