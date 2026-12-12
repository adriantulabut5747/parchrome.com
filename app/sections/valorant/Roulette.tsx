// /valorant/instalock-roulette: spin the wheel for an agent or a gun, a team of 5,
// a challenge, history and a share link, a tick sound with a mute key.
// Ported from valorant-roulette.js (Nov 2 2026, Adrian: "spin the wheel but better").
// Data = valorant-roster.json (valorant-agents.py) + valorant-weapons.json (the
// daily feed); a source that fails says so. Fair by construction: every slice is
// the same size and the winner is drawn with crypto.getRandomValues BEFORE the
// wheel moves; the spin only eases to it.
// Address: ?mode=w (Weapons wheel), ?r=<id>[,<id>...] (the roll, 1 or 5), ?c=<challenge id>.
// Device: localStorage vl-rl-out-a / vl-rl-out-w (ids taken off), vl-rl-cost,
// vl-rl-sound, vl-rl-hist (last 10).
//
// How it's built: the spin is a timed sequence (draw, ease, lock, next pick), so
// the page keeps one plain model object, as the old script did, and draws from
// it; draw() asks React to redraw. The parts that move every frame (the disc's
// turn, the pointer's kick, the name under the pointer, the stage colour) are
// written straight to the page, never by React, so a spin costs no redraws.

import { useEffect, useReducer, useRef } from 'react';
import type { ReactNode } from 'react';
import { u, vars } from './format';
import { JettSays } from './Section';

const load = <T,>(k: string, d: T): T => {
  try {
    return JSON.parse(localStorage.getItem(k)!) ?? d;
  } catch {
    return d;
  }
};
const save = (k: string, v: unknown) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch { /* private mode */ }
};
// modulo bias is n / 2^32: nothing at 30 slices
const rand = (n: number) => crypto.getRandomValues(new Uint32Array(1))[0] % n;
const fmt = (n: number) => n.toLocaleString('en-US');
const AG = '/images/valorant/agents/';
const ROLES = ['Duelist', 'Initiator', 'Controller', 'Sentinel'];
const TEAM = 5;
const R = 228; // the disc's radius in the SVG's 500-unit box
const GUN_FILL = [['#2a2c33', '#24262c'], ['#3a2226', '#331d21']];
// a hex colour mixed toward white by k
const lift = (hex: string, k: number) =>
  '#' + [1, 3, 5].map(i => Math.round(parseInt(hex.slice(i, i + 2), 16) * (1 - k) + 255 * k).toString(16).padStart(2, '0')).join('');

/* ---- CHALLENGES: our own rules (not stats). gun: true = it changes what you buy, so the Weapons wheel skips it. ---- */
const CHALLENGES: Array<{ id: string; name: string; rule: string; gun?: boolean }> = [
  { id: 'no-ult', name: 'No ultimates', rule: 'Never use your ultimate this match, however full it gets.' },
  { id: 'hipfire', name: 'Hip-fire only', rule: 'Never aim down sights or scope in. Snipers included.' },
  { id: 'tap', name: 'Tap only', rule: 'Never hold the trigger down: single taps and short bursts only.' },
  { id: 'walk', name: 'Silent steps', rule: 'Walk everywhere once the round starts. Running is for the buy phase.' },
  { id: 'no-shields', name: 'No shields', rule: 'Never buy armor. Spend those credits on anything else.' },
  { id: 'sheriff', name: 'Sheriff life', rule: 'Buy a Sheriff and nothing else every round you can afford one.', gun: true },
  { id: 'shotgun', name: 'Up close', rule: 'Buy a shotgun every round you can afford one.', gun: true },
  { id: 'sidearms', name: 'Sidearms only', rule: 'Buy sidearms only, all match long.', gun: true },
  { id: 'saver', name: 'Saver', rule: 'Never spend more than 2,000 credits in one round.', gun: true },
  { id: 'gift', name: 'Team bank', rule: 'Buy a gun for a teammate every round you can afford it.' },
  { id: 'spike', name: 'Spike carrier', rule: 'Pick up the spike and plant it yourself every attack round.' },
  { id: 'entry', name: 'First in', rule: 'Be the first one onto the site every attack round.' },
  { id: 'util', name: 'Utility first', rule: 'Use an ability before you fire your first shot every round.' },
  { id: 'aim', name: 'Aim first', rule: "No abilities until you've fired your first shot of the round." },
  { id: 'calls', name: 'Every callout', rule: 'Call out every enemy you see on voice, with where they are.' },
  { id: 'nice', name: 'Nice chat only', rule: 'Every chat message has to compliment someone. No exceptions.' },
  { id: 'site', name: 'Same site', rule: 'On defense, hold the same site every round, whatever happens.' },
  { id: 'empty', name: 'Empty first', rule: 'Never reload until your magazine is completely empty.' },
  { id: 'knife', name: 'Knife out', rule: 'Run with your knife out between fights. Swap only when you see someone.' },
  { id: 'wallbang', name: 'Through the wall', rule: 'Shoot through a wall at least once every round.' },
  { id: 'jump', name: 'Jump peeks', rule: 'Jump every time you peek an angle.' },
];

