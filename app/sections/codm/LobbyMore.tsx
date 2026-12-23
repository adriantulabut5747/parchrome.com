// The lobby's other sections (ported from codm-lobby.js, Nov 14 2026):
//   This season         what's in it (codm-season.json, hand-written from Activision's season post) beside
//                       its dates and the seasons before it.
//   Field Kit           the Tools tab's pages, each card showing its tool at work; Sensitivity isn't built
//                       (a "Coming soon" card, not a link).
//   World Championship  the finals card (prize, teams, dates, city from Liquipedia via /codm-feed.json) with the
//                       countdown to the next stage, beside the 2026 stages.
//   Official videos     the official channel's newest uploads (/codm-feed.json): the newest full video large,
//                       the next six beside it.
import { useEffect, useRef, useState } from 'react';
import type { CSSProperties } from 'react';
import type { Feed } from './LobbyHero';
import { Key, LOCK, Sec, useTouchLock } from './LobbyParts';
import type { SeasonFile } from './Season';
import { officialUrl, type SeasonEvent } from './seasonData';
import { DAY, pad, u } from './util';

const utc = (d: string) => new Date(d + 'T00:00:00Z');
const fmt = (d: Date, o?: Intl.DateTimeFormatOptions) => d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', timeZone: 'UTC', ...o });
const md = (d: Date) => d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
const LIVE_DOT = <i aria-hidden="true"></i>;

/* ---- This season ---- */

/**
 * Shown once codm-season.json and the live season have both answered. Without ggseason the file shows only
 * while its season is plausibly still on (its last past season ended under 45 days ago). When the game is
 * already on a newer season than the file, the box names the new season and points at the official post
 * until the file is updated (the Season Countdown page's rule); past seasons still show.
 */
