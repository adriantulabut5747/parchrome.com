// "Last checked Dec 24, 2026": the day somebody held the page against its sources.
const F = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
export const day = (iso: string) => F.format(new Date(iso + 'T00:00:00Z'));
export const Checked = ({ date }: { date: string }) => <p className="aa-checked">Last checked <time dateTime={date}>{day(date)}</time></p>;
