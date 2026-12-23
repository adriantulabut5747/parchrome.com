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
// Redesigned Dec 22 2026: the wheel keeps its rl- styles (public/valorant-roulette.css), the page around it is on the
// tools' bench (crosshairs.css, tools.css).
//
// How it's built: the spin is a timed sequence (draw, ease, lock, next pick), so
// the page keeps one plain model object, as the old script did, and draws from
// it; draw() asks React to redraw. The parts that move every frame (the disc's
// turn, the pointer's kick, the name under the pointer, the stage colour) are
// written straight to the page, never by React, so a spin costs no redraws.

import { useEffect, useReducer, useRef } from 'react';
import type { ReactNode } from 'react';
import { Banner } from './Banner';
import { Icon, Seg, useToast } from './Bench';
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
type Out = null | { k: 'idle' } | { k: 'team'; m: Mode; picks: string[] } | { k: 'card'; m: Mode; id: string } | { k: 'fail' };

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
    hub: { disabled: true, txt: 'Spin', sub: ' ' },
    stamp: 'Locked in',
    costMax: 5000,
    costOut: ' ',
    drawn: false, // the pool has been drawn
    outView: null as Out,
    chalBox: { hidden: true, id: '', rolling: false },
    share: false,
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
  const bench = useRef<HTMLDivElement>(null);
  const { toast, say: notify, copy, done } = useToast();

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
    setRot(S.rot);
    S.under = -1;
    now.current!.textContent = n ? '\u00a0' : 'Nothing on the wheel'; // no name before it is spun
    S.hub.disabled = !n || S.spinning;
    S.hub.sub = n ? `${n} ${S.mode === 'a' ? 'agent' : 'gun'}${n > 1 ? 's' : ''}` : 'Empty';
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
      // the winner's pictures load while the wheel turns, so the card is whole when it stops
      if (S.mode === 'a' && !S.team) ['', ...items[w].ab!.map(([k]) => `-${k.toLowerCase()}`)].forEach(f => { new Image().src = u(`${AG}${items[w].id}${f}.webp`); });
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
  const idle = () => { S.outView = S.team ? { k: 'team', m: S.mode, picks: [] } : { k: 'idle' }; redraw(); };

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
    if (!S.spinning) drawWheel(pool());
    redraw();
  }
  function changed() {
    save(`vl-rl-out-${S.mode}`, [...S.out[S.mode]]);
    drawPool();
  }
  const maxCost = () => Math.max(0, ...S.DATA.w.map(x => x.cost!));
  function setCost(v: number) {
    S.cost = v;
    S.costOut = v >= maxCost() ? 'Any' : v ? fmt(v) : 'Free';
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
  function reopen(r: Roll) {
    if (S.spinning) return;
    setMode(r.m, false);
    setTeam(r.r.length > 1, false);
    showAt(r);
    bench.current!.scrollIntoView({ behavior: S.reduce ? 'auto' : 'smooth', block: 'start' });
  }

  /* ---- CONTROLS ---- */
  function setMode(m: Mode, reset = true) {
    S.mode = m;
    S.modeShown = m;
    const el = st();
    el.classList.toggle('is-gun', m === 'w');
    if (m === 'w') el.style.setProperty('--ac', '#c23b3b');
    el.classList.remove('is-locked');
    drawPool();
    if (reset) clearRoll();
    redraw();
  }
  function setTeam(on: boolean, reset = true) {
    S.team = on;
    if (reset) {
      st().classList.remove('is-locked');
      drawPool();
      clearRoll();
    }
    redraw();
  }
  // nothing rolled yet
  function clearRoll() {
    S.roll = null;
    S.picks = [];
    S.chalBox.hidden = true;
    S.share = false;
    S.say = SAY.start;
    setAddress(null);
    idle();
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
      }
      if (we.status === 'fulfilled' && Array.isArray(we.value?.guns)) {
        S.DATA.w = (we.value.guns as Array<{ id: string; name: string; shop: string; cost?: number; icon: string; mag?: number; fire?: number; pen?: string; type?: string }>).map(g => ({ id: g.id, name: g.name, group: g.shop, cost: g.cost || 0, icon: g.icon, raw: g }));
        S.costMax = maxCost();
        setCost(Math.min(S.cost, maxCost()));
      }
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
  const guns = S.mode === 'w';
  const c = CHALLENGES.find(x => x.id === S.chalBox.id);
  const n = pool().length;
  const all = S.DATA[S.mode].length;
  const flip = (ids: string[], on: boolean) => {
    if (S.spinning) return;
    ids.forEach(id => (on ? S.out[S.mode].delete(id) : S.out[S.mode].add(id)));
    changed();
  };
  const sw = (label: string, small: string, on: boolean, go: () => void) => (
    <label className="xm-row xm-row--sw"><span>{label}<small>{small}</small></span><input type="checkbox" role="switch" checked={on} onChange={go} /></label>
  );

  return (
    <>
      <Banner agent="clove" color="#4b1d80" title="Instalock Roulette">Spin for an agent, a gun or the whole team.</Banner>

      <div className="xm">
        <div className="xm-bench xr-bench" ref={bench}>
          <section className="xm-view" aria-label="The wheel">
            <div className="rl-stage xr-stage" ref={stage}>
              <div className="xr-over">
                <Seg label="Wheel" items={[['a', 'Agents'], ['w', 'Weapons']] as const} value={S.modeShown} pick={m => !S.spinning && S.mode !== m && S.DATA[m].length && setMode(m)} />
                <button type="button" className="xr-sound" aria-pressed={S.sound} aria-label="Sound" title={S.sound ? 'Sound is on' : 'Sound is off'} onClick={() => toggle('sound')}>
                  <svg className="xm-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.5L12 5v14l-4.5-4.5H4z" /><path d={S.sound ? 'M15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11' : 'm16 9.5 5 5m0-5-5 5'} /></svg>
                </button>
              </div>
              <div className="rl-wheel">
                <svg className="rl-bulbs" viewBox="-250 -250 500 500" aria-hidden="true">{BULBS}</svg>
                <svg className="rl-disc" viewBox="-250 -250 500 500" aria-hidden="true">
                  <defs>
                    <radialGradient id="rlShade">
                      <stop offset="0.25" stopColor="#000" stopOpacity="0.4" />
                      <stop offset="0.7" stopColor="#000" stopOpacity="0.1" />
                      <stop offset="1" stopColor="#000" stopOpacity="0.35" />
                    </radialGradient>
                  </defs>
                  <circle className="rl-rim" r="240" />
                  <g ref={spinG}><Slices items={S.onWheel} mode={S.wheelMode} win={S.win} groupsW={groups('w')} /></g>
                  <circle r="228" fill="url(#rlShade)" pointerEvents="none" />
                  <circle className="rl-rim-line" r="229" />
                </svg>
                <span className="rl-pointer" aria-hidden="true" ref={pointer} />
                <button type="button" className="rl-hub" disabled={S.hub.disabled} onClick={spin}><b>{S.hub.txt}</b><small>{S.hub.sub}</small></button>
                <span className="rl-stamp" aria-hidden="true">{S.stamp}</span>
              </div>
              {/* written by the spin, never redrawn by React */}
              <p className="rl-now" ref={now}>{' '}</p>
            </div>
          </section>

          <section className="xm-panel" aria-label="Your roll">
            <Seg label="Roll" cls="xt-seg" items={[[0, 'One pick'], [1, 'Team of 5']] as const} value={S.team ? 1 : 0} pick={v => !S.spinning && S.team !== !!v && setTeam(!!v)} />
            <div className="xr-out" aria-live="polite"><Result view={S.outView} byId={byId} /></div>
            <JettSays>{S.say}</JettSays>
            {guns ? (
              <label className="xm-row xc-slide">
                <span>Price up to<small>For save rounds</small></span>
                <input type="range" min="0" max={S.costMax} step="50" value={S.cost} disabled={S.spinning} style={vars({ '--fill': (S.cost / (S.costMax || 1)) * 100 + '%' })} onChange={e => { setCost(+e.currentTarget.value); drawPool(); }} />
                <output>{S.costOut}</output>
              </label>
            ) : sw('Every role', S.team ? 'The team gets at least one of each' : 'Rolls a team of 5', S.team && S.rule, () => { if (S.team) toggle('rule'); else if (!S.spinning) { S.rule = true; setTeam(true); } })}
            {sw('Add a challenge', 'One extra rule to play by', S.chal, () => toggle('chal'))}
            {(S.chal || !S.chalBox.hidden) && (
              <div className={'xr-chal' + (S.chalBox.rolling ? ' is-rolling' : '')}>
                {S.chalBox.hidden || !c ? <p>Yours shows up here after the spin.</p> : <><p><b>{c.name}</b>{c.rule}</p><button type="button" className="xl-link" onClick={reChal}>New one</button></>}
              </div>
            )}
            <div className="xm-keys xt-keys1">
              <button type="button" className={done === 'link' ? 'is-done' : undefined} disabled={!S.share} onClick={() => copy(location.href, 'link', 'Link copied. It opens this exact roll.', 'Copy failed. Copy the address of this page instead.')}><Icon name="link" />{done === 'link' ? 'Copied' : 'Share this roll'}</button>
            </div>
          </section>
        </div>
      </div>

      {toast}

      <section className={'ct-sec xm-starts' + (S.hist?.length ? '' : ' ct-sec--last')} aria-labelledby="xrPool">
        <div className="xm-bar">
          <h2 className="ct-title" id="xrPool">On the wheel</h2>
          <button type="button" className="xl-link xr-all" disabled={n === all} onClick={() => { if (S.spinning) return; S.out[S.mode].clear(); if (guns) setCost(maxCost()); changed(); }}>Put all back</button>
        </div>
        <p className="xm-none xr-lead"><b>{n} of {all}</b> {guns ? 'guns' : 'agents'} are in. Tap one to take it off, or put it back.</p>
        <div className="xr-groups">
          {S.drawn && groups(S.mode).map(g => {
            const items = S.DATA[S.mode].filter(x => x.group === g);
            const ids = items.map(x => x.id);
            const on = items.filter(x => !S.out[S.mode].has(x.id)).length;
            return (
              <div key={g} className="xr-group" role="group" aria-label={plural(g)}>
                <div className="xr-ghead">
                  <h3>{plural(g)}<small>{on} of {items.length}</small></h3>
                  <button type="button" onClick={() => { if (S.spinning) return; S.DATA[S.mode].forEach(x => (x.group === g ? S.out[S.mode].delete(x.id) : S.out[S.mode].add(x.id))); changed(); }}>Only these</button>
                  <button type="button" onClick={() => flip(ids, !on)}>{on ? 'Take off' : 'Put back'}</button>
                </div>
                <div className={'xr-items' + (guns ? ' xr-items--gun' : '')}>
                  {items.map(x => {
                    const pricey = guns && x.cost! > S.cost;
                    const isOn = !S.out[S.mode].has(x.id);
                    return (
                      <button key={x.id} type="button" aria-pressed={isOn} data-pricey={pricey || undefined} title={pricey ? 'Over your price limit' : undefined} onClick={() => flip([x.id], !isOn)}>
                        <img src={x.icon} alt="" loading="lazy" decoding="async" /><span>{x.name}</span>{guns && <small>{x.cost ? fmt(x.cost) : 'Free'}</small>}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {!!S.hist?.length && (
        <section className="ct-sec ct-sec--last xm-starts" aria-labelledby="xrHist">
          <div className="xm-bar">
            <h2 className="ct-title" id="xrHist">Recent spins</h2>
            <button type="button" className="xl-link xr-all" onClick={() => { const old = load<Hist[]>('vl-rl-hist', []); save('vl-rl-hist', []); drawHist(); notify({ text: 'Recent spins cleared.', undo: () => { save('vl-rl-hist', old); drawHist(); } }); }}>Clear</button>
          </div>
          <ol className="xr-hist">
            {S.hist.map((h, i) => {
              const items = h.r.map(id => byId(h.m, id)!);
              const rule = CHALLENGES.find(x => x.id === h.c);
              return (
                <li key={h.t + '-' + i}>
                  <button type="button" onClick={() => reopen(h)}>
                    <span className="xr-pics" data-gun={h.m === 'w' || undefined}>{items.map((x, j) => <img key={j} src={x.icon} alt="" loading="lazy" decoding="async" />)}</span>
                    <span className="xr-who"><b>{items.map(x => x.name).join(', ')}</b><small>{h.r.length > 1 ? 'Team of 5' : h.m === 'a' ? 'Agent' : 'Weapon'}{rule && `, ${rule.name}`}</small></span>
                    <time dateTime={new Date(h.t).toISOString()}>{h.ago}</time>
                  </button>
                </li>
              );
            })}
          </ol>
        </section>
      )}
    </>
  );
}
const plural = (g: string) => (ROLES.includes(g) ? `${g}s` : g);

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

/* ---- what you got: one card, or five rows that fill one spin at a time ---- */
function Result({ view, byId }: { view: Out; byId: (m: Mode, id: string) => Item | undefined }) {
  if (!view) return null;
  if (view.k === 'fail') return <div className="xr-idle"><b>The wheel did not load</b><span>Refresh the page to try again.</span></div>;
  if (view.k === 'idle') return <div className="xr-idle"><i aria-hidden="true">?</i><b>Press Spin</b><span>Your pick shows up here.</span></div>;
  const gun = view.m === 'w';
  const page = (x: Item) => u(gun ? `/valorant/weapons?w=${x.id}` : `/valorant/agents/${x.id}`);
  if (view.k === 'team') {
    return (
      <ol className="xr-team">
        {Array.from({ length: TEAM }, (_, i) => {
          const x = byId(view.m, view.picks[i]);
          return <li key={i} data-gun={gun || undefined}>{x ? <a href={page(x)}><img src={x.icon} alt="" decoding="async" /><b>{x.name}</b><small>{gun ? (x.cost ? `${fmt(x.cost)} credits` : 'Free') : x.group}</small></a> : <span>Player {i + 1}</span>}</li>;
        })}
      </ol>
    );
  }
  const x = byId(view.m, view.id)!;
  if (gun) {
    return (
      <article className="xr-card xr-card--gun">
        <img src={x.icon} alt="" decoding="async" />
        <h3>{x.name}</h3>
        <dl>
          {[['Cost', x.cost ? fmt(x.cost) : 'Free'], ['Magazine', x.raw!.mag ?? '-'], ['Fire rate', x.raw!.fire ? `${x.raw!.fire}/s` : '-'], ['Wallbang', x.raw!.pen || '-']].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
        <a href={page(x)}>All its stats</a>
      </article>
    );
  }
  return (
    <article className="xr-card" style={vars({ '--ac': x.ac!, '--ac2': x.ac2! })}>
      <img className="xr-art" src={u(`${AG}${x.id}.webp`)} alt="" decoding="async" />
      <small>{x.group}</small>
      <h3>{x.name}</h3>
      <ul>{x.ab!.map(([k, name]) => <li key={k}><img src={u(`${AG}${x.id}-${k.toLowerCase()}.webp`)} alt={name} title={name} decoding="async" /></li>)}</ul>
      <a href={page(x)}>How to play {x.name}</a>
    </article>
  );
}
