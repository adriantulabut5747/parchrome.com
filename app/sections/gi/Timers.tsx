// /genshin-impact/timers (ported from genshin-timers.js). Three parts:
// 1. ORIGINAL RESIN: a drawn orb that fills. You type what the game shows (and, for the exact second, its
//    "Fully replenished in" time); the page works the rest out from the clock.
// 2. TIMERS: one-tap presets (Parametric Transformer, expeditions, respawns) + the Serenitea Pot's Jar of
//    Riches. Each can go in your calendar (.ics with an alarm: works with the tab closed) or ping you here
//    (Notification API, asked on click only; only while this tab is open).
// 3. RESETS: daily / weekly / Abyss / Theater / Paimon's Bargains for the picked server.
// Everything is saved in this browser only (localStorage). Game numbers: the Genshin Impact Wiki's Original
// Resin, Condensed / Fragile / Transient Resin, Parametric Transformer, Realm Currency, Expedition and Reset pages.
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { SERVERS, pad, short, useNow, useServer } from './core';
import { More, useSrv } from './parts';
import { GiMain } from './skeleton';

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
  return day + ', ' + d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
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
const resinAt = (rs: Resin, t: number) => (rs.r >= CAP ? rs.r : Math.min(CAP, rs.r + Math.floor((t - rs.at) / TICK)));
const fullAt = (rs: Resin) => (rs.r >= CAP ? null : rs.at + (CAP - rs.r) * TICK);