export function ThisSeason({ data, s }: { data: SeasonFile | null | undefined; s: SeasonEvent | null | undefined }) {
  const [tab, setTab] = useState(0);
  const answered = data !== undefined && s !== undefined;
  const hist = data?.history || [];
  const show = answered && !!data?.groups?.length && !(!s && hist[0] && Date.now() - +utc(hist[0].end) > 45 * DAY);
  const stale = !!(show && s && s.num && s.num > data!.season);
  const src = show && !stale ? officialUrl(data!.source) : '';
  const now = Date.now();

  // dates: live / soon / ended, then the season's own start and end around them (the end is often an estimate)
  const rows: Array<{ key: string; state: string; word: string; name: string; when: string }> = [];
  if (show) {
    for (const d of stale ? [] : data!.dates || []) {
      const a = utc(d.from), z = new Date(+utc(d.to) + DAY);
      const state = now < +a ? 'ahead' : now >= +z ? 'done' : 'live';
      rows.push({ key: d.name + d.from, state, word: { ahead: 'Soon', done: 'Ended', live: 'Live' }[state]!, name: d.name, when: `${fmt(a)} – ${fmt(utc(d.to))}` });
    }
    if (s && +s.end > now) {
      const n = s.num || data!.season;
      if (!isNaN(+s.start)) rows.unshift({ key: 'start', state: 'live', word: 'Live', name: `Season ${n} started`, when: md(s.start) });
      rows.push({ key: 'end', state: 'ahead', word: 'Ends', name: `Season ${n} ends`, when: `${s.est ? 'Around ' : ''}${md(s.end)}${s.est ? ', an estimate from past seasons' : ''}` });
    }
  }
  const len = (h: { start: string; end: string }) => Math.round((+utc(h.end) - +utc(h.start)) / DAY);
  const groups = data?.groups || [];

  return (
    <Sec id="season" titleId="clSeasonTitle" title="This season" hidden={!show}
      say={<span id="clSeasonSay">{!show ? "Everything the new season adds, from modes to draws. Pick a tab to read it; the battle pass clock is up top."
        : stale ? `Season ${s!.num} just dropped and our notes are still being written. Read the official post for now, then come back.`
          : `Season ${data!.season}, ${data!.name}. Pick a tab to see what it adds; the battle pass clock is up top, and it doesn't wait.`}</span>}
      keys={<div className="cl-keys">
        <Key href={src || '#'} out id="clSeasonSrc" hidden={!src}>Season post</Key>
        <Key href="/call-of-duty-mobile/season">Season countdown</Key>
      </div>}>
      <div className="cl-season">
        <div className="cl-box cl-what">
          <div className="cl-season-id">
            <span className="cl-season-num" id="clSeasonNum">{show ? 'S' + (stale ? s!.num : data!.season) : ''}</span>
            <span><small>Now playing</small><b id="clSeasonName">{show ? (stale ? s!.title || 'Season ' + s!.num : data!.name) : ''}</b></span>
          </div>
          <div className="cl-seg cl-seg--wrap" id="clWhatTabs" role="tablist" aria-label="What's in the season" hidden={stale}>
            {show && !stale && groups.map((g, i) => (
              <button key={i} type="button" className="cl-tab" role="tab" data-g={i} aria-selected={i === tab} onClick={() => setTab(i)}>{g.title}<i>{g.items.length}</i></button>
            ))}
          </div>
          <div className="cl-what-grid" id="clWhat" role="tabpanel">
            {show && (stale
              ? <div className="cl-item cl-item--wide"><span className="cl-item-n">!</span><b>The full rundown is on its way</b>
                <p>Everything new in Season {s!.num} lands here once we've gone through Activision's season post.{officialUrl(s!.notes) && <> <a href={officialUrl(s!.notes)} target="_blank" rel="noopener">Read the official post</a>.</>}</p></div>
              : groups[tab]?.items.map((it, k) => <div key={k} className="cl-item"><span className="cl-item-n">{pad(k + 1)}</span><b>{it.name}</b><p>{it.text}</p></div>))}
          </div>
        </div>
        <div className="cl-season-side">
          <div className="cl-box" id="clDatesBox" hidden={!rows.length}>
            <p className="cl-label">Dates <span>your time</span></p>
            <ol className="cl-dates" id="clDates">
              {rows.map(r => <li key={r.key} className={'is-' + r.state}><span className="cl-state">{r.state === 'live' && LIVE_DOT}{r.word}</span><span><b>{r.name}</b><small>{r.when}</small></span></li>)}
            </ol>
          </div>
          <div className="cl-box" id="clPastBox" hidden={!(show && hist.length)}>
            <p className="cl-label">Past seasons <span id="clPastAvg">{show && hist.length ? `${Math.round(hist.reduce((n, h) => n + len(h), 0) / hist.length)} days on average` : ''}</span></p>
            <ol className="cl-past" id="clPast">
              {show && hist.map(h => <li key={h.season}><span className="cl-past-n">S{+h.season}</span><span><b>{h.name}</b><small>{fmt(utc(h.start))} – {fmt(utc(h.end), { year: 'numeric' })}</small></span><span className="cl-past-len">{len(h)}d</span></li>)}
            </ol>
          </div>
        </div>
      </div>
    </Sec>
  );
}

/* ---- Field Kit ---- */

