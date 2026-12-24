// The strategy planner: drag heroes over the map, step by step, write what each player does, and send it to the team.
// A plan is kept in this browser as soon as it is changed, and travels in the link itself, so nothing is stored by us.
import { memo, useCallback, useEffect, useMemo, useRef, useState, type PointerEvent as Press, type ReactNode } from 'react';
import { useBackClose } from '~/shell/useBackClose';
import { Board, Sign, Thumb, who, type BoardHandle, type Pen, type ToolName } from './Board';
import { H, LANES } from './data';
import { Close } from './Land';
import { clashes, type Draft } from './pairs';
import { Face, LaneIco } from './parts';
import { addStep, at as where, beast, clock, copyInk, CROSS, dropStep, fromCode, INKS, MARKS, MAX, newPlan, pack, parseClock, putAt, setHero, setStep, setTime, slotFor, stay, takeOff, toCode, trip, unpack, type Plan, type Pt } from './plan';
import { READY } from './plans';
import { HeroGrid, Sheet } from './tools';
import { useLook } from './useLook';
import './plan.css';

const IDS = H.map(h => h.id), KEY = 'ml-plans', DRAFT = 'ml-draft'; // the draft helper keeps its picks there
interface Kept { id: string; at: number; plan: unknown }
const kept = (): Kept[] => { try { const l: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]'); return Array.isArray(l) ? l.filter((x): x is Kept => !!x && typeof x.id === 'string' && typeof x.at === 'number' && !!unpack(x.plan, IDS)) : []; } catch { return []; } };
const draft = (): Draft | null => { try { const d = JSON.parse(sessionStorage.getItem(DRAFT) ?? '') as Draft, all = [...d.ally, ...d.enemy]; return d.ally.length === 5 && d.enemy.length === 5 && all.some(i => i !== null) && all.every(i => i === null || H[i]) ? d : null; } catch { return null; } };
const fresh = () => crypto.randomUUID?.() ?? String(Date.now());
const title = (p: Plan) => p.name.trim() || 'My plan';
const laneName = (i: number) => LANES[i % 5].name;

const PATHS = {
  move: 'M12 2.500v19M2.500 12h19M12 2.500l-3 3M12 2.500l3 3M12 21.500l-3-3M12 21.500l3-3M2.500 12l3-3M2.500 12l3 3M21.500 12l-3-3M21.500 12l-3 3', draw: 'M4 20l1-4.500L16.500 4l3.500 3.500L8.500 19zM14 6.500l3.500 3.500',
  mark: 'M12 21.500S5 14.800 5 9.700a7 7 0 0 1 14 0c0 5.100-7 11.800-7 11.800zM12 12a2.300 2.300 0 1 0 0-4.600 2.300 2.300 0 0 0 0 4.600z', erase: 'M8.500 19.500 3.500 14.500 14 4l6.500 6.500-9 9zM8 9.800l6.500 6.500M8.500 19.500h12',
  line: 'M3 17c4-9 7 3 11-5 2-4 4-5 7-5', arrow: 'M4 19 19 5M10 5h9v9', zone: 'M5 9c2-5 9-5 12-3s4 7 1 11-9 3-12 1-2-6-1-9z', undo: 'M8 4 3.500 8.500 8 13M4 8.500h10a6 6 0 0 1 0 12H9', redo: 'M16 4l4.500 4.500L16 13M20 8.500H10a6 6 0 0 0 0 12h5',
  heroes: 'M10 11.500a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2.500 20.500c.600-4 3.400-6 7.500-6 1.600 0 3 .300 4.200.900M18.500 14v7M15 17.500h7', text: 'M5 7.500V4.500h14v3M12 4.500v15M9 19.500h6', turret: 'M7 21l1.500-9h7L17 21M5.500 21h13M8.500 12 6.500 8.500V4h3v2h5V4h3v4.500L15.500 12',
  point: 'M5 3.500l14 7-6 2-2 6z', dash: 'M4 20l2.500-2.500M9 15l2.500-2.500M14 10l5-5M11.500 5H19v7.500', circle: 'M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17z', full: 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5', exit: 'M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5', near: 'M10.500 17a6.500 6.500 0 1 0 0-13 6.500 6.500 0 0 0 0 13zM15.500 15.500l5 5M10.500 7.800v5.400M7.800 10.500h5.400', far: 'M10.500 17a6.500 6.500 0 1 0 0-13 6.500 6.500 0 0 0 0 13zM15.500 15.500l5 5M7.800 10.500h5.400',
  edit: 'M4 20l1-4.500L16.500 4l3.500 3.500L8.500 19z', plus: 'M12 5v14M5 12h14', x: 'M7 7l10 10M17 7 7 17', bin: 'M4.500 7h15M9.500 7V4h5v3M6.500 7l1 13h9l1-13',
};
const I = ({ n }: { n: keyof typeof PATHS }) => <svg className="pl-i" viewBox="0 0 24 24" aria-hidden="true"><path d={PATHS[n]} /></svg>;
/** Each tool with its key on the keyboard. */
const TOOLS: [ToolName, string, string][] = [['move', 'Move', 'v'], ['heroes', 'Heroes', 'h'], ['draw', 'Draw', 'd'], ['mark', 'Mark', 'm'], ['text', 'Text', 't'], ['turret', 'Turrets', 'b'], ['point', 'Point', 'p'], ['erase', 'Erase', 'e']];
const PENS: [Pen['k'], string][] = [['arrow', 'Arrow'], ['dash', 'Dashed'], ['line', 'Line'], ['zone', 'Area'], ['circle', 'Circle']];
const COLOURS = ['White', 'Blue', 'Red', 'Yellow', 'Green', 'Purple'];
const lanesOf = (h: number) => H[h].l.map(l => LANES.findIndex(x => x.k === l));

/** What changed can be taken back. Everything typed in one box in one go is one change, or each letter would be one. */
function useHistory() {
  const [s, set] = useState(() => ({ past: [] as Plan[], now: newPlan(), next: [] as Plan[], touched: false, box: '' }));
  return {
    plan: s.now, touched: s.touched, back: s.past.length > 0, forth: s.next.length > 0,
    put: useCallback((now: Plan) => set(o => ({ past: [...o.past, o.now].slice(-80), now, next: [], touched: true, box: '' })), []),
    type: useCallback((box: string, f: (p: Plan) => Plan) => set(o => ({ past: o.box === box ? o.past : [...o.past, o.now].slice(-80), now: f(o.now), next: [], touched: true, box })), []),
    load: useCallback((now: Plan) => set({ past: [], now, next: [], touched: false, box: '' }), []),
    undo: useCallback(() => set(o => (o.past.length ? { past: o.past.slice(0, -1), now: o.past[o.past.length - 1], next: [o.now, ...o.next], touched: true, box: '' } : o)), []),
    redo: useCallback(() => set(o => (o.next.length ? { past: [...o.past, o.now], now: o.next[0], next: o.next.slice(1), touched: true, box: '' } : o)), []),
  };
}

export function Planner() {
  const { plan, touched, back, forth, put, type, load, undo, redo } = useHistory();
  const [at, setAt] = useState(1), [sel, setSel] = useState<number | null>(null), [tool, setTool] = useState<ToolName>('move'), [pen, setPen] = useState<Pen>({ k: 'arrow', c: 0, m: 0 });
  const [playing, setPlaying] = useState(false), [sheet, setSheet] = useState<'hero' | 'plans' | 'send' | 'step' | null>(null), [me, setMe] = useState<number | null>(null);
  const [mine, setMine] = useState<Kept[]>([]), [note, setNote] = useState<{ text: string; undo?: () => void } | null>(null), [picks, setPicks] = useState<Draft | null>(null);
  const [full, setFull] = useState(false), [foe, setFoe] = useState(false), [carry, setCarry] = useState<Carry | null>(null);
  const id = useRef(''), top = useRef<HTMLElement>(null), root = useRef<HTMLDivElement>(null), board = useRef<BoardHandle>(null), ghost = useRef<HTMLDivElement>(null), from = useRef(''), own = useRef(false);
  own.current = touched;
  const k = Math.min(at, plan.steps.length - 1), step = plan.steps[k], close = useCallback(() => setSheet(null), []);
  const { look, root: choice } = useLook('mb pl'), [lane, setLane] = useState(0);
  const say = (text: string, undoIt?: () => void) => setNote({ text, undo: undoIt });

  const open = useCallback((p: Plan, name = '') => { id.current = name || fresh(); load(p); setAt(Math.min(1, p.steps.length - 1)); setSel(null); setPlaying(false); setTool('move'); }, [load]);
  // what the page opens on: the plan in the link, the draft just made, the last plan worked on, or an empty one
  useEffect(() => {
    let gone = false;
    const read = async () => {
      const q = new URLSearchParams(location.hash.slice(1)), code = q.get('p');
      if (!code) return false;
      if (code === from.current && own.current) { history.replaceState(history.state, '', location.pathname); return true; } // Back to the link you started from: your own changes stay
      const p = await fromCode(code, IDS), one = q.get('me');
      if (gone) return true;
      if (p) { from.current = code; open(p); setMe(one !== null && /^[0-4]$/.test(one) ? +one : null); } else say('That link is broken or cut short. Ask for it again.');
      return !!p;
    };
    const list = kept(); setMine(list); setPicks(draft());
    read().then(ok => {
      if (ok || gone) return;
      const d = new URLSearchParams(location.search).has('draft') ? draft() : null, last = list[0];
      if (d) { open({ ...newPlan(), hero: [...d.ally, ...d.enemy] }); history.replaceState(history.state, '', location.pathname); } else if (last) open(unpack(last.plan, IDS)!, last.id); else id.current = fresh();
    });
    const again = () => { read(); };
    addEventListener('hashchange', again);
    return () => { gone = true; removeEventListener('hashchange', again); };
  }, [open]);

  useEffect(() => { // kept as you go
    if (!touched) return;
    if (location.hash) history.replaceState(history.state, '', location.pathname); // it is your own copy now
    const t = setTimeout(() => {
      const list = [{ id: id.current, at: Date.now(), plan: pack(plan, IDS) }, ...kept().filter(x => x.id !== id.current)];
      try { localStorage.setItem(KEY, JSON.stringify(list)); setMine(list); } catch { say('This browser will not let the page save. Copy the link to keep your plan.'); }
    }, 400);
    return () => clearTimeout(t);
  }, [plan, touched]);
  useEffect(() => { if (!note) return; const t = setTimeout(() => setNote(null), note.undo ? 8000 : 4500); return () => clearTimeout(t); }, [note]);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const at = e.target as HTMLElement, c = e.key.toLowerCase();
      if (at.closest('input, textarea, dialog') || document.querySelector('dialog[open]') || e.altKey) return;
      if (e.ctrlKey || e.metaKey) { if (me === null && (c === 'z' || c === 'y')) { e.preventDefault(); if (c === 'y' || e.shiftKey) redo(); else undo(); } return; }
      if (c === 'f') return setFull(o => !o);
      if (c === 'escape' && full) return setFull(false); // a browser's own full screen hears it first
      if (c === ' ' && !at.closest('button, a')) { e.preventDefault(); return keys.current.play(); }
      const t = me === null && TOOLS.find(x => x[2] === c); if (t) keys.current.pickTool(t[0]);
    };
    addEventListener('keydown', key); return () => removeEventListener('keydown', key);
  }, [undo, redo, me, full]);

  // Full screen is the browser's own where there is one. An iPhone has none for a page, so there it lies over everything as a popover.
  useBackClose(full, useCallback(() => setFull(false), []));
  useEffect(() => {
    if (!full) return;
    const el = root.current!; let own = false, off = false;
    const change = () => { if (document.fullscreenElement === el) own = true; else if (own) setFull(false); };
    const over = () => { if (off || !el.showPopover) return; el.popover = 'manual'; el.showPopover(); };
    document.addEventListener('fullscreenchange', change);
    if (el.requestFullscreen) el.requestFullscreen().catch(over); else over();
    return () => { off = true; document.removeEventListener('fullscreenchange', change); if (document.fullscreenElement === el) document.exitFullscreen().catch(() => {}); el.removeAttribute('popover'); };
  }, [full]);

  const go = (n: number) => { setPlaying(false); setAt(n); };
  const play = () => { if (playing) return setPlaying(false); if (k >= plan.steps.length - 1) setAt(1); setSel(null); top.current?.scrollIntoView({ block: 'nearest' }); setPlaying(true); };
  const choose = (i: number) => { setSel(i); setSheet('hero'); };
  const pickTool = (t: ToolName) => { setTool(t); setSel(null); if (t !== 'move' && !full) requestAnimationFrame(() => top.current?.querySelector('.pl-ctx, .pl-tray')?.scrollIntoView({ block: 'nearest', behavior: 'smooth' })); /* on a short phone its row lies under the bottom bar */ };
  const keys = useRef({ play, pickTool }); keys.current = { play, pickTool };
  const say5 = (i: number, q: string) => { const v = q.replace(/\s*\n\s*/g, ' '); type(`say${k}-${i}`, p => setStep(p, k, { say: p.steps[k].say.map((x, j) => (j === i ? v : x)) })); };

  // a hero or a lane from the tray, onto the map: dropped where you want it, or tapped to stand on its lane
  const place = (c: Carry, to: Pt | null) => {
    const i = c.h === undefined ? c.i! : slotFor(plan, c.h, foe, lanesOf(c.h), sel !== null && (!to || plan.hero[sel] === null) ? sel : null), old = plan.hero[i];
    let p = c.h === undefined ? plan : setHero(plan, i, c.h);
    if (to) p = putAt(p, k, i, to); else if (c.h === undefined) { if (plan.out[i]) put(putAt(plan, k, i, where(plan, k, i))); return setSel(sel === i ? null : i); } // off the map: a tap brings them back
    put(p); setSel(null);
    if (c.h !== undefined && old !== null && old !== c.h && sel !== i) say(`${H[c.h].n} takes the place of ${H[old].n}.`, undo);
  };
  const dragged = useRef(false);
  const grab = (e: Press, c: Carry) => {
    dragged.current = false; if (e.button || playing) return;
    const { clientX: x0, clientY: y0, pointerId: id } = e, up = e.pointerType === 'mouse' ? 0 : 46; let on = false; // over the finger, not under it
    const show = (m: { clientX: number; clientY: number }) => { const g = ghost.current, r = top.current!.getBoundingClientRect(); if (g) g.style.transform = `translate(${m.clientX - r.left}px, ${m.clientY - r.top - up}px) translate(-50%, -50%)`; };
    const move = (m: PointerEvent) => { if (m.pointerId !== id) return; if (!on && Math.hypot(m.clientX - x0, m.clientY - y0) > 7) { on = dragged.current = true; setCarry(c); } if (on) requestAnimationFrame(() => show(m)); };
    const end = (m: PointerEvent) => {
      if (m.pointerId !== id) return;
      removeEventListener('pointermove', move); removeEventListener('pointerup', end); removeEventListener('pointercancel', end); setCarry(null);
      const to = on && m.type === 'pointerup' ? board.current!.spot(m.clientX, m.clientY - up + 16) : null; if (to) placed.current(c, to); // it stands on its feet
    };
    addEventListener('pointermove', move); addEventListener('pointerup', end); addEventListener('pointercancel', end);
  };
  const placed = useRef(place); placed.current = place;
  // the panel's own handlers never change, or picking up a hero would draw all 134 of them again
  const now = { grab, tap: (c: Carry) => { if (!dragged.current) place(c, null); }, setFoe: (f: boolean) => { setFoe(f); setSel(null); }, close: () => pickTool('move'),
    all: () => put({ ...plan, out: plan.out.map((o, i) => ((i > 4) === foe ? false : o)) }), none: () => { let p = plan; for (let i = 0; i < 5; i++) p = takeOff(p, i + (foe ? 5 : 0)); put(p); setSel(null); } };
  const latest = useRef(now); latest.current = now;
  const hands = useMemo<typeof now>(() => ({ grab: (e, c) => latest.current.grab(e, c), tap: c => latest.current.tap(c), setFoe: f => latest.current.setFoe(f), close: () => latest.current.close(), all: () => latest.current.all(), none: () => latest.current.none() }), []);
  const onStep = useCallback((n: number) => setAt(n), []), onEnd = useCallback(() => setPlaying(false), []);
  const hot = useMemo(() => clashes({ ally: plan.hero.slice(0, 5), enemy: plan.hero.slice(5), ban: [] }, 3), [plan.hero]);
  const trips = Array.from({ length: 10 }, (_, i) => trip(plan, k, i)), read = me !== null, big = beast(step.t);
  const sq = sel === null ? null : trips[sel];

  const off = sel !== null && plan.out[sel], order = sel !== null && sel < 5 && !off;
  const HINTS: Partial<Record<ToolName, string>> = { move: plan.out.every(Boolean) ? 'Nobody is here yet. Open Heroes to place them.' : k ? 'Drag a hero to draw where they walk.' : 'Drag everyone to where they start.', text: 'Tap the map and type.', turret: 'Tap a turret to destroy it. Tap again to put it back.', point: 'Hold and move to show your team where to look.', erase: 'Tap anything on the map to remove it.' };
  const Inks = <div className="pl-set pl-inks" role="group" aria-label="Colour">{INKS.map((c, n) => <button key={c} type="button" aria-pressed={pen.c === n} aria-label={COLOURS[n]} title={COLOURS[n]} onClick={() => setPen({ ...pen, c: n })}><i style={{ background: c }} /></button>)}</div>;
  const Context = tool === 'heroes' ? null : (
    <div className={'pl-ctx is-' + tool}>
      {tool === 'text' && Inks}
      {HINTS[tool] && !(tool === 'move' && sel !== null) && <p>{HINTS[tool]}</p>}
      {tool === 'erase' && step.ink.length > 0 && <button type="button" className="pl-mini" onClick={() => put(setStep(plan, k, { ink: [] }))}><I n="bin" />Clear drawings</button>}
      {tool === 'move' && sel !== null && <>
        <button type="button" className="pl-who" onClick={() => setSheet('hero')} aria-label={`${who(plan, sel)}. Choose another hero`}>{plan.hero[sel] === null ? <span className="pl-lane"><LaneIco n={LANES[sel % 5].k} /></span> : <Face i={plan.hero[sel]!} s={36} />}<span><b>{plan.hero[sel] === null ? laneName(sel) : H[plan.hero[sel]!].n}</b><small>{plan.hero[sel] === null ? 'Choose a hero' : 'Change hero'}</small></span></button>
        {order && <input className="pl-order" type="text" value={step.say[sel]} maxLength={MAX.say} placeholder="Their order" aria-label={`Order for ${who(plan, sel)}`} autoComplete="off" onChange={e => say5(sel, e.target.value)} />}
        {sq && <button type="button" className="pl-mini" title="Clear their walk" onClick={() => put(stay(plan, k, sel))}><I n="x" /><span>Clear walk</span></button>}
        <button type="button" className="pl-mini" title="Take off the map (Delete)" onClick={() => { put(takeOff(plan, sel)); setSel(null); }}><I n="bin" /><span>Take off</span></button>
      </>}
      {tool === 'draw' && <>
        <div className="pl-set" role="group" aria-label="What to draw">{PENS.map(([n, t]) => <button key={n} type="button" aria-pressed={pen.k === n} title={t} onClick={() => setPen({ ...pen, k: n })}><I n={n} /><span>{t}</span></button>)}</div>
        {Inks}
      </>}
      {tool === 'mark' && <div className="pl-set pl-signs" role="group" aria-label="Which mark">{MARKS.map((t, n) => <button key={t} type="button" aria-pressed={pen.m === n} title={t} onClick={() => setPen({ ...pen, m: n })}><Sign m={n} /><span>{t}</span></button>)}</div>}
    </div>
  );
  const Actions = (
    <div className="pl-acts" role="group" aria-label="Plan">
      {!read && <><button type="button" title="Undo (Ctrl+Z)" disabled={!back} onClick={undo}><I n="undo" />Undo</button><button type="button" title="Redo (Ctrl+Y)" disabled={!forth} onClick={redo}><I n="redo" />Redo</button></>}
      {full && <><button type="button" title="Zoom in (mouse wheel or two fingers)" onClick={() => board.current?.zoom(1.5)}><I n="near" />Near</button><button type="button" title="Zoom out" onClick={() => board.current?.zoom(1 / 1.5)}><I n="far" />Far</button></>}
      <button type="button" title={full ? 'Leave full screen (F)' : 'Full screen (F)'} onClick={() => setFull(!full)}><I n={full ? 'exit' : 'full'} />{full ? 'Exit' : 'Full screen'}</button>
    </div>
  );

  return (
    <div {...choice} className={choice.className + (read ? ' is-one' : '') + (full ? ' is-full' : '') + (carry ? ' is-carrying' : '')} ref={root}>
      <section className="pl-top" aria-labelledby="plT" ref={top}>
        <header className="pl-head"><h1 className="tp-t" id="plT">Strategy planner</h1></header>
        <Board plan={plan} k={k} tool={tool} pen={pen} sel={sel} me={me} playing={playing} full={full} handle={board} onPlan={put} onSel={setSel} onStep={onStep} onEnd={onEnd} />
        {!read && <div className="pl-tools" role="group" aria-label="Tools">{TOOLS.map(([n, t, c]) => <button key={n} type="button" className={'is-' + n} aria-pressed={tool === n} title={`${t} (${c.toUpperCase()})`} onClick={() => pickTool(n)}><I n={n as keyof typeof PATHS} />{t}</button>)}</div>}
        {!read && tool === 'heroes' && <Tray plan={plan} foe={foe} sel={sel} {...hands} />}
        <div className="pl-dock">
          {read ? <p className="pl-youare">{plan.hero[me] === null ? <span className="pl-lane"><LaneIco n={LANES[me].k} /></span> : <Face i={plan.hero[me]!} s={44} />}<span>You play <b>{plan.hero[me] === null ? laneName(me) : H[plan.hero[me]!].n}</b>{plan.name && <> in {plan.name}</>}</span></p> : Context}
          {Actions}
          <div className="pl-go">{read ? <button type="button" className="mb-key" onClick={() => setMe(null)}>See the whole plan</button> : <><button type="button" className="mb-key" onClick={() => setSheet('plans')}>Plans</button><button type="button" className="mb-key mb-key--red" onClick={() => setSheet('send')}>Send</button></>}</div>
        </div>
        <div className="pl-time">
          <button type="button" className="pl-play" aria-label={playing ? 'Stop' : 'Play the plan'} title={playing ? 'Stop' : 'Play the plan'} disabled={plan.steps.length < 2} onClick={play}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={playing ? 'M6 5h4v14H6zM14 5h4v14h-4z' : 'M7 4l13 8-13 8z'} /></svg></button>
          <Steps plan={plan} k={k} read={read} on={go} edit={() => setSheet('step')} add={() => { put(addStep(plan, k)); go(k + 1); }} />
        </div>
        {carry && <div className={'pl-ghost' + ((carry.i ?? (foe ? 5 : 0)) > 4 ? ' is-foe' : '')} ref={ghost} aria-hidden="true"><span className="pl-disc">{carry.h !== undefined ? <Face i={carry.h} s={48} /> : plan.hero[carry.i!] !== null ? <Face i={plan.hero[carry.i!]!} s={48} /> : <LaneIco n={LANES[carry.i! % 5].k} />}</span></div>}
      </section>

      <section className="pl-orders" aria-labelledby="plO">
        {me !== null ? <Mine plan={plan} me={me} k={k} on={go} /> : <>
          <div>
            <h2 className="pl-h" id="plO">What everyone does by {clock(step.t)}</h2>
            {look === 'b' && <div className="lo-keys pl-pick ph-only" role="group" aria-label="Whose order">{LANES.map((l, i) => { const h = plan.hero[i]; return <button key={l.k} type="button" aria-pressed={i === lane} onClick={() => setLane(i)}>{h === null ? <LaneIco n={l.k} /> : <Face i={h} s={32} />}<span>{h === null ? l.k : H[h].n}</span>{step.say[i] && <i className="pl-has" role="img" aria-label="has an order" />}</button>; })}</div>}
            <ul className="pl-list mb-box">{LANES.map((l, i) => {
              const h = plan.hero[i], q = trips[i];
              return (
                <li key={l.k} className={(sel === i ? 'is-on' : '') + (lane === i ? ' is-open' : '')}>
                  <button type="button" className="pl-face" aria-label={`${l.name}: ${h === null ? 'choose a hero' : `${H[h].n}, change`}`} onClick={() => choose(i)}>{h === null ? <span className="pl-lane"><LaneIco n={l.k} /></span> : <Face i={h} s={44} />}<span><b>{h === null ? l.name : H[h].n}</b><small>{h === null ? 'Choose a hero' : l.name}</small></span></button>
                  <div className="pl-say" data-v={step.say[i]}><textarea rows={1} value={step.say[i]} maxLength={MAX.say} placeholder="What should they do?" aria-label={`Order for ${h === null ? l.name : H[h].n}`} autoComplete="off" onChange={e => say5(i, e.target.value)} /></div>
                  {plan.out[i] ? <p className="pl-leave">Not on the map</p> : <Leaves q={q} first={!k} />}
                </li>
              );
            })}</ul>
            <Pace plan={plan} on={cross => put({ ...plan, cross })} />
          </div>
          <aside>
            <h2 className="pl-h">Enemy team</h2>
            <ul className="pl-foes">{LANES.map((l, j) => { const h = plan.hero[j + 5]; return <li key={l.k}><button type="button" aria-label={`Enemy ${l.name}: ${h === null ? 'choose a hero' : `${H[h].n}, change`}`} onClick={() => choose(j + 5)}>{h === null ? <span className="pl-lane"><LaneIco n={l.k} /></span> : <Face i={h} s={52} />}<span>{h === null ? l.k : H[h].n}</span></button></li>; })}</ul>
            {picks && plan.hero.every(h => h === null) && <button type="button" className="mb-key pl-draft" onClick={() => put({ ...plan, hero: [...picks.ally, ...picks.enemy] })}>Use my last draft</button>}
            {hot.length > 0 && <><h3 className="pl-h pl-h--s">Matchups to watch</h3>
              <ul className="pl-hot">{hot.map(({ a, e, v }) => { const [x, y] = v > 0 ? [a, e] : [e, a]; return <li key={a + '-' + e}><Face i={x} s={36} /><p><b>{H[x].n}</b> beats {H[y].n}<small className={v < 0 ? 'is-bad' : ''}>{v > 0 ? 'Good for you' : 'Keep them apart'}, {Math.abs(v).toFixed(1)} more wins in 100</small></p></li>; })}</ul></>}
          </aside>
        </>}
      </section>

      <Sheet open={sheet === 'hero' && sel !== null} close={close} label="Choose a hero" wide>
        {sel !== null && <><h2 className="sh-t">{sel < 5 ? 'Your' : 'Enemy'} {laneName(sel)}</h2>
          {plan.hero[sel] !== null && <button type="button" className="mb-key dr-drop" onClick={() => { put(setHero(plan, sel, null)); close(); }}>Remove {H[plan.hero[sel]!].n}</button>}
          <HeroGrid key={sel} lane={LANES[sel % 5].k} off={new Set(plan.hero.filter(h => h !== null))} on={h => { put(setHero(plan, sel, h)); close(); }} /></>}
      </Sheet>
      <Sheet open={sheet === 'step'} close={close} label="This step">
        <StepSheet key={k} plan={plan} k={k} on={put} type={type} drop={() => { const old = plan; put(dropStep(plan, k)); go(Math.max(0, k - 1)); close(); say(`"${step.name}" is gone.`, () => { put(old); setAt(k); }); }} />
      </Sheet>
      <Sheet open={sheet === 'plans'} close={close} label="Plans" wide>
        <Plans mine={mine} now={id.current} open={(p, name) => { close(); setMe(null); open(p, name); if (p === BARE) setTool('heroes'); }}
          drop={x => { const list = kept().filter(y => y.id !== x.id); localStorage.setItem(KEY, JSON.stringify(list)); setMine(list); if (x.id === id.current) open(newPlan()); say('Plan deleted.', () => { const back = [x, ...kept()].sort((a, b) => b.at - a.at); localStorage.setItem(KEY, JSON.stringify(back)); setMine(back); }); }} />
      </Sheet>
      <Sheet open={sheet === 'send'} close={close} label="Send the plan">
        {sheet === 'send' && <Send plan={plan} k={k} type={type} say={say} />}
      </Sheet>
      <p className={'pl-toast' + (note ? ' is-on' : '')} role="status">{note?.text}{note?.undo && <button type="button" onClick={() => { note.undo!(); setNote(null); }}>Undo</button>}</p>
      <span className="sr" aria-live="polite">{`${step.name}, ${clock(step.t)}. ${big.name} ${big.up ? 'is up' : `at ${clock(big.from)}`}`}</span>
    </div>
  );
}