// ---- 2. TIMERS ----
const PRESETS = [
  { k: 'transformer', n: 'Parametric Transformer', d: 6 * 86400 + 22 * 3600, icon: 'transformer', note: 'Ready to use again' },
  { k: 'exp20', n: 'Expedition · 20 h', d: 20 * 3600, icon: 'expedition', note: 'Expedition back' },
  { k: 'exp12', n: 'Expedition · 12 h', d: 12 * 3600, icon: 'expedition', note: 'Expedition back' },
  { k: 'exp8', n: 'Expedition · 8 h', d: 8 * 3600, icon: 'expedition', note: 'Expedition back' },
  { k: 'exp4', n: 'Expedition · 4 h', d: 4 * 3600, icon: 'expedition', note: 'Expedition back' },
  { k: 'spec', n: 'Local specialties', d: 48 * 3600, icon: 'specialty', note: 'Respawned' },
  { k: 'ore', n: 'White Iron, Electro Crystal, Starsilver', d: 48 * 3600, icon: 'ore', note: 'Respawned' },
  { k: 'crystal', n: 'Crystal Chunks, Amethyst', d: 72 * 3600, icon: 'ore', note: 'Respawned' },
  { k: 'wild', n: 'Wildlife, crystalflies, common enemies', d: 12 * 3600, icon: 'wild', note: 'Respawned' },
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
const Ico = ({ k, hide = true }: { k: string; hide?: boolean }) => <svg viewBox="0 0 24 24" aria-hidden={hide ? 'true' : undefined} dangerouslySetInnerHTML={{ __html: ICON[k] }} />;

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
const jarNow = (jar: Jar, t: number) => (jar.at ? Math.min(JCAP[jar.rank - 1], jar.c + ((t - jar.at) / 3600) * RATE[jar.lv][2]) : null);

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

export function Timers() {
  const [ready, setReady] = useState(false); // saved values are read after the first paint (the page is prerendered)
  const [rs, setRs] = useState<Resin>({ r: 100, at: 0 });
  const [timers, setTimers] = useState<Timer[]>([]);
  const [jar, setJar] = useState<Jar>({ lv: 9, rank: 10, c: 0, at: 0 });
  const [msg, setMsg] = useState('');
  const msgT = useRef(0);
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
  const say = (m: string) => {
    setMsg(m);
    clearTimeout(msgT.current);
    msgT.current = window.setTimeout(() => setMsg(''), 4000);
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
  // Spending keeps the 8-minute phase if it was regenerating; from a full bar the timer starts now.
  function spend(k: number) {
    const n = now();
    const c = resinAt(rs, n);
    if (c < k) return say(`Not enough resin for that (you have ${c}).`);
    if (c >= CAP) saveRs({ r: c - k, at: n });
    else saveRs({ r: c - k, at: rs.at + Math.floor((n - rs.at) / TICK) * TICK });
  }
  const onResin = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = e.currentTarget;
    const r = parseInt(rsIn.current!.value, 10);
    if (!(r >= 0)) return say('Type how much Original Resin the game shows.');
    // "Fully replenished in" as h:mm:ss, hh:mm or minutes.
    const fullIn = f.querySelector<HTMLInputElement>('#rsFullIn')!;
    const raw = fullIn.value.trim();
    let nextIn: number | null = null;
    if (raw && r < CAP) {
      const p = raw.split(':').map(Number);
      const secs = p.length === 3 ? p[0] * 3600 + p[1] * 60 + p[2] : p.length === 2 ? p[0] * 3600 + p[1] * 60 : p[0] * 60;
      if (!(secs > 0)) return say('Type the full-in time like 18:40:12.');
      nextIn = secs - (CAP - r - 1) * TICK;
      if (nextIn <= 0 || nextIn > TICK + 1) return say(`That full-in time doesn't match ${r} resin. Check both numbers.`);
    }
    setResin(r, nextIn);
    fullIn.value = '';
    say(nextIn != null ? 'Saved, to the second.' : 'Saved. Add the full-in time for exact seconds.');
  };
  const refill = () => {
    const c = resinAt(rs, now());
    if (c + 60 > HARD) return say(`Refills stop at ${HARD}.`);
    // A refill over the cap stops regeneration; under it, the tick keeps going.
    if (c + 60 >= CAP) saveRs({ r: c + 60, at: now() });
    else spend(-60);
  };
  const addTimer = (k: string, left?: number) => {
    const id = Math.random().toString(36).slice(2, 8);
    saveTimers([{ id, k, end: now() + (left || presetOf(k).d), ping: false }, ...timers]);
  };
  const onLeft = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = e.currentTarget;
    const dIn = f.querySelector<HTMLInputElement>('#tmLeftD')!, hIn = f.querySelector<HTMLInputElement>('#tmLeftH')!;
    const d = +dIn.value || 0, h = +hIn.value || 0;
    if (!(d * 86400 + h * 3600 > 0) || d > 7) return;
    addTimer('transformer', d * 86400 + h * 3600);
    dIn.value = hIn.value = '';
  };
  const act = async (x: Timer, what: 'del' | 'again' | 'ics' | 'ping') => {
    const p = presetOf(x.k);
    if (what === 'ics') return ics(p.n + ' (Genshin Impact)', p.note + '.', x.end, 'genshin-' + x.k);
    if (what === 'del') return saveTimers(timers.filter(y => y !== x));
    if (what === 'again') return saveTimers(timers.map(y => (y === x ? { ...y, end: now() + p.d } : y)));
    if (!x.ping && !(await allowPings())) return;
    saveTimers(timers.map(y => (y === x ? { ...y, ping: !y.ping } : y)));
  };
  const onJar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const inp = e.currentTarget.querySelector<HTMLInputElement>('#jrIn')!;
    saveJar({ ...jar, c: Math.max(0, Math.min(JCAP[jar.rank - 1], parseInt(inp.value, 10) || 0)), at: now() });
    inp.value = '';
  };
  const jarLv = (lv: number) => {
    const c = jarNow(jar, now());
    saveJar({ ...jar, lv, ...(c != null ? { c, at: now() } : {}) });
  };
  const jarRank = (rank: number) => {
    const c = jarNow(jar, now());
    saveJar({ ...jar, rank, ...(c != null ? { c: Math.min(c, JCAP[rank - 1]), at: now() } : {}) });
  };
  const f = fullAt(rs);
  const jcap = JCAP[jar.rank - 1];
  const rate = RATE[jar.lv][2];
  const jc = jarNow(jar, t);
  const jfull = jar.at + ((jcap - jar.c) / rate) * 3600;
  const resets = nextResets(server);
  const Reset = ({ k }: { k: string }) => <><b className="rz-left">{ready ? short(resets[k] - t) : null}</b><small className="rz-when">{ready ? clock(resets[k]) : null}</small></>;
  return (
    <div className="coc-content">
      <GiMain className="gi gi--klee tm">
        <div className="gi-frame">
          {/* HEADER: the shared .gi-tb on Klee's campfire (a rest while things refill). Icon = Original Resin. */}
          <header className="gi-tb">
            <img className="gi-tb-art" src="/images/genshin/art/klee-campfire.webp" alt="" fetchPriority="high" />
            {' '}
            <div className="gi-tb-body">
              <img className="gi-tb-icon" src="/images/genshin/nav/timers.webp" alt="" width="76" height="76" />
              {' '}
              <div className="gi-tb-copy">
                <h1 className="gi-title">
                  <span className="gi-vh">Genshin Impact </span>
                  Resin{' '}
                  <em>& timers</em>
                </h1>
                <p className="gi-tb-desc">Know when your resin caps, when the Transformer and expeditions are back, and when everything resets on your server.</p>
                <ul className="gi-tb-facts">
                  <li>
                    <b>1</b>
                    resin every 8 min
                  </li>
                  <li>
                    <b>200</b>
                    cap
                  </li>
                  <li>
                    Saved on{' '}
                    <b>this device</b>
                  </li>
                </ul>
              </div>
            </div>
          </header>
          <div className="gi-klee">
            <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" decoding="async" />
            <p>
              <b>Klee</b>
              <span>One resin every 8 minutes. Klee can’t wait that long, so this page waits for her!</span>
            </p>
          </div>
          {/* ORIGINAL RESIN (genshin-timers.js "ORIGINAL RESIN"): the drawn orb | what you type + targets. */}
          <section className="gi-sec tm-first" id="resin" aria-labelledby="rsT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="rsT">
                  Original{' '}
                  <em>Resin.</em>
                </h2>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Type what the game shows once, and Klee watches the orb for you.</span>
              </p>
            </div>
            <div className="rs">
              <div className="gi-box rs-orb-box">
                <div className={'rs-orb' + (ready && cur >= CAP ? ' is-full' : '')} id="rsOrb" style={{ '--lv': ready ? String(Math.min(1, cur / CAP)) : '0.5' } as React.CSSProperties} aria-hidden="true">
                  <i className="rs-liquid" />
                  <i className="rs-shine" />
                </div>
                <p className="rs-count" aria-live="off">
                  <b id="rsNow">
                    {ready ? cur : GK1}
                  </b>
                  <span id="rsCap">/{CAP}</span>
                </p>
                <p className="rs-next" id="rsNext">
                  {!ready ? GK2 : cur >= CAP ? <b>Full</b> : <>Next in <b>{hms(TICK - ((t - rs.at) % TICK))}</b></>}
                </p>
                <p className="rs-full" id="rsFull">
                  {!ready ? GK3 : cur >= CAP ? (() => {
                    // Capped: how long ago, and what that cost (only known when it hit the cap on its own).
                    const since = rs.r < CAP ? t - f! : 0;
                    return since > 60 ? <>Capped <b>{short(since)}</b> ago: about <b>{Math.floor(since / TICK)}</b> resin wasted</> : cur > CAP ? `Over the cap: it won't regenerate until you're under ${CAP}` : 'Full: spend some so it keeps regenerating';
                  })() : <>Full in <b>{short(f! - t)}</b> · {clock(f!)}</>}
                </p>
              </div>
              <div className="rs-side">
                <form className="gi-box rs-form" id="rsForm" autoComplete="off" onSubmit={onResin}>
                  <div className="rs-fields">
                    <label className="rs-field">
                      <span className="gi-label">Resin now</span>
                      <span className="rs-well">
                        <input ref={rsIn} id="rsIn" type="number" inputMode="numeric" min="0" max="2000" step="1" />
                      </span>
                    </label>
                    {' '}
                    <label className="rs-field">
                      <span className="gi-label">
                        Full in{' '}
                        <small>(optional)</small>
                      </span>
                      <span className="rs-well">
                        <input id="rsFullIn" type="text" inputMode="numeric" placeholder="18:40:12" />
                      </span>
                    </label>
                    {' '}
                    <button type="submit" className="gi-key gi-key--red">Save</button>
                  </div>
                  <p className="rs-hint">Both are on the game's map: tap the resin at the top. The full-in time makes it exact to the second.</p>
                  <p className="rs-msg" id="rsMsg" role="status" aria-live="polite">{msg}</p>
                  {' '}
                  <span className="gi-label rs-sub">I just spent</span>
                  {' '}
                  <div className="rs-spend" id="rsSpend">
                    <button type="button" className="gi-key" data-spend="20" onClick={() => spend(20)}>
                      <b>−20</b>
                      <small>Domain, ley line</small>
                    </button>
                    {' '}
                    <button type="button" className="gi-key" data-spend="40" onClick={() => spend(40)}>
                      <b>−40</b>
                      <small>Boss, or double rewards</small>
                    </button>
                    {' '}
                    <button type="button" className="gi-key" data-spend="30" onClick={() => spend(30)}>
                      <b>−30</b>
                      <small>Weekly boss (first 3)</small>
                    </button>
                    {' '}
                    <button type="button" className="gi-key" data-spend="60" onClick={() => spend(60)}>
                      <b>−60</b>
                      <small>Weekly boss, Condensed</small>
                    </button>
                    {' '}
                    <button type="button" className="gi-key" id="rsAdd" onClick={refill}>
                      <b>+60</b>
                      <small>Fragile / Transient Resin</small>
                    </button>
                  </div>
                </form>
                <div className="gi-box rs-targets-box">
                  <span className="gi-label">When it reaches</span>
                  {' '}
                  <ol className="rs-targets" id="rsTargets">
                    {!ready ? GK4 : [40, 60, 120, 160, 200].map(n => {
                      const at = cur >= n ? 0 : rs.at + (n - rs.r) * TICK;
                      return (
                        <li key={n} className={cur >= n ? 'is-there' : ''}><b>{n}</b><span>{cur >= n ? 'Ready now' : short(at - t)}</span><small>{cur >= n ? '' : clock(at)}</small>
                          {cur >= n ? null : <button type="button" className="rs-ics" data-ics-resin={n} title={`Add ${n} resin to your calendar`} aria-label={`Add ${n} resin to your calendar`}
                            onClick={() => ics(`${n} Original Resin (Genshin Impact)`, `Your resin reaches ${n}${n >= CAP ? ': full, spend it before it caps' : ''}.`, rs.at + (n - rs.r) * TICK, 'genshin-resin-' + n)}>{CAL}</button>}
                        </li>
                      );
                    })}
                  </ol>
                </div>
              </div>
            </div>
          </section>
          {/* TIMERS: presets + the running list + the Jar of Riches. */}
          <section className="gi-sec" id="timers" aria-labelledby="tmT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="tmT">
                  Your{' '}
                  <em>timers.</em>
                </h2>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Tap a timer when you start it in the game, and the page tells you when it’s ready.</span>
              </p>
            </div>
            <div className="tm-add" id="tmAdd">
              {!ready ? GK5 : PRESETS.map(p => (
                <button key={p.k} type="button" className="gi-key tm-pre" data-add={p.k} onClick={() => addTimer(p.k)}><Ico k={p.icon} /><span>{p.n}</span><small>{p.d >= 86400 ? short(p.d) : p.d / 3600 + 'h'}</small></button>
              ))}
            </div>
            <form className="tm-left-form" id="tmLeftForm" autoComplete="off" onSubmit={onLeft}>
              <span>Transformer already cooling down? The game shows the time left:</span>
              {' '}
              <label className="rs-well tm-num">
                <span className="gi-vh">Days</span>
                <input id="tmLeftD" type="number" inputMode="numeric" min="0" max="7" placeholder="3" />
                <small>d</small>
              </label>
              {' '}
              <label className="rs-well tm-num">
                <span className="gi-vh">Hours</span>
                <input id="tmLeftH" type="number" inputMode="numeric" min="0" max="23" placeholder="14" />
                <small>h</small>
              </label>
              {' '}
              <button type="submit" className="gi-key">Add</button>
            </form>
            <ul className="tm-list" id="tmList">
              {!ready ? GK6 : timers.length ? timers.map(x => {
                const p = presetOf(x.k);
                const left = x.end - t;
                const done = left <= 0;
                const pct = Math.min(100, Math.max(0, (1 - left / p.d) * 100));
                return (
                  <li key={x.id} className={'gi-box tm-card' + (done ? ' is-done' : '')} data-id={x.id}>
                    <span className="tm-ico" aria-hidden="true"><Ico k={p.icon} hide={false} /></span>
                    <div className="tm-main">
                      <b>{p.n}</b>
                      <span className="tm-left" data-left={x.id}>{done ? p.note : short(left)}</span>
                      <span className="tm-bar"><i data-bar={x.id} style={{ width: pct + '%' }} /></span>
                      <small>{done ? 'Since ' + clock(x.end) : clock(x.end)}</small>
                    </div>
                    <div className="tm-acts">
                      <button type="button" className="gi-key tm-ib" data-ics={x.id} title="Add to calendar" aria-label={`Add ${p.n} to your calendar`} disabled={done} onClick={() => act(x, 'ics')}>{CAL}</button>
                      <button type="button" className={'gi-key tm-ib' + (x.ping ? ' is-done' : '')} data-ping={x.id} title="Notify me in this tab" aria-pressed={!!x.ping} aria-label={`Notify me when ${p.n} is done`} disabled={done} onClick={() => act(x, 'ping')}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0" /></svg></button>
                      <button type="button" className="gi-key tm-ib" data-again={x.id} title="Start again" aria-label={`Start ${p.n} again`} onClick={() => act(x, 'again')}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 2.64-6.36L3 8.27" /><path d="M3 3v5.27h5.27" /></svg></button>
                      <button type="button" className="gi-key tm-ib" data-del={x.id} title="Remove" aria-label={`Remove ${p.n}`} onClick={() => act(x, 'del')}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17" /></svg></button>
                    </div>
                  </li>
                );
              }) : <li className="tm-empty">No timers yet. Tap one above when you start it in the game.</li>}
            </ul>
            <form className="gi-box jr" id="jrForm" autoComplete="off" onSubmit={onJar}>
              <div className="jr-head">
                <p className="gi-eyebrow">Serenitea Pot</p>
                <h3>Jar of Riches</h3>
                <p className="jr-rate" id="jrRate">{ready ? `${rate} an hour, holds ${jcap.toLocaleString('en-US')}: empty to full in ${short((jcap / rate) * 3600)}` : null}</p>
              </div>
              <div className="jr-fields">
                <label className="tm-sel jr-sel">
                  <span className="gi-label">Best realm's Adeptal Energy</span>
                  <select id="jrLv" value={ready ? jar.lv : undefined} onChange={e => jarLv(+e.target.value)}>
                    {!ready ? GK7 : RATE.map(([n, en, r], i) => <option key={i} value={i}>{n} · {en.toLocaleString('en-US')}+ energy · {r}/h</option>)}
                  </select>
                </label>
                {' '}
                <label className="tm-sel jr-sel">
                  <span className="gi-label">Trust Rank</span>
                  <select id="jrRank" value={ready ? jar.rank : undefined} onChange={e => jarRank(+e.target.value)}>
                    {!ready ? GK8 : JCAP.map((c, i) => <option key={i} value={i + 1}>Trust Rank {i + 1} · holds {c.toLocaleString('en-US')}</option>)}
                  </select>
                </label>
                {' '}
                <label className="rs-field">
                  <span className="gi-label">In the Jar now</span>
                  <span className="rs-well">
                    <input id="jrIn" type="number" inputMode="numeric" min="0" max="2400" placeholder="0" />
                  </span>
                </label>
                {' '}
                <button type="submit" className="gi-key">Save</button>
              </div>
              <p className="jr-out" id="jrOut" aria-live="polite">
                {!ready ? null : jc == null ? 'Type what the Jar holds now (or 0 right after you collect).'
                  : jc >= jcap ? <><b>Full</b> since {clock(jfull)}: collect it, it's not filling.</>
                  : <>About <b>{Math.floor(jc).toLocaleString('en-US')}</b> now · full in <b>{short(jfull - t)}</b> · {clock(jfull)} <button type="button" className="gi-key tm-ib" id="jrIcs" title="Add to calendar" aria-label="Add the full Jar to your calendar"
                    onClick={() => ics('Jar of Riches full (Genshin Impact)', `Your realm currency reached ${jcap}. Collect it from Tubby.`, jfull, 'genshin-jar-of-riches')}>{CAL}</button></>}
              </p>
            </form>
          </section>
          {/* RESETS: per server (GI.serverTray, shared with the help panel). What each one resets: the wiki's Reset page. */}
          <section className="gi-sec" id="resets" aria-labelledby="rzT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="rzT">
                  Server{' '}
                  <em>resets.</em>
                </h2>
              </div>
              <div className="gi-tray gi-tray--sm" id="rzServer" role="tablist" aria-label="Server">
                <button {...srv('asia')} role="tab">Asia</button>
                {' '}
                <button {...srv('america')} role="tab">NA</button>
                {' '}
                <button {...srv('europe')} role="tab">EU</button>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>Everything here resets at 04:00 server time, not at midnight where you live.</span>
              </p>
            </div>
            <div className="rz">
              <article className="gi-box rz-card" data-reset="day">
                <span className="gi-label">Daily · 04:00</span>
                <Reset k="day" />
                {' '}
                <ul>
                  <li>New Daily Commissions</li>
                  <li>Welkin Primogems</li>
                  <li>Domains rotate their drops</li>
                  <li>Ley Line Outcrops move</li>
                  <li>Daily Battle Pass missions</li>
                  <li>Elite enemies respawn</li>
                </ul>
              </article>
              <article className="gi-box rz-card" data-reset="week">
                <span className="gi-label">Weekly · Monday 04:00</span>
                <Reset k="week" />
                {' '}
                <ul>
                  <li>Weekly bosses (and their 3 half-price claims)</li>
                  <li>Weekly Battle Pass missions</li>
                  <li>Reputation bounties and requests</li>
                  <li>Shops selling artifacts restock</li>
                </ul>
              </article>
              <article className="gi-box rz-card" data-reset="abyss">
                <span className="gi-label">Spiral Abyss · the 16th</span>
                <Reset k="abyss" />
                {' '}
                <ul>
                  <li>Floors 9 to 12 and their Primogems</li>
                  <li>New enemies and Ley Line Disorder</li>
                </ul>
              </article>
              <article className="gi-box rz-card" data-reset="first">
                <span className="gi-label">Monthly · the 1st</span>
                <Reset k="first" />
                {' '}
                <ul>
                  <li>Imaginarium Theater season</li>
                  <li>Paimon's Bargains (Starglitter and Stardust shops)</li>
                </ul>
              </article>
            </div>
            <p className="gi-note">
              Mining Outcrops move at 06:00 and Iron Chunks and common ingredients respawn at 00:00 server time. More dates on the{' '}
              <a href="/genshin-impact/all-events">All events</a>
              {' '}page.
            </p>
          </section>
          {/* SPENDING: what resin buys (wiki Original Resin + Condensed / Fragile / Transient Resin, checked Oct 26 2026). */}
          <section className="gi-sec" id="spend" aria-labelledby="spT">
            <header className="gi-sec-head">
              <div>
                <h2 className="gi-title" id="spT">
                  What resin{' '}
                  <em>buys.</em>
                </h2>
              </div>
            </header>
            <div className="gi-klee">
              <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
              <p>
                <b>Klee</b>
                <span>You get 180 resin a day. Here’s what each run costs, so you can plan.</span>
              </p>
            </div>
            <div className="sp">
              <div className="gi-box sp-box">
                <span className="gi-label">Costs</span>
                {' '}
                <ul className="sp-rows">
                  <li>
                    <span>Domain or ley line</span>
                    <b>20</b>
                    <small>40 for double rewards</small>
                  </li>
                  <li>
                    <span>Condensed Resin</span>
                    <b>1</b>
                    <small>triple rewards; crafted from 60 resin, hold 5</small>
                  </li>
                  <li>
                    <span>Fragile or Transient Resin</span>
                    <b>1</b>
                    <small>+60 resin, or triple rewards straight away</small>
                  </li>
                  <li>
                    <span>Normal boss</span>
                    <b>40</b>
                    <small>no Condensed Resin on bosses</small>
                  </li>
                  <li>
                    <span>Weekly boss</span>
                    <b>30</b>
                    <small>60 after your 3rd claim of the week</small>
                  </li>
                </ul>
              </div>
              <div className="gi-box sp-box">
                <span className="gi-label">Refill with Primogems (60 resin each, 6 a day)</span>
                {' '}
                <ol className="sp-refill">
                  <li>
                    <b>50</b>
                    <small>1st</small>
                  </li>
                  <li>
                    <b>100</b>
                    <small>2nd</small>
                  </li>
                  <li>
                    <b>100</b>
                    <small>3rd</small>
                  </li>
                  <li>
                    <b>150</b>
                    <small>4th</small>
                  </li>
                  <li>
                    <b>200</b>
                    <small>5th</small>
                  </li>
                  <li>
                    <b>200</b>
                    <small>6th</small>
                  </li>
                </ol>
                <p className="sp-note">All six: 800 Primogems for 360 resin. Refills can take you past 200, up to 2,000, but resin over the cap doesn't regenerate.</p>
              </div>
            </div>
            <div className="gi-tips">
              <p className="gi-eyebrow">Did you know</p>
              <ul className="gi-box">
                <li>
                  <b>A full bar wastes 7.5 resin an hour</b>
                  <p>Regeneration stops at 200. An 8-hour night at cap costs 60 resin, three domain runs.</p>
                </li>
                <li>
                  <b>Transient Resin expires</b>
                  <p>It disappears a week after the Monday following the day you got it. Use it before your Fragile Resin.</p>
                </li>
                <li>
                  <b>Over 200 stops the clock</b>
                  <p>Refills can push you past 200, but resin won't regenerate again until you're back under it.</p>
                </li>
              </ul>
            </div>
          </section>
          {/* ASK KLEE (Oct 27 2026): the short FAQ (.gi-qa--short, genshin.css "KLEE PIECES") + the shared
               feedback box (11layout.js). Answers follow the page's own boxes and notes. */}
          <section className="gi-sec gi-qa gi-qa--short" id="faq" aria-labelledby="tmQaT">
            <div className="gi-qa-side">
              <header className="gi-sec-head">
                <div>
                  <h2 className="gi-title" id="tmQaT">
                    Ask{' '}
                    <em>Klee.</em>
                  </h2>
                </div>
              </header>
              <div className="gi-klee">
                <img className="gi-klee-face" src="/images/genshin/klee/face.webp" alt="" width="44" height="44" loading="lazy" decoding="async" />
                <p>
                  <b>Klee</b>
                  <span>Don’t see your question? Send it to Klee with the form.</span>
                </p>
              </div>
              <div data-feedback="" />
            </div>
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
                  <p>No. Your resin and timers are saved on this device and keep counting while it’s closed. For a reminder that pops up anyway, add a timer to your calendar.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/discover.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Why does everything reset at 04:00?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>That’s when the game day starts on your server, not midnight where you live, so Asia, America and Europe reset at different hours.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/farm.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">What happens to resin over 200?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>Refills can push you past 200, but resin won’t regenerate again until you’re back under it.</p>
                </div>
              </details>
              <details className="gi-qa-item" name="qa">
                <summary>
                  <span className="gi-qa-ico">
                    <img src="/images/genshin/nav/codes.webp" alt="" width="28" height="28" loading="lazy" decoding="async" />
                  </span>
                  <span className="gi-qa-q">Which resin should I use first?</span>
                  <i className="gi-qa-tog" aria-hidden="true" />
                </summary>
                <div className="gi-qa-a">
                  <p>Transient Resin: it disappears a week after the Monday following the day you got it. Use it before your Fragile Resin.</p>
                </div>
              </details>
            </div>
          </section>
          <More here="/genshin-impact/timers">
            <a className="gi-box gi-card" href="/genshin-impact/farm">
              <div>
                <b>Daily domains</b>
                <p>Which domains are open today, and who needs them.</p>
              </div>
              {' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            {' '}
            <a className="gi-box gi-card" href="/genshin-impact/all-events#abyss">
              <div>
                <b>All events</b>
                <p>This period's Abyss, Theater and Stygian Onslaught.</p>
              </div>
              {' '}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </More>
          <p className="gi-note">Everything you type here stays in this browser; nothing is sent anywhere. Notifications only fire while this tab is open, so use Add to calendar for anything you can't miss. Respawn times are from the Genshin Impact Wiki and are community-measured.</p>
          <p className="gi-credit">Game assets © HoYoverse. Parchrome is a fan site and isn't affiliated with HoYoverse. Resin, refill, Transformer, Jar of Riches, expedition and reset numbers: the Genshin Impact Wiki (Fandom, CC BY-SA).</p>
        </div>
      </GiMain>
    </div>
  );
}

