// /genshin-impact/timers: Original Resin, your own timers, and when your server resets.
// 1. ORIGINAL RESIN: an orb that fills. You type what the game shows (and, for the exact second, its "Fully
//    replenished in" time); the page works the rest out from the clock.
// 2. TIMERS: one tap when you start something in the game (Parametric Transformer, expeditions, respawns), and the
//    Serenitea Pot's Jar of Riches. Each can go in your calendar (.ics with an alarm: works with the tab closed) or
//    ping you here (asked on click only; only while this tab is open).
// 3. RESETS for the picked server, and what resin buys.
// Everything is saved in this browser only (localStorage). Game numbers: the Genshin Impact Wiki's Original
// Resin, Condensed / Fragile / Transient Resin, Parametric Transformer, Realm Currency, Expedition and Reset pages.
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { SERVERS, pad, short, useNow, useServer } from './core';
import { Head, More, useSrv } from './parts';
import { GiMain } from './skeleton';
import './timers.css';

const TICK = 8 * 60; // seconds per Original Resin
const CAP = 200; // regeneration stops here (refills can go past it, up to 2,000)
const HARD = 2000;
const read = <T,>(k: string, d: T): T => {
  try {
    const v = JSON.parse(localStorage.getItem(k)!);
    return v == null ? d : v;
  } catch {
    return d;
  }
};
const write = (k: string, v: unknown) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch { /* private mode */ }
};
const now = () => Date.now() / 1000;
const clock = (t: number) => {
  const d = new Date(t * 1000);
  const day = new Date().toDateString() === d.toDateString() ? 'Today' : new Date(Date.now() + 864e5).toDateString() === d.toDateString() ? 'Tomorrow' : d.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' });
  return day + ', ' + d.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' }).replace(/ /g, '\u00a0');
};
const hms = (s: number) => {
  s = Math.max(0, Math.ceil(s));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  return (h ? h + 'h ' : '') + pad(m) + 'm ' + pad(s % 60) + 's';
};
const CAL = <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15.5" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4" /></svg>;

// ---- 1. ORIGINAL RESIN: saved as {r, at}: r resin at time `at`, the moment the current 8-minute tick started.
// Below the cap, resin(t) = r + floor((t - at) / 480), up to 200. At or over it, nothing changes.
interface Resin { r: number; at: number }
const resinAt = (rs: Resin, t: number) => (rs.r >= CAP ? rs.r : Math.min(CAP, rs.r + Math.floor(Math.max(0, t - rs.at) / TICK)));
const fullAt = (rs: Resin) => (rs.r >= CAP ? null : rs.at + (CAP - rs.r) * TICK);

// ---- 2. TIMERS ----
const PRESETS = [
  { k: 'transformer', n: 'Parametric Transformer', d: 6 * 86400 + 22 * 3600, len: '6d 22h', icon: 'transformer', note: 'Ready to use again' },
  { k: 'exp4', n: 'Expedition, 4 hours', d: 4 * 3600, len: '4h', icon: 'expedition', note: 'Back from the expedition' },
  { k: 'exp8', n: 'Expedition, 8 hours', d: 8 * 3600, len: '8h', icon: 'expedition', note: 'Back from the expedition' },
  { k: 'exp12', n: 'Expedition, 12 hours', d: 12 * 3600, len: '12h', icon: 'expedition', note: 'Back from the expedition' },
  { k: 'exp20', n: 'Expedition, 20 hours', d: 20 * 3600, len: '20h', icon: 'expedition', note: 'Back from the expedition' },
  { k: 'spec', n: 'Local specialties', d: 48 * 3600, len: '2 days', icon: 'specialty', note: 'Grown back' },
  { k: 'ore', n: 'White Iron, Electro Crystal, Starsilver', d: 48 * 3600, len: '2 days', icon: 'ore', note: 'Ready to mine again' },
  { k: 'crystal', n: 'Crystal Chunks, Amethyst', d: 72 * 3600, len: '3 days', icon: 'ore', note: 'Ready to mine again' },
  { k: 'wild', n: 'Wildlife, crystalflies, common enemies', d: 12 * 3600, len: '12h', icon: 'wild', note: 'Back again' },
];
const presetOf = (k: string) => PRESETS.find(p => p.k === k)!;
interface Timer { id: string; k: string; end: number; ping: boolean }
const ICON: Record<string, string> = {
  transformer: '<path d="M12 3l7 4v10l-7 4-7-4V7z"/><path d="M12 8v8M8 10l4 2 4-2"/>',
  expedition: '<path d="M4 20l5-14 3 7 2-4 6 11z"/>',
  specialty: '<path d="M12 21c-4-3-7-6-7-10a7 7 0 0 1 14 0c0 4-3 7-7 10z"/><circle cx="12" cy="10" r="2.5"/>',
  ore: '<path d="M6 4h8l5 6-7 10L5 10z"/><path d="M5 10h14M10 4l2 6 2-6"/>',
  wild: '<path d="M12 4l2 4 4 .5-3 3 .8 4.5L12 14l-3.8 2 .8-4.5-3-3 4-.5z"/>',
};
const Ico = ({ k }: { k: string }) => <svg viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICON[k] }} />;

