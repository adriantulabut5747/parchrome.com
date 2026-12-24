// The working sums a lobby can offer: win rate, stars and a hero roulette. Each is one box.
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { withBase } from '~/shell/paths';
import { MARKS, matchesTo, MYTHIC, rankAt, stepOf, STEPS, TOP, winsNeeded } from './calc';
import { H, KINDS, kindsOf, plays, plural, win, type By } from './data';
import { Arrow, badge, calm, Face, KindIco, Swap, toolLink } from './parts';
import './calcs.css';

/** A number you can type. It takes effect while you type; leaving the box puts a number that is out of range back in it. */
export function Num({ label, value, min, max, dec, unit, on }: { label: string; value: number; min: number; max: number; dec?: boolean; unit?: string; on: (n: number) => void }) {
  const [draft, setDraft] = useState<string | null>(null);
  const tidy = (n: number) => { const c = Math.min(max, Math.max(min, n)); return dec ? Math.round(c * 100) / 100 : Math.round(c); };
  return (
    <span className="cx-num"><input type="text" inputMode={dec ? 'decimal' : 'numeric'} aria-label={label} autoComplete="off" value={draft ?? value} size={Math.max(3, String(max).length)}
      onFocus={e => e.target.select()} onKeyDown={e => e.key === 'Enter' && e.currentTarget.blur()}
      onChange={e => { const s = e.target.value.replace(',', '.').replace(/[^\d.]/g, ''), n = parseFloat(s); setDraft(s); if (n >= min && n <= max) on(tidy(n)); }}
      onBlur={() => { const n = parseFloat(draft ?? ''); if (!Number.isNaN(n)) on(tidy(n)); setDraft(null); }} />{unit}</span>
  );
}
/** Drag it or type it. `lo` and `hi` are what can be typed when that is more than the bar shows. */
export const Slide = ({ label, value, min, max, lo = min, hi = max, step = 1, unit, dec, on }: { label: string; value: number; min: number; max: number; lo?: number; hi?: number; step?: number; unit?: string; dec?: boolean; on: (n: number) => void }) => (
  <div className="cx-slide"><span>{label}<Num label={label} value={value} min={lo} max={hi} dec={dec} unit={unit} on={on} /></span><Bar label={label} value={value} min={min} max={max} step={step} text={value + (unit ?? '')} on={on} /></div>
);
export const Bar = ({ label, value, min, max, step = 1, text, on }: { label: string; value: number; min: number; max: number; step?: number; text: string; on: (n: number) => void }) => (
  <input type="range" className="cx-bar" min={min} max={max} step={step} value={value} aria-label={label} aria-valuetext={text} onChange={e => on(+e.target.value)} style={{ '--p': Math.min(100, Math.max(0, ((value - min) / (max - min)) * 100)) + '%' } as CSSProperties} />
);
const Box = ({ icon, name, page, children }: { icon: string; name: string; page: string; children: ReactNode }) => (
  <article className="cx mb-box"><h3><a href={toolLink(page)}><img src={withBase(`/icons/ml/${icon}.svg`)} alt="" width="34" height="34" loading="lazy" />{name}<Arrow /></a></h3>{children}</article>
);
const Out = ({ big, children }: { big: ReactNode; children: ReactNode }) => <p className="cx-out mb-well" aria-live="polite"><b className="mb-num">{big}</b><span>{children}</span></p>;

export function WinRate() {
  const [m, setM] = useState(400), [now, setNow] = useState(48), [goal, setGoal] = useState(55);
  const won = Math.round((m * now) / 100), n = winsNeeded(m, (won / m) * 100, goal);
  return (
    <Box icon="winrate" name="Win Rate Calculator" page="win-rate-calculator">
      <Slide label="Matches played" value={m} min={10} max={5000} lo={1} hi={99999} step={10} on={setM} />
      <Slide label="Win rate now" value={now} min={20} max={90} lo={0} hi={100} dec unit="%" on={setNow} />
      <dl className="cx-rec mb-well" style={{ '--w': (won / m) * 100 + '%' } as CSSProperties}><div><dt>Wins so far</dt><dd className="mb-num">{won.toLocaleString('en-US')}</dd></div><div><dt>Losses so far</dt><dd className="mb-num">{(m - won).toLocaleString('en-US')}</dd></div></dl>
      <Slide label="Win rate you want" value={goal} min={20} max={95} lo={1} hi={99} dec unit="%" on={setGoal} />
      {n ? <Out big={n.toLocaleString('en-US')}>{n === 1 ? 'win' : 'wins in a row'} to reach {goal}%.</Out> : <Out big="0">You are already at {goal}% or better.</Out>}
    </Box>
  );
}