/* ---- JETT: one line per roll (what to do + what you get, then her joke) ---- */
const SAY: Record<string, string> = {
  start: 'Pick agents or guns, then hit Spin and play whatever it lands on. No rerolls. Okay, maybe one.',
  empty: "Your pool is empty, so there's nothing to spin. Put a few back below. Even I need someone to play.",
  team: "Your team is set: everyone locks in what they got, no swapping. I'm watching.",
  fail: "The list didn't load, so the wheel has nothing on it. Try the page again in a minute.",
  Duelist: '{n} it is. Take the first fight on every site and make space for the team. Try to keep up.',
  Initiator: "{n} it is. Find them with your utility first, then let the team swing. I'll take the kills from there.",
  Controller: "{n} it is. Smoke the chokes so the team can cross safely. Somebody has to, and it's not me.",
  Sentinel: '{n} it is. Lock down a site and watch the flank for the team. Boring, but somebody has to.',
  jett: 'Me. Dash in, take the fight and get out before they turn around. Easily the best slice on the wheel.',
  sage: "Sage. Heal the team, wall the choke and save your revive for me. That last part isn't optional.",
  reyna: "Reyna. Take the fights and heal off every kill. Just don't take all of mine.",
  sidearm: "The {n}. Cheap and quick, good for a save round. Aim for the head and it'll do the job.",
  smg: 'The {n}. Hold close angles and keep moving while you shoot. Fast, like me.',
  shotgun: "The {n}. Hug a corner and wait for them to walk into you. Up close, it's not a fair fight.",
  rifle: 'The {n}. Stop, aim at head height and tap. It works anywhere on the map.',
  sniper: "The {n}. Hold a long angle and pick off whoever peeks. Now you're speaking my language.",
  heavy: 'The {n}. Spray through smokes and walls and keep the trigger down. Subtle, it is not.',
  operator: 'The Operator. Hold a long angle and one-shot whatever peeks. Best gun in the game, no notes.',
  classic: "The Classic. It's free, so aim for heads and hope. Bold strategy, I like it.",
};

type Mode = 'a' | 'w';
interface Item {
  id: string; name: string; group: string; icon: string;
  ac?: string; ac2?: string; ab?: Array<[string, string]>; // agents
  cost?: number; raw?: { mag?: number; fire?: number; pen?: string; type?: string }; // guns
}
interface Roll { m: Mode; r: string[]; c: string | null }
interface Hist extends Roll { t: number }
type Out = null | { k: 'idle'; team: boolean } | { k: 'team'; m: Mode; picks: string[] } | { k: 'card'; m: Mode; id: string } | { k: 'fail' };

/* ---- the wheel's shapes. Angles = degrees clockwise from the top, where the pointer is. ---- */
const pt = (a: number, r: number) => [+(r * Math.sin((a * Math.PI) / 180)).toFixed(2), +(-r * Math.cos((a * Math.PI) / 180)).toFixed(2)];
function slicePath(a0: number, a1: number) {
  if (a1 - a0 >= 359.99) return `M0 ${-R}A${R} ${R} 0 1 1 0 ${R}A${R} ${R} 0 1 1 0 ${-R}Z`;
  const [x0, y0] = pt(a0, R);
  const [x1, y1] = pt(a1, R);
  return `M0 0L${x0} ${y0}A${R} ${R} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1}Z`;
}
// the bulbs around the rim: still at rest, they chase while it spins
const BULBS = Array.from({ length: 36 }, (_, i) => {
  const [x, y] = pt(i * 10 + 5, 246);
  return <circle key={i} cx={x} cy={y} r="3.2" style={vars({ '--d': `${(i % 2) * -0.18}s` })} />;
});

function model() {
  return {
    DATA: { a: [] as Item[], w: [] as Item[] },
    out: { a: new Set<string>(), w: new Set<string>() },
    cost: 5000,
    mode: 'a' as Mode,
    modeShown: 'a' as Mode, // the mode keys, once the data is in
    team: false,
    rule: true,
    chal: false,
    sound: false,
    rot: 0,
    spinning: false,
    reduce: false,
    onWheel: [] as Item[], // the items the wheel is drawn with right now
    wheelMode: 'a' as Mode,
    win: -1,
    picks: [] as string[], // this roll so far (team = up to 5)
    roll: null as Roll | null, // the finished roll
    under: -1, // the slice under the pointer
    // what the page shows, until something redraws it (the old page's DOM)
    ready: false,
    say: SAY.start,
    facts: { agents: ' ', guns: ' ', pool: ' ', poolOf: 'Your pool' },
    hub: { disabled: true, txt: 'Spin', sub: ' ' },
    stamp: 'Locked in',
    costMax: 5000,
    costShown: false,
    costOut: ' ',
    costRow: false,
    modeOff: { a: false, w: false },
    drawn: false, // the pool has been drawn
    outView: null as Out,
    chalBox: { hidden: true, id: '', rolling: false },
    share: false,
    msg: '',
    hist: null as null | Array<Hist & { ago: string }>,
    dead: false,
    ac: null as AudioContext | null,
    lastTick: 0,
  };
}

