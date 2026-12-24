// The strategy planner's plan: what it holds, what changes it, when everyone arrives, and how it fits in a link.
// No page code here, so tests/ml.test.mjs runs it alone. Places are on the ground, 0 to 100 each way: your base is at the
// bottom left, theirs at the top right. view.ts turns them into places on the tilted picture.

export type Pt = [x: number, y: number];
export type InkKind = 'line' | 'arrow' | 'zone' | 'mark' | 'dash' | 'text';
/** Something drawn on the map. c is a colour (INKS), m a mark (MARKS), s the words of a note. */
export interface Ink { k: InkKind; c: number; p: Pt[]; m?: number; s?: string }
/** One moment of the match. way[i] is how player i walks here from the step before, empty when they stay. */
export interface Step { t: number; name: string; way: Pt[][]; ink: Ink[]; say: string[]; down: string[]; pit: 0 | 1 }
/** Players 0 to 4 are yours and 5 to 9 theirs, both in the order of LANES (data.ts). cross: seconds from base to base through Mid.
    out: who was taken off the map. */
export interface Plan { name: string; hero: (number | null)[]; steps: Step[]; cross: number; out: boolean[] }

export const MAX = { steps: 10, ink: 40, points: 60, way: 24, say: 90, note: 40, name: 40, step: 18, time: 3599 };
// links hold the place in these two lists: only ever add at the end
export const INKS = ['#f2f3f5', '#4aa8ff', '#ff5a5a', '#ffc24a', '#62d68f', '#c48bff'];
export const MARKS = ['Fight', 'Danger', 'Gather', 'Watch', 'Push', 'Defend', 'Hide', 'Go back'];
/** The river pits: top, by the EXP lane, and bottom, by the Gold lane. */
export const PITS: [Pt, Pt] = [[29.3, 72.4], [70.7, 27.6]];

// ---------- turrets: yours, and theirs turned half a circle, measured on the game's map (scripts/ml-map/fit.py) ----------
const OURS: [id: string, at: Pt][] = [
  ['e1', [3.1, 75]], ['e2', [4.5, 53.9]], ['e3', [6, 26.8]],
  ['m1', [39.1, 41.7]], ['m2', [29, 31]], ['m3', [21.1, 20]],
  ['g1', [75.4, 3.1]], ['g2', [46.9, 3]], ['g3', [27.9, 5]],
];
export const turn = ([x, y]: Pt): Pt => [100 - x, 100 - y];
export const TURRETS: { id: string; at: Pt; foe: boolean }[] = [
  ...OURS.map(([id, at]) => ({ id, at, foe: false })),
  // both teams share a lane, so half a turn takes our Gold lane's spots to the EXP lane
  ...OURS.map(([id, at]) => ({ id: 'x' + ({ e: 'g', m: 'm', g: 'e' } as Record<string, string>)[id[0]] + id[1], at: turn(at), foe: true })),
];
const LANE_NAMES: Record<string, string> = { e: 'EXP', m: 'Mid', g: 'Gold' };
export const turretName = (id: string) => {
  const foe = id[0] === 'x', [lane, n] = foe ? id.slice(1) : id;
  return `${foe ? 'Enemy' : 'Your'} ${LANE_NAMES[lane]} ${['outer', 'inner', 'base'][+n - 1]} turret`;
};