/** A rank and the stars in it. In Mythic the stars count on from 0, as in the game. */
export function RankPick({ label, value, on }: { label: string; value: number; on: (star: number) => void }) {
  const s = stepOf(value), low = s.at - s.from;
  return (
    <div className="cx-rank"><select aria-label={label} value={s.at} onChange={e => { const n = stepOf(+e.target.value); on(n.at + Math.min(value - s.at, n.from === n.at ? n.size - 1 : 0)); }}>{STEPS.map(d => <option key={d.at} value={d.at}>{d.name}</option>)}</select>
      <Num label={label + ', stars'} value={value - s.from} min={low} max={low + s.size - 1} unit={value - s.from === 1 ? ' star' : ' stars'} on={n => on(s.from + n)} />
    </div>
  );
}

const GOALS = MARKS.slice(4);
export function Stars() {
  const [from, setFrom] = useState(64), [rate, setRate] = useState(54), [goal, setGoal] = useState(MYTHIC);
  const to = MARKS.find(k => k.at === goal)!, n = matchesTo(from, goal, rate), here = rankAt(from);
  return (
    <Box icon="stars" name="Star Calculator" page="star-calculator">
      <div className="cx-slide">
        <span>You are here</span>
        <RankPick label="Your rank" value={from} on={setFrom} />
        <Bar label="You are here" value={from} min={0} max={TOP - 1} text={`${here.name}, ${plural(here.stars, 'star')}`} on={setFrom} />
      </div>
      <Slide label="Your win rate" value={rate} min={45} max={80} lo={1} hi={100} dec unit="%" on={setRate} />
      <div className="cx-goals" role="group" aria-label="The rank you want">
        {GOALS.map(g => <button key={g.at} type="button" aria-pressed={g.at === goal} onClick={() => setGoal(g.at)}><img src={badge(g.name.replace('Mythical ', '').toLowerCase())} alt="" width="96" height="96" loading="lazy" />{g.name.replace('Mythical ', '')}</button>)}
      </div>
      {n === 0 ? <Out big="0">You are already past {to.name}.</Out>
        : n === null ? <Out big="?">Winning half or less keeps you where you are. Aim for 51%.</Out>
        : <Out big={'~' + n.toLocaleString('en-US')}>matches to {to.name}, {plural(goal - from, 'star')} away.</Out>}
    </Box>
  );
}

const REEL = 30, STEP = 96;
const any = (l: number[]) => l[Math.floor(Math.random() * l.length)];
export function Roulette({ start }: { start: number }) {
  const [by, setBy] = useState<By>('lane'), [want, setWant] = useState('All'), [hero, setHero] = useState(start), [spin, setSpin] = useState(false);
  const [reel, setReel] = useState(() => Array.from({ length: REEL }, (_, k) => (k === 3 ? start : (start + 17 * (k + 1)) % H.length)));
  const strip = useRef<HTMLDivElement>(null), run = useRef<Animation>(undefined);
  useEffect(() => () => run.current?.cancel(), []);
  const go = () => {
    if (spin) return;
    const pool = H.map((_, i) => i).filter(i => i !== hero && plays(i, want)), next = any(pool);
    // the last hero sits at slot 3 again and the new one near the end, so the strip only ever rolls one way
    const list = Array.from({ length: REEL }, (_, k) => (k === 3 ? hero : k === REEL - 4 ? next : any(pool)));
    setReel(list);
    const land = () => { setReel(l => [l[0], l[1], l[2], next, ...l.slice(4)]); setHero(next); setSpin(false); };
    if (calm()) return land();
    setSpin(true);
    run.current = strip.current!.animate([{ transform: 'translateX(0)' }, { transform: `translateX(${-(REEL - 7) * STEP}px)` }], { duration: 2400, easing: 'cubic-bezier(0.12, 0.7, 0.12, 1)' });
    run.current.onfinish = land;
  };
  const h = H[hero], mine = kindsOf(hero, by), kind = KINDS[by].find(x => x.k === (mine.includes(want) ? want : mine[0]));
  return (
    <Box icon="roulette" name="Hero Roulette" page="hero-roulette">
      <Swap by={by} on={b => { setBy(b); setWant('All'); }} />
      <div className="cx-roles" role="group" aria-label={by === 'lane' ? 'Lane' : 'Role'}>
        {[{ k: 'All', name: 'All' }, ...KINDS[by]].map(({ k, name }) => <button key={k} type="button" aria-pressed={k === want} aria-label={name} title={name} onClick={() => setWant(k)}>{k === 'All' ? k : <KindIco n={k} by={by} />}</button>)}
      </div>
      <div className="cx-reel mb-well" aria-hidden="true"><div ref={strip}>{reel.map((i, k) => <span key={k}><Face i={i} s={80} /></span>)}</div></div>
      <p className="cx-pick" aria-live="polite">{spin ? <b>Rolling</b> : <><b>{h.n}</b><span>{kind && <><KindIco n={kind.k} by={by} />{kind.name}</>}<i className="mb-num">{win(hero).toFixed(1)}% wins</i></span></>}</p>
      <button type="button" className="mb-key mb-key--red" onClick={go} aria-disabled={spin}>Roll a hero</button>
    </Box>
  );
}
