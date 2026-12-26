// The aim lab's rules, without a screen: what every task puts up, what a shot is worth and what a round says about someone's aim.
// The six tasks follow the Aimlabs tasks of the same name. The points are ours, because Aimlabs doesn't publish its formula.
export type TaskId = 'gridshot' | 'spidershot' | 'microshot' | 'sixshot' | 'strafetrack' | 'reflexshot';
export interface Task { id: TaskId; name: string; trains: string; how: string }
export const TASKS: Task[] = [
  { id: 'gridshot', name: 'Gridshot', trains: 'Speed', how: 'Three big orbs are always up. Hit one and the next appears.' },
  { id: 'spidershot', name: 'Spidershot', trains: 'Wide flicks', how: 'Hit the orb in the middle, flick to the one that appears, then come back.' },
  { id: 'microshot', name: 'Microshot', trains: 'Tiny flicks', how: 'Tiny orbs right next to each other, for the last bit of every flick.' },
  { id: 'sixshot', name: 'Sixshot', trains: 'Precision', how: 'Six small orbs, spread out. Take your time and land every shot.' },
  { id: 'strafetrack', name: 'Strafetrack', trains: 'Tracking', how: 'Don’t shoot. Stay on the orb while it strafes until it is empty.' },
  { id: 'reflexshot', name: 'Reflexshot', trains: 'Reaction', how: 'Wait for the orb, then shoot it as soon as you see it.' },
];
/** A round's seconds, the metres to the orbs, and how long one orb takes to empty in Strafetrack. */
export const SECS = 60, FAR = 7, EMPTY = 1.6;

export interface Orb { id: number; x: number; y: number; z: number; r: number; born: number; left: number; v: number; turn: number; cell: number }
/** Where a shot landed, in orb radii: `along` the flick (under 0 stopped short, over 0 went past) and `off` to its side. */
export interface Shot { hit: boolean; along: number; off: number }
export interface Round { id: TaskId; t: number; orbs: Orb[]; shots: Shot[]; points: number; hits: number; misses: number; ms: number; on: number; done: number; wait: number; mark: number; from: [number, number]; n: number; touch: boolean; rnd: () => number; tick: number }

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
/** Where an orb is, as the view's own turn and tilt (radians). */
export const dirTo = (o: { x: number; y: number; z: number }): [number, number] => [Math.atan2(o.x, -o.z), Math.atan2(o.y, Math.hypot(o.x, o.z))];
export const ray = (yaw: number, pitch: number) => [Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), -Math.cos(yaw) * Math.cos(pitch)];
/** How far a line of sight passes from an orb's middle, in metres. */
export function gap(o: Orb, yaw: number, pitch: number) {
  const d = ray(yaw, pitch), t = o.x * d[0] + o.y * d[1] + o.z * d[2];
  return t <= 0 ? Infinity : Math.hypot(o.x - d[0] * t, o.y - d[1] * t, o.z - d[2] * t);
}
const nearest = (r: Round, yaw: number, pitch: number) => r.orbs.reduce<[Orb | undefined, number]>((b, o) => { const g = gap(o, yaw, pitch); return g < b[1] ? [o, g] : b; }, [undefined, Infinity]);

const STEP = 1.05, COLS = 5, ROWS = 3;
function place(r: Round, last?: Orb) {
  const go = r.rnd, put = (x: number, y: number, size: number, cell = -1) => r.orbs.push({ id: r.n++, x, y, z: -FAR, r: r.touch ? Math.max(size, 0.2) : size, born: r.t || -1, left: 1, v: 0, turn: 0, cell });
  if (r.id === 'gridshot') {
    const taken = new Set([...r.orbs, ...(last ? [last] : [])].map(o => o.cell)), free = [...Array(COLS * ROWS).keys()].filter(c => !taken.has(c)), c = free[Math.floor(go() * free.length)];
    put(((c % COLS) - (COLS - 1) / 2) * STEP, (Math.floor(c / COLS) - (ROWS - 1) / 2) * STEP, 0.35, c);
  } else if (r.id === 'spidershot' || r.id === 'microshot') {
    const small = r.id === 'microshot', size = small ? 0.16 : 0.3;
    if (!last || last.cell) put(0, 0, size, 0); // back to the middle after every one that isn't it
    else { const a = go() * Math.PI * 2, d = small ? 0.45 + go() * 0.6 : 1.6 + go() * 1.4; put(Math.cos(a) * d, Math.sin(a) * d * (small ? 0.8 : 0.4), size, 1); }
  } else if (r.id === 'sixshot') {
    let x = 0, y = 0;
    for (let i = 0; i < 40; i++) { x = (go() * 2 - 1) * 2.1; y = (go() * 2 - 1) * 1.05; if ([...r.orbs, ...(last ? [last] : [])].every(o => Math.hypot(o.x - x, o.y - y) > 0.55)) break; }
    put(x, y, 0.17);
  } else if (r.id === 'strafetrack') {
    put((go() * 2 - 1) * 1.6, (go() * 2 - 1) * 0.35, 0.3);
    Object.assign(r.orbs[0], { v: go() < 0.5 ? -2.3 : 2.3, turn: 0.5 + go() });
  } else put((go() * 2 - 1) * 1.5, (go() * 2 - 1) * 0.6, 0.3);
}