export function Roulette() {
  const S = useRef(model()).current;
  const [, redraw] = useReducer((n: number) => n + 1, 0);
  const stage = useRef<HTMLDivElement>(null);
  const spinG = useRef<SVGGElement>(null);
  const pointer = useRef<HTMLSpanElement>(null);
  const now = useRef<HTMLParagraphElement>(null);

  const byId = (m: Mode, id: string) => S.DATA[m].find(x => x.id === id);
  const pool = (m: Mode = S.mode) => S.DATA[m].filter(x => !S.out[m].has(x.id) && (m === 'a' || x.cost! <= S.cost));
  const groups = (m: Mode) => [...new Set(S.DATA[m].map(x => x.group))];
  const say = (t: string) => { S.say = t; redraw(); };
  const st = () => stage.current!;

  /* ---- SOUND: made here with WebAudio (no game audio); off until the key is pressed ---- */
  function tone(freq: number, dur: number, type: OscillatorType, vol: number, delay = 0) {
    if (!S.sound) return;
    S.ac ||= new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    const t = S.ac.currentTime + delay;
    const o = S.ac.createOscillator();
    const g = S.ac.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(S.ac.destination);
    o.start(t);
    o.stop(t + dur);
  }
  function tick() {
    const t = performance.now();
    if (t - S.lastTick < 28) return;
    S.lastTick = t;
    tone(1500 + rand(400), 0.03, 'square', 0.025);
  }
  function thud() {
    tone(90, 0.4, 'sine', 0.3);
    tone(660, 0.22, 'triangle', 0.07, 0.02);
    tone(990, 0.35, 'triangle', 0.06, 0.11);
  }

  /* ---- THE WHEEL ---- */
  function drawWheel(items: Item[]) {
    S.onWheel = items;
    S.wheelMode = S.mode;
    S.under = -1;
    S.win = -1;
    const n = items.length;
    if (!n) now.current!.textContent = 'Nothing on the wheel';
    setRot(S.rot);
    S.hub.disabled = !n || S.spinning;
    S.hub.sub = n ? `${n} on the wheel` : 'Empty';
    redraw();
  }
  // every frame of a spin: the disc, the pointer's kick, the name under it
  function setRot(a: number) {
    S.rot = a;
    spinG.current!.setAttribute('transform', `rotate(${a.toFixed(3)})`);
    const n = S.onWheel.length;
    if (!n) return;
    const s = 360 / n;
    const at = (((360 - (a % 360)) % 360) + 360) % 360; // the wheel angle under the pointer
    const i = Math.min(n - 1, Math.floor(at / s));
    const frac = at / s - i;
    // a peg pushes the pointer's tip as it comes past, then lets go
    const kick = n > 1 && frac < 0.32 ? (1 - frac / 0.32) * 22 : 0;
    pointer.current!.style.transform = `rotate(${-kick.toFixed(2)}deg)`;
    if (i !== S.under) {
      S.under = i;
      const x = S.onWheel[i];
      now.current!.textContent = x.name;
      if (S.mode === 'a') st().style.setProperty('--ac', x.ac!);
      if (S.spinning) tick();
    }
  }

  /* ---- SPIN: the winner first, then the wheel eases onto it ---- */
  function spinTo(w: number) {
    return new Promise<void>(done => {
      const n = S.onWheel.length;
      const s = 360 / n;
      const land = (w + 0.5) * s + (rand(1000) / 1000 - 0.5) * 0.7 * s; // somewhere inside its slice, never on a peg
      const want = (((360 - land) % 360) + 360) % 360;
      const delta = (((want - (S.rot % 360)) % 360) + 360) % 360;
      const turns = S.reduce ? 1 : 5 + rand(3);
      const from = S.rot;
      const to = S.rot + turns * 360 + delta;
      const dur = S.reduce ? 700 : (S.team ? 3400 : 4800) + rand(1200);
      const t0 = performance.now();
      const ease = (t: number) => 1 - Math.pow(1 - t, 4);
      const frame = (t1: number) => {
        if (S.dead) return;
        const t = Math.min(1, (t1 - t0) / dur);
        setRot(from + (to - from) * ease(t));
        if (t < 1) requestAnimationFrame(frame);
        else done();
      };
      requestAnimationFrame(frame);
    });
  }

  // the team's next wheel: everything left, and with Every role on, only the missing roles once the slots run short
  function teamWheel() {
    const left = pool().filter(x => !S.picks.includes(x.id));
    if (S.mode !== 'a' || !S.rule) return left;
    const have = new Set(S.picks.map(id => byId('a', id)!.group));
    const missing = ROLES.filter(r => !have.has(r) && left.some(x => x.group === r));
    return TEAM - S.picks.length <= missing.length ? left.filter(x => missing.includes(x.group)) : left;
  }

  async function spin() {
    if (S.spinning) return;
    const first = S.team ? ((S.picks = []), teamWheel()) : pool();
    if (!first.length) return say(SAY.empty);
    S.spinning = true;
    S.picks = [];
    S.roll = null;
    document.body.classList.add('rl-busy');
    st().classList.remove('is-locked');
    S.chalBox.hidden = true;
    S.share = false;
    S.msg = '';
    S.hub.disabled = true;
    st().classList.add('is-spinning');
    if (S.team) drawTeam();
    redraw();
    const want = S.team ? Math.min(TEAM, pool().length) : 1;
    let items = first;
    while (S.picks.length < want && items.length) {
      drawWheel(items);
      S.hub.txt = S.team ? `${S.picks.length + 1} of ${want}` : 'Spin';
      st().classList.remove('is-locked');
      const w = rand(items.length);
      await spinTo(w);
      if (S.dead) return;
      S.picks.push(items[w].id);
      lock(w);
      if (S.team) {
        drawTeam();
        if (S.picks.length < want) await new Promise(r => setTimeout(r, S.reduce ? 300 : 1100));
      }
      items = S.team ? teamWheel() : [];
    }
    st().classList.remove('is-spinning');
    S.roll = { m: S.mode, r: S.picks.slice(), c: S.chal ? drawChallenge() : null };
    show(S.roll, true);
    S.spinning = false;
    document.body.classList.remove('rl-busy');
    S.hub.txt = 'Spin';
    S.hub.disabled = false;
    redraw();
  }

  function lock(w: number, quiet?: boolean) {
    if (!quiet) thud();
    S.win = w;
    const el = st();
    el.classList.remove('is-locked');
    void el.offsetWidth; // restart the stamp
    el.classList.add('is-locked');
    S.stamp = S.team ? `Pick ${S.picks.length}` : 'Locked in';
    redraw();
  }

  const drawChallenge = (not?: string | null) => {
    const list = CHALLENGES.filter(c => (S.mode === 'a' || !c.gun) && c.id !== not);
    return list[rand(list.length)].id;
  };

  /* ---- RESULT ---- */
  const drawTeam = () => { S.outView = { k: 'team', m: S.mode, picks: S.picks.slice() }; redraw(); };
  const idle = () => { S.outView = { k: 'idle', team: S.team }; redraw(); };

  // fresh = a roll just made here (history + Jett); otherwise it came from a link
  function show(r: Roll, fresh: boolean) {
    if (r.r.length > 1) {
      S.picks = r.r.slice();
      drawTeam();
      say(SAY.team);
    } else {
      const x = byId(r.m, r.r[0])!;
      S.outView = { k: 'card', m: r.m, id: x.id };
      say((SAY[x.id] || SAY[r.m === 'a' ? x.group : x.raw!.type!] || '').replace('{n}', x.name));
    }
    drawChal(r.c, fresh);
    S.share = true;
    setAddress(r);
    if (fresh) {
      const hist = load<Hist[]>('vl-rl-hist', []).filter(h => Array.isArray(h.r));
      hist.unshift({ ...r, t: Date.now() });
      save('vl-rl-hist', hist.slice(0, 10));
      drawHist();
    }
    redraw();
  }

  function drawChal(id: string | null, flicker: boolean) {
    const c = CHALLENGES.find(x => x.id === id);
    S.chalBox.hidden = !c;
    if (!c) return redraw();
    const paint = (x: { id: string }) => { S.chalBox.id = x.id; redraw(); };
    if (!flicker || S.reduce) return paint(c);
    // a quick shuffle through the list before it lands
    let k = 0;
    const list = CHALLENGES.filter(x => S.mode === 'a' || !x.gun);
    const step = () => {
      if (S.dead) return;
      if (k++ < 9) {
        S.chalBox.rolling = true;
        paint(list[rand(list.length)]);
        tick();
        setTimeout(step, 45 + k * 12);
      } else {
        S.chalBox.rolling = false;
        paint(c);
      }
    };
    step();
  }

  function setAddress(r: Roll | null) {
    const q = new URLSearchParams();
    if (S.mode === 'w') q.set('mode', 'w');
    if (r) {
      q.set('r', r.r.join(','));
      if (r.c) q.set('c', r.c);
    }
    const qs = q.toString();
    history.replaceState(history.state, '', location.pathname + (qs ? `?${qs}` : ''));
  }

  /* ---- POOL ---- */
  function drawPool() {
    S.drawn = true;
    const n = pool().length;
    S.facts.pool = String(n);
    S.facts.poolOf = S.mode === 'a' ? 'Agents in your pool' : 'Guns in your pool';
    if (!S.spinning) drawWheel(pool());
    redraw();
  }
  function changed() {
    save(`vl-rl-out-${S.mode}`, [...S.out[S.mode]]);
    drawPool();
  }
  function poolClick(e: React.MouseEvent) {
    if (S.spinning) return;
    const t = e.target as Element;
    const it = t.closest<HTMLElement>('.rl-item');
    const g = t.closest<HTMLElement>('.rl-gname');
    const only = t.closest<HTMLElement>('.rl-only');
    const set = S.out[S.mode];
    if (it) set.has(it.dataset.id!) ? set.delete(it.dataset.id!) : set.add(it.dataset.id!);
    else if (g) {
      const ids = S.DATA[S.mode].filter(x => x.group === g.dataset.g).map(x => x.id);
      const anyOn = ids.some(id => !set.has(id));
      ids.forEach(id => (anyOn ? set.add(id) : set.delete(id)));
    } else if (only) S.DATA[S.mode].forEach(x => (x.group === only.dataset.only ? set.delete(x.id) : set.add(x.id)));
    else return;
    changed();
  }
  const maxCost = () => Math.max(0, ...S.DATA.w.map(x => x.cost!));
  function setCost(v: number) {
    S.cost = v;
    S.costShown = true;
    S.costOut = v >= maxCost() ? 'Any price' : v ? `${fmt(v)} credits` : 'Free only';
    save('vl-rl-cost', v);
    redraw();
  }

  /* ---- HISTORY ---- */
  function ago(t: number) {
    const m = Math.round((Date.now() - t) / 60000);
    if (m < 1) return 'Just now';
    if (m < 60) return `${m} min ago`;
    const h = Math.round(m / 60);
    return h < 24 ? `${h} h ago` : `${Math.round(h / 24)} d ago`;
  }
  function drawHist() {
    S.hist = load<Hist[]>('vl-rl-hist', []).filter(h => Array.isArray(h.r) && h.r.every(id => byId(h.m, id))).map(h => ({ ...h, ago: ago(h.t) }));
    redraw();
  }
  // a history row opens in place (no reload)
  function histClick(e: React.MouseEvent) {
    const a = (e.target as Element).closest('a');
    if (!a || S.spinning) return;
    e.preventDefault();
    const r = parseRoll(new URLSearchParams(a.getAttribute('href')!.slice(1)));
    if (!r) return;
    setMode(r.m, false);
    setTeam(r.r.length > 1, false);
    showAt(r);
    document.getElementById('rlTitle')!.scrollIntoView({ behavior: S.reduce ? 'auto' : 'smooth', block: 'start' });
  }

  /* ---- CONTROLS ---- */
  function setMode(m: Mode, reset = true) {
    S.mode = m;
    S.modeShown = m;
    const el = st();
    el.classList.toggle('is-gun', m === 'w');
    if (m === 'w') el.style.setProperty('--ac', '#c23b3b');
    S.costRow = m === 'w';
    el.classList.remove('is-locked');
    drawPool();
    if (reset) {
      S.roll = null;
      S.picks = [];
      S.chalBox.hidden = true;
      S.share = false;
      S.say = SAY.start;
      setAddress(null);
      idle();
    }
    redraw();
  }
  function setTeam(on: boolean, reset = true) {
    S.team = on;
    if (reset && !S.roll) idle();
    redraw();
  }

  // ?mode=&r=&c= -> a roll, or null if anything in it is unknown
  function parseRoll(q: URLSearchParams): Roll | null {
    const m: Mode = q.get('mode') === 'w' ? 'w' : 'a';
    const ids = (q.get('r') || '').split(',').filter(Boolean);
    if (!(ids.length === 1 || (ids.length > 1 && ids.length <= TEAM && new Set(ids).size === ids.length))) return null;
    if (!ids.every(id => byId(m, id))) return null;
    const c = CHALLENGES.find(x => x.id === q.get('c'));
    return { m, r: ids, c: c && (m === 'a' || !c.gun) ? c.id : null };
  }

  // a roll from a link or the history: shown as it was, the wheel turned so its (first) pick sits under the pointer
  function showAt(r: Roll) {
    S.roll = r;
    show(r, false);
    const i = S.onWheel.findIndex(x => x.id === r.r[0]);
    if (i < 0) return;
    setRot(360 - (i + 0.5) * (360 / S.onWheel.length));
    lock(i, true);
    st().classList.remove('is-locked');
  }

  /* ---- DATA ---- */
  useEffect(() => {
    S.dead = false;
    S.reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    S.out = { a: new Set(load<string[]>('vl-rl-out-a', [])), w: new Set(load<string[]>('vl-rl-out-w', [])) };
    S.cost = load('vl-rl-cost', 5000);
    S.mode = new URLSearchParams(location.search).get('mode') === 'w' ? 'w' : 'a';
    S.sound = load<unknown>('vl-rl-sound', false) === true;
    redraw();
    const get = (p: string) => fetch(u(p)).then(r => (r.ok ? r.json() : Promise.reject(new Error(`${p} ${r.status}`))));
    Promise.allSettled([get('/valorant-roster.json'), get('/valorant-weapons.json')]).then(([ro, we]) => {
      if (S.dead) return;
      if (ro.status === 'fulfilled' && Array.isArray(ro.value)) {
        S.DATA.a = (ro.value as Array<{ slug: string; name: string; role: string; ac?: string; ac2?: string; ab?: Array<[string, string]> }>)
          .map(a => ({ id: a.slug, name: a.name, group: a.role, ac: a.ac || '#2a2c35', ac2: a.ac2 || '#141518', ab: a.ab || [], icon: u(`${AG}${a.slug}-icon.webp`) }))
          .sort((x, y) => x.name.localeCompare(y.name));
        S.facts.agents = String(S.DATA.a.length);
      } else S.facts.agents = 'Not loaded';
      if (we.status === 'fulfilled' && Array.isArray(we.value?.guns)) {
        S.DATA.w = (we.value.guns as Array<{ id: string; name: string; shop: string; cost?: number; icon: string; mag?: number; fire?: number; pen?: string; type?: string }>).map(g => ({ id: g.id, name: g.name, group: g.shop, cost: g.cost || 0, icon: g.icon, raw: g }));
        S.facts.guns = String(S.DATA.w.length);
        S.costMax = maxCost();
        setCost(Math.min(S.cost, maxCost()));
      } else S.facts.guns = 'Not loaded';
      S.ready = true;
      const r = parseRoll(new URLSearchParams(location.search));
      if (!S.DATA[S.mode].length) S.mode = S.DATA.a.length ? 'a' : 'w';
      setTeam(!!r && r.r.length > 1, false);
      setMode(r ? r.m : S.mode, !r);
      drawHist();
      if (!S.DATA.a.length && !S.DATA.w.length) {
        S.say = SAY.fail;
        S.outView = { k: 'fail' };
        return redraw();
      }
      S.modeOff = { a: !S.DATA.a.length, w: !S.DATA.w.length };
      if (r) showAt(r);
      redraw();
    });
    return () => {
      S.dead = true;
      document.body.classList.remove('rl-busy');
      S.ac?.close().catch(() => {});
    };
  }, []);

  // the toggles: Every role, Challenge, Sound
  const toggle = (k: 'rule' | 'chal' | 'sound') => {
    S[k] = !S[k];
    if (k === 'sound') {
      save('vl-rl-sound', S.sound);
      if (S.sound) tick();
    }
    redraw();
  };
  const reChal = () => {
    if (!S.roll || S.spinning) return;
    S.roll.c = drawChallenge(S.roll.c);
    drawChal(S.roll.c, true);
    setAddress(S.roll);
  };
  const share = () => {
    navigator.clipboard?.writeText(location.href)
      .then(() => { S.msg = 'Link copied. Send it to your team.'; redraw(); })
      .catch(() => { S.msg = 'Copy failed: copy the address bar instead.'; redraw(); });
  };
  const pressed = (on: boolean) => String(on) as 'true' | 'false';
  const c = CHALLENGES.find(x => x.id === S.chalBox.id);

  return (
    <>
      <header className="cb" aria-labelledby="cbTitle">
        <span className="cb-art" aria-hidden="true" />
        {' '}
        <span className="cb-ico" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="13" r="8" />
            <path d="M12 5v16M4 13h16M6.3 7.3l11.4 11.4M17.7 7.3 6.3 18.7" />
            <path d="M10 2h4l-2 3z" />
          </svg>
        </span>
        {' '}
        <div className="cb-copy">
          <p className="cb-kicker">Valorant</p>
          <h1 className="cb-title" id="cbTitle">Instalock Roulette</h1>
          <p className="cb-text">Spin for your agent or your gun, roll a whole team, add a challenge, and play whatever lands. No rerolls.</p>
          <div className="cb-strip">
            <span className="cb-fact"><small>Agents</small><b id="cbAgents">{S.facts.agents}</b><em>In the game</em></span>
            {' '}
            <span className="cb-fact"><small>Guns</small><b id="cbGuns">{S.facts.guns}</b><em>In the shop</em></span>
            {' '}
            <span className="cb-fact"><small>On the wheel</small><b id="cbPool">{S.facts.pool}</b><em id="cbPoolOf">{S.facts.poolOf}</em></span>
          </div>
        </div>
      </header>
      {/* THE WHEEL: left = the wheel (the hub is the spin key), right = roll options + what you got. */}
      <section className="ct-sec" aria-labelledby="rlTitle">
        <header className="ct-head">
          <h2 className="ct-title" id="rlTitle">Spin the wheel</h2>
          <JettSays><span id="rlSay">{S.say}</span></JettSays>
        </header>
        <div className="gs-seg rl-modes" id="rlModes" role="group" aria-label="Wheel">
          <button type="button" data-mode="a" aria-pressed={pressed(S.modeShown === 'a')} disabled={S.modeOff.a} onClick={() => !S.spinning && S.mode !== 'a' && setMode('a')}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" /><path d="M4.5 20.5c1.2-4 4-6 7.5-6s6.3 2 7.5 6" /></svg>
            Agents
          </button>
          {' '}
          <button type="button" data-mode="w" aria-pressed={pressed(S.modeShown === 'w')} disabled={S.modeOff.w} onClick={() => !S.spinning && S.mode !== 'w' && setMode('w')}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h15l3 2v2h-9l-1 2H8l-1 4H4l1-6H3z" /></svg>
            Weapons
          </button>
        </div>
        <div className="rl-grid">
          <div className="rl-stage" id="rlStage" ref={stage}>
            <div className="rl-wheel" id="rlWheel">
              <svg className="rl-bulbs" id="rlBulbs" viewBox="-250 -250 500 500" aria-hidden="true">{BULBS}</svg>
              {' '}
              <svg className="rl-disc" viewBox="-250 -250 500 500" aria-hidden="true">
                <defs>
                  <radialGradient id="rlShade">
                    <stop offset="0.25" stopColor="#000" stopOpacity="0.4" />
                    <stop offset="0.7" stopColor="#000" stopOpacity="0.1" />
                    <stop offset="1" stopColor="#000" stopOpacity="0.35" />
                  </radialGradient>
                </defs>
                <circle className="rl-rim" r="240" />
                <g id="rlSpin" ref={spinG}><Slices items={S.onWheel} mode={S.wheelMode} win={S.win} groupsW={groups('w')} /></g>
                <circle r="228" fill="url(#rlShade)" pointerEvents="none" />
                <circle className="rl-rim-line" r="229" />
              </svg>
              {' '}
              <span className="rl-pointer" id="rlPointer" aria-hidden="true" ref={pointer} />
              {' '}
              <button type="button" className="rl-hub" id="rlHub" disabled={S.hub.disabled} onClick={spin}>
                <b id="rlHubTxt">{S.hub.txt}</b>
                <small id="rlHubSub">{S.hub.sub}</small>
              </button>
              {' '}
              <span className="rl-stamp" id="rlStamp" aria-hidden="true">{S.stamp}</span>
            </div>
            {/* written by the spin, never redrawn by React */}
            <p className="rl-now" id="rlNow" ref={now}>{' '}</p>
          </div>
          <div className="rl-side">
            <div className="rl-ctrl">
              <div className="gs-seg rl-roll" id="rlRoll" role="group" aria-label="Roll">
                <button type="button" data-team="0" aria-pressed={pressed(!S.team)} onClick={() => !S.spinning && setTeam(false)}>One pick</button>
                {' '}
                <button type="button" data-team="1" aria-pressed={pressed(S.team)} onClick={() => !S.spinning && setTeam(true)}>Team of 5</button>
              </div>
              <div className="rl-toggles">
                <button type="button" className="rl-tog" id="rlRule" aria-pressed={pressed(S.rule)} hidden={!(S.team && S.mode === 'a')} onClick={() => toggle('rule')}>
                  <i aria-hidden="true" />
                  Every role
                </button>
                {' '}
                <button type="button" className="rl-tog" id="rlChal" aria-pressed={pressed(S.chal)} onClick={() => toggle('chal')}>
                  <i aria-hidden="true" />
                  Challenge
                </button>
                {' '}
                <button type="button" className="rl-tog rl-tog--snd" id="rlSound" aria-pressed={pressed(S.sound)} onClick={() => toggle('sound')}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M4 9.5h3.5L12 5v14l-4.5-4.5H4z" />
                    <path className="rl-snd-on" d="M15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11" />
                    <path className="rl-snd-off" d="m16 9.5 5 5m0-5-5 5" />
                  </svg>
                  Sound
                </button>
              </div>
            </div>
            <div className="rl-out" id="rlOut" aria-live="polite"><Result view={S.outView} byId={byId} /></div>
            <div className={'rl-chal' + (S.chalBox.rolling ? ' is-rolling' : '')} id="rlChalBox" hidden={S.chalBox.hidden}>
              {c && (
                <>
                  <span className="rl-chal-ico" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="3" /><circle cx="8.5" cy="8.5" r="1.3" /><circle cx="15.5" cy="15.5" r="1.3" /><circle cx="12" cy="12" r="1.3" /></svg></span>
                  {' '}
                  <div><small>Challenge</small><b>{c.name}</b><p>{c.rule}</p></div>
                  {' '}
                  <button type="button" className="rl-key" id="rlReChal" onClick={reChal}>New challenge</button>
                </>
              )}
            </div>
            <div className="rl-acts">
              <button type="button" className="rl-key" id="rlShare" disabled={!S.share} onClick={share}>Copy link</button>
              {' '}
              <p className="rl-msg" id="rlMsg" role="status">{S.msg}</p>
            </div>
          </div>
        </div>
      </section>
      {/* POOL: what's on the wheel. A tap takes one off; a group's head switches the group; weapons also get a price cap. */}
      <section className="ct-sec" aria-labelledby="rlPoolTitle">
        <header className="ct-head">
          <h2 className="ct-title" id="rlPoolTitle">Your pool</h2>
          <JettSays>Tap an agent or gun to take it off the wheel, or a group's name to switch the whole group. Leave me on, though.</JettSays>
        </header>
        <div className="rl-pbar">
          <p className="rl-pcount" id="rlPCount">
            {S.drawn ? <><b>{pool().length}</b> of {S.DATA[S.mode].length} {S.mode === 'a' ? 'agents' : 'guns'} on the wheel</> : ' '}
          </p>
          <div className="gs-dist rl-cost" id="rlCostRow" hidden={!S.costRow}>
            <label htmlFor="rlCost">Up to</label>
            {' '}
            <input type="range" id="rlCost" min="0" max={S.costMax} step="50" value={S.costShown ? S.cost : 5000}
              style={S.costShown ? vars({ '--fill': (S.cost / (maxCost() || 1)) * 100 + '%' }) : undefined}
              onChange={e => { if (S.spinning) return; setCost(+e.currentTarget.value); drawPool(); }} />
            {' '}
            <output id="rlCostOut" htmlFor="rlCost">{S.costOut}</output>
          </div>
          {' '}
          <button type="button" className="rl-key" id="rlAll" onClick={() => { if (S.spinning) return; S.out[S.mode].clear(); if (S.mode === 'w') setCost(maxCost()); changed(); }}>Put all back</button>
        </div>
        <div className={'rl-pool' + (S.drawn && S.mode === 'w' ? ' rl-pool--gun' : '')} id="rlPool" onClick={poolClick}>
          {S.drawn && <Pool m={S.mode} data={S.DATA[S.mode]} out={S.out[S.mode]} cost={S.cost} groups={groups(S.mode)} />}
        </div>
      </section>
      <section className="ct-sec" aria-labelledby="rlHistTitle">
        <header className="ct-head">
          <h2 className="ct-title" id="rlHistTitle">Recent spins</h2>
          <JettSays>Your last 10 spins stay on this device. Open one to share it, or to prove you really did roll Sage.</JettSays>
        </header>
        <ol className="rl-hist" id="rlHist" onClick={histClick}>{S.hist && <History hist={S.hist} byId={byId} />}</ol>
        {' '}
        <button type="button" className="rl-key rl-hist-clear" id="rlHistClear" hidden={!S.hist?.length} onClick={() => { save('vl-rl-hist', []); drawHist(); }}>Clear spins</button>
      </section>
      <section className="ct-sec ct-sec--last" aria-labelledby="rlHowTitle">
        <header className="ct-head">
          <h2 className="ct-title" id="rlHowTitle">How it works</h2>
          <JettSays>Every slice is the same size and the pick is made before the wheel moves, so nobody can rig it. Not even me.</JettSays>
        </header>
        <ol className="ct-steps">
          <li>
            Every agent or gun in your pool gets{' '}
            <b>one slice of the same size</b>
            . The winner is drawn with your browser's secure random numbers before the wheel starts turning; the spin just shows you where it landed.
          </li>
          <li>
            <b>Team of 5</b>
            {' '}spins five times and takes each pick off the wheel, so nobody gets the same agent. With{' '}
            <b>Every role</b>
            {' '}on, the last spins only offer the roles the team is still missing.
          </li>
          <li>
            <b>Challenge</b>
            {' '}adds one rule to play by, written by us. On the Weapons wheel you never get a challenge that changes your gun.
          </li>
          <li>
            <b>Copy link</b>
            {' '}saves the whole roll in the address, so a friend opens exactly what you got. Your pool, sound and last 10 spins stay on this device.
          </li>
        </ol>
      </section>
    </>
  );
}

