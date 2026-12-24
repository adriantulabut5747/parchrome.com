// Your rank on the board of the war room, and your climb on a graph kept in this browser. Sign in with a code from your game mail, or type
// your rank yourself. The ten lamps are your last ten changes: lit is up, red is down.
import { memo, useEffect, useMemo, useRef, useState, type CSSProperties, type FormEvent, type ReactNode } from 'react';
import { useHydrated } from '~/shell/useHydrated';
import { DIVISIONS, idOf, MARKS, MYTHIC, nextOf, rankOf, stepOf } from './calc';
import { RankPick } from './Calcs';
import { plural, TAKEN } from './data';
import { Arrow, badgeOf, Head, Say, Tabs, toolLink } from './parts';
import { account, keep, NOBODY, profile, read, seen, sendCode, signIn, signOut, typed, undone, type Fail, type Log, type Saved, type Who } from './rank';
import { WarRoom } from './WarRoom';
import { useLook } from './useLook';
import './rank.css';

const SAYS: Record<Fail, string> = {
  id: 'The game did not accept that ID and server. Check both numbers. If you just asked for a code, wait a minute first.',
  code: 'That code did not work. Check the four digits, or ask for a new one.',
  out: 'Your sign in ran out, as it does about once a week. Sign in again and your graph carries on.',
  slow: 'Moonton is slow to answer right now. Try again in a minute.',
  busy: 'Too many tries at once. Wait a minute, then try again.',
  offline: 'You seem to be offline. Check your connection and try again.',
  down: 'The sign in service is not answering. Try again in a few minutes.',
};
const says = (e: unknown) => SAYS[(e as Error).message as Fail] ?? SAYS.down;

const Badge = ({ name, s }: { name: string; s: number }) => <img src={badgeOf(name)} alt="" width={s} height={s} />;
const DATE = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' }), TIME = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });
const day = (t: number) => DATE.format(t), time = (t: number) => TIME.format(t);
const full = (id: number) => { const r = rankOf(id)!; return `${r.name}, ${plural(r.stars, 'star').replace(' ', '\u00a0')}`; };
const move = (n: number) => `${n < 0 ? '−' : '+'}${plural(Math.abs(n), 'star')}`;
const country = (code: string) => { try { return new Intl.DisplayNames(['en'], { type: 'region' }).of(code.toUpperCase()) ?? code; } catch { return code; } };


const Num = ({ label, hint, value, max, on, once }: { label: string; hint: string; value: string; max: number; on: (v: string) => void; once?: boolean }) => (
  <label className="rk-in"><span>{label}</span><input type="text" inputMode="numeric" required maxLength={once ? max : undefined} placeholder={hint} value={value} autoComplete={once ? 'one-time-code' : 'off'} autoFocus={once} onChange={e => on(e.target.value)} /></label>
);