type Type = (box: string, f: (p: Plan) => Plan) => void;
/** What is being dragged out of the tray: a hero, or a player who is already in the team. */
interface Carry { h?: number; i?: number }
/** The heroes, to drag onto the map or to tap. The five of a team stand on top: tap one and the next hero takes that place. */
const Tray = memo(function Tray({ plan, foe, setFoe, sel, grab, tap, all, none, close }: { plan: Plan; foe: boolean; setFoe: (f: boolean) => void; sel: number | null; grab: (e: Press, c: Carry) => void; tap: (c: Carry) => void; all: () => void; none: () => void; close: () => void }) {
  const team = LANES.map((_, i) => i + (foe ? 5 : 0)), gone = team.some(i => plan.out[i]);
  return (
    <div className={'pl-tray' + (foe ? ' is-foe' : '')}>
      <div className="pl-side"><div className="pl-set" role="group" aria-label="Team"><button type="button" aria-pressed={!foe} onClick={() => setFoe(false)}>Your team</button><button type="button" aria-pressed={foe} onClick={() => setFoe(true)}>Enemy</button></div><button type="button" className="pl-shut" aria-label="Close" title="Close" onClick={close}><I n="x" /></button></div>
      <ul className="pl-five">{team.map(i => { const h = plan.hero[i], l = LANES[i % 5]; return <li key={i}><button type="button" className={plan.out[i] ? 'is-out' : ''} aria-pressed={sel === i} aria-label={`${l.name}: ${h === null ? 'no hero' : H[h].n}${plan.out[i] ? ', not on the map' : ''}`} onPointerDown={e => grab(e, { i })} onClick={() => tap({ i })}><span className="pl-disc">{h === null ? <LaneIco n={l.k} /> : <Face i={h} s={40} />}</span><span>{h === null ? l.k : H[h].n}</span></button></li>; })}</ul>
      <p className="pl-how">{sel === null ? 'Drag a hero in, or tap one.' : `Now tap a hero for ${laneName(sel)}.`}<button type="button" onClick={gone ? all : none}>{gone ? 'Put all five back' : 'Take all off'}</button></p>
      <HeroGrid key={sel ?? 'all'} hint="Search" lane={sel === null ? 'All' : LANES[sel % 5].k} on={h => tap({ h })} grab={(e, h) => grab(e, { h })} mine={h => { const i = plan.hero.indexOf(h); return i < 0 ? '' : i < 5 ? 'is-mine' : 'is-mine is-foe'; }} />
    </div>
  );
});