/* ---- the slices: agents in their own colour, guns one grey per shop ---- */
function Slices({ items, mode, win, groupsW }: { items: Item[]; mode: Mode; win: number; groupsW: string[] }) {
  const n = items.length;
  const s = 360 / (n || 1);
  const chord = (r: number) => (n === 1 ? 2 * r : 2 * r * Math.sin(((s / 2) * Math.PI) / 180));
  const face = Math.max(26, Math.min(78, chord(R * 0.8) * 0.8));
  // labels run from the hub out to the art: [start, end] radius; the font fits both the slice and the longest name
  const lab = mode === 'a' ? [R * 0.34, R * 0.66] : [R * 0.34, R * 0.55];
  const longest = Math.max(1, ...items.map(x => x.name.length));
  const font = Math.max(8, Math.min(19, chord(R * 0.36) * 0.66, (lab[1] - lab[0]) / (longest * 0.8)));
  const gunH = Math.max(18, Math.min(44, chord(R * 0.77) * 0.62));
  return (
    <>
      {items.map((x, i) => {
        const mid = (i + 0.5) * s;
        // agents: their own colour, lifted (Riot's are dark under the shade); guns: one grey per shop, a step apart per slice
        const fill = mode === 'a' ? lift(x.ac!, 0.2) : GUN_FILL[groupsW.indexOf(x.group) % 2][i % 2];
        const art: ReactNode = mode === 'a'
          ? <><circle className="rl-face-bg" cy={-R * 0.8} r={face / 2 + 2} /><image href={x.icon} x={-face / 2} y={-R * 0.8 - face / 2} width={face} height={face} /></>
          : <image href={x.icon} x={-R * 0.18} y={-gunH / 2} width={R * 0.36} height={gunH} preserveAspectRatio="xMidYMid meet" transform={`translate(0 ${-R * 0.77}) rotate(-90)`} />;
        return (
          <g key={x.id} className={'rl-sl' + (i === win ? ' is-win' : '')} data-i={i}>
            <path d={slicePath(i * s, (i + 1) * s)} fill={fill} />
            <g transform={`rotate(${mid.toFixed(3)})`}>
              {art}
              <text transform="rotate(-90)" x={lab[1].toFixed(1)} y="0" fontSize={font.toFixed(1)}>{x.name}</text>
            </g>
          </g>
        );
      })}
      {n > 1 && items.map((_, i) => <circle key={'p' + i} className="rl-peg" cx={pt(i * s, R - 7)[0]} cy={pt(i * s, R - 7)[1]} r="4" />)}
    </>
  );
}

