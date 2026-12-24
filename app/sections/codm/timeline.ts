// "This season." on the CODM lobby. SWAP BY HAND EACH SEASON, from Activision's own season post: SEASON, EVENTS and
// the four art/s11-*.webp pictures. Once ggseason (the live clock) names another season, the lobby hides the section.
// Season 11: https://www.callofduty.com/blog/2026/12/call-of-duty-mobile-season-11-winter-wasteland
// Its end is ggseason's estimate, used only when ggseason can't be read.
const DAY = 864e5;

export const SEASON = { n: 11, name: 'Winter Wasteland', start: Date.UTC(2026, 11, 10), end: Date.UTC(2027, 0, 14) };

export interface Event { at: number; pic: string; name: string; text: string }
export const EVENTS: Event[] = [
  { at: SEASON.start, pic: 's11-wasteland', name: 'Into the Wasteland', text: 'Fallout arrives. Earn bottle caps for a Vault 141 skin.' },
  { at: Date.UTC(2026, 11, 19), pic: 's11-capylulu', name: 'Capylulu Draw', text: 'Six headgear options once you own the Red Panda skin.' },
  { at: Date.UTC(2026, 11, 24), pic: 's11-west-tek', name: 'West Tek Secrets', text: 'The last chapter opens, with an exchange store.' },
];
/** The last card; its day comes from the live clock. */
export const LAST = { pic: 's11-end', name: 'Season ends', text: 'Finish the Battle Pass and grab the LM-S.' };

/** "December 10": the game's days change at 00:00 UTC. */
export const date = (t: number, month: 'long' | 'short' = 'long') => new Date(t).toLocaleDateString('en-US', { month, day: 'numeric', timeZone: 'UTC' });

/** "Today", "Tomorrow" or the date. */
export function when(t: number, now: number | null) {
  const days = now == null ? NaN : Math.floor(t / DAY) - Math.floor(now / DAY);
  return days === 0 ? 'Today' : days === 1 ? 'Tomorrow' : date(t);
}

/** "21 days left", "1 day left", "Last day"; '' once it is over. `ms` = how long until the end. */
export const daysLeft = (ms: number) => (ms >= 2 * DAY ? Math.floor(ms / DAY) + ' days left' : ms > DAY ? '1 day left' : ms > 0 ? 'Last day' : '');

/** How far the red line has come over evenly spaced dots: 0 = the first dot, 1.5 = halfway from the second to the third. */
export function reached(days: number[], now: number) {
  const i = days.findLastIndex(d => d <= now);
  if (i < 0 || i === days.length - 1) return Math.max(0, i);
  return i + (now - days[i]) / (days[i + 1] - days[i]);
}

/** Is SEASON still the one being played? `live` = the season number on ggseason, when it could be read. */
export const current = (live: number | null | undefined, now: number) => (live ? live === SEASON.n : now < SEASON.end + 14 * DAY);

/** "Call of Duty®: Mobile - Season 11: Winter Wasteland Official Trailer" -> "Season 11 Winter Wasteland Official Trailer" */
export const videoName = (s: string) => s.replace(/^Call of Duty®?:? Mobile\s*[-–—:|]\s*/i, '').replace(/:\s/g, ' ');