/** Two steps in one box: your two numbers, then the code the game mails you. */
function SignIn({ who, note, on, back }: { who: Who | null; note: string; on: (pass: string) => Promise<void>; back?: () => void }) {
  const [id, setId] = useState(who ? String(who.id) : ''), [zone, setZone] = useState(who ? String(who.zone) : ''), [code, setCode] = useState('');
  const [step, setStep] = useState<'id' | 'code'>('id'), [busy, setBusy] = useState(false), [err, setErr] = useState(note), [again, setAgain] = useState(false);
  useEffect(() => { if (step !== 'code' || again) return; const t = setTimeout(() => setAgain(true), 60000); return () => clearTimeout(t); }, [step, again]);
  // "123456789 (1234)", as the game shows it, fills both boxes
  const typeId = (v: string) => { const m = v.match(/(\d{4,})\D+(\d{2,})/); if (m) { setId(m[1]); setZone(m[2]); } else setId(v.replace(/\D/g, '').slice(0, 12)); };
  const run = async (job: () => Promise<void>) => { if (busy) return; setBusy(true); setErr(''); try { await job(); } catch (e) { setErr(says(e)); } finally { setBusy(false); } };
  const send = () => run(async () => {
    setAgain(false);
    try { await sendCode(+id, +zone); } catch (e) {
      if ((e as Error).message !== 'slow') { setAgain(true); throw e; }
      setErr('Moonton is slow right now. The code may still reach your mail, so check there first.'); // it can arrive after we stop waiting
    }
    setCode(''); setStep('code');
  });
  const enter = () => run(async () => {
    try { await on(await signIn(+id, +zone, code)); } catch (e) {
      if ((e as Error).message !== 'code') throw e;
      setErr(SAYS.code + (code[0] === '0' ? ' Codes that start with 0 can fail, a new one will fix that.' : ''));
    }
  });
  const submit = (e: FormEvent) => { e.preventDefault(); void (step === 'id' ? send() : enter()); };
  return (
    <form className="rk-form" onSubmit={submit} aria-busy={busy}>
      {step === 'id' ? <>
        {who && <h2>Sign in again</h2>}
        <p>Tap your picture in the game. The long number is your ID, and the one in brackets is your server.</p>
        <div className="rk-two"><Num label="Game ID" hint="123456789" value={id} max={12} on={typeId} /><Num label="Server" hint="1234" value={zone} max={6} on={v => setZone(v.replace(/\D/g, '').slice(0, 6))} /></div>
      </> : <>
        <h2>Type your code</h2>
        <p>It is in your mail inside the game and works for 5 minutes.</p>
        <div className="rk-code"><Num label="Code" hint="1234" value={code} max={4} on={v => setCode(v.replace(/\D/g, ''))} once /></div>
      </>}
      <p className="rk-err" role="alert">{err}</p>
      <div className="rk-keys">
        <button type="submit" className="mb-key mb-key--red" aria-disabled={busy}>{busy ? 'One moment' : step === 'id' ? 'Send me a code' : 'Show my rank'}</button>
        {step === 'code' && <><button type="button" className="mb-key" disabled={!again || busy} title={again ? undefined : 'You can ask again after a minute'} onClick={send}>Send a new code</button><button type="button" className="mb-key" onClick={() => { setStep('id'); setErr(''); }}>Change ID</button></>}
        {step === 'id' && back && <button type="button" className="mb-key" onClick={back}>Not now</button>}
      </div>
      {step === 'id' && <p className="rk-small">Your ID and code go to Moonton through Rone Arena, a fan project. Everything else stays in this browser.</p>}
    </form>
  );
}

/** For anyone who would rather not sign in: your rank by hand, today and after every session. */
function Typing({ star, first, save, undo, back }: { star: number; first: boolean; save: (star: number) => void; undo?: () => void; back?: () => void }) {
  const [now, set] = useState(star);
  useEffect(() => set(star), [star]);
  return (
    <form className="rk-form" onSubmit={e => { e.preventDefault(); save(now); }}>
      <p>{first ? 'No sign in. Set your rank now, then again after you play, and the graph grows.' : 'Played ranked? Set where you are now.'}</p>
      <RankPick label="Your rank" value={now} on={set} />
      <div className="rk-keys"><button type="submit" className="mb-key mb-key--red">Save my rank</button>
        {undo && <button type="button" className="mb-key" onClick={undo}>Undo the last</button>}{back && <button type="button" className="mb-key" onClick={back}>Sign in instead</button>}</div>
    </form>
  );
}

