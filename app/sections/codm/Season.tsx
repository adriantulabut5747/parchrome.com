// /call-of-duty-mobile/season (Oct 29 2026). The clock = ggseason's live season (./season.ts). The rest =
// codm-season.json, written by hand each season from Activision's season post. When ggseason is already on
// a newer season than the file, "Dates" and "What's in" hide (they'd describe the old season) and a note
// points at the official patch notes until the file is updated.
import { useEffect, useState } from 'react';
import { Banner, Icon } from './Banner';
import { liveSeason, officialUrl, GGS, type SeasonEvent } from './seasonData';
import { DAY, json, pad } from './util';

export interface SeasonFile {
  season: number; name: string; source?: string;
  dates?: Array<{ name: string; text: string; from: string; to: string }>;
  groups?: Array<{ title: string; items: Array<{ name: string; text: string }> }>;
  history?: Array<{ season: number; name: string; start: string; end: string }>;
}

// plain dates in the file are UTC calendar days (ggseason's season switch is 00:00 UTC)
const day = (d: Date | number, o?: Intl.DateTimeFormatOptions) => new Date(d).toLocaleDateString(undefined, { month: 'short', day: 'numeric', timeZone: 'UTC', ...o });
const utc = (d: string) => new Date(d + 'T00:00:00Z');
const Ext = ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href} target="_blank" rel="noopener">{children}</a>;

