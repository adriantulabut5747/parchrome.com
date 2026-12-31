// One visitor in the aim lab: the clock, the mouse or finger, the sounds and the camera around the rules (aimRules.ts) and the room (aimRoom.ts).
// A mouse is locked to the room and turns the view like in the game. Where there is no mouse to lock, the view stands still and you tap the orbs.
import { dirTo, fire, gap, newRound, ray, read, SECS, step, type Orb, type Reading } from './aimRules';
import type { Room } from './aimRoom';
import type { TaskId } from './aimTasks';

export type Phase = 'wait' | 'count' | 'play' | 'pause' | 'over';
interface Hud { cross: HTMLElement; count: HTMLElement; time: HTMLElement; points: HTMLElement; share: HTMLElement }
interface Ways { calm: boolean; touch: boolean; sens: () => number; sound: () => boolean; say: (p: Phase, r?: Reading) => void }
/** Degrees one mouse count turns the view at sensitivity 1, and half the view's width at one metre (103 degrees), both as in Valorant. */
const YAW = 0.07, WIDE = Math.tan((51.5 * Math.PI) / 180), BEAT = 0.6;
const put = (e: HTMLElement, s: string) => { if (e.textContent !== s) e.textContent = s; };

export function runLab(canvas: HTMLCanvasElement, room: Room, hud: Hud, o: Ways) {
  let phase: Phase = 'wait', id: TaskId = 'gridshot', r = newRound(id, o.touch), aim: [number, number] = [0, 0], tap = o.touch, lead = 0, cool = 0.8, last = 0, frame = 0, seen = true, lost = 0, w = 0, h = 0, drag: [number, number] | null = null, ac: AudioContext | undefined;
  const busy = () => phase === 'play' || phase === 'count', locked = () => document.pointerLockElement === canvas;
  const tan = (): [number, number] => { const a = w / Math.max(1, h), x = tap ? Math.max(0.5, 0.3 * a) : WIDE; return [x, x / a]; };

  // sounds are made here, no game audio
  function tone(freq: number, dur: number, type: OscillatorType, vol: number, to = freq) {
    if (!ac || !o.sound()) return;
    const t = ac.currentTime, s = ac.createOscillator(), g = ac.createGain(); s.type = type; s.frequency.setValueAtTime(freq, t); s.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); s.connect(g).connect(ac.destination); s.start(t); s.stop(t + dur);
  }

  function draw() {
    const [x, y] = tan(), on = r.id === 'strafetrack' && r.orbs[0] && gap(r.orbs[0], ...aim) <= r.orbs[0].r;
    room.draw({ w, h, tan: [x, y], yaw: tap ? 0 : aim[0], pitch: tap ? 0 : aim[1], t: r.t, orbs: r.orbs, lit: on ? 1 : 0 });
    const d = ray(...aim); hud.cross.style.transform = tap ? `translate(${(d[0] / -d[2] / x) * w * 0.5}px, ${(-d[1] / -d[2] / y) * h * 0.5}px)` : '';
    if (phase === 'wait') return;
    const secs = Math.ceil(SECS - r.t), all = r.hits + r.misses, share = r.id === 'strafetrack' ? r.on / Math.max(r.t, 0.001) : r.hits / Math.max(all, 1);
    put(hud.time, `${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, '0')}`); put(hud.points, Math.round(r.points).toLocaleString('en-US')); put(hud.share, r.t && (all || r.on) ? Math.round(share * 100) + '%' : '0%');
    put(hud.count, phase === 'count' ? String(Math.ceil(lead / BEAT)) : '');
  }
  const pop = (b: Orb) => room.burst(b, r.t, o.calm);
  function shoot() {
    const miss = r.misses, b = fire(r, ...aim);
    if (b) pop(b); else if (r.misses > miss) room.mark(ray(...aim), r.t);
    if (phase !== 'play' || r.id === 'strafetrack') return;
    if (b) { tone(920, 0.09, 'triangle', 0.16, 1240); tone(190, 0.06, 'square', 0.04, 70); } else tone(150, 0.07, 'square', 0.05, 60);
  }
  /** While nobody plays, the lab plays the picked task itself, unhurried, so you see what it asks for. */
  function show(dt: number) {
    const b = step(r, dt, ...aim); if (b) pop(b);
    const goal = r.orbs.reduce<Orb | undefined>((a, x) => (!a || gap(x, ...aim) < gap(a, ...aim) ? x : a), undefined); cool -= dt;
    if (goal) {
      const [y, p] = dirTo(goal), k = 1 - Math.exp(-dt * (r.id === 'strafetrack' ? 9 : 6.5)); aim = [aim[0] + (y - aim[0]) * k, aim[1] + (p - aim[1]) * k];
      if (cool <= 0 && r.id !== 'strafetrack' && gap(goal, ...aim) < goal.r * 0.45) { shoot(); cool = 0.42; }
    }
    if (r.t >= SECS) { r = newRound(id, o.touch); room.clear(); }
  }
  function on() {
    const now = performance.now(), dt = Math.min(0.25, Math.max(0, now - last) / 1000); last = now;
    if (phase === 'wait') show(dt);
    else if (phase === 'count') { const a = Math.ceil(lead / BEAT); lead -= dt; if (lead <= 0) to('play'); if (Math.ceil(lead / BEAT) < a) tone(lead > 0 ? 440 : 660, 0.12, 'sine', 0.09); }
    else if (phase === 'play') { const b = step(r, dt, ...aim); if (b) { pop(b); tone(700, 0.16, 'triangle', 0.16, 1400); } if (r.t >= SECS) end(); }
  }
  const tick = () => { frame = requestAnimationFrame(tick); on(); draw(); };
  /** Moves only while there is something to move: not off screen, not under the pause or the result, and for a visitor who asked for less motion only in a round. */
  function run() { cancelAnimationFrame(frame); last = performance.now(); if (seen && (busy() || (phase === 'wait' && !o.calm))) frame = requestAnimationFrame(tick); else draw(); }
  function to(p: Phase, got?: Reading) { phase = p; o.say(p, got); run(); }
  function end() { const got = read(r); if (locked()) document.exitPointerLock(); to('over', got); }
  function pause() { if (busy()) { lost = performance.now(); drag = null; to('pause'); } }

  async function lock() {
    if (!canvas.requestPointerLock) return false;
    for (const way of [{ unadjustedMovement: true }, undefined]) { // raw first: without it the system's mouse acceleration bends every flick
      try { await canvas.requestPointerLock(way); for (let i = 0; i < 8 && !locked(); i++) await new Promise(f => setTimeout(f, 30)); if (locked()) return true; } catch { /* refused: try the plain one */ }
    }
    return false;
  }
  async function hold(touch: boolean) {
    if (touch) return (tap = true);
    if (await lock()) { tap = false; return true; }
    if (performance.now() - lost < 1600) { await new Promise(f => setTimeout(f, 1400)); if (await lock()) { tap = false; return true; } } // Chrome keeps the mouse for a second after Esc
    return false;
  }

  const spot = (e: PointerEvent) => { const b = canvas.getBoundingClientRect(), [x, y] = tan(), nx = (((e.clientX - b.left) / b.width) * 2 - 1) * x, ny = (1 - ((e.clientY - b.top) / b.height) * 2) * y; aim = [Math.atan2(nx, 1), Math.atan2(ny, Math.hypot(nx, 1))]; };
  const down = (e: PointerEvent) => {
    if (!busy() || e.button) return;
    const pull = tap && e.pointerType === 'touch' && r.id === 'strafetrack'; if (pull) { drag = [e.clientX, e.clientY]; canvas.setPointerCapture(e.pointerId); return; } // a finger pulls the crosshair along, so it never hides the orb
    if (tap) spot(e); if (phase === 'play') { on(); if (phase === 'play') shoot(); }
  };
  const move = (e: PointerEvent) => {
    if (!busy() || !tap) return;
    if (drag) { const k = (2 * tan()[0] * 1.25) / w; aim = [aim[0] + (e.clientX - drag[0]) * k, aim[1] - (e.clientY - drag[1]) * k]; drag = [e.clientX, e.clientY]; } else if (e.pointerType !== 'touch') spot(e);
  };
  const up = () => { drag = null; };
  const turn = (e: MouseEvent) => { if (!busy() || !locked()) return; const k = (YAW * o.sens() * Math.PI) / 180; aim = [aim[0] + e.movementX * k, Math.min(1.45, Math.max(-1.45, aim[1] - e.movementY * k))]; };
  const freed = () => { if (!locked() && !tap) pause(); };
  const hid = () => { if (document.hidden) pause(); };
  // During a round the page gets no wheel, mouse button or key, wherever the mouse is: End, the middle button or a side button would scroll away or leave. Only Esc and the F keys still work.
  const keep = (e: Event) => { if (busy()) e.preventDefault(); }, KEPT = ['wheel', 'mousedown', 'mouseup', 'contextmenu'];
  const keys = (e: KeyboardEvent) => { if (!busy()) return; if (e.key === 'Escape') { if (tap) pause(); } else if (!/^F\d/.test(e.key)) { e.preventDefault(); e.stopPropagation(); } };
  canvas.addEventListener('pointerdown', down); canvas.addEventListener('pointermove', move); canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  for (const k of KEPT) document.addEventListener(k, keep, { passive: false });
  document.addEventListener('mousemove', turn); document.addEventListener('pointerlockchange', freed); document.addEventListener('visibilitychange', hid); document.addEventListener('keydown', keys, true);
  const grown = new ResizeObserver(() => { w = canvas.clientWidth; h = canvas.clientHeight; if (!busy()) draw(); }); grown.observe(canvas);
  const look = new IntersectionObserver(e => { seen = e[0].isIntersecting; if (!seen) pause(); run(); }); look.observe(canvas);

  return {
    /** Shows a task and plays it by itself. */
    pick(t: TaskId) { id = t; r = newRound(id, o.touch); aim = [0, 0]; tap = o.touch; cool = 0.8; room.clear(); to('wait'); },
    async start(touch: boolean) {
      ac ??= new AudioContext(); void ac.resume();
      if (!(await hold(touch))) tap = true; // no mouse to lock: point and click
      r = newRound(id, touch); aim = [0, 0]; lead = BEAT * 3; room.clear(); to('count');
    },
    async resume(touch: boolean) { if (!(await hold(touch)) && !tap) return; lead = BEAT * 3; to('count'); },
    stop() {
      cancelAnimationFrame(frame); grown.disconnect(); look.disconnect(); if (locked()) document.exitPointerLock(); void ac?.close();
      document.removeEventListener('mousemove', turn); document.removeEventListener('pointerlockchange', freed); document.removeEventListener('visibilitychange', hid); document.removeEventListener('keydown', keys, true); for (const k of KEPT) document.removeEventListener(k, keep); room.stop();
    },
  };
}