/** Notifications: permission is asked only on this click; they fire while this tab is open. */
async function allowPings() {
  if (!('Notification' in window)) {
    alert('This browser can’t show notifications. Use Add to calendar instead.');
    return false;
  }
  if (Notification.permission === 'granted') return true;
  if (Notification.permission === 'denied') {
    alert('Notifications are blocked for this site. Allow them in your browser settings, or use Add to calendar.');
    return false;
  }
  return (await Notification.requestPermission()) === 'granted';
}
function ping(title: string, body: string) {
  try {
    new Notification(title, { body, icon: '/images/genshin/nav/timers.webp' });
  } catch { /* no notifications here */ }
}
/** ADD TO CALENDAR: one event at the end time with an alarm (RFC 5545, CRLF lines). */
function ics(title: string, desc: string, end: number, file: string) {
  const e = (s: string) => String(s).replace(/[\\,;]/g, x => '\\' + x);
  const z = (t: number) => new Date(t * 1000).toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const body = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Parchrome//Genshin Impact timers//EN', 'BEGIN:VEVENT',
    `UID:gi-timer-${Math.round(end)}-${file}@parchrome`, `DTSTAMP:${z(now())}`, `DTSTART:${z(end)}`, `DTEND:${z(end + 900)}`,
    `SUMMARY:${e(title)}`, `DESCRIPTION:${e(desc + ' Set on parcore.com/genshin-impact/timers')}`,
    'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${e(title)}`, 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR', '',
  ].join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([body], { type: 'text/calendar' }));
  a.download = file + '.ics';
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

// ---- JAR OF RICHES: realm currency (rate by Adeptal Energy, cap by Trust Rank) ----
const RATE: [string, number, number][] = [
  ['Bare-Bones', 0, 4], ['Humble Abode', 2000, 8], ['Cozy', 3000, 12], ['Queen-Size', 4500, 16], ['Elegant', 6000, 20],
  ['Exquisite', 8000, 22], ['Extraordinary', 10000, 24], ['Stately', 12000, 26], ['Luxury', 15000, 28], ['Fit for a King', 20000, 30],
];
const JCAP = [300, 600, 900, 1200, 1400, 1600, 1800, 2000, 2200, 2400];
interface Jar { lv: number; rank: number; c: number; at: number }
const jarNow = (jar: Jar, t: number) => (jar.at ? Math.min(JCAP[jar.rank - 1], jar.c + (Math.max(0, t - jar.at) / 3600) * RATE[jar.lv][2]) : null);