/* ---- what you got ---- */
function Result({ view, byId }: { view: Out; byId: (m: Mode, id: string) => Item | undefined }) {
  if (!view) return null;
  if (view.k === 'fail') return <div className="rl-idle"><b>The wheel could not load</b><span>Neither the agent list nor the gun list answered.</span></div>;
  if (view.k === 'idle') {
    return (
      <div className="rl-idle">
        <b>{view.team ? 'Five slots, five spins' : 'Nobody locked in yet'}</b>
        <span>{view.team ? 'Press Spin and the wheel fills your team one pick at a time.' : 'Press Spin in the middle of the wheel.'}</span>
      </div>
    );
  }
  if (view.k === 'team') {
    return <ol className="rl-team">{Array.from({ length: TEAM }, (_, i) => <Slot key={i} m={view.m} x={byId(view.m, view.picks[i])} i={i} />)}</ol>;
  }
  const x = byId(view.m, view.id)!;
  if (view.m === 'a') {
    return (
      <article className="rl-card" style={vars({ '--ac': x.ac!, '--ac2': x.ac2! })}>
        <span className="rl-card-name" style={vars({ '--bg': `url('${u(`${AG}${x.id}-bg.webp`)}')` })} aria-hidden="true" />
        {' '}
        <img className="rl-card-art" src={u(`${AG}${x.id}.webp`)} alt="" decoding="async" />
        {' '}
        <div className="rl-card-copy">
          <small>Locked in · {x.group}</small>
          {' '}
          <h3>{x.name}</h3>
          {' '}
          <ul className="rl-kit">
            {x.ab!.map(([k, name]) => <li key={k}><img src={u(`${AG}${x.id}-${k.toLowerCase()}.webp`)} alt="" loading="lazy" decoding="async" /><i>{k}</i><span>{name}</span></li>)}
          </ul>
          {' '}
          <a className="rl-key" href={u(`/valorant/agents/${x.id}`)}>Open {x.name}'s file</a>
        </div>
      </article>
    );
  }
  return (
    <article className="rl-card rl-card--gun">
      <img className="rl-card-gun" src={x.icon} alt="" decoding="async" />
      {' '}
      <div className="rl-card-copy">
        <small>Locked in · {x.group}</small>
        {' '}
        <h3>{x.name}</h3>
        {' '}
        <dl className="rl-facts">
          <div><dt>Cost</dt><dd>{x.cost ? fmt(x.cost) : 'Free'}</dd></div>
          {' '}
          <div><dt>Magazine</dt><dd>{x.raw!.mag ?? '-'}</dd></div>
          {' '}
          <div><dt>Fire rate</dt><dd>{x.raw!.fire ?? '-'}<small>/s</small></dd></div>
          {' '}
          <div><dt>Wall pen</dt><dd>{x.raw!.pen || '-'}</dd></div>
        </dl>
        {' '}
        <a className="rl-key" href={u(`/valorant/weapons?w=${x.id}`)}>Open its stats</a>
      </div>
    </article>
  );
}
function Slot({ m, x, i }: { m: Mode; x: Item | undefined; i: number }) {
  if (!x) return <li className="rl-slot is-empty"><span>{i + 1}</span></li>;
  return (
    <li className="rl-slot" style={vars({ '--ac': m === 'a' ? x.ac! : '#3a3c44' })}>
      <a href={u(m === 'a' ? `/valorant/agents/${x.id}` : `/valorant/weapons?w=${x.id}`)}>
        {m === 'a' ? <img src={u(`${AG}${x.id}-card.webp`)} alt="" decoding="async" /> : <img className="rl-slot-gun" src={x.icon} alt="" decoding="async" />}
        <b>{x.name}</b>
        <small>{m === 'a' ? x.group : x.cost ? `${fmt(x.cost)} credits` : 'Free'}</small>
      </a>
    </li>
  );
}