// Placeholders shown while the data loads (the old page's <template data-gk>).
const GK1 = (
<>
  <span>100</span>
</>
);
const GK2 = (
<>
  <span data-gk="" inert>Next in</span>
  <b data-gk="" inert>07m 59s</b>
</>
);
const GK3 = (
<>
  <span data-gk="" inert>Full in</span>
  <b data-gk="" inert>13h 19m</b>
  <span data-gk="" inert>· Tomorrow, 03:04 AM</span>
</>
);
const GK4 = (
<>
  <li className="is-there" data-gk="" inert>
    <b>40</b>
    <span>Ready now</span>
    <small />
  </li>
  <li className="is-there" data-gk="" inert>
    <b>60</b>
    <span>Ready now</span>
    <small />
  </li>
  <li className="" data-gk="" inert>
    <b>120</b>
    <span>2h 39m</span>
    <small>Today, 04:24 PM</small>
    <button type="button" className="rs-ics" data-ics-resin="120">
      <svg viewBox="0 0 24 24" aria-hidden="true" />
    </button>
  </li>
  <li className="" data-gk="" inert>
    <b>160</b>
    <span>7h 59m</span>
    <small>Today, 09:44 PM</small>
    <button type="button" className="rs-ics" data-ics-resin="160">
      <svg viewBox="0 0 24 24" aria-hidden="true" />
    </button>
  </li>
  <li className="" data-gk="" inert>
    <b>200</b>
    <span>13h 19m</span>
    <small>Tomorrow, 03:04 AM</small>
    <button type="button" className="rs-ics" data-ics-resin="200">
      <svg viewBox="0 0 24 24" aria-hidden="true" />
    </button>
  </li>
</>
);
const GK5 = (
<>
  <button type="button" className="gi-key tm-pre" data-add="transformer" data-gk="" inert>
    <svg viewBox="0 0 24 24" aria-hidden="true" />
    <span>Parametric Transformer</span>
    <small>6d 22h</small>
  </button>
  <button type="button" className="gi-key tm-pre" data-add="exp20" data-gk="" inert>
    <svg viewBox="0 0 24 24" aria-hidden="true" />
    <span>Expedition · 20 h</span>
    <small>20h</small>
  </button>
  <button type="button" className="gi-key tm-pre" data-add="exp12" data-gk="" inert>
    <svg viewBox="0 0 24 24" aria-hidden="true" />
    <span>Expedition · 12 h</span>
    <small>12h</small>
  </button>
  <button type="button" className="gi-key tm-pre" data-add="exp8" data-gk="" inert>
    <svg viewBox="0 0 24 24" aria-hidden="true" />
    <span>Expedition · 8 h</span>
    <small>8h</small>
  </button>
  <button type="button" className="gi-key tm-pre" data-add="exp4" data-gk="" inert>
    <svg viewBox="0 0 24 24" aria-hidden="true" />
    <span>Expedition · 4 h</span>
    <small>4h</small>
  </button>
  <button type="button" className="gi-key tm-pre" data-add="spec" data-gk="" inert>
    <svg viewBox="0 0 24 24" aria-hidden="true" />
    <span>Local specialties</span>
    <small>2d 0h</small>
  </button>
  <button type="button" className="gi-key tm-pre" data-add="ore" data-gk="" inert>
    <svg viewBox="0 0 24 24" aria-hidden="true" />
    <span>White Iron, Electro Crystal, Starsilver</span>
    <small>2d 0h</small>
  </button>
  <button type="button" className="gi-key tm-pre" data-add="crystal" data-gk="" inert>
    <svg viewBox="0 0 24 24" aria-hidden="true" />
    <span>Crystal Chunks, Amethyst</span>
    <small>3d 0h</small>
  </button>
  <button type="button" className="gi-key tm-pre" data-add="wild" data-gk="" inert>
    <svg viewBox="0 0 24 24" aria-hidden="true" />
    <span>Wildlife, crystalflies, common enemies</span>
    <small>12h</small>
  </button>
</>
);
const GK6 = (
<>
  <li className="tm-empty" data-gk="" inert>No timers yet. Tap one above when you start it in the game.</li>
</>
);
const GK7 = (
<>
  <option data-gk="" inert>Bare-Bones · 0+ energy · 4/h</option>
  <option data-gk="" inert>Humble Abode · 2,000+ energy · 8/h</option>
  <option data-gk="" inert>Cozy · 3,000+ energy · 12/h</option>
</>
);
const GK8 = (
<>
  <option data-gk="" inert>Trust Rank 1 · holds 300</option>
  <option data-gk="" inert>Trust Rank 2 · holds 600</option>
  <option data-gk="" inert>Trust Rank 3 · holds 900</option>
</>
);
