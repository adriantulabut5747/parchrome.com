// Mobile Legends numbers: Moonton's own hero rankings, refreshed by scripts/ml-stats.mjs.
import raw from '~/data/mobile-legends.json';

export type Rank = 'epic' | 'legend' | 'mythic' | 'honor' | 'glory' | 'all';
export type Lane = 'EXP' | 'Jungle' | 'Mid' | 'Gold' | 'Roam';
/** n name, r roles, l lanes, v good against, w weak to (each [hero, win rate change]) */
export interface Hero { id: number; n: string; r: string[]; l: Lane[]; v: [number, number][]; w: [number, number][] }

export const H = raw.heroes as unknown as Hero[];
/** The days the numbers cover, "December 20 to 22". */
export const DAYS = raw.days;
const STATS = raw.stats as unknown as Record<Rank, [win: number, ban: number, pick: number][]>;
const MONTH = raw.month as Record<Rank, number[]>;
const GAMES = raw.games as Record<Rank, number> | null;
// Moonton counts Immortal inside its top group and gives no numbers for it alone.
const NAMES: Record<Rank, [short: string, full: string]> = {
  all: ['All', 'all ranks'], glory: ['Glory', 'Mythical Glory and Immortal'], honor: ['Honor', 'Mythical Honor'],
  mythic: ['Mythic', 'Mythic'], legend: ['Legend', 'Legend'], epic: ['Epic', 'Epic'],
};
/** Best first, as the filters show them. */
export const RANKS = Object.keys(NAMES) as Rank[];
export const shortRank = (r: Rank) => NAMES[r][0];
export const rankName = (r: Rank) => NAMES[r][1];
/** The page opens on the best players (Adrian, Dec 22 2026). */
export const BEST: Rank = 'glory';

export const LANES: { k: Lane; name: string }[] = [
  { k: 'Roam', name: 'Roam' }, { k: 'Jungle', name: 'Jungle' }, { k: 'Mid', name: 'Mid Lane' }, { k: 'Gold', name: 'Gold Lane' }, { k: 'EXP', name: 'EXP Lane' },
];
/** Heroes are filtered by lane, or by role behind the small switch. */
export type By = 'lane' | 'role';
export const KINDS: Record<By, { k: string; name: string }[]> = { lane: LANES, role: ['Tank', 'Fighter', 'Assassin', 'Mage', 'Marksman', 'Support'].map(k => ({ k, name: k })) };
export const kindsOf = (i: number, by: By): string[] => (by === 'lane' ? H[i].l : H[i].r);
/** Is the hero in this lane or role? Some have two. */
export const plays = (i: number, k: string) => k === 'All' || kindsOf(i, 'lane').includes(k) || kindsOf(i, 'role').includes(k);

export const ix = (n: string) => H.findIndex(h => h.n === n);
export const win = (i: number, r: Rank = BEST) => STATS[r][i][0];
export const ban = (i: number, r: Rank = BEST) => STATS[r][i][1];
export const pick = (i: number, r: Rank = BEST) => STATS[r][i][2];
/** Under 500 games a win rate is mostly luck. A match has ten picks and the pick rate is a share of all of them. */
export const few = (i: number, r: Rank) => !!GAMES && (GAMES[r] * 10 * pick(i, r)) / 100 < 500;
/** Too few matches at this rank for steady numbers. */
export const thin = (r: Rank) => !!GAMES && GAMES[r] < 2e5;
/** "about 800,000", or null when the counts are unknown. */
export const matches = (r: Rank) => {
  const n = GAMES?.[r];
  return n ? 'about ' + (n >= 1e6 ? (n / 1e6).toFixed(n >= 1e7 ? 0 : 1) + ' million' : (Math.round(n / 1e4) * 1e4).toLocaleString('en-US')) : null;
};

const ALL = H.map((_, i) => i);
/** Heroes picked too rarely to trust their win rate stay out of "best" lists: under one pick in 200. */
const MIN = 0.5;
/** Best first. By wins, heroes with too few games go last, so a lucky streak can't lead. */
export const ranked = (f: typeof win, r: Rank) => [...ALL].sort((a, b) => (f === win ? +few(a, r) - +few(b, r) : 0) || f(b, r) - f(a, r));
export const bans = (r: Rank, n: number) => ranked(ban, r).slice(0, n);
/** The strongest hero at a rank, or in one lane, going by each hero's main lane so nobody is named twice. */
export const best = (r: Rank, lane?: Lane) => ranked(win, r).find(i => pick(i, r) >= MIN && (!lane || H[i].l[0] === lane))!;
/** The last 3 days against the last 30 at the same rank, heroes with enough picks only. */
export const movers = (n: number, r: Rank) => {
  const m = ALL.filter(i => pick(i, r) >= MIN).map(i => [i, +(win(i, r) - MONTH[r][i]).toFixed(1)] as [number, number]).sort((a, b) => b[1] - a[1]);
  return { up: m.slice(0, n), down: m.slice(-n).reverse() };
};
/** Its win rate over the last 30 days. */
export const usual = (i: number, r: Rank) => MONTH[r][i];

/** The tier lists. Each tier starts at its number and runs up to the one before it. */
export type Sort = 'pick' | 'win' | 'ban';
export const TIERS = ['S', 'A', 'B', 'C', 'D', 'E'];
export const SORTS: Record<Sort, { tab: string; f: typeof win; from: number[] }> = {
  pick: { tab: 'Most picked', f: pick, from: [2, 1.5, 1, 0.5, 0.25, 0] },
  win: { tab: 'Win rate', f: win, from: [54, 52, 50, 48, 46, 0] },
  ban: { tab: 'Most banned', f: ban, from: [30, 10, 4, 1.5, 0.5, 0] },
};
/** The six tiers at one rank, best first, and by wins the heroes with too few games to place. */
export const tiers = (sort: Sort, r: Rank) => {
  const { f, from } = SORTS[sort], list = ranked(f, r), out = sort === 'win' ? list.filter(i => few(i, r)) : [];
  const rows = TIERS.map((t, k) => ({
    t, note: !k ? `${from[0]}% and up` : from[k] ? `${from[k]} to ${from[k - 1]}%` : `Under ${from[k - 1]}%`,
    list: list.filter(i => !out.includes(i) && f(i, r) >= from[k] && (!k || f(i, r) < from[k - 1])),
  }));
  return { rows, out };
};

/** A hero's name in an address, "yi-sun-shin". */
export const slug = (i: number) => H[i].n.toLowerCase().replace(/[^a-z0-9]+/g, '-');

// shortcut: the season, its patch and the M8 dates are typed in here and in Lobby.tsx, change them when a new season starts (about every 3 months)
export const SEASON = 43, PATCH = '2.2.38';
const DAY = 864e5, utc = (s: string) => Date.parse(s + 'T00:00:00Z');
export const seasonDay = (now: number) => Math.max(1, Math.floor((now - utc('2026-12-16')) / DAY) + 1);
export const finalIn = (now: number) => Math.ceil((utc('2027-01-23') - now) / DAY); // M8 grand final, Istanbul
/** The time the built page is drawn with; the browser swaps in its own once React has taken over. */
export const TAKEN = utc(raw.taken);
export const plural = (n: number, w: string) => `${n} ${w}${n === 1 ? '' : 's'}`;
