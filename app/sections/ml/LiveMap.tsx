// The map page: one match clock, and everything on the map comes, goes and walks with it. Run it fast to learn the map, or in real
// time next to your own match, where "Taken" says when a camp, the Turtle or the Lord is back.
import { memo, useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type MouseEvent } from 'react';
import { spotStyle } from './Board';
import { Beast, Close, Land, Swirl } from './Land';
import { along, clock, length, smooth, TURRETS, turretName, type Pt } from './plan';
import { BASE, comes, END, MINIONS, moment, MOMENTS, ROADS, THINGS, TOWERS, waves, type Taken } from './things';
import { PC, PHONE, see, type View } from './view';
import { useLook } from './useLook';
import './plan.css';
import './map.css';

const ALL = THINGS.flatMap(x => x.at.map((o, n) => ({ x, n, o, id: `${x.k}-${n}` })));
const PATHS = ROADS.map(r => { const p = smooth(r.p); return { p, long: length(p), foe: r.foe }; });
const KEEPS = TURRETS.map(t => ({ ...t, w: TOWERS[+t.id.at(-1)! - 1] }));
// The slider and the row of moments share one scale: the knob stands over the moment it is in.
const STOPS = [0, ...MOMENTS.slice(1).map(m => m.t), END], STEP = 100, FULL = (STOPS.length - 1) * STEP;
const toSlide = (t: number) => { const k = Math.min(STOPS.length - 2, STOPS.findLastIndex(s => s <= t)); return (k + (t - STOPS[k]) / (STOPS[k + 1] - STOPS[k])) * STEP; };
const toTime = (v: number) => { const k = Math.min(STOPS.length - 2, Math.floor(v / STEP)); return STOPS[k] + ((v - k * STEP) / STEP) * (STOPS[k + 1] - STOPS[k]); };
const side = (o: { p: Pt; foe?: boolean }, x: { at: unknown[]; k: string }) => (x.at.length === 1 || x.k === 'eye' ? '' : x.k === 'crab' ? (o.p[0] < 50 ? ', EXP side' : ', Gold side') : o.foe ? ', enemy side' : ', your side');
type Sel = { kind: 'thing'; id: string } | { kind: 'tower'; id: string } | { kind: 'base'; id: string } | null;