/** Stars over time. The line holds its height until the next change, as a rank does. */
const Climb = memo(function Climb({ log, now }: { log: Log; now: number }) {
  const [at, setAt] = useState<number | null>(null), box = useRef<HTMLDivElement>(null);
  const pts = log.map(([t, id]) => ({ t, id, star: rankOf(id)!.star })), stars = pts.map(p => p.star);
  const from = pts[0].t, span = Math.max(now, pts.at(-1)!.t + 1) - from, lo = Math.min(...stars) - 1, hi = Math.max(...stars) + 1;
  const x = (t: number) => ((t - from) / span) * 100, y = (s: number) => 100 - ((s - lo) / (hi - lo)) * 100;
  const inside = (l: { name: string; at: number }[]) => l.filter(d => d.at >= lo && d.at <= hi);
  const small = inside([...DIVISIONS.slice(0, -1), ...MARKS.slice(6)]), borders = small.length > 5 ? inside(MARKS) : small;
  // inside Mythic no border is near, so the lowest and highest star count give the scale
  const lines = borders.length ? borders : [lo + 1, hi - 1].map(at => ({ at, name: plural(rankOf(pts.find(p => p.star === at)!.id)!.stars, 'star') }));
  const path = pts.map((p, k) => (k ? `H${x(p.t)}V${y(p.star)}` : `M0 ${y(p.star)}`)).join('') + 'H100';
  const pick = (cx: number) => { const r = box.current!.getBoundingClientRect(), t = from + ((cx - r.left) / r.width) * span; setAt(Math.max(0, pts.findLastIndex(p => p.t <= t))); };
  const key = (e: React.KeyboardEvent) => { const k = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (k) { e.preventDefault(); setAt(Math.min(pts.length - 1, Math.max(0, (at ?? pts.length - 1) + k))); } };
  const p = at == null ? null : pts[at];
  return (
    <figure className="rk-plot">
      <div className="rk-area" ref={box} tabIndex={0} role="img" aria-label={`Your stars from ${day(from)} to ${day(now)}. It went from ${full(pts[0].id)} to ${full(pts.at(-1)!.id)}. Every change is listed below.`}
        onPointerMove={e => pick(e.clientX)} onPointerDown={e => pick(e.clientX)} onPointerLeave={() => setAt(null)} onBlur={() => setAt(null)} onKeyDown={key}>
        {lines.map(l => <span key={l.name} className="rk-line" style={{ top: y(l.at) + '%' }}><b>{l.name.replace('Mythical ', '')}</b></span>)}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path className="rk-fill" d={`${path}V100H0z`} /><path className="rk-step" d={path} /></svg>
        {p && <span className="rk-cross" style={{ left: x(p.t) + '%' }} />}
        <i className="rk-dot" style={p ? { left: x(p.t) + '%', top: y(p.star) + '%' } : { left: '100%', top: y(stars.at(-1)!) + '%' }} />
        {p && <span className="rk-tip" style={{ '--x': x(p.t) + '%' } as CSSProperties} aria-live="polite"><b>{full(p.id)}</b>{time(p.t)}</span>}
      </div>
      <figcaption><span>{day(from)}</span><span>{day(now) === day(from) ? time(now) : day(now)}</span></figcaption>
    </figure>
  );
});

const DAY = 864e5;
type Span = '7' | '30' | 'all';
/** The part of a graph since `from`, starting on the rank held at that moment. */
const since = (log: Log, from: number): Log => { const k = log.findLastIndex(p => p[0] <= from); return k < 0 ? log : [[from, log[k][1]], ...log.slice(k + 1)]; };
const steps = (log: Log) => log.slice(1).map(([, id], k) => rankOf(id)!.star - rankOf(log[k][1])!.star);
const Fact = ({ name, children }: { name: string; children: ReactNode }) => <div><dt>{name}</dt><dd>{children}</dd></div>;