/* ---- the pool: a group per role or shop ---- */
const plural = (g: string) => (ROLES.includes(g) ? `${g}s` : g);
function Pool({ m, data, out, cost, groups }: { m: Mode; data: Item[]; out: Set<string>; cost: number; groups: string[] }) {
  return groups.map(g => {
    const all = data.filter(x => x.group === g);
    const on = all.filter(x => !out.has(x.id)).length;
    return (
      <div key={g} className="rl-group">
        {' '}
        <div className="rl-ghead">
          {' '}
          <button type="button" className="rl-gname" data-g={g} aria-pressed={String(on > 0) as 'true' | 'false'}><b>{plural(g)}</b><span>{on} of {all.length}</span></button>
          {' '}
          <button type="button" className="rl-only" data-only={g}>Only these</button>
          {' '}
        </div>
        {' '}
        <div className="rl-items">
          {all.map(x => {
            const pricey = m === 'w' && x.cost! > cost;
            return (
              <button key={x.id} type="button" className={'rl-item' + (pricey ? ' is-pricey' : '')} data-id={x.id} aria-pressed={String(!out.has(x.id)) as 'true' | 'false'}
                title={pricey ? 'Over your price cap' : undefined} style={vars({ '--ac': m === 'a' ? x.ac! : '#3a3c44' })}>
                <img src={x.icon} alt="" loading="lazy" decoding="async" /><span>{x.name}</span>{m === 'w' && <small>{x.cost ? fmt(x.cost) : 'Free'}</small>}
              </button>
            );
          })}
        </div>
      </div>
    );
  });
}