export function FieldKit({ fastest, s }: { fastest: { name: string; ms: number } | null; s: SeasonEvent | null | undefined }) {
  const box = useRef<HTMLDivElement>(null);
  useTouchLock(box, '.cl-tool:not(.cl-tool--soon)', true);
  const live = s && +s.end > Date.now();
  return (
    <Sec id="tools" titleId="clToolsTitle" title="Field Kit"
      say="Line guns up side by side, colour your name or check a lobby for bots. None of it fixes your aim, but it helps."
      keys={<Key href="/call-of-duty-mobile/tools">All tools</Key>}>
      <div className="cl-tools" ref={box}>
        <Tool href="/call-of-duty-mobile/gun-stats" pic="cl-pv-stats" tag="Weapons" name="Gun Stats" text="Damage, fire rate and time to kill for every gun, side by side.">
          <svg className="cl-pv-grid" viewBox="0 0 160 90" preserveAspectRatio="none"><path d="M0 22.5h160M0 45h160M0 67.5h160M40 0v90M80 0v90M120 0v90" /></svg>
          <span className="cl-pv-read"><small>Fastest at 10 m</small><b id="clPvGun">{fastest ? fastest.name : '—'}</b><em id="clPvMs">{fastest ? fastest.ms + ' ms' : ''}</em></span>
        </Tool>
        <Tool href="/call-of-duty-mobile/color-codes" pic="cl-pv-color" tag="Profile" name="Color Codes" text="Codes that change the colour of your in-game name.">
          <span className="cl-pv-name"><i>G</i><i>H</i><i>O</i><i>S</i><i>T</i></span>
          <code>[FF3B3B]GHOST</code>
        </Tool>
        <Tool href="/call-of-duty-mobile/bot-checker" pic="cl-pv-bot" tag="Lobby" name="Bot Checker" text="Type a name from your lobby and see if it's on the bot list.">
          <span className="cl-pv-field"><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="6" /><path d="M15 15l5 5" /></svg><span>Player name</span><i></i></span>
          <span className="cl-pv-bot-ico"><svg viewBox="0 0 48 48"><rect x="8" y="16" width="32" height="22" rx="4" /><path d="M24 8v8M18 26h.01M30 26h.01M18 32h12" /></svg></span>
        </Tool>
        <Tool href="/call-of-duty-mobile/season" pic="cl-pv-clock" tag="Season" name="Season Countdown" text="When the season ends, what's in it and the seasons before.">
          <span className="cl-pv-days"><b id="clPvDays">{live ? Math.ceil((+s.end - Date.now()) / DAY) : '--'}</b><small>days left</small></span>
          <span className="cl-pv-season" id="clPvSeason">{live ? (s.num ? `Season ${s.num} · ` : '') + `ends ${s.est ? '~' : ''}` + md(s.end) : 'This season'}</span>
        </Tool>
        <div className="cl-tool cl-tool--soon">
          <span className="cl-tool-pic cl-pv-sens" aria-hidden="true">
            <span className="cl-pv-sliders">{['.72', '.38', '.56'].map(v => <i key={v} style={{ '--v': v } as CSSProperties}></i>)}</span>
          </span>
          <span className="cl-tag">Controls</span>
          <b>Sensitivity</b>
          <span>Coming soon</span>
        </div>
      </div>
    </Sec>
  );
}

const Tool = ({ href, pic, tag, name, text, children }: { href: string; pic: string; tag: string; name: string; text: string; children: React.ReactNode }) => (
  <a className="cl-tool" href={u(href)}>
    {LOCK}
    <span className={'cl-tool-pic ' + pic} aria-hidden="true">{children}</span>
    <span className="cl-tag">{tag}</span>
    <b>{name}</b>
    <span>{text}</span>
  </a>
);

/* ---- World Championship ---- */

// the earlier stages are typed in; the finals' dates come from the feed (Liquipedia), so they stay right
const STAGES = [
  { name: 'Summer Split Open Qualifiers', start: '2026-05-29T00:00:00-07:00', end: '2026-07-05T23:59:00-07:00' },
  { name: 'Points Major (Summer Invitational)', start: '2026-07-10T00:00:00-07:00', end: '2026-07-19T23:59:00-07:00' },
  { name: 'Fall Split Open Qualifiers', start: '2026-08-01T00:00:00-07:00', end: '2026-09-13T23:59:00-07:00' },
  { name: 'Regional Championship (Fall Invitational)', start: '2026-09-20T00:00:00-07:00', end: '2026-09-27T23:59:00-07:00' },
  { name: 'World Championship Finals', start: '2026-11-01T00:00:00-07:00', end: '2026-11-15T23:59:00-07:00' },
];
const PT = 'America/Los_Angeles';
const LIQUIPEDIA = 'https://liquipedia.net/callofduty/Call_of_Duty_Mobile_World_Championship';