export function LiveMap() {
  const [t, setT] = useState(120), [on, setOn] = useState(false), [fast, setFast] = useState(true), [sel, setSel] = useState<Sel>(null), { look, root } = useLook('mb pl mp'), [taken, setTaken] = useState<Taken>({});
  const now = useRef(120), slide = useRef<HTMLInputElement>(null), face = useRef<HTMLElement>(null), board = useRef<HTMLDivElement>(null), cv = useRef<HTMLCanvasElement>(null), view = useRef<View>(PC), top = useRef<HTMLElement>(null);

  const draw = useCallback(() => { // the minions, the clock and the slider move without React
    const s = now.current, c = cv.current; if (!c) return;
    const g = c.getContext('2d')!, w = c.width, h = c.height; g.clearRect(0, 0, w, h);
    const v = view.current, r0 = w * (v === PC ? 0.0036 : 0.0068);
    for (const p of PATHS) for (const q of waves(s, p.long)) for (let i = 0; i < 3; i++) {
      const d = q.d - i * 2.9; if (d <= 0) continue;
      const a = along(p.p, d / p.long), z = see(v, a), r = r0 * z.s * (i ? 1 : 1.25), sway = q.fight ? Math.sin(s * 5 + i * 2) * 0.4 : 0;
      g.globalAlpha = q.fight ? Math.max(0, 1 - q.fight - i * 0.08) : 1;
      g.beginPath(); g.arc((z.x + sway / 100) * w, z.y * h - r, r * 1.5, 0, 7); g.fillStyle = 'rgba(5,8,14,.7)'; g.fill();
      g.beginPath(); g.arc((z.x + sway / 100) * w, z.y * h - r, r, 0, 7); g.fillStyle = p.foe ? '#ff6a60' : '#5cb6ff'; g.fill();
    }
    g.globalAlpha = 1;
    const said = clock(Math.floor(s)); if (face.current && face.current.textContent !== said) face.current.textContent = said;
    if (slide.current) { const at = toSlide(s); slide.current.value = String(at); slide.current.style.setProperty('--at', `${(at / FULL) * 100}%`); }
  }, []);
  const go = useCallback((s: number) => { now.current = Math.min(END, Math.max(0, s)); setT(Math.floor(now.current)); draw(); }, [draw]);

  useEffect(() => { // the canvas has the screen's own pixels, and the phone sees the map closer
    const el = board.current!, o = new ResizeObserver(() => { const c = cv.current!, k = Math.min(2, devicePixelRatio || 1); view.current = el.closest('.mb')!.clientWidth <= 600 ? PHONE : PC; c.width = Math.round(el.clientWidth * k); c.height = Math.round(el.clientHeight * k); draw(); });
    o.observe(el); return () => o.disconnect();
  }, [draw]);
  useEffect(() => {
    if (!on) return;
    let frame = 0, last = performance.now(), lock: WakeLockSentinel | undefined, off = false;
    const tick = (at: number) => {
      const s = now.current, gap = (at - last) / 1000, next = s + (fast ? Math.min(gap, 0.1) * (s < 120 ? 8 : 15) : gap); last = at; // back from another tab, only your own match has gone on
      now.current = Math.min(END, next); if (Math.floor(now.current) !== Math.floor(s)) setT(Math.floor(now.current));
      draw(); if (next >= END) setOn(false); else frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    if (!fast) navigator.wakeLock?.request('screen').then(l => { if (off) l.release(); else lock = l; }).catch(() => {}); // a second screen must not fall asleep
    return () => { off = true; cancelAnimationFrame(frame); lock?.release(); };
  }, [on, fast, draw]);

  const from = useMemo(() => ALL.map(a => comes(a.x, a.n, t, taken)), [t, taken]);
  const next = Math.min(...from.filter(f => f > t)), k = moment(t);
  // only what changes on the map draws it again: what is up, and the time over what comes next and over what you took
  const mark = from.map((f, i) => (f <= t ? 'up' : f < Infinity && (f === next || taken[ALL[i].id] <= t) ? clock(f) : '')).join(), safe = TOWERS.map(w => +(t < w.until)).join('');
  const show = useCallback((s: Sel) => { setSel(s); top.current?.scrollIntoView({ block: 'start', behavior: 'smooth' }); }, []);
  const jump = useCallback((n: number) => { setSel(null); go(MOMENTS[n].t); }, [go]);
  const tap = (e: MouseEvent<HTMLElement>) => { // a finger gets whatever is nearest; a key press (detail 0) gets the button it is on
    let near = e.detail ? null : (e.target as HTMLElement).closest<HTMLElement>('.mp-at'), far = 32;
    if (e.detail) for (const b of e.currentTarget.querySelectorAll<HTMLElement>('.mp-at')) { const r = b.getBoundingClientRect(), d = Math.hypot(r.left + r.width / 2 - e.clientX, r.top + r.height / 2 - e.clientY); if (d < far) { far = d; near = b; } }
    const s = near && ({ kind: near.dataset.kind, id: near.dataset.id } as Sel); setSel(o => (o?.id === s?.id ? null : s));
  };
  const play = () => { if (!on && t >= END) go(0); setOn(!on); };
  const take = (id: string) => setTaken(o => ({ ...o, [id]: Math.floor(now.current) }));
  const speed = (f: boolean) => { if (f === fast) return; setFast(f); if (!f) { setOn(false); setTaken({}); setSel(null); go(0); } }; // your own match starts at 0:00

  const soon = useMemo(() => {
    const l = new Map<string, { at: number; name: string; what?: string; pic?: number; id?: string }>();
    ALL.forEach((a, i) => { const f = from[i]; if (f > t && f < END) { const n = `${a.x.k}${f}`; if (!l.has(n)) l.set(n, { at: f, name: a.x.name + (taken[a.id] !== undefined ? side(a.o, a.x) : ''), pic: a.x.pic, id: a.id }); } });
    MOMENTS.forEach(m => { if (m.t > t && [10, 300, 720, 1080].includes(m.t)) l.set(m.name, { at: m.t, name: m.t === 1080 ? 'Lord' : m.name, what: m.t === 1080 ? 'evolves ' : m.t === 10 ? '' : 'open ', pic: m.pic }); });
    return [...l.values()].sort((a, b) => a.at - b.at).slice(0, 4);
  }, [from, t, taken]);

  return (
    <div {...root}>
      <section className="pl-top" aria-labelledby="mpT" ref={top}>
        <header className="pl-head"><h1 className="tp-t" id="mpT">Map and timers</h1></header>
        <div className="pl-board" ref={board} onClick={tap}>
          <Ground mark={mark} />
          <canvas className="mp-men" ref={cv} aria-hidden="true" />
          <Marks mark={mark} safe={safe} sel={sel} />
        </div>
        <div className="mp-dock">
          <About t={t} k={k} sel={sel} from={from} taken={taken} take={take} alive={id => setTaken(o => { const { [id]: _, ...rest } = o; return rest; })} />
          {!fast && <div className="mp-speed mp-set" role="group" aria-label="Match your own clock"><button type="button" title="5 seconds back" aria-label="5 seconds back" onClick={() => go(now.current - 5)}>-5 s</button><button type="button" title="5 seconds ahead" aria-label="5 seconds ahead" onClick={() => go(now.current + 5)}>+5 s</button></div>}
          <div className="mp-speed" role="group" aria-label="Speed"><button type="button" aria-pressed={fast} onClick={() => speed(true)}>Fast</button><button type="button" aria-pressed={!fast} title="Runs with your own match" onClick={() => speed(false)}>Real time</button></div>
        </div>
        <div className="pl-time mp-time">
          <button type="button" className="pl-play" aria-label={on ? 'Stop' : 'Play'} title={on ? 'Stop' : 'Play'} onClick={play}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={on ? 'M6 5h4v14H6zM14 5h4v14h-4z' : 'M7 4l13 8-13 8z'} /></svg><b className="mb-num" ref={face}>{clock(120)}</b></button>
          <div className="mp-track">
            <input ref={slide} type="range" min={0} max={FULL} step="any" defaultValue={toSlide(120)} style={{ '--at': `${(toSlide(120) / FULL) * 100}%` } as CSSProperties} aria-label="Match time" aria-valuetext={clock(t)} onChange={e => { setOn(false); go(toTime(+e.target.value)); }}
              onKeyDown={e => { const by = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5 }[e.key]; if (by) { e.preventDefault(); setOn(false); go(now.current + by); } }} />
          </div>
          <Moments k={k} go={jump} />
        </div>
      </section>

      <section className="mp-soon" aria-labelledby="mpS">
        <h2 className="pl-h" id="mpS">Coming up</h2>
        {soon.length ? <ol>{soon.map(s => <li key={s.name + s.at}><button type="button" disabled={!s.id} onClick={() => show({ kind: 'thing', id: s.id! })}>{s.pic === undefined ? <Men /> : <Close n={s.pic} s={44} />}<span><b>{s.name}</b><small>{s.what}in {clock(s.at - t)}</small></span><i className="mb-num">{clock(s.at)}</i></button></li>)}</ol>
          : <p>Nothing new. Everything is on the map, and it comes down to the next fight.</p>}
      </section>

      <Everything show={show} keys={look === 'b'} />
      <span className="sr" aria-live="polite">{on ? '' : `${clock(t)}. ${k < 0 ? '' : MOMENTS[k].say}`}</span>
    </div>
  );
}