/** The plan's moments in a row, on the match clock. The open one has a pencil: tap it again to change it. */
function Steps({ plan, k, read, on, edit, add }: { plan: Plan; k: number; read: boolean; on: (k: number) => void; edit: () => void; add: () => void }) {
  const box = useRef<HTMLOListElement>(null), more = () => { const l = box.current!, fade = (side: string, hidden: number) => l.style.setProperty(side, `${Math.min(26, Math.max(0, hidden))}px`); fade('--l', l.scrollLeft); fade('--r', l.scrollWidth - l.clientWidth - l.scrollLeft); };
  useEffect(() => { const l = box.current!, s = l.children[k] as HTMLElement; l.scrollTo({ left: s.offsetLeft - (l.clientWidth - s.clientWidth) / 2, behavior: 'smooth' }); more(); }, [k, plan.steps.length]);
  return (
    <div className="pl-rail"><ol className="pl-steps" ref={box} onScroll={more} aria-label="Steps">
      {plan.steps.map((s, n) => {
        const b = beast(s.t), before = n ? beast(plan.steps[n - 1].t) : null, comes = b.up && (!before?.up || before.name !== b.name);
        return <li key={n}><button type="button" aria-current={n === k ? 'step' : undefined} title={n === k && !read ? 'Change this step' : undefined} onClick={() => (n === k && !read ? edit() : on(n))}><b className="mb-num">{clock(s.t)}{comes && <Close n={b.name === 'Turtle' ? 0 : 1} s={24} />}</b><span>{s.name || `Step ${n + 1}`}</span>{n === k && !read && <I n="edit" />}</button></li>;
      })}
      {!read && plan.steps.length < MAX.steps && <li className="pl-more"><button type="button" onClick={add}><I n="plus" />Add step</button></li>}
    </ol></div>
  );
}