/** The stages, with the finals' days from the feed (calendar days, read as Pacific days like the rest). */
function stagesFrom(e: Feed['esports']) {
  if (!e?.start) return STAGES;
  return [...STAGES.slice(0, -1), { ...STAGES[STAGES.length - 1], start: e.start + 'T00:00:00-08:00', end: (e.end || e.start) + 'T23:59:00-08:00' }];
}

function finalsFacts(e: NonNullable<Feed['esports']>) {
  const d = (x: string, o: Intl.DateTimeFormatOptions) => new Date(x + 'T12:00:00Z').toLocaleDateString('en-US', { timeZone: 'UTC', ...o });
  const day: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
  const start = e.start!;
  const yr = d(e.end || start, { year: 'numeric' });
  const dates = e.end && e.end !== start
    ? `${d(start, day)} – ${d(e.end, start.slice(0, 7) === e.end.slice(0, 7) ? { day: 'numeric' } : day)}, ${yr}`
    : `${d(start, day)}, ${yr}`;
  return ([
    e.prizeUsd ? ['Prize pool', '$' + e.prizeUsd.toLocaleString('en-US')] : null,
    e.teams ? ['Teams', String(e.teams)] : null,
    ['Finals', dates],
    e.city ? ['City', e.city] : null,
  ] as Array<[string, string] | null>).filter((x): x is [string, string] => !!x);
}