const Ground = memo(function Ground({ mark }: { mark: string }) { const l = mark.split(','); return <Land gone={ALL.flatMap((a, i) => (a.o.patch ? [{ id: a.id, patch: a.o.patch, on: l[i] !== 'up' }] : []))} />; });

/** Rings under everything that is here, the time over what is coming, and a place to tap on each. */
const Marks = memo(function Marks({ mark, safe: kept, sel }: { mark: string; safe: string; sel: Sel }) {
  const l = mark.split(',');
  return (
    <>
      {KEEPS.map(t => { const n = +t.id.at(-1)! - 1, safe = kept[n] === '1', near = sel?.id === t.id; return (
        <button key={t.id} type="button" className={'pl-at mp-at mp-at--tower' + (safe ? ' is-safe' : '') + (near ? ' is-sel' : '') + (t.foe ? ' is-foe' : '')} style={spotStyle(t.at)} aria-pressed={near} aria-label={`${turretName(t.id)}${safe ? `, protected until ${clock(t.w.until)}` : ''}`} title={turretName(t.id)} data-kind="tower" data-id={t.id}><i /></button>); })}
      {BASE.at.map((p, n) => <button key={n} type="button" className={'pl-at mp-at mp-at--base' + (sel?.id === 'b' + n ? ' is-sel' : '')} style={spotStyle(p)} aria-pressed={sel?.id === 'b' + n} aria-label={n ? 'Enemy base' : 'Your base'} title={n ? 'Enemy base' : 'Your base'} data-kind="base" data-id={'b' + n}><i /></button>)}
      {ALL.map((a, i) => {
        const up = l[i] === 'up', soon = up ? '' : l[i], near = sel?.id === a.id, big = a.x.k === 'turtle' || a.x.k === 'lord';
        if (big && !up && !soon) return null; // both stand in the same pit, so only the one that is there or comes next
        if (a.x.k === 'lord' && !up && l[ALL.findIndex(b => b.id === 'turtle-0')]) return null;
        return (
          <button key={a.id} type="button" className={`pl-at mp-at mp-at--${a.x.tone}` + (up ? ' is-up' : '') + (near ? ' is-sel' : '') + (big ? ' mp-at--big' + (a.x.k === 'lord' ? ' is-lord' : '') : '')} style={spotStyle(a.o.p)} aria-pressed={near}
            aria-label={`${a.x.name}${side(a.o, a.x)}, ${up ? 'here now' : soon ? `comes at ${soon}` : 'not here'}`} title={a.x.name} data-kind="thing" data-id={a.id}>
            <i />{big && <Beast lord={a.x.k === 'lord'} />}{a.x.k === 'eye' && <Swirl />}
            {soon && <small>{soon}</small>}
          </button>
        );
      })}
    </>
  );
});

