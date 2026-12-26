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
  // Neighbours in this list get different colours, so put events that run together next to each other.
  events: [
    { name: 'C.H.A.O.S Draft', runs: [['2026-12-07', '2026-12-21']] },
    { name: 'Naughty or Nice', runs: [['2026-12-14', '2026-12-25']] },
    { name: 'Clashmas Lights', runs: [['2026-12-15', '2026-12-25']] },
    { name: 'Daily Puzzles', runs: [['2026-12-11', '2026-12-18'], ['2026-12-25', '2027-01-01']] },
    { name: 'Legends of C.H.A.O.S', runs: [['2026-12-21', '2027-01-04']] },
    { name: 'Album Event', runs: [['2026-12-25', '2027-01-04']] },
  ],
};
// Supercell prints days, not hours. The events turn over with the season, at 08:00 UTC.
const turn = (d: string) => Date.parse(d + 'T08:00:00Z');
const printed = (t: number) => new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });

/**
 * SEASON as a calendar: weeks of seven days, and in each week the events as bars. A bar covers the days `from` up to, not with, `to`,
 * and `lane` is its line under the dates. `now` is null until the page knows the time: then nothing is on, over or today.
 */
export function calendar(now: number | null) {
  const runs = SEASON.events.flatMap((e, i) => e.runs.map(r => ({ name: e.name, hue: i % 3, a: turn(r[0]), b: turn(r[1]) }))).sort((x, y) => x.a - y.a);
  const { end, days } = season(runs[0].a), start = end - days * DAY, nth = (t: number) => Math.round((t - start) / DAY);
  const today = now == null ? -1 : Math.round((day(now) - (start - 8 * 36e5)) / DAY); // the day the visitor's own calendar shows
  return Array.from({ length: days / 7 }, (_, w) => {
    const first = w * 7, lanes: number[] = [];
    return {
      days: Array.from({ length: 7 }, (_, i) => ({ date: new Date(start + (first + i) * DAY).getUTCDate(), at: Math.sign(first + i - today) })),
      bars: runs.flatMap(r => {
        const from = Math.max(nth(r.a), first) - first, to = Math.min(nth(r.b), first + 7) - first;
        if (from >= to) return [];
        const free = lanes.findIndex(l => l <= from), lane = free < 0 ? lanes.length : free;
        lanes[lane] = to;
        return [{ name: r.name, hue: r.hue, from, to, lane, on: now != null && r.a <= now && r.b > now, over: now != null && r.b <= now, when: `${printed(r.a)} to ${printed(r.b)}` }];
      }),
    };
  });
}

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