// ---------- the match clock (Moonton's patch notes: camps and Turtle 1.5.38, Lord 1.9.64) ----------
export const CAMPS = 25, TURTLE = 120, LORD = 480, EVOLVED = 1080;
/** Which of the two is in the river at this time, and whether it is there yet. */
export const beast = (t: number) => (t >= EVOLVED ? { name: 'Evolved Lord', from: EVOLVED, up: true } : t >= LORD ? { name: 'Lord', from: LORD, up: true } : { name: 'Turtle', from: TURTLE, up: t >= TURTLE });
export const clock = (t: number) => { const s = Math.max(0, Math.round(t)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
/** "2:05", "205" or "2" to seconds, or null when it isn't a time. */
export const parseClock = (q: string) => {
  const m = /^(\d{1,2})(?::([0-5]\d))?$/.exec(q.trim()) ?? /^(\d{1,2})([0-5]\d)$/.exec(q.trim());
  const t = m ? +m[1] * 60 + +(m[2] ?? 0) : NaN;
  return t <= MAX.time ? t : null;
};

// ---------- a new plan ----------
// Roam, Jungle, Mid, Gold, EXP, where they stand as the first camps appear
const START: Pt[] = [[32.5, 38.5], [29.8, 47], [44, 46.5], [66, 6], [7, 64]];
export const STARTS: Pt[] = [...START, ...[START[0], START[1], START[2]].map(turn), turn(START[4]), turn(START[3])];
const none = () => Array.from({ length: 10 }, (): Pt[] => []);
export const newStep = (t: number, name: string, pit: 0 | 1 = 0): Step => ({ t, name, way: none(), ink: [], say: ['', '', '', '', ''], down: [], pit });
export const newPlan = (): Plan => ({ name: '', hero: Array(10).fill(null), out: Array(10).fill(false), cross: CROSS, steps: [{ ...newStep(CAMPS, 'Start'), way: STARTS.map(p => [p]) }, newStep(TURTLE, 'Turtle')] });

// ---------- where everyone is ----------
export const dist = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);
export const length = (p: Pt[]) => p.reduce((s, q, i) => (i ? s + dist(p[i - 1], q) : 0), 0);
/** Where player i stands once step k is done. */
export const at = (p: Plan, k: number, i: number): Pt => { for (; k >= 0; k--) { const w = p.steps[k].way[i]; if (w.length) return w[w.length - 1]; } return STARTS[i]; };
/** The whole walk of player i in step k, with the place it starts from. Empty when they stay, and in the first step. */
export const walk = (p: Plan, k: number, i: number): Pt[] => (k && p.steps[k].way[i].length ? [at(p, k - 1, i), ...p.steps[k].way[i]] : []);
/** Every turret that has fallen by step k. */
export const fallen = (p: Plan, k: number) => new Set(p.steps.slice(0, k + 1).flatMap(s => s.down));

// ---------- will they make it? ----------
// shortcut: our own estimate, nobody publishes a walking speed; time one hero without boots, base to base through Mid, and put it here
export const CROSS = 40;
const BASES = dist([11.7, 11.5], [88.3, 88.5]);
export const seconds = (p: Plan, units: number) => (units / BASES) * p.cross;
export interface Trip { takes: number; leave: number; late: number }
/** How long player i walks in step k, when they have to leave to be there in time, and how late they are if they can't. */
export function trip(p: Plan, k: number, i: number): Trip | null {
  const w = walk(p, k, i);
  if (!w.length) return null;
  const takes = seconds(p, length(w)), from = p.steps[k - 1].t, to = p.steps[k].t;
  return { takes, leave: Math.max(from, to - takes), late: Math.max(0, Math.round(takes - (to - from))) };
}

// ---------- drawing ----------
/** A hand-drawn line with only the points that matter (Ramer, Douglas and Peucker), at most `most` of them. */
export function simplify(p: Pt[], by = 0.8, most = MAX.points): Pt[] {
  if (p.length < 3) return p;
  const run = (a: number, b: number): Pt[] => {
    const [ax, ay] = p[a], dx = p[b][0] - ax, dy = p[b][1] - ay, d = Math.hypot(dx, dy);
    let far = 0, at = 0;
    for (let i = a + 1; i < b; i++) { const e = d ? Math.abs((p[i][0] - ax) * dy - (p[i][1] - ay) * dx) / d : dist(p[i], p[a]); if (e > far) { far = e; at = i; } }
    return far > by ? [...run(a, at).slice(0, -1), ...run(at, b)] : [p[a], p[b]];
  };
  const out = run(0, p.length - 1);
  return out.length > most ? simplify(p, by * 1.6, most) : out;
}
/** The same points as a soft curve, for drawing and for walking along. */
export function smooth(p: Pt[], n = 8): Pt[] {
  if (p.length < 3) return p;
  const out: Pt[] = [p[0]];
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] ?? p[i], b = p[i], c = p[i + 1], d = p[i + 2] ?? c;
    for (let s = 1; s <= n; s++) {
      const t = s / n, f = (k: 0 | 1) => 0.5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t * t + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t ** 3);
      out.push([f(0), f(1)]);
    }
  }
  return out;
}
/** The place a share f (0 to 1) of the way along a line. */
export function along(p: Pt[], f: number): Pt {
  let left = length(p) * Math.min(1, Math.max(0, f));
  for (let i = 1; i < p.length; i++) {
    const d = dist(p[i - 1], p[i]);
    if (d >= left && d) { const s = left / d; return [p[i - 1][0] + (p[i][0] - p[i - 1][0]) * s, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * s]; }
    left -= d;
  }
  return p[p.length - 1];
}
/** A circle on the ground, for an area. */
export const ring = ([x, y]: Pt, r: number): Pt[] => Array.from({ length: 12 }, (_, i): Pt => [Math.min(99, Math.max(1, x + r * Math.cos((i * Math.PI) / 6))), Math.min(99, Math.max(1, y + r * Math.sin((i * Math.PI) / 6)))]);
/** A walk is redrawn from its last point when the drag was only a nudge, and goes on from there when it was a new leg. */
export const NUDGE = 6;