const Story = memo(function Story({ log, now, sample, few }: { log: Log; now: number; sample: boolean; few?: boolean }) {
  const [every, setEvery] = useState(false); // choice B: the last five changes, then a key for all
  const [span, setSpan] = useState<Span>('all'), part = span === 'all' ? log : since(log, now - +span * DAY), by = steps(part), up = by.filter(n => n > 0).reduce((a, b) => a + b, 0), down = -by.filter(n => n < 0).reduce((a, b) => a + b, 0);
  const next = nextOf(log.at(-1)![1]), pace = (up - down) / Math.max(1, (now - part[0][0]) / DAY), eta = next && pace > 0 ? now + (Math.max(1, next.left) / pace) * DAY : 0;
  const best = part.reduce((a, b) => (rankOf(b[1])!.star > rankOf(a[1])!.star ? b : a));
  const moves = steps(log), rows = log.map(([t, id], k) => ({ t, id, by: k ? moves[k - 1] : null })).filter(r => r.t >= part[0][0]).reverse();
  return (
    <section className="mb-sec" aria-labelledby="rkC">
      <Head id="rkC" title={sample ? 'An example climb' : 'Your climb'} sub={sample ? 'Made up, to show what yours will look like. It starts with your first save.' : log.length > 1 ? 'Every time your stars changed. The ten lamps are the last ten, lit for up and red for down.' : 'Your first look is saved. Play ranked, then come back. Every change adds a step.'}
        action={log.length > 1 && <Tabs label="How far back" items={[['7', '7 days'], ['30', '30 days'], ['all', 'All']]} value={span} on={setSpan} />} />
      {log.length > 1 && <div className="rk-story mb-box">
        <dl>
          <Fact name="Stars won"><b className="mb-num is-up">+{up}</b></Fact><Fact name="Stars lost"><b className="mb-num is-down">{down ? '−' + down : 0}</b></Fact>
          <Fact name="Highest"><b>{full(best[1])}</b></Fact><Fact name={next ? `${next.name} at this pace` : 'Next rank'}><b>{!next ? 'None left' : !eta ? 'Not like this' : eta - now > 365 * DAY ? 'Over a year' : `About ${day(eta)}`}</b></Fact>
        </dl>
        <Climb key={span} log={part} now={now} />
        <ol className={'rk-log' + (few && !every ? ' is-few' : '')}>{rows.map(r => <li key={r.t}><Badge name={rankOf(r.id)!.name} s={36} /><b>{full(r.id)}</b><span className={r.by == null ? '' : r.by < 0 ? 'is-down' : 'is-up'}>{r.by == null ? 'First look' : move(r.by)}</span><time>{time(r.t)}</time></li>)}</ol>
        {few && !every && rows.length > 5 && <button type="button" className="mb-key rk-every ph-only" onClick={() => setEvery(true)}>All {rows.length} changes</button>}
      </div>}
    </section>
  );
});

const Star = ({ on }: { on: boolean }) => <svg className={on ? 'is-on' : undefined} viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.4l-6.1 3.4 1.4-6.8L2.2 9.300l6.9-.8z" /></svg>;
/** Your rank on the board: the badge, its name and the stars in it. */
function Board({ id, sample }: { id: number; sample: boolean }) {
  const r = rankOf(id);
  if (!r) return <div className="rk-board is-none"><p><b>No rank yet</b><span>Play a ranked match, then update.</span></p></div>;
  const next = nextOf(id), low = !r.name.startsWith('Mythic'), size = DIVISIONS.find(d => d.name === r.name)?.size ?? 0;
  return (
    <div className="rk-board"><Badge name={r.name} s={96} />
      <p><b>{r.name}</b>{low ? <span className="rk-stars" role="img" aria-label={plural(r.stars, 'star')}>{Array.from({ length: size }, (_, k) => <Star key={k} on={k < r.stars} />)}</span> : <span className="rk-stars"><Star on /><i className="mb-num">{r.stars}</i></span>}
        <span>{sample ? 'An example, until you add yours.' : !next ? 'The highest rank there is.' : next.left ? `${plural(next.left, 'star')} to ${next.name}` : `One win to ${next.name}`}</span></p></div>
  );
}

// how the example moves: stars won and lost, one change every 19 hours
const SHOW = [1, 1, -1, 1, 1, -1, 1, 1, 1, -1, 1, 1];
const example = (now: number): Log => { let s = 90; return [[now - (SHOW.length + 1) * 0.8 * DAY, idOf(s)], ...SHOW.map((d, k) => [now - (SHOW.length - k) * 0.8 * DAY, idOf(s += d)] as [number, number])]; };