/** What is going on, or the thing you tapped. */
function About({ t, k, sel, from, taken, take, alive }: { t: number; k: number; sel: Sel; from: number[]; taken: Taken; take: (id: string) => void; alive: (id: string) => void }) {
  const box = (pic: number | undefined, name: string, when: string, text: string, key?: React.ReactNode) => <div className={'mp-about' + (key ? ' is-tap' : '')}>{pic === undefined ? <Men /> : <Close n={pic} s={52} />}<p><b>{name}<small>{when}</small></b>{text}</p>{key}</div>;
  if (sel?.kind === 'tower') { const w = TOWERS[+sel.id.at(-1)! - 1]; return box(w.pic, sel.id.length < 3 ? w.name : turretName(sel.id), t < w.until ? `Protected until ${clock(w.until)}` : 'Open to attack', w.gives); }
  if (sel?.kind === 'base') return box(BASE.pic, sel.id === 'b1' ? 'Enemy base' : 'Your base', '', BASE.gives);
  if (sel) {
    const i = ALL.findIndex(a => a.id === sel.id), { x, o, id } = ALL[i], f = from[i], gone = taken[id] !== undefined && taken[id] <= t && f > t;
    return box(x.pic, x.name + side(o, x), f <= t ? 'Here now' : f === Infinity ? 'Gone for this match' : `${gone ? 'Back' : 'Comes'} at ${clock(f)}, in ${clock(f - t)}`, x.gives,
      f <= t ? <button type="button" className="mb-key" onClick={() => take(id)}>Taken</button> : gone ? <button type="button" className="mb-key" onClick={() => alive(id)}>Undo</button> : undefined);
  }
  return k < 0 ? box(undefined, 'Start', clock(t), 'Buy your first item and walk to your lane. Nothing is on the map yet.') : box(MOMENTS[k].pic, MOMENTS[k].name, `From ${clock(MOMENTS[k].t)}`, MOMENTS[k].say);
}