export function newRound(id: TaskId, touch = false, rnd: () => number = Math.random): Round {
  const r: Round = { id, t: 0, orbs: [], shots: [], points: 0, hits: 0, misses: 0, ms: 0, on: 0, done: 0, wait: 0, mark: 0, from: [0, 0], n: 0, touch, rnd, tick: 0 };
  if (id === 'reflexshot') r.wait = 0.8 + rnd(); else for (let i = { gridshot: 3, sixshot: 6 }[id as string] ?? 1; i--;) place(r);
  return r;
}

/** Time goes on: orbs strafe, wait for their moment, or empty under a crosshair that stays on them. Returns the orb that ran empty. */
export function step(r: Round, dt: number, yaw: number, pitch: number): Orb | undefined {
  dt = Math.min(dt, SECS - r.t); r.t += dt;
  if (r.id === 'reflexshot' && !r.orbs.length && (r.wait -= dt) <= 0) { place(r); r.mark = r.t; r.from = [yaw, pitch]; }
  if (r.id !== 'strafetrack') return;
  const o = r.orbs[0]; o.turn -= dt;
  if (o.turn <= 0) { o.v = -o.v; o.turn = 0.35 + r.rnd() * 0.95; }
  if (Math.abs(o.x + o.v * dt) > 3) { o.v = -Math.sign(o.x) * Math.abs(o.v); o.turn = 0.5 + r.rnd() * 0.6; }
  o.x += o.v * dt;
  const on = gap(o, yaw, pitch) <= o.r;
  if (on) { r.on += dt; r.points += dt * 100; o.left -= dt / EMPTY; }
  if ((r.tick += dt) >= 0.12) { r.tick = 0; const [ay, ap] = dirTo(o), k = o.r / FAR; r.shots.push({ hit: on, along: ((yaw - ay) / k) * Math.sign(o.v), off: (pitch - ap) / k }); }
  if (o.left > 0) return;
  r.done++; r.points += 100; r.orbs = []; place(r); return o;
}

/** One shot. Returns the orb it hit. */
export function fire(r: Round, yaw: number, pitch: number): Orb | undefined {
  if (r.id === 'strafetrack' || r.t >= SECS) return;
  const [o, g] = nearest(r, yaw, pitch), hit = !!o && g <= o.r + (r.touch ? 0.18 : 0); // a finger is wider than a crosshair
  if (o) { // turned so the flick goes right: left of the orb is short of it, right of it is past it
    const [ay, ap] = dirTo(o), k = o.r / Math.hypot(o.x, o.y, o.z), dx = ay - r.from[0], dy = ap - r.from[1], far = Math.hypot(dx, dy) || 1, ex = (yaw - ay) / k, ey = (pitch - ap) / k;
    r.shots.push({ hit, along: (ex * dx + ey * dy) / far, off: (ey * dx - ex * dy) / far });
  }
  if (!hit) { r.misses++; r.points = Math.max(0, r.points - 25); return; }
  const ms = (r.t - r.mark) * 1000;
  r.hits++; r.ms += ms; r.points += 50 + 50 * clamp(1 - (ms - 200) / 1300, 0, 1);
  r.orbs = r.orbs.filter(x => x !== o); r.mark = r.t; r.from = [yaw, pitch];
  if (r.id === 'reflexshot') r.wait = 0.7 + r.rnd() * 1.6; else place(r, o);
  return o;
}

/** What the finished round says, in numbers and one plain sentence. */
export function read(r: Round) {
  const track = r.id === 'strafetrack', all = r.hits + r.misses, share = track ? r.on / Math.max(r.t, 1e-6) : all ? r.hits / all : 0, pct = Math.round(share * 100);
  const lost = r.shots.filter(s => !s.hit && Math.hypot(s.along, s.off) < 8), short = lost.filter(s => s.along < -Math.abs(s.off)).length, past = lost.filter(s => s.along > Math.abs(s.off)).length, many = Math.max(4, lost.length * 0.45);
  let say: string;
  if (!track && all < 5) say = 'Too few shots to read anything from.';
  else if (track) say = pct >= 70 ? 'You stay with it well, also when it turns.' : short >= many && short > past ? 'You trail behind the orb. Move a little earlier when it turns.' : past >= many ? 'You run ahead of the orb. Let it lead and follow it.' : 'You lose it when it turns. Watch the orb and not your crosshair.';
  else if (short >= many && short > past * 1.5) say = `${short} of your misses stopped short of the orb. Flick a little further.`;
  else if (past >= many && past > short * 1.5) say = `${past} of your misses went past the orb. Flick a little softer.`;
  else if (pct < 85) say = 'Slow down until you hit more than 85 of 100. Speed comes after that.';
  else say = r.id === 'reflexshot' ? 'You hit what you see. Now shoot it a little sooner.' : 'Your shots land where you want them. Now go faster.';
  return { points: Math.round(r.points), pct, each: r.hits ? Math.round(r.ms / r.hits) : 0, hits: r.hits, done: r.done, shots: r.shots, say };
}
export type Reading = ReturnType<typeof read>;