export function RankTracker() {
  const { look: choice, root } = useLook('mb lw rk'), on = useHydrated(), saved = useMemo(() => (on ? read() : NOBODY), [on]), today = useMemo(() => (on ? Date.now() : TAKEN), [on]);
  const [mine, setMine] = useState<Saved>(), [busy, setBusy] = useState(false), [note, setNote] = useState(''), [form, setForm] = useState(false), [way, setWay] = useState<'code' | 'hand'>('code'), [lost, setLost] = useState(false);
  const me = mine ?? saved, put = (s: Saved) => setMine(keep(s)), who = me.who, hand = who?.id === 0;
  const look = async (pass: string) => put(seen(read(), pass, await profile(pass), Date.now()));
  const update = async () => {
    if (busy) return;
    if (!me.pass) { setWay('code'); return setForm(true); }
    setBusy(true); setNote('');
    try { await look(me.pass); } catch (e) { setNote(says(e)); if ((e as Error).message === 'out') put({ ...read(), pass: '' }); } finally { setBusy(false); }
  };
  // Coming back is what draws the graph, so opening the page looks by itself, at most once a minute.
  useEffect(() => { if (saved.pass && Date.now() - saved.at > 60000) void update(); }, [saved]); // eslint-disable-line react-hooks/exhaustive-deps
  const leave = () => { if (me.pass) void signOut(me.pass); put({ ...read(), pass: '', who: null }); setNote(''); setForm(false); };
  const save = (star: number) => { put(typed(read(), idOf(star), Date.now())); setForm(false); };

  const own = who ? me.logs[account(who)] ?? [] : [], sample = !who, show = useMemo(() => example(today), [today]), log = sample ? show : own, now = sample ? today : me.at, rank = who ? who.rank : log.at(-1)![1], r = rankOf(rank);
  const by = steps(log).slice(-10), lamps = Array.from({ length: 10 }, (_, k) => (!by.length ? 1 : k >= by.length ? -1 : by[k] > 0 ? 1 : 0)), last = by.at(-1) ?? 0;
  const say = sample ? 'I only look at your rank. I never ask for a password. N-\u2060never ever.' : !r ? 'No rank? That is f-fine. Everyone starts there.' : !last ? 'Saved. Now go and play. I will w-wait here.' : last > 0 ? 'You went up. I saw it. I was w-watching.' : 'It is only one red lamp. The next one is y-yours.';
  const code = <SignIn who={hand ? null : who} note={form ? '' : note} on={async pass => { await look(pass); setForm(false); setNote(''); }} back={who ? () => setForm(false) : undefined} />;
  return (
    <div {...root}>
      <WarRoom title="Rank tracker" sub="See your rank, then watch your climb." lamps={lamps} board={<Board id={rank} sample={sample} />}>
        <div className="lw-form mb-box">
          {!who || form ? <>
            {!who && <Tabs label="How to add your rank" items={[['code', 'Sign in'], ['hand', 'Type it in']]} value={way} on={setWay} />}
            {way === 'code' || who ? code : <Typing star={stepOf(MYTHIC - 1).at} first save={save} />}
          </> : hand ? <><h2>{who.name}</h2><Typing star={r!.star} first={false} save={save} undo={() => put(undone(read(), Date.now()))} back={() => setForm(true)} /></> : <>
            <header className="rk-who">{who.avatar && !lost && <img src={who.avatar} alt="" width="52" height="52" referrerPolicy="no-referrer" onError={() => setLost(true)} />}<div><h2>{who.name}</h2><p>Updated {time(me.at)}</p></div></header>
            <dl className="rk-facts"><Fact name="Highest rank">{rankOf(who.high) ? full(who.high) : 'None yet'}</Fact><Fact name="Account level">{who.level}</Fact>{who.country && <Fact name="Country">{country(who.country)}</Fact>}</dl>
            <p className="rk-err" role="alert">{note}</p>
            <div className="rk-keys"><button type="button" className="mb-key mb-key--red" aria-disabled={busy} onClick={update}>{busy ? 'One moment' : me.pass ? 'Update' : 'Sign in again'}</button><button type="button" className="mb-key" onClick={leave}>Sign out</button></div>
          </>}
          {who && r && nextOf(rank) && <a className="rk-next" href={`${toolLink('star-calculator')}?stars=${r.star}`}>Count the matches to your next rank<Arrow /></a>}
        </div>
        <Say>{say}</Say>
      </WarRoom>
      {(sample || own.length > 0) && <Story log={log} now={now} sample={sample} few={choice === 'b'} />}
      <p className="tl-note tl-note--page">Win rate and past matches are missing because Moonton closed the service that shared them on June 30, 2026. Signing out keeps your graph. Data from <a href="https://arena.rone.dev" target="_blank" rel="noopener">Rone Arena API</a>. Game data © Moonton. Parchrome is not part of Moonton.</p>
    </div>
  );
}