const Leaves = ({ q, first }: { q: ReturnType<typeof trip>; first?: boolean }) => (
  <p className={'pl-leave' + (q?.late ? ' is-late' : '')}>{first ? 'Starts here' : !q ? 'Stays' : q.late ? <><b>{q.late} s late</b><small>Walks {Math.round(q.takes)} s</small></> : <><b>Leave at {clock(q.leave)}</b><small>Walks {Math.round(q.takes)} s</small></>}</p>
);

/** Nobody publishes how fast heroes walk, so the page says what it assumes and lets you put your own number in. */
function Pace({ plan, on }: { plan: Plan; on: (s: number) => void }) {
  const [open, setOpen] = useState(false), [v, setV] = useState('');
  const set = () => { const n = Math.round(+v); if (n >= 15 && n <= 120) on(n); setOpen(false); };
  return (
    <div className="pl-pace">
      {open ? <form onSubmit={e => { e.preventDefault(); set(); }}><label htmlFor="plP">Seconds from your base to theirs through Mid</label><input id="plP" type="text" inputMode="numeric" value={v} autoFocus onChange={e => setV(e.target.value.replace(/\D/g, '').slice(0, 3))} /><button type="submit" className="mb-key">Save</button></form>
        : <p>Walking times are an estimate, {plan.cross} seconds from base to base{plan.cross === CROSS ? ' without boots' : ' by your own number'}. <button type="button" onClick={() => { setV(String(plan.cross)); setOpen(true); }}>Change it</button></p>}
    </div>
  );
}