// ---- 3. RESETS (server time: 04:00 every day, Monday for weekly, the 16th / 1st for the Abyss / Theater / shop) ----
function nextResets(server: keyof typeof SERVERS): Record<string, number> {
  const off = SERVERS[server] * 3600;
  const s = new Date(Date.now() + off * 1000); // UTC fields = server clock
  const at = (y: number, m: number, d: number) => Date.UTC(y, m, d, 4) / 1000 - off;
  const t = now();
  let day = at(s.getUTCFullYear(), s.getUTCMonth(), s.getUTCDate());
  if (day <= t) day += 86400;
  let week = at(s.getUTCFullYear(), s.getUTCMonth(), s.getUTCDate() + ((8 - s.getUTCDay()) % 7));
  if (week <= t) week += 7 * 86400;
  const monthly = (dom: number) => {
    let x = at(s.getUTCFullYear(), s.getUTCMonth(), dom);
    if (x <= t) x = at(s.getUTCFullYear(), s.getUTCMonth() + 1, dom);
    return x;
  };
  return { day, week, abyss: monthly(16), first: monthly(1) };
}

const GO = <path d="M5 12h14M13 6l6 6-6 6" />;
const PRIMO = <img src="/images/genshin/primogem.webp" alt="" loading="lazy" decoding="async" />;
/** The line under a form: what just happened, with a way back. */
interface Said { at: 'resin' | 'timers'; text: string; undo?: () => void }