// ---------- changes, each gives a new plan ----------
const edit = (p: Plan, k: number, s: Partial<Step>): Plan => ({ ...p, steps: p.steps.map((x, j) => (j === k ? { ...x, ...s } : x)) });
export const setStep = edit;
export function moveTo(p: Plan, k: number, i: number, drag: Pt[]): Plan {
  const end = drag[drag.length - 1], old = p.steps[k].way[i];
  const way = !k ? [end] : old.length && length(drag) < NUDGE ? [...old.slice(0, -1), end]
    : simplify([at(p, k - 1, i), ...old, ...drag], 1.2, MAX.way + 1).slice(1);
  return edit(p, k, { way: p.steps[k].way.map((w, j) => (j === i ? way : w)) });
}
export const stay = (p: Plan, k: number, i: number) => edit(p, k, { way: p.steps[k].way.map((w, j) => (j === i ? [] : w)) });
export const addInk = (p: Plan, k: number, ink: Ink) => edit(p, k, { ink: [...p.steps[k].ink, ink].slice(-MAX.ink) });
export const dropInk = (p: Plan, k: number, n: number) => edit(p, k, { ink: p.steps[k].ink.filter((_, j) => j !== n) });
export const setInk = (p: Plan, k: number, n: number, x: Partial<Ink>) => edit(p, k, { ink: p.steps[k].ink.map((o, j) => (j === n ? { ...o, ...x } : o)) });
/** What was drawn in the step before, here too. */
export const copyInk = (p: Plan, k: number) => edit(p, k, { ink: [...p.steps[k].ink, ...(p.steps[k - 1]?.ink ?? [])].slice(-MAX.ink) });
/** A turret falls at this step and stays down; tapped again it stands, whichever step it fell in. */
export const hitTurret = (p: Plan, k: number, id: string): Plan => (fallen(p, k).has(id)
  ? { ...p, steps: p.steps.map(s => ({ ...s, down: s.down.filter(x => x !== id) })) }
  : { ...p, steps: p.steps.map((s, j) => (j === k ? { ...s, down: [...s.down, id] } : j > k ? { ...s, down: s.down.filter(x => x !== id) } : s)) });
/** A step after step k, halfway to the next one or a minute later. */
export function addStep(p: Plan, k: number): Plan {
  const a = p.steps[k], b = p.steps[k + 1], t = Math.min(MAX.time, b ? Math.round((a.t + b.t) / 2) : a.t + 60);
  return { ...p, steps: [...p.steps.slice(0, k + 1), newStep(t, `Step ${p.steps.length + 1}`, a.pit), ...p.steps.slice(k + 1)] };
}
/** The first step says where everyone starts, so it can't go. */
export const dropStep = (p: Plan, k: number): Plan => (k ? { ...p, steps: p.steps.filter((_, j) => j !== k) } : p);
/** Steps stay in order: a time can't pass the step on either side. */
export const setTime = (p: Plan, k: number, t: number) => edit(p, k, { t: Math.min(p.steps[k + 1]?.t ?? MAX.time, Math.max(p.steps[k - 1]?.t ?? 0, t)) });
/** The same hero can't stand twice. Choosing one that is already on the map moves it here. */
export const setHero = (p: Plan, i: number, h: number | null): Plan => ({ ...p, hero: p.hero.map((x, j) => (j === i ? h : h !== null && x === h ? null : x)), out: p.out.map((x, j) => (j === i && h !== null ? false : x)) });
/** Player i leaves the map, with their hero and their walks. */
export const takeOff = (p: Plan, i: number): Plan => ({ ...p, hero: p.hero.map((x, j) => (j === i ? null : x)), out: p.out.map((x, j) => j === i || x), steps: p.steps.map((s, k) => (k ? { ...s, way: s.way.map((w, j) => (j === i ? [] : w)) } : s)) });
/** Player i stands here at step k. No walk is drawn for it, unless they were already walking by then. */
export function putAt(p: Plan, k: number, i: number, to: Pt): Plan {
  if (!p.out[i] && p.steps.slice(1, k + 1).some(s => s.way[i].length)) return moveTo(p, k, i, [at(p, k, i), to]);
  return moveTo({ ...p, out: p.out.map((x, j) => (j === i ? false : x)) }, 0, i, [to]);
}
/** The place a hero takes in a team: the one it has, the one you chose, its own lanes, any free one, and in a full team its lane. `lanes` are places in LANES. */
export function slotFor(p: Plan, h: number, foe: boolean, lanes: number[], want: number | null): number {
  const team = [0, 1, 2, 3, 4].map(j => j + (foe ? 5 : 0)), has = p.hero.indexOf(h);
  if (team.includes(has)) return has;
  if (want !== null && team.includes(want)) return want;
  return [...lanes.map(l => team[l]), ...team].find(j => p.hero[j] === null) ?? team[lanes[0] ?? 0];
}

