// The planner's map: the picture, what is drawn on it, and the ten players you drag. Places are on the ground (plan.ts),
// view.ts puts them on the picture. Playing moves the players straight on the page, without React, so it stays smooth.
import { memo, useEffect, useImperativeHandle, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode, type Ref } from 'react';
import { H, LANES } from './data';
import { calm, Face, LaneIco } from './parts';
import { addInk, along, at, beast, clock, dist, dropInk, fallen, hitTurret, INKS, length, MARKS, MAX, moveTo, PITS, putAt, ring, seconds, setInk, setStep, simplify, smooth, takeOff, trip, TURRETS, turretName, walk, type Ink, type InkKind, type Plan, type Pt } from './plan';
import { band, ground, inkPath, PC, PHONE, see, shape, WIDE, type View } from './view';
import { Beast, Land, pictures } from './Land';
import { away, towerPatch } from './things';

export type ToolName = 'move' | 'heroes' | 'draw' | 'mark' | 'text' | 'turret' | 'point' | 'erase';
/** What the Draw tool makes: a circle is kept as an area. */
export interface Pen { k: Exclude<InkKind, 'mark' | 'text'> | 'circle'; c: number; m: number }
/** What the page asks of the map: the ground under a point of the screen (null outside the map), and to come closer. */
export interface BoardHandle { spot: (x: number, y: number) => Pt | null; zoom: (by: number) => void }
/** "Your Jungler", "Enemy Fanny" */
export const who = (p: Plan, i: number) => { const h = p.hero[i]; return `${i < 5 ? 'Your' : 'Enemy'} ${h === null ? LANES[i % 5].k : H[h].n}`; };

const SIGNS: ReactNode[] = [
  <path d="M5 3l8.500 10.500M19 3l-8.500 10.500M3.500 13.500l5 5M20.500 13.500l-5 5M5.500 19.500l2-2M18.500 19.500l-2-2" />,
  <path d="M12 3.500 22 20H2zM12 9.500v5M12 17v.200" />,
  <path d="M6 21.500V3.500M6 4.500h12.500l-3.500 4 3.500 4H6" />,
  <path d="M1.500 12S5.500 5.500 12 5.500 22.500 12 22.500 12 18.500 18.500 12 18.500 1.500 12 1.500 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />,
  <path d="M5 12.500l7-7 7 7M5 19.500l7-7 7 7" />,
  <path d="M12 2.500 20 5.500v6c0 5-3.500 8.500-8 10-4.500-1.500-8-5-8-10v-6z" />,
  <path d="M12 21c0-6-2-10-6.500-12.500M12 21c0-7 1-12 4.500-17M12 21c.500-5 3-8 7-9M3.500 21h17" />,
  <path d="M9 5 4 10l5 5M4.500 10H14a5.500 5.500 0 0 1 0 11h-3" />,
];
export const Sign = ({ m }: { m: number }) => <svg viewBox="0 0 24 24" aria-hidden="true">{SIGNS[m]}</svg>;
export const spotStyle = (p: Pt) => { const a = see(PC, p), b = see(PHONE, p); return { '--x': a.x, '--y': a.y, '--k': a.s, '--px': b.x, '--py': b.y, '--pk': b.s, zIndex: Math.round(a.y * 100) } as CSSProperties; };

const One = ({ x, v }: { x: Ink; v: View }) => <path className={x.k === 'zone' ? 'pl-zone' : 'pl-ink'} style={{ color: INKS[x.c] }} d={inkPath(v, x)} />;
const Inks = memo(function Inks({ ink, v }: { ink: Ink[]; v: View }) { return <>{ink.map((x, n) => (x.k === 'mark' || x.k === 'text' ? null : <One key={n} x={x} v={v} />))}</>; });
const Ways = memo(function Ways({ ways, v, dim }: { ways: Pt[][]; v: View; dim: (i: number) => boolean }) {
  return <>{ways.map((w, i) => w.length > 1 && <path key={i} className={'pl-way' + (i > 4 ? ' is-foe' : '') + (dim(i) ? ' is-dim' : '')} d={band(v, w, 0.35, 1.7)} />)}</>;
});