/** What one player sees: their own orders from start to end. */
const Mine = ({ plan, me, k, on }: { plan: Plan; me: number; k: number; on: (k: number) => void }) => (
  <div className="pl-mine">
    <h2 className="pl-h" id="plO">Your part, step by step</h2>
    <ol className="mb-box">{plan.steps.map((s, n) => <li key={n}><button type="button" aria-current={n === k ? 'step' : undefined} onClick={() => on(n)}><b className="mb-num">{clock(s.t)}</b><span><b>{s.name || `Step ${n + 1}`}</b><small>{s.say[me] || (n && !trip(plan, n, me) ? 'Stay where you are.' : 'Follow your line on the map.')}</small></span><Leaves q={trip(plan, n, me)} first={!n} /></button></li>)}</ol>
  </div>
);

function StepSheet({ plan, k, on, type, drop }: { plan: Plan; k: number; on: (p: Plan) => void; type: Type; drop: () => void }) {
  const s = plan.steps[k], [q, setQ] = useState(clock(s.t)), lo = plan.steps[k - 1]?.t ?? 0, hi = plan.steps[k + 1]?.t ?? MAX.time;
  const set = (t: number) => { const p = setTime(plan, k, t); on(p); setQ(clock(p.steps[k].t)); };
  return (
    <div className="pl-form">
      <h2 className="sh-t">This step</h2>
      <label>Name<input type="text" value={s.name} maxLength={MAX.step} onChange={e => { const v = e.target.value; type('step' + k, p => setStep(p, k, { name: v })); }} /></label>
      <label htmlFor="plC">Match time</label>
      <div className="pl-clockrow"><button type="button" className="mb-key" aria-label="15 seconds earlier" disabled={s.t <= lo} onClick={() => set(s.t - 15)}>−15</button><input id="plC" className="mb-num" type="text" inputMode="text" value={q} onChange={e => setQ(e.target.value)} onBlur={() => { const t = parseClock(q); if (t === null) setQ(clock(s.t)); else if (t !== s.t) set(t); }} onKeyDown={e => { if (e.key === 'Enter') e.currentTarget.blur(); }} /><button type="button" className="mb-key" aria-label="15 seconds later" disabled={s.t >= hi} onClick={() => set(s.t + 15)}>+15</button></div>
      <p>{k ? `Everyone has ${s.t - lo} seconds to get here from the step before.` : 'The first step is where everyone starts.'}</p>
      {k > 0 && plan.steps[k - 1].ink.length > 0 && <button type="button" className="mb-key" onClick={() => on(copyInk(plan, k))}><I n="draw" />Copy the drawings from the step before</button>}
      {k > 0 && <button type="button" className="mb-key" onClick={drop}><I n="bin" />Delete this step</button>}
    </div>
  );
}

