// The live CODM season. CODM has no API: ggseason.com (a fan-run season
// tracker) publishes each season as schema.org JSON in its CoD Mobile page and
// allows cross-site reads (CORS *). Its end date is often an estimate from
// past season lengths. Read once per visit and shared by every CODM tab
// (today the banner, the lobby hero and the lobby sections each fetched it).
// If the fetch fails or the markup changes, everything that uses it hides.

export const GGS = 'https://ggseason.com/codmobile/';

export interface SeasonEvent {
  /** ggseason's own name for it, like "CoD Mobile Season 10: 7th Anniversary" */
  raw: string;
  /** "Season 10: 7th Anniversary" */
  name: string;
  num: number | null;
  /** "7th Anniversary" */
  title: string;
  start: Date;
  end: Date;
  /** the end is ggseason's estimate */
  est: boolean;
  /** the one-line summary after "Ends ..." */
  summary: string;
  /** Activision's patch notes, when the link is theirs */
  notes: string;
}

export const officialUrl = (u: string | undefined | null) => (u && /^https:\/\/www\.callofduty\.com\//.test(u) ? u : '');

let asked: Promise<SeasonEvent | null> | null = null;

export function liveSeason(): Promise<SeasonEvent | null> {
  return (asked ||= fetch(GGS)
    .then(r => r.text())
    .then(parse)
    .catch(() => null));
}

function parse(html: string): SeasonEvent | null {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let ev: any;
  for (const el of doc.querySelectorAll('script[type="application/ld+json"]')) {
    try {
      const j = JSON.parse(el.textContent || '');
      if (j['@type'] === 'Event') { ev = j; break; }
    } catch { /* not this one */ }
  }
  if (!ev) return null;
  const est = ([] as Array<{ name: string; value: string }>).concat(ev.additionalProperty || []).find(p => p.name === 'estimatedEndDate');
  const end = new Date(ev.endDate || (est && est.value));
  if (isNaN(+end)) return null;
  const name = String(ev.name).replace(/^.*?(Season)/, '$1');
  const n = (name.match(/Season (\d+)/) || [])[1];
  return {
    raw: String(ev.name),
    name,
    num: n ? +n : null,
    title: name.replace(/^Season \d+\s*[:\-–—]?\s*/, '').trim(),
    start: new Date(ev.startDate),
    end,
    est: !!est && !ev.endDate,
    summary: String(ev.description || '').replace(/^.*?Ends (Est\. )?[^.]*\.\s*/, ''),
    notes: (ev.location && ev.location.url) || '',
  };
}