/* ---- recent spins ---- */
function History({ hist, byId }: { hist: Array<Hist & { ago: string }>; byId: (m: Mode, id: string) => Item | undefined }) {
  if (!hist.length) return <li className="rl-hist-empty">No spins yet. Your first one shows up here.</li>;
  return hist.map((h, n) => {
    const items = h.r.map(id => byId(h.m, id)!);
    const c = CHALLENGES.find(x => x.id === h.c);
    const q = new URLSearchParams();
    if (h.m === 'w') q.set('mode', 'w');
    q.set('r', h.r.join(','));
    if (h.c) q.set('c', h.c);
    return (
      <li key={h.t + '-' + n}>
        <a href={`?${q}`}>
          {' '}
          <span className={'rl-hpics' + (h.m === 'w' ? ' rl-hpics--gun' : '')}>{items.map((x, i) => <img key={i} src={x.icon} alt="" loading="lazy" decoding="async" />)}</span>
          {' '}
          <span className="rl-htxt"><b>{items.map(x => x.name).join(', ')}</b><small>{h.r.length > 1 ? 'Team of 5' : h.m === 'a' ? 'Agent' : 'Weapon'}{c ? ` · ${c.name}` : ''}</small></span>
          {' '}
          <time dateTime={new Date(h.t).toISOString()}>{h.ago}</time>
        </a>
      </li>
    );
  });
}