export function Timers() {
  const [ready, setReady] = useState(false); // saved values are read after the first paint (the page is prerendered)
  const [rs, setRs] = useState<Resin>({ r: 100, at: 0 });
  const [timers, setTimers] = useState<Timer[]>([]);
  const [jar, setJar] = useState<Jar>({ lv: 9, rank: 10, c: 0, at: 0 });
  const [said, setSaid] = useState<Said | null>(null);
  const saidT = useRef(0);
  const rsIn = useRef<HTMLInputElement>(null);
  const t = useNow();
  const server = useServer();
  const srv = useSrv();
  useEffect(() => {
    setRs(read('gi-resin', { r: 100, at: now() }));
    setTimers(read<Timer[]>('gi-timers', []).filter(x => x && PRESETS.some(p => p.k === x.k) && x.end > 0));
    setJar(read('gi-jar', { lv: 9, rank: 10, c: 0, at: 0 }));
    setReady(true);
  }, []);
  const saveRs = (v: Resin) => { setRs(v); write('gi-resin', v); };
  const saveTimers = (v: Timer[]) => { setTimers(v); write('gi-timers', v); };
  const saveJar = (v: Jar) => { setJar(v); write('gi-jar', v); };
  const say = (at: Said['at'], text: string, undo?: () => void) => {
    setSaid({ at, text, undo });
    clearTimeout(saidT.current);
    saidT.current = window.setTimeout(() => setSaid(null), 9000);
  };
  const line = (at: Said['at'], idle: ReactNode = null) => {
    const it = said?.at === at ? said : null;
    return it || idle ? (
      <p className={'tz-say' + (it ? ' is-new' : '')} role="status">
        {it ? <>{it.text}{it.undo ? <> <button type="button" onClick={() => { it.undo!(); setSaid(null); }}>Undo</button></> : null}</> : idle}
      </p>
    ) : null;
  };
  const cur = resinAt(rs, t);
  // The box shows the resin now, unless you're typing in it.
  useEffect(() => {
    if (ready && rsIn.current && document.activeElement !== rsIn.current) rsIn.current.value = String(cur);
  }, [ready, cur]);
  // A timer that just ended pings, if asked.
  useEffect(() => {
    if (!ready || !timers.some(x => x.ping && x.end - t <= 0)) return;
    timers.filter(x => x.ping && x.end - t <= 0).forEach(x => ping(presetOf(x.k).n, presetOf(x.k).note + '.'));
    saveTimers(timers.map(x => (x.ping && x.end - t <= 0 ? { ...x, ping: false } : x)));
  }, [t]); // eslint-disable-line react-hooks/exhaustive-deps

  function setResin(r: number, nextIn: number | null) {
    r = Math.max(0, Math.min(HARD, Math.round(r)));
    const n = now();
    // nextIn = seconds until the next point (from the game's timer); without it, assume the tick just began.
    saveRs({ r, at: r >= CAP ? n : n - (TICK - (nextIn == null ? TICK : Math.min(TICK, Math.max(1, nextIn)))) });
  }
  // Spending keeps the 8-minute phase if it was regenerating; from a full bar the timer starts now. A refill that ends
  // at the cap or over it stops the clock; under it, the tick keeps going.
  function change(by: number) {
    const n = now();
    const c = resinAt(rs, n);
    const r = c + by;
    if (r < 0) return say('resin', `You have ${c}, so you can't spend ${-by}.`);
    if (r > HARD) return say('resin', `Refills stop at ${HARD.toLocaleString('en-US')}.`);
    saveRs({ r, at: c >= CAP || r >= CAP ? n : rs.at + Math.floor((n - rs.at) / TICK) * TICK });
    say('resin', by < 0 ? `${-by} spent, ${r} left.` : `${by} added, you have ${r}.`, () => saveRs(rs));
  }
  const onResin = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = e.currentTarget;
    const r = parseInt(rsIn.current!.value, 10);
    if (!(r >= 0)) return say('resin', 'Type how much Original Resin the game shows.');
    // "Fully replenished in" as h:mm:ss, hh:mm or minutes.
    const fullIn = f.querySelector<HTMLInputElement>('#tzFull')!;
    const raw = fullIn.value.trim();
    let nextIn: number | null = null;
    if (raw && r < CAP) {
      const p = raw.split(':').map(Number);
      const secs = p.length === 3 ? p[0] * 3600 + p[1] * 60 + p[2] : p.length === 2 ? p[0] * 3600 + p[1] * 60 : p[0] * 60;
      if (!(secs > 0)) return say('resin', 'Type the time like 18:40:12.');
      nextIn = secs - (CAP - r - 1) * TICK;
      if (nextIn <= 0 || nextIn > TICK + 1) return say('resin', `That time doesn't match ${r} resin. Check both numbers.`);
    }
    setResin(r, nextIn);
    fullIn.value = '';
    say('resin', nextIn != null || r >= CAP ? 'Saved, exact to the second.' : 'Saved. It can be up to 8 minutes off without the full-in time.', () => saveRs(rs));
  };
  const addTimer = (k: string, left?: number) => {
    const id = Math.random().toString(36).slice(2, 8);
    saveTimers([{ id, k, end: now() + (left || presetOf(k).d), ping: false }, ...timers]);
    say('timers', `Started: ${presetOf(k).n}.`, () => saveTimers(timers));
  };
  const onLeft = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = e.currentTarget;
    const [d, h] = [...f.querySelectorAll('input')].map(x => +x.value || 0);
    if (!(d * 86400 + h * 3600 > 0)) return say('timers', 'Type the days or hours the game shows.');
    addTimer('transformer', d * 86400 + h * 3600);
    f.reset();
    f.closest('details')!.open = false;
  };
  const act = async (x: Timer, what: 'del' | 'again' | 'ics' | 'ping') => {
    const p = presetOf(x.k);
    if (what === 'ics') return ics(p.n + ' (Genshin Impact)', p.note + '.', x.end, 'genshin-' + x.k);
    if (what === 'del') {
      saveTimers(timers.filter(y => y !== x));
      return say('timers', `Removed: ${p.n}.`, () => saveTimers(timers));
    }
    if (what === 'again') return saveTimers(timers.map(y => (y === x ? { ...y, end: now() + p.d } : y)));
    if (!x.ping && !(await allowPings())) return;
    saveTimers(timers.map(y => (y === x ? { ...y, ping: !y.ping } : y)));
  };
  const onJar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const inp = e.currentTarget.querySelector('input')!;
    saveJar({ ...jar, c: Math.max(0, Math.min(JCAP[jar.rank - 1], parseInt(inp.value, 10) || 0)), at: now() });
    inp.value = '';
  };
  // A new level or rank keeps what the Jar holds by now.
  const jarSet = (v: Partial<Jar>) => {
    const c = jarNow(jar, now());
    const n = { ...jar, ...v };
    saveJar(c != null ? { ...n, c: Math.min(c, JCAP[n.rank - 1]), at: now() } : n);
  };
  const full = fullAt(rs);
  const jcap = JCAP[jar.rank - 1];
  const rate = RATE[jar.lv][2];
  const jc = ready ? jarNow(jar, t) : null;
  const jfull = jar.at + ((jcap - jar.c) / rate) * 3600;
  const resets = nextResets(server);
  const reset = (k: string, name: string, rule: string, what: string[]) => (
    <li className="tz-reset" data-reset={k}>
      <h3>{name}<small>{rule}</small></h3>
      <p>{ready ? short(resets[k] - t) : '1d 2h'}<small>{ready ? clock(resets[k]) : 'Today, 04:00 AM'}</small></p>
      <ul>{what.map(w => <li key={w}>{w}</li>)}</ul>
    </li>
  );
  const start = (k: string) => {
    const p = presetOf(k);
    return <button type="button" className="gi-key" aria-label={`Start ${p.n}`} onClick={() => addTimer(k)}>{p.icon === 'expedition' ? p.len : 'Start'}</button>;
  };
  // Capped: how long ago, and what that cost (only known when it hit the cap on its own).
  const over = ready && rs.r < CAP && cur >= CAP ? t - full! : 0;
  const cost = (name: string, note: string, n: number, most = Infinity) => (
    <tr><th scope="row">{name}<small>{note}</small></th><td>{n}</td><td>{ready ? Math.min(most, Math.floor(cur / n)) : 0}</td></tr>
  );
  return (
    <div className="coc-content">
      <GiMain className="gi gi--klee tz">
        <div className="gi-frame">
          <Head title="Resin &amp; timers" art="/images/genshin/art/klee-campfire.webp">When your resin is full, your timers are done and your server resets.</Head>
          <div className="gi-klee">
            <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" decoding="async" />
            <p><b>Klee</b><span>One resin every 8 minutes. Klee can’t wait that long, so this page waits for her!</span></p>
          </div>

          <section className="gi-sec" id="resin" aria-labelledby="tzResinT">
            <header className="gi-sec-head"><div><h2 className="gi-title" id="tzResinT">Original <em>Resin.</em></h2></div></header>
            <div className="gi-sheet">
              <div className="tz-resin">
                <div className="tz-look">
                  <div className={'tz-orb' + (ready && cur >= CAP ? ' is-full' : '')} style={{ '--lv': ready ? String(Math.min(1, cur / CAP)) : '0.5' } as React.CSSProperties}>
                    <div className="tz-sea" aria-hidden="true"><i /></div>
                    <img src="/images/genshin/nav/timers.webp" alt="" width="40" height="40" />
                    <b className={cur > 999 ? 'is-long' : undefined}>{ready ? cur : 100}</b>
                    <span>of {CAP}</span>
                  </div>
                  {!ready ? <><h3>Full in 13h 19m</h3><p>Today, 02:56 PM. Next one in 07m 59s.</p></>
                    : cur < CAP ? <><h3>Full in {short(full! - t)}</h3><p>{clock(full!)}. Next one in {hms(TICK - (Math.max(0, t - rs.at) % TICK))}.</p></>
                    : <><h3>Full</h3><p>{over > 60 ? `Since ${clock(full!)}. About ${Math.floor(over / TICK)} resin wasted so far.` : cur > CAP ? `It fills again once you're under ${CAP}.` : 'Spend some so it keeps filling.'}</p></>}
                </div>
                <div className="tz-do">
                  <form className="tz-form" autoComplete="off" onSubmit={onResin}>
                    <label className="tz-field">Resin now<input ref={rsIn} className="tz-in" type="number" inputMode="numeric" min="0" max={HARD} step="1" /></label>
                    <label className="tz-field"><span>Full in <small>(optional)</small></span><input id="tzFull" className="tz-in" type="text" placeholder="18:40:12" /></label>
                    <button type="submit" className="gi-key gi-key--red">Save</button>
                    {line('resin', 'Open the map in the game and tap the resin at the top: it shows both. The full-in time makes this exact to the second.')}
                  </form>
                  <div className="tz-spent">
                    <h3>I just used</h3>
                    <div className="tz-keys">
                      {([[-20, 'Domain or ley line'], [-40, 'Normal boss'], [-30, 'Weekly boss'], [-60, 'Condensed, or 4th weekly'], [60, 'Fragile or Transient']] as const).map(([n, what]) => (
                        <button key={n} type="button" className="gi-key" onClick={() => change(n)}><b>{n < 0 ? '−' + -n : '+' + n}</b><small>{what}</small></button>
                      ))}
                    </div>
                  </div>
                  <div className="tz-when">
                    <h3>When it reaches</h3>
                    <ol>
                      {[40, 60, 120, 160, 200].map(n => {
                        const there = ready && cur >= n;
                        const at = rs.at + (n - rs.r) * TICK;
                        return (
                          <li key={n} className={there ? 'is-there' : undefined}>
                            <b>{n}</b><span>{there ? 'Ready now' : ready ? short(at - t) : '2h 39m'}</span><small>{there ? '' : ready ? clock(at) : 'Today, 04:16 AM'}</small>
                            {there ? null : <button type="button" className="tz-ico" title="Add to calendar" aria-label={`Add ${n} resin to your calendar`}
                              onClick={() => ics(`${n} Original Resin (Genshin Impact)`, `Your resin reaches ${n}${n >= CAP ? ': full, spend it before it caps' : ''}.`, at, 'genshin-resin-' + n)}>{CAL}</button>}
                          </li>
                        );
                      })}
                    </ol>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="gi-sec" id="timers" aria-labelledby="tzTimersT">
            <header className="gi-sec-head"><div><h2 className="gi-title" id="tzTimersT">Your <em>timers.</em></h2></div></header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p><b>Klee</b><span>Sent someone out? Tap Start, and Klee counts for you!</span></p>
            </div>
            <div className="gi-sheet">
              <div className="tz-timers">
                <div className="tz-start">
                  <h3>Start a timer</h3>
                  <div className="tz-pre">
                    <Ico k="transformer" /><b>Parametric Transformer<small>6 days 22 hours</small></b>{start('transformer')}
                    <details className="tz-cool">
                      <summary>Already cooling down?</summary>
                      <form autoComplete="off" onSubmit={onLeft}>
                        <label className="tz-field">Days left<input className="tz-in" type="number" inputMode="numeric" min="0" max="6" placeholder="3" /></label>
                        <label className="tz-field">Hours left<input className="tz-in" type="number" inputMode="numeric" min="0" max="23" placeholder="14" /></label>
                        <button type="submit" className="gi-key">Start</button>
                      </form>
                    </details>
                  </div>
                  <div className="tz-pre"><Ico k="expedition" /><b>Expedition</b><div className="tz-exp">{['exp4', 'exp8', 'exp12', 'exp20'].map(k => <span key={k} style={{ display: 'contents' }}>{start(k)}</span>)}</div></div>
                  {['spec', 'ore', 'crystal', 'wild'].map(k => { const p = presetOf(k); return <div key={k} className="tz-pre"><Ico k={p.icon} /><b>{p.n}<small>{p.len === '12h' ? '12 hours' : p.len}</small></b>{start(k)}</div>; })}
                </div>
                <div className={'tz-run' + (timers.length ? ' is-on' : '')}>
                  <h3>Running{timers.length ? ` (${timers.filter(x => x.end > t).length})` : ''}</h3>
                  {timers.length ? <ul>{[...timers].sort((a, b) => a.end - b.end).map(x => {
                    const p = presetOf(x.k);
                    const left = x.end - t;
                    const done = left <= 0;
                    return (
                      <li key={x.id} className={'tz-go' + (done ? ' is-done' : '')}>
                        <Ico k={p.icon} />
                        <div>
                          <b>{p.n}</b>
                          <p>{done ? <><strong>{p.note}</strong>, since {clock(x.end)}</> : <><strong>{short(left)}</strong> left, {clock(x.end)}</>}</p>
                          {done ? null : <span className="tz-bar"><i style={{ width: Math.min(100, Math.max(0, (1 - left / p.d) * 100)) + '%' }} /></span>}
                        </div>
                        <div className="tz-acts">
                          {done ? <button type="button" className="gi-key" aria-label={`Start ${p.n} again`} onClick={() => act(x, 'again')}>Start again</button> : <>
                            <button type="button" className="tz-ico" title="Add to calendar" aria-label={`Add ${p.n} to your calendar`} onClick={() => act(x, 'ics')}>{CAL}</button>
                            <button type="button" className="tz-ico" title="Notify me in this tab" aria-pressed={!!x.ping} aria-label={`Notify me when ${p.n} is done`} onClick={() => act(x, 'ping')}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15zM10 21h4" /></svg></button></>}
                          <button type="button" className="tz-ico" title="Remove" aria-label={`Remove ${p.n}`} onClick={() => act(x, 'del')}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17" /></svg></button>
                        </div>
                      </li>
                    );
                  })}</ul> : <div className="tz-idle"><img src="/images/genshin/sticker/paimon-sleep.webp" alt="" loading="lazy" decoding="async" /><p>Nothing is running. It keeps counting with this page closed.</p></div>}
                  {line('timers')}
                </div>
              </div>
              <div className="tz-jar" id="jar">
                <div className="tz-pot">
                  <h3>Jar of Riches<small>{rate} Realm Currency an hour. Empty to full in {short((jcap / rate) * 3600)}.</small></h3>
                  <label className="tz-field">Adeptal Energy
                    <select className="gi-sel" value={jar.lv} onChange={e => jarSet({ lv: +e.target.value })}>
                      {RATE.map(([n, en], i) => <option key={i} value={i}>{en.toLocaleString('en-US')}+ ({n})</option>)}
                    </select>
                  </label>
                  <label className="tz-field">Trust Rank
                    <select className="gi-sel" value={jar.rank} onChange={e => jarSet({ rank: +e.target.value })}>
                      {JCAP.map((c, i) => <option key={i} value={i + 1}>{i + 1}, holds {c.toLocaleString('en-US')}</option>)}
                    </select>
                  </label>
                </div>
                <div className="tz-has">
                  <div className="tz-now" aria-live="off">
                    {jc == null ? <span>Tap “I just collected” when you empty it, or type what it holds.</span> : <>
                      <span><b>{Math.floor(jc).toLocaleString('en-US')} of {jcap.toLocaleString('en-US')}</b>{jc >= jcap ? `Full since ${clock(jfull)}. Collect it so it fills again.` : `Full in ${short(jfull - t)}, ${clock(jfull)}`}</span>
                      {jc >= jcap ? null : <button type="button" className="tz-ico" title="Add to calendar" aria-label="Add the full Jar to your calendar"
                        onClick={() => ics('Jar of Riches full (Genshin Impact)', `Your realm currency reached ${jcap}. Collect it from Tubby.`, jfull, 'genshin-jar-of-riches')}>{CAL}</button>}
                      <span className="tz-bar"><i style={{ width: (jc / jcap) * 100 + '%' }} /></span></>}
                  </div>
                  <form autoComplete="off" onSubmit={onJar}>
                    <button type="button" className="gi-key" onClick={() => saveJar({ ...jar, c: 0, at: now() })}>I just collected</button>
                    <label className="tz-field"><span className="gi-vh">In the Jar now</span><input className="tz-in" type="number" inputMode="numeric" min="0" max="2400" placeholder="or type it" /></label>
                    <button type="submit" className="gi-key">Save</button>
                  </form>
                </div>
              </div>
            </div>
          </section>

          <section className="gi-sec" id="resets" aria-labelledby="tzResetsT">
            <header className="gi-sec-head">
              <div><h2 className="gi-title" id="tzResetsT">Server <em>resets.</em></h2></div>
              <div className="gi-tray gi-tray--sm" role="tablist" aria-label="Server">
                <button {...srv('asia')} role="tab">Asia</button>
                <button {...srv('america')} role="tab">America</button>
                <button {...srv('europe')} role="tab">Europe</button>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p><b>Klee</b><span>04:00 on your server, shown here on your own clock!</span></p>
            </div>
            <div className="gi-sheet">
              <ul>
                {reset('day', 'Daily', 'Every day', ['Daily Commissions', 'Welkin Moon Primogems', 'Which domain drops are open', 'Ley Line Outcrops move', 'Daily Battle Pass missions', 'Elite enemies are back'])}
                {reset('week', 'Weekly', 'Every Monday', ['Weekly bosses, 3 of them at half price', 'Weekly Battle Pass missions', 'Reputation bounties and requests', 'Shops that sell artifacts'])}
                {reset('first', 'Theater and shop', 'The 1st of the month', ['Imaginarium Theater season', "Paimon's Bargains (Starglitter and Stardust)"])}
                {reset('abyss', 'Spiral Abyss', 'The 16th of the month', ['Floors 9 to 12 and their Primogems', 'New enemies and Ley Line Disorder'])}
              </ul>
              <p className="tz-odd">Not at 04:00: Iron Chunks and common ingredients come back at 00:00 server time, and Mining Outcrops move at 06:00.</p>
            </div>
          </section>

          <section className="gi-sec" id="spend" aria-labelledby="tzSpendT">
            <header className="gi-sec-head"><div><h2 className="gi-title" id="tzSpendT">What resin <em>buys.</em></h2></div></header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p><b>Klee</b><span>You get 180 resin a day. Klee would spend it all on things that explode.</span></p>
            </div>
            <div className="gi-sheet">
              <div className="tz-buys">
                <table>
                  <thead><tr><th scope="col">Run</th><th scope="col">Resin</th><th scope="col">You can do</th></tr></thead>
                  <tbody>
                    {cost('Domain or ley line', '40 for double rewards', 20)}
                    {cost('Weekly boss', '60 after the third in a week', 30, 3)}
                    {cost('Normal boss', "Condensed Resin doesn't work here", 40)}
                    {cost('Craft a Condensed Resin', 'Triple rewards in one go, hold up to 5', 60, 5)}
                  </tbody>
                </table>
                <div className="tz-refill">
                  <h3>Refill with Primogems</h3>
                  <p>60 resin each time, up to 6 times a day.</p>
                  <ol>{[50, 100, 100, 150, 200, 200].map((n, i) => <li key={i}><span>{['1st', '2nd', '3rd', '4th', '5th', '6th'][i]}</span><i style={{ width: n / 2 + '%' }} /><b>{PRIMO}{n}</b></li>)}</ol>
                  <p>All six cost 800 Primogems for 360 resin.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="gi-sec" id="faq" aria-labelledby="tzQaT">
            <header className="gi-sec-head"><div><h2 className="gi-title" id="tzQaT">Ask <em>Klee.</em></h2></div></header>
            <div className="gi-qa-list">
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/timers.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Do I have to keep this tab open?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>No. Everything is saved on this device and keeps counting while the page is closed; nothing is sent anywhere. The bell only rings while this tab is open, so use the calendar key for anything you can’t miss.</p>
                </div>
              </details>
            </div>
          </section>
          <More here="/genshin-impact/timers">
            <a className="gi-box gi-card" href="/genshin-impact/farm">
              <div><b>Daily domains</b><p>Which domains are open today, and who needs them.</p></div>
              {' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">{GO}</svg>
            </a>
            {' '}
            <a className="gi-box gi-card" href="/genshin-impact/all-events">
              <div><b>All events</b><p>This period's Abyss, Theater and Stygian Onslaught.</p></div>
              {' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">{GO}</svg>
            </a>
          </More>
          <p className="gi-credit">Game assets © HoYoverse. Parchrome is a fan site and isn't affiliated with HoYoverse. Resin, refill, Transformer, Jar of Riches, expedition, respawn and reset numbers: the Genshin Impact Wiki (Fandom, CC BY-SA). Respawn times are measured by players.</p>
        </div>
      </GiMain>
    </div>
  );
}