const EMPTY = newPlan(), BARE: Plan = { ...newPlan(), out: Array(10).fill(true) }, SHOWN = READY.map(r => ({ r, plan: r.plan() }));
const when = (t: number) => new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
function Plans({ mine, now, open, drop }: { mine: Kept[]; now: string; open: (p: Plan, id?: string) => void; drop: (x: Kept) => void }) {
  return (
    <div className="pl-plans">
      <h2 className="sh-t">Plans</h2>
      {mine.length > 0 && <><h3 className="pl-h pl-h--s">Yours</h3>
        <ul className="pl-saved">{mine.map(x => { const p = unpack(x.plan, IDS)!, h = p.hero.slice(0, 5).filter(i => i !== null); return <li key={x.id}><button type="button" aria-current={x.id === now || undefined} onClick={() => open(p, x.id)}><span><b>{title(p)}</b><small>{p.steps.length} steps, {when(x.at)}{x.id === now && ', open now'}</small></span><span className="pl-heads">{h.map(i => <Face key={i} i={i} s={30} />)}</span></button><button type="button" className="pl-bin" aria-label={`Delete ${title(p)}`} title="Delete" onClick={() => drop(x)}><I n="bin" /></button></li>; })}</ul></>}
      <h3 className="pl-h pl-h--s">Start a new one</h3>
      <ul className="pl-ready">
        <li><button type="button" onClick={() => open(BARE)}><Thumb plan={BARE} /><span><b>Empty map</b><small>Nobody on it. Place the heroes you need.</small></span></button></li>
        <li><button type="button" onClick={() => open(EMPTY)}><Thumb plan={EMPTY} /><span><b>Everyone on their lane</b><small>All ten players, where they start.</small></span></button></li>
        {SHOWN.map(({ r, plan }) => <li key={r.name}><button type="button" onClick={() => open(r.plan())}><Thumb plan={plan} /><span><i className="mb-num">{r.at}</i><b>{r.name}</b><small>{r.sub}</small></span></button></li>)}
      </ul>
      {!mine.length && <p className="pl-none">What you change is kept here on its own, on this device.</p>}
    </div>
  );
}

