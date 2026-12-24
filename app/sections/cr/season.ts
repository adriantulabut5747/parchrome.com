// The Clash Royale month: a season starts on the first Monday, 08:00 UTC, 4 PM in the Philippines (the same rule as the home page's calendar, home/events.ts).
const DAY = 864e5;
const monday = (y: number, m: number) => Date.UTC(y, m, 1 + ((8 - new Date(Date.UTC(y, m, 1)).getUTCDay()) % 7), 8);
/** Midnight on the visitor's own calendar, so "days left" is right in every time zone. */
const day = (t: number) => { const d = new Date(t); return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()); };

export function season(now: number) {
  const d = new Date(now), y = d.getUTCFullYear(), m = d.getUTCMonth() - (monday(d.getUTCFullYear(), d.getUTCMonth()) > now ? 1 : 0);
  const start = monday(y, m), end = monday(y, m + 1);
  return {
    n: 90 + (y - 2026) * 12 + m - 11, // season 90 is December 2026
    end,
    day: Math.round((day(now) - day(start)) / DAY) + 1,
    days: Math.round((end - start) / DAY),
    left: Math.round((day(end) - day(now)) / DAY),
  };
}

// What is on this season, with the dates Supercell printed (Dec 1 2026):
// https://supercell.com/en/games/clashroyale/blog/release-notes/new-season-fight-the-holiday-spirit/
// Swap it, art/season.webp and BALANCE below by hand each season. Until then a new season shows its number and countdown only.
export const SEASON: { n: number; name: string; events: { name: string; runs: [string, string][] }[] } = {
  n: 90, name: 'Fight the Holiday Spirit',
  events: [
    { name: 'C.H.A.O.S Draft', runs: [['2026-12-07', '2026-12-21']] },
    { name: 'Legends of C.H.A.O.S', runs: [['2026-12-21', '2027-01-04']] },
    { name: 'Naughty or Nice', runs: [['2026-12-14', '2026-12-25']] },
    { name: 'Clashmas Lights', runs: [['2026-12-15', '2026-12-25']] },
    { name: 'Daily Puzzles', runs: [['2026-12-11', '2026-12-18'], ['2026-12-25', '2027-01-01']] },
    { name: 'Album Event', runs: [['2026-12-25', '2027-01-04']] },
  ],
};
// Supercell prints days, not hours. The events turn over with the season, at 08:00 UTC.
const turn = (d: string) => Date.parse(d + 'T08:00:00Z');

/** The events that are on or still to come: ending soonest first, then starting soonest. Bars are in % of the season. */
export function events(now: number) {
  const s = season(now), start = s.end - s.days * DAY, x = (t: number) => ((t - start) / (s.end - start)) * 100;
  const far = (t: number) => Math.round((day(t) - day(now)) / DAY), soon = (n: number) => (n < 1 ? 'today' : n === 1 ? 'tomorrow' : `in ${n} days`);
  if (s.n !== SEASON.n) return [];
  return SEASON.events.flatMap(e => {
    const runs = e.runs.map(r => r.map(turn)), next = runs.find(r => r[1] > now);
    if (!next) return [];
    const on = next[0] <= now, n = far(next[on ? 1 : 0]);
    return [{ name: e.name, on, at: next[on ? 1 : 0], when: on ? (n > 1 ? `${n} days left` : 'Ends ' + soon(n)) : 'Starts ' + soon(n), bars: runs.map(([a, b]) => ({ left: x(a), width: x(b) - x(a), on: a <= now && b > now })) }];
  }).sort((a, b) => +b.on - +a.on || a.at - b.at);
}
/** How far the season is, in %. */
export const through = (now: number) => { const s = season(now); return 100 - ((s.end - now) / (s.days * DAY)) * 100; };

// The newest balance update, from Supercell's own notes. Swap the four lines when a new one lands.
export const BALANCE = {
  day: '2026-12-08', date: 'December 8', link: 'https://supercell.com/en/games/clashroyale/blog/release-notes/december-2026-balance-changes/',
  list: [
    { id: 26000074, name: 'Golden Knight', line: 'Hits harder, 168 to 184', up: true },
    { id: 26000004, name: 'P.E.K.K.A', line: 'More damage, health and sight', up: true },
    { id: 26000023, evo: 2, name: 'Hero Ice Wizard', line: 'Snowman health cut, 266 to 81', up: false },
    { id: 159000004, name: 'Royal Chef', line: 'Cooks at half speed in a fight', up: false },
  ],
};