export function Championship({ feed, last }: { feed: Feed | null | undefined; last: boolean }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const e = feed?.esports;
  const stages = stagesFrom(e);
  const next = now == null ? undefined : stages.find(s => now <= +new Date(s.end));
  const live = !!next && now! >= +new Date(next.start);
  const diff = next ? Math.max(0, +new Date(live ? next.end : next.start) - now!) : 0;
  const clock = now == null ? ['--', '--', '--', '--'] : !next ? ['00', '00', '00', '00']
    : [diff / DAY, (diff / 36e5) % 24, (diff / 6e4) % 60, (diff / 1e3) % 60].map(v => pad(Math.floor(v)));
  let marked = false;
  return (
    <Sec id="esports" cls={last ? 'cl-sec--last' : undefined} titleId="clChTitle" title="World Championship"
      say="The best teams in the world, one trophy. The clock counts down to the next stage, so pick your team early and say you called it."
      keys={<Key href={e?.start && /^https:\/\/liquipedia\.net\//.test(e.url || '') ? e.url! : LIQUIPEDIA} out id="clChLink">Liquipedia</Key>}>
      <div className="cl-champ">
        <div className="cl-box cl-finals">
          <div className="cl-finals-top">
            <span className="cl-trophy" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="M15 8h18v10a9 9 0 0 1-18 0V8z" /><path d="M15 12H9v3a6 6 0 0 0 6 6M33 12h6v3a6 6 0 0 1-6 6M24 27v7M17 40h14M19 34h10v6H19z" /></svg></span>
            <span><small id="clChKicker">{now == null ? 'Next stage' : !next ? '2026 season' : live ? 'Live now, ends in' : 'Next stage starts in'}</small><b id="clChNext">{now == null ? '—' : next ? next.name : 'Complete'}</b></span>
            <span className="cl-live" id="clChLive" hidden={!live}>{LIVE_DOT}Live</span>
          </div>
          <div className="cl-clock" id="clChClock" role="timer" aria-label="Time to the next stage">
            <span><b data-u="d">{clock[0]}</b>Days</span><span><b data-u="h">{clock[1]}</b>Hrs</span><span><b data-u="m">{clock[2]}</b>Min</span><span><b data-u="s">{clock[3]}</b>Sec</span>
          </div>
          <dl className="cl-facts" id="clChFacts">
            {e?.start && finalsFacts(e).map(([k, v], i) => <div key={k} className={i === 0 ? 'is-prize' : undefined}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </div>
        <div className="cl-box">
          <p className="cl-label">2026 stages <span>Pacific time</span></p>
          <ol className="cl-stages" id="clStages">
            {now != null && stages.map(s => {
              const a = new Date(s.start), z = new Date(s.end);
              let state = now > +z ? 'done' : now >= +a ? 'live' : 'ahead';
              if (state === 'ahead' && !marked) state = 'next';
              if (state !== 'done') marked = true;
              const day: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric', timeZone: PT };
              const month = (x: Date) => x.toLocaleDateString('en-US', { month: 'short', timeZone: PT });
              const when = a.toLocaleDateString('en-US', day) + ' – ' + (month(a) === month(z) ? z.toLocaleDateString('en-US', { day: 'numeric', timeZone: PT }) : z.toLocaleDateString('en-US', day));
              return <li key={s.name} className={'is-' + state}>{LIVE_DOT}<span>{s.name}</span><small>{when}</small></li>;
            })}
          </ol>
        </div>
      </div>
    </Sec>
  );
}

/* ---- Official videos ---- */

const ago = (iso: string) => {
  const d = Math.floor((Date.now() - +new Date(iso)) / DAY);
  return d <= 0 ? 'Today' : d === 1 ? 'Yesterday' : d < 30 ? d + ' days ago' : new Date(iso).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
};
const ytUrl = (v: { id: string; short?: boolean }) => `https://www.youtube.com/${v.short ? 'shorts/' : 'watch?v='}${encodeURIComponent(v.id)}`;

export function Videos({ feed }: { feed: Feed | null | undefined }) {
  const [lowRes, setLowRes] = useState(false);
  const vids = (feed?.videos || []).slice(0, 12);
  const lead = vids.find(v => !v.short) || vids[0];
  const rest = vids.filter(v => v !== lead).slice(0, 6);
  const when = lead ? ago(lead.published) : '';
  return (
    <Sec id="videos" cls="cl-sec--last" titleId="clVidTitle" title="Official videos" hidden={!lead}
      say="The newest trailers and shorts from the official channel. Watch the season trailer before you spend a single CP."
      keys={<Key href="https://www.youtube.com/@CallofDutyMobile" out>Channel</Key>}>
      <div className="cl-vids">
        <a className="cl-vid-lead" id="clVidLead" target="_blank" rel="noopener" href={lead ? ytUrl(lead) : undefined}>
          {lead && <>
            <span className="cl-vid-thumb">
              <img src={`https://i.ytimg.com/vi/${lead.id}/${lowRes ? 'hqdefault' : 'maxresdefault'}.jpg`} alt="" loading="lazy" decoding="async" onError={() => setLowRes(true)} />
              <span className="cl-play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l10.5-6.5z" /></svg></span>
              <span className="cl-vid-badge">{when === 'Today' || when === 'Yesterday' ? 'New' : 'Latest'}</span>
            </span>
            <span className="cl-vid-body"><b>{lead.title}</b><small>{when}</small></span>
          </>}
        </a>
        <div className="cl-vid-list" id="clVidList">
          {rest.map((v, i) => (
            <a key={v.id + i} className="cl-vid" href={ytUrl(v)} target="_blank" rel="noopener">
              <span className="cl-vid-thumb"><img src={`https://i.ytimg.com/vi/${v.id}/mqdefault.jpg`} alt="" loading="lazy" decoding="async" />{v.short && <span className="cl-vid-badge">Short</span>}</span>
              <span className="cl-vid-body"><b>{v.title}</b><small>{ago(v.published)}</small></span>
            </a>
          ))}
        </div>
      </div>
    </Sec>
  );
}