function Send({ plan, k, type, say }: { plan: Plan; k: number; type: Type; say: (t: string) => void }) {
  const [link, setLink] = useState(''), [stuck, setStuck] = useState(''), [busy, setBusy] = useState<ReactNode>('');
  // made before the tap: Safari only copies straight from it
  useEffect(() => { let off = false; toCode(plan, IDS).then(c => { if (!off) setLink(`${location.origin}${location.pathname}#p=${c}`); }); return () => { off = true; }; }, [plan]);
  const copy = async (url: string, said: string) => { try { await navigator.clipboard.writeText(url); say(said); setStuck(''); } catch { setStuck(url); } };
  const shot = async (all: boolean) => {
    if (busy) return; setBusy(all ? 'all' : 'one');
    try { const { savePicture } = await import('./planPicture'); await savePicture(plan, all ? plan.steps.map((_, n) => n) : [k], title(plan)); } catch (e) { if ((e as Error).name !== 'AbortError') say('The picture could not be made. Try again.'); } finally { setBusy(''); }
  };
  return (
    <div className="pl-form">
      <h2 className="sh-t">Send the plan</h2>
      <label>Name<input type="text" value={plan.name} maxLength={MAX.name} placeholder="My plan" onChange={e => { const v = e.target.value; type('name', p => ({ ...p, name: v })); }} /></label>
      <button type="button" className="mb-key mb-key--red" disabled={!link} onClick={() => copy(link, 'Link copied. It opens this plan for anyone.')}>Copy link for the team</button>
      <h3 className="sh-h">Or a link for one player, with only their part</h3>
      <ul className="pl-each">{LANES.map((l, i) => { const h = plan.hero[i]; return <li key={l.k}><button type="button" disabled={!link || plan.out[i]} aria-label={`Copy the link for ${l.name}`} onClick={() => copy(`${link}&me=${i}`, `Link for ${h === null ? l.name : H[h].n} copied.`)}>{h === null ? <span className="pl-lane"><LaneIco n={l.k} /></span> : <Face i={h} s={44} />}<span>{l.k}</span></button></li>; })}</ul>
      {stuck && <label>Your browser blocked copying. Copy it from here<input type="text" readOnly value={stuck} onFocus={e => e.target.select()} /></label>}
      <h3 className="sh-h">Or a picture</h3>
      <div className="pl-two"><button type="button" className="mb-key" disabled={!!busy} onClick={() => shot(false)}>{busy === 'one' ? 'Making it' : 'This step'}</button><button type="button" className="mb-key" disabled={!!busy} onClick={() => shot(true)}>{busy === 'all' ? 'Making it' : 'Every step'}</button></div>
    </div>
  );
}