const Moments = memo(function Moments({ k, go }: { k: number; go: (n: number) => void }) {
  const box = useRef<HTMLOListElement>(null), more = () => { const l = box.current!, fade = (s: string, hidden: number) => l.style.setProperty(s, `${Math.min(26, Math.max(0, hidden))}px`); fade('--l', l.scrollLeft); fade('--r', l.scrollWidth - l.clientWidth - l.scrollLeft); };
  useEffect(() => { const l = box.current!, s = l.children[Math.max(0, k)] as HTMLElement; l.scrollTo({ left: s.offsetLeft - (l.clientWidth - s.clientWidth) / 2, behavior: 'smooth' }); more(); }, [k]);
  return <div className="pl-rail"><ol className="pl-steps mp-steps" ref={box} onScroll={more} aria-label="Moments of the match">{MOMENTS.map((m, n) => <li key={m.t}><button type="button" aria-current={n === k ? 'step' : undefined} onClick={() => go(n)}><b className="mb-num">{clock(m.t)}</b><span>{m.short ?? m.name}</span></button></li>)}</ol></div>;
});

const Men = () => <span className="mp-pair" aria-hidden="true"><i /><i /></span>;
const Times = ({ first, back, every }: { first: number; back: number; every?: boolean }) => <p><small>First at</small><b className="mb-num">{clock(first)}</b><small>{every ? 'then every' : 'back after'}</small><b className="mb-num">{clock(back)}</b></p>;
const Group = ({ name, list, show }: { name: string; list: typeof THINGS; show: (s: Sel) => void }) => (
  <div className="mp-group mb-box"><h3>{name}</h3><ul>{list.map(x => <li key={x.k}><button type="button" onClick={() => show({ kind: 'thing', id: x.k + '-0' })}><Close n={x.pic} s={52} /><span><b>{x.name}</b><small>{x.gives}</small></span><Times first={x.first} back={x.back} /></button></li>)}</ul></div>
);

/** The whole list. It never changes, so the running clock leaves it alone. */
const Everything = memo(function Everything({ show, keys }: { show: (s: Sel) => void; keys?: boolean }) {
  const [at, setAt] = useState(0);
  return (
    <section className="mp-all" data-at={at} aria-labelledby="mpA">
      <h2 className="pl-h" id="mpA">Everything on the map</h2>
      {keys && <><div className="lo-keys ph-only" role="group" aria-label="Where on the map">{['River', 'Jungle', 'Lanes'].map((n, k) => <button key={n} type="button" aria-pressed={k === at} onClick={() => setAt(k)}>{n}</button>)}</div>
        <p className="mp-cols ph-only" aria-hidden="true"><span>First</span><span>{at === 2 ? 'Every' : 'Back after'}</span></p></>}
      <div>
        <Group name="River" list={THINGS.slice(0, 5)} show={show} />
        <Group name="Jungle" list={THINGS.slice(5)} show={show} />
        <div className="mp-group mb-box"><h3>Lanes</h3><ul>
          <li><div><Men /><span><b>Minions</b><small>{MINIONS.gives}</small></span><Times first={MINIONS.first} back={MINIONS.every} every /></div></li>
          {TOWERS.map(w => <li key={w.k}><button type="button" onClick={() => show({ kind: 'tower', id: 'm' + w.k })}><Close n={w.pic} s={52} /><span><b>{w.name}</b><small>{w.gives}</small></span><p><small>Protected until</small><b className="mb-num">{clock(w.until)}</b></p></button></li>)}
          <li><button type="button" onClick={() => show({ kind: 'base', id: 'b0' })}><Close n={BASE.pic} s={52} /><span><b>{BASE.name}</b><small>{BASE.gives}</small></span></button></li>
        </ul></div>
      </div>
      <p className="mp-note">Times for patch 2.2.38. The map is the game's own, made by Moonton.</p>
    </section>
  );
});