export function Season() {
  const [got, setGot] = useState<{ data: SeasonFile | null; s: SeasonEvent | null } | null>(null);
  const [now, setNow] = useState(0);
  useEffect(() => {
    let live = true;
    Promise.all([json<SeasonFile>('/codm-season.json'), liveSeason()]).then(([data, s]) => {
      if (!live) return;
      setGot({ data, s });
      setNow(Date.now());
    });
    return () => { live = false; };
  }, []);
  // the clock ticks every second until the season is over
  const s = got?.s;
  const over = !!s && now >= +s.end;
  useEffect(() => {
    if (!s || over) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [s, over]);

  const data = got?.data;
  const hist = (data && data.history) || [];
  const len = (h: { start: string; end: string }) => Math.round((+utc(h.end) - +utc(h.start)) / DAY);
  const avg = hist.length ? Math.round(hist.reduce((n, h) => n + len(h), 0) / hist.length) : 0;

  // this season (only while the file matches the live season)
  const stale = !!(data && s && s.num && s.num !== data.season);
  const title = data ? `Season ${+data.season}: ${data.name}` : '';
  type Row = { name: string; text: string; from: Date; to: Date; point?: boolean };
  let rows: Row[] = [];
  if (data && !stale) {
    rows = (data.dates || []).map(d => ({ name: d.name, text: d.text, from: utc(d.from), to: new Date(+utc(d.to) + DAY) }));
    if (s) {
      rows.push({ name: 'Season starts', text: title, from: s.start, to: s.start, point: true });
      rows.push({ name: s.est ? 'Season ends (estimate)' : 'Season ends', text: 'Battle Pass tiers stop being earnable.', from: s.end, to: s.end, point: true });
    }
    rows.sort((a, b) => +a.from - +b.from);
  }
  const src = data ? officialUrl(data.source) : '';
  const notes = s ? officialUrl(s.notes) : '';

  return (
    <>
      <Banner
        icon={<Icon><rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4" /><path d="M12 13.5v2.5l1.6 1" /></Icon>}
        title="Season Countdown"
        text="When the CODM season ends, what's in it, and the seasons before it."
        label="Season length"
        seasonFirst
        count={got ? (hist.length ? avg + ' days' : '–') : undefined}
        sub={got ? (hist.length ? `average, last ${hist.length} seasons` : 'no past seasons listed') : undefined}
      />

      <section className="ct-sec" aria-labelledby="csK">
        {s ? <Clock s={s} now={now} /> : <ClockShell />}
        <p className="ct-note cs-note" id="csNoClock" hidden={!got || !!s}><b>Offline</b><span>The countdown couldn't load right now. Try again in a moment.</span></p>
        <p className="ct-note cs-note" id="csStale" hidden={!stale}><b>New season</b><span>{stale && <>Season {s!.num} is live; our notes for it are on the way.{notes && <> Until then, read <Ext href={notes}>Activision's patch notes</Ext>.</>}</>}</span></p>
      </section>

      <section className="ct-sec" id="csDatesSec" aria-labelledby="csDatesTitle" hidden={!rows.length}>
        <header className="ct-head">
          <h2 className="ct-title" id="csDatesTitle">Dates this season</h2>
          <p className="ct-sub">Everything Activision has put a date on, in your time zone.</p>
        </header>
        <ol className="cs-rows cs-rows--dates" id="csDates">
          {rows.map((r, i) => {
            const t = now || Date.now();
            const state = r.point ? (t >= +r.from ? 'done' : 'soon') : t >= +r.to ? 'done' : t >= +r.from ? 'live' : 'soon';
            const tag = { done: r.point ? 'Done' : 'Ended', live: 'On now', soon: 'Upcoming' }[state];
            const when = r.point ? r.from.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }) : `${day(r.from)} – ${day(+r.to - DAY)}`;
            return <li key={i} className={'is-' + state}><span className="cs-when">{when}</span><span className="cs-row-main"><b>{r.name}</b><small>{r.text}</small></span><span className="cs-tag">{tag}</span></li>;
          })}
        </ol>
      </section>

      <section className="ct-sec" id="csInSec" aria-labelledby="csInTitle" hidden={!data || stale}>
        <header className="ct-head">
          <h2 className="ct-title" id="csInTitle">{data && !stale ? `What's in Season ${+data.season}` : "What's in this season"}</h2>
          <p className="ct-sub" id="csInSub">{data && !stale && (src ? <>From <Ext href={src}>Activision's {title} post</Ext>.</> : title + '.')}</p>
        </header>
        <div className="cs-groups" id="csIn">
          {data && !stale && (data.groups || []).map((g, i) => (
            <div key={i} className="cs-group"><h3>{g.title}</h3><ul>{g.items.map((it, k) => <li key={k}><b>{it.name}</b><span>{it.text}</span></li>)}</ul></div>
          ))}
        </div>
      </section>

      <section className="ct-sec ct-sec--last" id="csPastSec" aria-labelledby="csPastTitle" hidden={!!got && !hist.length}>
        <header className="ct-head">
          <h2 className="ct-title" id="csPastTitle">Past seasons</h2>
          <p className="ct-sub">Newest first. Dates from <Ext href={GGS}>GGS</Ext>'s season history.</p>
        </header>
        <ol className="cs-rows" id="csPast">
          {hist.map(h => (
            <li key={h.season}><span className="cs-num">S{+h.season}</span><span className="cs-row-main"><b>{h.name}</b><small>{day(utc(h.start))} – {day(utc(h.end), { year: 'numeric' })}</small></span><span className="cs-len">{len(h)} days</span></li>
          ))}
        </ol>
      </section>
    </>
  );
}

const ClockShell = () => (
  <div className="cs-clock" id="csClock" hidden>
    <div className="cs-top">
      <span className="cs-badge" id="csNum" aria-hidden="true"></span>
      <div><p className="cs-k" id="csK">Season ends in</p><p className="cs-name" id="csName"></p></div>
    </div>
    <p className="cs-digits"><span><b id="cs-days">--</b>Days</span><span><b id="cs-hours">--</b>Hrs</span><span><b id="cs-mins">--</b>Min</span><span className="cs-sec"><b id="cs-secs">--</b>Sec</span></p>
    <div className="cs-progress">
      <div className="cs-track" aria-hidden="true"><i id="csBar"></i></div>
      <p className="cs-ends"><span id="csFrom"></span><b id="csDay"></b><span id="csTo"></span></p>
    </div>
    <p className="cs-sub" id="csSub"></p>
  </div>
);

function Clock({ s, now }: { s: SeasonEvent; now: number }) {
  const left = +s.end - now;
  const over = !(left > 0);
  const total = Math.round((+s.end - +s.start) / DAY);
  const time: Intl.DateTimeFormatOptions = { hour: 'numeric', minute: '2-digit' };
  const notes = officialUrl(s.notes);
  const gone = Math.min(1, Math.max(0, (now - +s.start) / (+s.end - +s.start)));
  const units = [left / DAY, (left / 36e5) % 24, (left / 6e4) % 60, (left / 1e3) % 60].map(v => pad(Math.floor(v)));
  // once it's over the numbers stay where the last tick left them, as the old page's did
  const shown = over ? ['--', '--', '--', '--'] : units;
  return (
    <div className={'cs-clock' + (over ? ' is-over' : '')} id="csClock">
      <div className="cs-top">
        <span className="cs-badge" id="csNum" aria-hidden="true">{s.num ? 'S' + s.num : ''}</span>
        <div>
          <p className="cs-k" id="csK">{over ? 'Season over' : (s.num ? 'Season ' + s.num : 'The season') + ' ends in'}</p>
          <p className="cs-name" id="csName">{s.title || s.name}</p>
        </div>
      </div>
      <p className="cs-digits">
        <span><b id="cs-days">{shown[0]}</b>Days</span><span><b id="cs-hours">{shown[1]}</b>Hrs</span><span><b id="cs-mins">{shown[2]}</b>Min</span><span className="cs-sec"><b id="cs-secs">{shown[3]}</b>Sec</span>
      </p>
      <div className="cs-progress">
        <div className="cs-track" aria-hidden="true"><i id="csBar" style={over ? undefined : { transform: `scaleX(${gone.toFixed(4)})` }}></i></div>
        <p className="cs-ends">
          <span id="csFrom">Started {s.start.toLocaleDateString(undefined, { month: 'short', day: 'numeric', ...time })}</span>
          <b id="csDay">{over ? "The next season's dates show here as soon as they're out." : `Day ${Math.min(total, Math.floor((now - +s.start) / DAY) + 1)} of ${s.est ? '~' : ''}${total}`}</b>
          <span id="csTo">{(s.est ? 'Ends around ' : 'Ends ') + s.end.toLocaleDateString(undefined, { month: 'short', day: 'numeric', ...time })}</span>
        </p>
      </div>
      <p className="cs-sub" id="csSub">
        {s.est ? "Activision hasn't dated the end yet. This is GGS's estimate from past season lengths; the official date usually lands on the Call of Duty blog about a week before. " : ''}
        {notes && <><Ext href={notes}>Patch notes</Ext> · </>}
        <Ext href={GGS}>GGS</Ext>
      </p>
    </div>
  );
}