const TINY = { ...PC, fat: 3.4 };
/** A whole plan at a glance: the map with every walk in it. */
export const Thumb = memo(function Thumb({ plan }: { plan: Plan }) {
  const still = plan.steps.every((_, k) => plan.hero.every((_, i) => !walk(plan, k, i).length)); // nothing to see but where they stand
  return (
    <span className="pl-thumb" aria-hidden="true"><img src={pictures.mapSmall} alt="" loading="lazy" />
      <svg viewBox={`0 0 ${WIDE} ${WIDE / PC.aspect}`}>{plan.steps.map((_, k) => <Ways key={k} ways={plan.hero.map((_, i) => walk(plan, k, i))} v={TINY} dim={bright} />)}{still && plan.hero.map((_, i) => { const s = see(PC, at(plan, 0, i)); return !plan.out[i] && <circle key={i} className={'pl-dot' + (i > 4 ? ' is-foe' : '')} cx={s.x * WIDE} cy={(s.y * WIDE) / PC.aspect} r={26} />; })}</svg>
    </span>
  );
});
const bright = () => false;

export function Board({ plan, k, tool, pen, sel, me, playing, full, handle, onPlan, onSel, onStep, onEnd }: {
  plan: Plan; k: number; tool: ToolName; pen: Pen; sel: number | null; me: number | null; playing: boolean; full: boolean; handle: Ref<BoardHandle>;
  onPlan: (p: Plan) => void; onSel: (i: number | null) => void; onStep: (k: number) => void; onEnd: () => void;
}) {
  const box = useRef<HTMLDivElement>(null), toks = useRef<(HTMLButtonElement | null)[]>([]), time = useRef<HTMLElement>(null);
  const [v, setV] = useState<View>(PC), [live, setLive] = useState<{ i: number | null; n: number | null; pts: Pt[] } | null>(null);
  const [note, setNote] = useState<{ n: number | null; p: Pt; s: string } | null>(null); // the words being typed on the map
  // i is a player, n a mark or a note, neither is the ground
  const drag = useRef<{ i: number | null; n: number | null; x: number; y: number; dx: number; dy: number; pts: Pt[]; moved: boolean; frame: number } | null>(null);
  const step = plan.steps[k], down = fallen(plan, k), b = beast(step.t), read = me !== null, hands = tool === 'move' || tool === 'heroes';
  const dim = (i: number) => read && i !== me;

  useEffect(() => { // the same width the style sheet changes the picture at
    const el = box.current!.closest('.mb')!, o = new ResizeObserver(() => setV(el.clientWidth <= 600 ? PHONE : PC));
    o.observe(el); return () => o.disconnect();
  }, []);

  const share = (e: { clientX: number; clientY: number }, dx = 0, dy = 0): Pt => { const r = box.current!.getBoundingClientRect(); return ground(v, (e.clientX - dx - r.left) / r.width, (e.clientY - dy - r.top) / r.height); };
  const show = () => { const d = drag.current; if (d && !d.frame) d.frame = requestAnimationFrame(() => { d.frame = 0; if (drag.current === d) setLive({ i: d.i, n: d.n, pts: [...d.pts] }); }); };
  const start = (e: PointerEvent<HTMLElement>, i: number | null, from: Pt, n: number | null = null) => {
    if (e.button || playing || drag.current) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const r = box.current!.getBoundingClientRect(), s = see(v, from), ground = i === null && n === null;
    // a player is held where it was grabbed, so it doesn't jump under the finger
    drag.current = { i, n, x: e.clientX, y: e.clientY, dx: ground ? 0 : e.clientX - r.left - s.x * r.width, dy: ground ? 0 : e.clientY - r.top - s.y * r.height, pts: [from], moved: false, frame: 0 };
  };
  const rub = (p: Pt) => {
    let best = -1, near = v === PHONE ? 5 : 3.5;
    step.ink.forEach((x, n) => { if (x.k === 'mark' || x.k === 'text') return; const l = x.k === 'zone' ? smooth([...x.p, x.p[0]]) : smooth(x.p); for (const q of l) { const d = dist(q, p); if (d < near) { near = d; best = n; } } });
    if (best >= 0) onPlan(dropInk(plan, k, best));
  };
  const move = (e: PointerEvent) => {
    const d = drag.current; if (!d) return;
    if (!d.moved && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 5) return;
    d.moved = true;
    const p = share(e, d.dx, d.dy);
    if (tool === 'erase') return rub(p);
    if (tool === 'point') return shine(p);
    if (dist(d.pts[d.pts.length - 1], p) > 0.6) { d.pts.push(p); show(); }
  };
  const up = (e: PointerEvent) => {
    const d = drag.current; if (!d) return;
    cancelAnimationFrame(d.frame); drag.current = null; setLive(null);
    if (d.i !== null) { if (d.moved && d.pts.length > 1) { onPlan(moveTo(plan, k, d.i, d.pts)); onSel(d.i); } else if (!d.moved) onSel(sel === d.i ? null : d.i); return; }
    if (d.n !== null) { const x = step.ink[d.n]; if (d.moved && d.pts.length > 1) onPlan(setInk(plan, k, d.n, { p: [d.pts[d.pts.length - 1]] })); else if (x.k === 'text') setNote({ n: d.n, p: x.p[0], s: x.s! }); return; }
    if (tool === 'erase') { if (!d.moved) rub(share(e)); return; }
    if (tool === 'mark') return onPlan(addInk(plan, k, { k: 'mark', c: 0, m: pen.m, p: [share(e)] }));
    if (tool === 'text') return setNote({ n: null, p: share(e), s: '' });
    if (tool === 'draw' && d.moved && length(d.pts) > 2) onPlan(addInk(plan, k, drawn(d.pts)));
  };
  const drawn = (p: Pt[]): Ink => (pen.k === 'circle' ? { k: 'zone', c: pen.c, p: ring(p[0], dist(p[0], p[p.length - 1])) } : { k: pen.k, c: pen.c, p: simplify(p) });
  const write = (said: string | null) => { // null: changed your mind
    const s = said?.replace(/\s+/g, ' ').trim(), w = note; setNote(null);
    if (!w || s === undefined || s === w.s) return;
    onPlan(w.n === null ? addInk(plan, k, { k: 'text', c: pen.c, p: [w.p], s }) : s ? setInk(plan, k, w.n, { s }) : dropInk(plan, k, w.n));
  };
  // the pointer: a trail that fades by itself, drawn without React and never kept in the plan
  const trail = useRef<{ p: Pt; t: number }[]>([]), glow = useRef<SVGPathElement>(null), lit = useRef(0);
  const shine = (p: Pt) => {
    trail.current.push({ p, t: performance.now() });
    const paint = (now: number) => {
      const l = trail.current = trail.current.filter(x => now - x.t < 900 || (drag.current && x === trail.current.at(-1)));
      const end = l.at(-1)?.p, dot = end && shape(v, ring(end, 1.1 * v.fat));
      glow.current?.setAttribute('d', (l.length > 1 ? band(v, simplify(l.map(x => x.p), 0.3), 0.1, 1.1) : '') + (dot ?? ''));
      lit.current = l.length ? requestAnimationFrame(paint) : 0;
    };
    lit.current ||= requestAnimationFrame(paint);
  };
  useEffect(() => () => cancelAnimationFrame(lit.current), []);

  // full screen: the wheel, two fingers and the keys bring the map closer, a drag on the ground moves it
  const near = useRef({ s: 1, x: 0, y: 0 }), fingers = useRef(new Map<number, { x: number; y: number }>()), hold = useRef<{ x: number; y: number; far: number } | null>(null), panned = useRef(false);
  const rest = useRef(0);
  const lay = (s: number, x: number, y: number) => {
    const el = box.current!, w = (el.clientWidth * (s - 1)) / 2, h = (el.clientHeight * (s - 1)) / 2, keep = (n: number, m: number) => Math.min(m, Math.max(-m, n));
    near.current = { s, x: keep(x, w), y: keep(y, h) };
    el.style.transform = s === 1 ? '' : `translate(${near.current.x}px, ${near.current.y}px) scale(${s})`; el.classList.toggle('is-near', s > 1);
    el.classList.add('is-sliding'); clearTimeout(rest.current); rest.current = window.setTimeout(() => el.classList.remove('is-sliding'), 160);
    el.style.setProperty('--z', String(s ** -0.65)); // heroes and marks grow less than the ground, so a crowd comes apart
  };
  const zoom = (by: number, cx?: number, cy?: number, dx = 0, dy = 0) => { // the ground under the mouse or the fingers stays where it is, also while they move
    const { s, x, y } = near.current, to = Math.min(4, Math.max(1, s * by)), r = box.current!.getBoundingClientRect();
    const px = cx === undefined ? 0 : cx - (r.left + r.width / 2 - x), py = cy === undefined ? 0 : cy - (r.top + r.height / 2 - y);
    lay(to, px - ((px - dx - x) * to) / s, py - ((py - dy - y) * to) / s);
  };
  useImperativeHandle(handle, () => ({ zoom, spot: (x, y) => { const r = box.current!.getBoundingClientRect(); return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom ? share({ clientX: x, clientY: y }) : null; } }));
  useEffect(() => {
    if (!full) return;
    const el = box.current!.closest<HTMLElement>('.pl-top')!, wheel = (e: WheelEvent) => { if ((e.target as HTMLElement).closest('.pl-tray, .pl-steps')) return; e.preventDefault(); zoom(Math.exp(-e.deltaY * (e.deltaMode ? 0.05 : 0.0016)), e.clientX, e.clientY); };
    el.addEventListener('wheel', wheel, { passive: false });
    return () => { el.removeEventListener('wheel', wheel); fingers.current.clear(); hold.current = null; if (box.current) lay(1, 0, 0); };
  }, [full]);
  const middle = () => { const [a, b] = [...fingers.current.values()]; return b ? { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, far: Math.hypot(a.x - b.x, a.y - b.y) } : { x: a.x, y: a.y, far: 0 }; };
  const land = (e: PointerEvent) => { // before anything else on the map hears of it
    panned.current = false; if (!full) return;
    fingers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const two = fingers.current.size === 2, ground = hands && near.current.s > 1 && !(e.target as HTMLElement).closest('button, input');
    if (two) { cancel(); trail.current = []; }
    if (two || ground || e.button === 1) { hold.current = middle(); if (two || e.button === 1) { e.stopPropagation(); e.preventDefault(); } }
  };
  const slide = (e: PointerEvent) => {
    if (!full || !fingers.current.has(e.pointerId)) return;
    fingers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const from = hold.current; if (!from) return;
    const to = middle(); if (!panned.current && Math.hypot(to.x - from.x, to.y - from.y) < 5 && Math.abs(to.far - from.far) < 5) return;
    panned.current = true; hold.current = to; e.stopPropagation();
    zoom(from.far && to.far ? to.far / from.far : 1, to.x, to.y, to.x - from.x, to.y - from.y);
  };
  const lift = (e: PointerEvent) => { fingers.current.delete(e.pointerId); if (hold.current) hold.current = fingers.current.size && panned.current ? middle() : null; };

  const cancel = () => { const d = drag.current; if (d) cancelAnimationFrame(d.frame); drag.current = null; setLive(null); };
  const send = (e: React.MouseEvent) => { // the other way to move: pick a player, then tap where they go
    if (!hands || sel === null || read || playing || panned.current || (e.target as HTMLElement).closest('button, input')) return;
    onPlan(plan.out[sel] ? putAt(plan, k, sel, share(e)) : moveTo(plan, k, sel, [at(plan, k, sel), share(e)]));
  };
  const nudge = (i: number) => (e: KeyboardEvent) => {
    if ((e.key === 'Delete' || e.key === 'Backspace') && !read && !playing) { onSel(null); return onPlan(takeOff(plan, i)); }
    const by = ({ ArrowLeft: [-2, 0], ArrowRight: [2, 0], ArrowUp: [0, 2], ArrowDown: [0, -2] } as Record<string, Pt>)[e.key];
    if (e.key === 'Escape') return onSel(null);
    if (!by || read || playing) return;
    e.preventDefault();
    const p = at(plan, k, i), n = (x: number) => Math.min(97, Math.max(3, x));
    onSel(i); onPlan(moveTo(plan, k, i, [p, [n(p[0] + by[0]), n(p[1] + by[1])]]));
  };

  // One match clock for everyone: each player sets off when they have to, and the late ones come in after the time is up.
  const live2 = useRef({ plan, k, v }); live2.current = { plan, k, v };
  useEffect(() => {
    if (!playing) return;
    let j = Math.max(1, live2.current.k), frame = 0, timer = 0, off = false, w = 0, h = 0;
    const place = (p: Plan, n: number, t: number) => toks.current.forEach((el, i) => {
      if (!el) return;
      const q = trip(p, n, i), s = see(live2.current.v, q ? along(smooth(walk(p, n, i)), (t - q.leave) / q.takes) : at(p, n, i));
      el.style.transform = `translate(${s.x * w}px, ${s.y * h}px) translate(-50%, -86%) scale(${s.s * near.current.s ** -0.65})`; // over the style sheet's, in plain pixels: only the player's own layer moves
    });
    const run = () => {
      if (off) return;
      const { plan: p } = live2.current, n = j, to = p.steps[n].t, all = Array.from({ length: 10 }, (_, i) => trip(p, n, i)).filter(x => !!x);
      const from = all.length ? Math.min(...all.map(x => x.leave)) : to, end = to + Math.max(0, ...all.map(x => x.late)), last = all.length ? Math.min(4600, Math.max(1500, (end - from) * 170)) : 700;
      onStep(n); w = box.current!.clientWidth; h = box.current!.clientHeight;
      let t0 = 0;
      const tick = (now: number) => {
        if (off) return;
        t0 ||= now;
        const f = calm() ? 1 : Math.min(1, (now - t0) / last), t = from + (end - from) * f;
        place(p, n, t); const c = clock(t); if (time.current && time.current.textContent !== c) time.current.textContent = c;
        if (f < 1) frame = requestAnimationFrame(tick);
        else timer = window.setTimeout(() => { j++; if (j < p.steps.length) run(); else onEnd(); }, calm() ? 1600 : 750);
      };
      place(p, n, from); frame = requestAnimationFrame(tick);
    };
    run();
    return () => { off = true; cancelAnimationFrame(frame); clearTimeout(timer); toks.current.forEach(el => el?.style.removeProperty('transform')); };
  }, [playing]);

  const mine = live && live.i !== null ? live : null, ways = Array.from({ length: 10 }, (_, i) => (mine?.i === i ? (k ? smooth([...walk(plan, k, i), ...mine.pts]) : []) : walk(plan, k, i)));
  return (
    <div className={`pl-board is-${read ? 'read' : hands ? 'move' : `busy is-${tool}`}${playing ? ' is-playing' : ''}`} ref={box} onClick={send} onPointerDownCapture={land} onPointerMoveCapture={slide} onPointerUpCapture={lift} onPointerCancelCapture={lift}
      onPointerDown={e => { if (!hands && !read && tool !== 'turret' && !(e.target as HTMLElement).closest('button, input')) { start(e, null, share(e)); if (tool === 'point') shine(share(e)); } }} onPointerMove={move} onPointerUp={up} onPointerCancel={cancel}>
      <Land gone={[...away(step.t), ...[...down].map(id => ({ id, patch: towerPatch(id) }))].map(x => ({ ...x, on: true }))} near={full} />
      <svg className="pl-svg" viewBox={`0 0 ${WIDE} ${WIDE / v.aspect}`} preserveAspectRatio="none" aria-hidden="true">
        <Inks ink={step.ink} v={v} />
        <Ways ways={ways} v={v} dim={dim} />
        {live && live.i === null && live.n === null && live.pts.length > 1 && tool === 'draw' && <One x={drawn(live.pts)} v={v} />}
        <path className="pl-glow" ref={glow} />
      </svg>
      {step.ink.map((x, n) => { // one element for every tool, or a mark would drop in again when another one is chosen
        if ((x.k !== 'mark' && x.k !== 'text') || note?.n === n) return null;
        const mark = x.k === 'mark', name = mark ? `${MARKS[x.m!]} mark` : `Note "${x.s}"`, out = tool === 'erase' && !read, free = (hands || (tool === 'text' && !mark)) && !read;
        return <button key={n} type="button" className={'pl-at ' + (mark ? `pl-sign pl-sign--${x.m}` : 'pl-note') + (live?.n === n ? ' is-held' : '')} style={{ ...spotStyle(live?.n === n ? live.pts[live.pts.length - 1] : x.p[0]), ...(mark ? {} : { color: INKS[x.c] }) }} disabled={!out && !free} aria-label={out ? `Erase: ${name}` : name} title={out ? 'Erase' : free ? (mark ? 'Drag to move' : 'Drag to move, tap to change') : undefined}
          onPointerDown={e => { if (free) { e.stopPropagation(); start(e, null, x.p[0], n); } }} onClick={e => { if (out) onPlan(dropInk(plan, k, n)); else if (!e.detail && !mark) setNote({ n, p: x.p[0], s: x.s! }); }} onKeyDown={e => { if ((e.key === 'Delete' || e.key === 'Backspace') && free) onPlan(dropInk(plan, k, n)); }}>{mark ? <Sign m={x.m!} /> : x.s}</button>; })}
      {note && <input className="pl-at pl-note" style={{ ...spotStyle(note.p), color: INKS[note.n === null ? pen.c : step.ink[note.n]?.c ?? 0] }} defaultValue={note.s} maxLength={MAX.note} size={14} placeholder="Type, then Enter" aria-label="Note on the map" autoFocus autoComplete="off" enterKeyHint="done"
        onBlur={e => write(e.target.value)} onKeyDown={e => { e.stopPropagation(); if (e.key === 'Enter') e.currentTarget.blur(); else if (e.key === 'Escape') write(null); }} />}
      <button type="button" className={'pl-at pl-beast' + (b.up ? ' is-up' : '') + (b.name === 'Turtle' ? '' : ' is-lord')} style={spotStyle(PITS[step.pit])} disabled={read || playing} title={read ? undefined : 'Move it to the other pit'}
        aria-label={`${b.name}, ${b.up ? 'in' : `from ${clock(b.from)} in`} the ${step.pit ? 'bottom' : 'top'} pit${read ? '' : '. Move it to the other pit'}`} onClick={() => onPlan(setStep(plan, k, { pit: step.pit ? 0 : 1 }))}>
        <Beast lord={b.name !== 'Turtle'} />{!b.up && <small>{clock(b.from)}</small>}
      </button>
      {tool === 'turret' && !read && TURRETS.map(x => <button key={x.id} type="button" className={'pl-at pl-tower' + (x.foe ? ' is-foe' : '')} style={spotStyle(x.at)} aria-pressed={down.has(x.id)} aria-label={`${turretName(x.id)}, ${down.has(x.id) ? 'destroyed' : 'standing'}`} title={down.has(x.id) ? 'Put it back' : 'Destroy it'} onClick={() => onPlan(hitTurret(plan, k, x.id))} />)}
      {plan.hero.map((h, i) => {
        if (plan.out[i]) return null;
        const out = tool === 'erase' && !read, q = trip(plan, k, i), held = mine?.i === i;
        return (
          <button key={i} type="button" ref={el => { toks.current[i] = el; }} className={'pl-at pl-tok' + (i > 4 ? ' is-foe' : '') + (sel === i ? ' is-on' : '') + (held ? ' is-held' : '') + (dim(i) ? ' is-dim' : '')}
            style={spotStyle(held ? mine.pts[mine.pts.length - 1] : at(plan, k, i))} aria-pressed={sel === i} title={out ? `Take ${who(plan, i)} off the map` : who(plan, i)} tabIndex={(hands || out) && !read ? 0 : -1}
            aria-label={out ? `Take ${who(plan, i)} off the map` : `${who(plan, i)}${q ? `, walks ${Math.round(q.takes)} seconds${q.late ? `, ${q.late} seconds late` : ''}` : ''}. Drag to move, or use the arrow keys`}
            onPointerDown={e => { if (hands && !read) { e.stopPropagation(); start(e, i, at(plan, k, i)); } }} onKeyDown={nudge(i)} onClick={e => { if (out) { onSel(null); onPlan(takeOff(plan, i)); } else if (!e.detail && !read) onSel(sel === i ? null : i); /* Enter and Space; a tap is handled as it lifts */ }}>
            <i className="pl-ring" /><span className="pl-disc">{h === null ? <LaneIco n={LANES[i % 5].k} /> : <Face i={h} s={40} />}</span>
            {!!q?.late && !held && !playing && <small>{q.late} s late</small>}
          </button>
        );
      })}
      {playing && <b className="pl-clock mb-num" ref={time}>{clock(step.t)}</b>}
      {mine && k > 0 && <b className="pl-clock mb-num">{Math.round(seconds(plan, length(ways[mine.i!])))} s walk</b>}
    </div>
  );
}