// ---------- a plan in a link ----------
const r10 = (n: number) => Math.round(n * 10), flat = (p: Pt[]) => p.flatMap(([x, y]) => [r10(x), r10(y)]);
/** Short lists, no names. The hero's own number from the game is kept, not its place in our list, which moves with each new hero. */
export const pack = (p: Plan, ids: number[]) => [1, p.name, p.cross, p.hero.map(h => (h === null ? 0 : ids[h])), p.steps.map(s => [s.t, s.name, s.pit, s.way.map(flat),
  s.ink.map(x => [KINDS.indexOf(x.k), x.c, x.m ?? 0, flat(x.p), ...(x.s ? [x.s] : [])]), s.say, s.down.map(id => TURRETS.findIndex(x => x.id === id))]), p.out.flatMap((x, i) => (x ? [i] : []))];
const KINDS: InkKind[] = ['line', 'arrow', 'zone', 'mark', 'dash', 'text'];

const list = (x: unknown, most: number): unknown[] => { if (!Array.isArray(x)) throw Error('not a list'); return x.slice(0, most); };
const num = (x: unknown, lo: number, hi: number) => { if (typeof x !== 'number' || !Number.isFinite(x)) throw Error('not a number'); return Math.min(hi, Math.max(lo, x)); };
const int = (x: unknown, lo: number, hi: number) => Math.round(num(x, lo, hi));
const text = (x: unknown, most: number) => { if (typeof x !== 'string') throw Error('not text'); return x.replace(/\s+/g, ' ').slice(0, most); };
const points = (x: unknown, most: number): Pt[] => { const l = list(x, most * 2); return Array.from({ length: l.length >> 1 }, (_, i): Pt => [num(l[i * 2], 0, 1000) / 10, num(l[i * 2 + 1], 0, 1000) / 10]); };
/** Reads a plan someone sent. Anything can be in a link, so every part is checked; null when it isn't a plan. */
export function unpack(raw: unknown, ids: number[]): Plan | null {
  try {
    const [v, name, cross, hero, steps, off = []] = list(raw, 6); // older plans have no sixth part
    if (v !== 1) return null;
    const out10 = list(off, 10).map(x => int(x, 0, 9));
    const heroes = list(hero, 10).map(h => { const i = ids.indexOf(num(h, 0, 1e6)); return i < 0 ? null : i; });
    let last = 0;
    const out = list(steps, MAX.steps).map((s, k): Step => {
      const [t, n, pit, way, ink, say, down] = list(s, 7), w = list(way, 10).map(x => points(x, MAX.way)), said = list(say, 5).map(x => text(x, MAX.say));
      if (w.length !== 10 || said.length !== 5) throw Error('not a team');
      last = int(t, last, MAX.time);
      return {
        t: last, name: text(n, MAX.step), pit: pit === 1 ? 1 : 0, way: k ? w : w.map((x, i) => (x.length ? [x[x.length - 1]] : [STARTS[i]])), say: said,
        ink: list(ink, MAX.ink).map((x): Ink => { const [kind, c, m, p, s] = list(x, 5); return { k: KINDS[int(kind, 0, KINDS.length - 1)], c: int(c, 0, INKS.length - 1), m: int(m, 0, MARKS.length - 1), p: points(p, MAX.points), ...(s === undefined ? {} : { s: text(s, MAX.note) }) }; }).filter(x => x.p.length && (x.k !== 'text' || x.s?.trim())),
        down: [...new Set(list(down, TURRETS.length).map(x => TURRETS[int(x, 0, TURRETS.length - 1)].id))],
      };
    });
    if (heroes.length !== 10 || !out.length) return null;
    return { name: text(name, MAX.name), cross: int(cross, 15, 120), hero: heroes.map((h, i) => (h !== null && heroes.indexOf(h) !== i ? null : h)), out: heroes.map((h, i) => h === null && out10.includes(i)), steps: out };
  } catch { return null; }
}

const pipe = async (b: Uint8Array<ArrayBuffer>, by: CompressionStream | DecompressionStream) => new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(by)).arrayBuffer());
/** The text after "#p=" in a link. */
export async function toCode(p: Plan, ids: number[]) {
  const b = await pipe(new TextEncoder().encode(JSON.stringify(pack(p, ids))), new CompressionStream('deflate-raw'));
  return btoa(String.fromCharCode(...b)).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
}
export async function fromCode(code: string, ids: number[]): Promise<Plan | null> {
  if (!code || code.length > 20000) return null; // a full plan is far under this, and a tiny link can't unpack into a huge one
  try {
    const b = Uint8Array.from(atob(code.replaceAll('-', '+').replaceAll('_', '/')), c => c.charCodeAt(0));
    return unpack(JSON.parse(new TextDecoder().decode(await pipe(b, new DecompressionStream('deflate-raw')))), ids);
  } catch { return null; }
}
