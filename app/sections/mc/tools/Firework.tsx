// /minecraft/tools/firework. Rockets with one or more explosions as /give, /summon or a firework star,
// the survival crafting grids, and a night sky that launches the rocket.
//   1.20.5+     fireworks={flight_duration:1,explosions:[..]}   (flight 0-255)
//   1.13-1.20.4 {Fireworks:{Flight:1b,Explosions:[..]}}          (flight 0-127)
// Spark colours = DyeColor fireworkColor (dyes.ts). A summoned rocket needs LifeTime, or it bursts the
// tick it spawns: the game gives a crafted rocket 10 x (flight + 1) + 0-11 ticks, so the command uses
// 10 x (flight + 1) + 6. The sky is an impression: shapes follow the game's star and creeper outlines
// (FireworkParticles), sizes and timing are approximate.
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { ToolPage } from '../Hero';
import { Ready } from '../Ready';
import { Bench, Command, Craft, Fold, Group, Seg, Select, Switch } from '../Bench';
import { NumBox } from '../parts';
import { reducedMotion, u } from '../core';
import * as D from '../dyes';
import { exNew, exOld, shape, SHAPES, type Explosion, type Shape } from '../firework';
import { COLORS, GiveTo, linesOf, NameFields, Tip } from './makers';

const blank = (): Explosion => ({ shape: 'small_ball', colors: [D.byId('red').fw], fade: [], trail: false, twinkle: false });
const item = (n: string) => u('/minecrafticons/items/' + n + '.png');
const dyeOf = (n: number) => D.LIST.find(x => x.fw === n);
const colorName = (n: number) => { const d = dyeOf(n); return d ? d.name : 'Custom'; };
const sq = (t: string) => "'" + t.replace(/\\/g, '\\\\').replace(/'/g, "\\'") + "'";
type Out = 'rocket' | 'summon' | 'star';
interface S { ex: Explosion[]; at: number; flight: number; ver: number; out: Out; burst: 'fly' | 'now'; ncolor: string }

// ---- icons that need drawing: the creeper head face, the tinted star ----
const TEX = { creeper: '/minecrafticons/entity/creeper.png', star: '/minecrafticons/items/firework_star.png', over: '/minecrafticons/items/firework_star_overlay.png' };
function Creeper(props: { label?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!, t = D.img(TEX.creeper);
    if (!D.ready(t)) return;
    c.width = 8; c.height = 8;
    c.getContext('2d')!.drawImage(t, 8, 8, 8, 8, 0, 0, 8, 8);
  });
  return <canvas ref={ref} data-creeper="" width="8" height="8" aria-hidden={props.label ? undefined : 'true'} aria-label={props.label} />;
}
/** FireworkStarItem: the overlay takes the average of the explosion's colours. */
function Star({ e, at, label }: { e: Explosion; at: string; label?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!, st = D.img(TEX.star), over = D.img(TEX.over);
    if (!st.complete || !over.complete || !over.naturalWidth) return;
    const x = c.getContext('2d')!;
    c.width = 16; c.height = 16;
    let r = 0, g = 0, b = 0;
    for (const n of e.colors) { r += (n >> 16) & 255; g += (n >> 8) & 255; b += n & 255; }
    const k = e.colors.length || 1, avg = (Math.round(r / k) << 16) | (Math.round(g / k) << 8) | Math.round(b / k);
    D.tint(x, over, e.colors.length ? avg : 0x8a8a8a, 16, 16);
    x.drawImage(st, 0, 0);
  });
  return <canvas ref={ref} data-star={at} width="16" height="16" aria-hidden={label ? undefined : 'true'} aria-label={label} />;
}
const shapeIcon = (sh: Shape, e: Explosion) => sh.id === 'creeper' ? <Creeper /> : sh.id === 'small_ball' ? <Star e={e} at="" /> : <img src={item(sh.icon)} alt="" />;
const dyeCell = (n: number) => { const d = dyeOf(n); return d ? <img src={u('/minecrafticons/dyes/' + d.id + '_dye.png')} alt={d.name + ' dye'} /> : <span className="mk-dot" style={{ background: D.hex(n) }} />; };
// ---- the night sky ----
interface Part { x: number; y: number; vx: number; vy: number; c: number; f: number | null; t: number; life: number; trail?: boolean; tw?: boolean; sz: number; smoke?: boolean }
// Outlines from FireworkParticles: half shapes, mirrored on x
const STAR = [[0, 1], [0.3455, 0.309], [0.9511, 0.309], [0.3796, -0.1265], [0.6122, -0.8041], [0, -0.3592]];
const CREEPER = [[0, 0.2], [0.2, 0.2], [0.2, 0.6], [0.6, 0.6], [0.6, 0.2], [0.2, 0.2], [0.2, 0], [0.4, 0], [0.4, -0.6], [0.2, -0.6], [0.2, -0.4], [0, -0.4]];
function useSky(sky: React.RefObject<HTMLCanvasElement | null>, live: React.RefObject<{ s: S; flight: number }>) {
  const api = useRef({ queue: () => {}, replay: () => {} });
  useEffect(() => {
    const cv = sky.current!, ctx = cv.getContext('2d')!, reduced = reducedMotion();
    let parts: Part[] = [], rocket: { x: number; y: number; apex: number; life: number; t: number } | null = null, stars: number[][] = [];
    let glow: { x: number; y: number; t: number; c: number } | null = null; // the burst lights the sky, as the game's own flash does
    let last = 0, raf = 0, visible = true, nextAt = 0, W = 0, H = 0, pending: ReturnType<typeof setTimeout> | undefined;
    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const dx = (cv.clientWidth - W) / 2; // a turned phone: what's in the air stays in the middle
      if (W) { for (const p of parts) p.x += dx; if (rocket) rocket.x += dx; if (glow) glow.x += dx; }
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = [];
      for (let i = 0; i < 70; i++) stars.push([Math.random() * W, Math.random() * H * 0.6, Math.random() < 0.2 ? 2 : 1, Math.random() * 6]);
    };
    const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
    const spark = (x: number, y: number, vx: number, vy: number, e: Explosion, life?: number) => {
      parts.push({ x, y, vx, vy, c: e.colors.length ? pick(e.colors) : 0xffffff, f: e.fade.length ? pick(e.fade) : null, t: 0, life: life || 1.4 + Math.random() * 0.5, trail: e.trail, tw: e.twinkle, sz: Math.max(3, Math.round(3 * Math.min(W, H) / 300)) });
    };
    const explode = (x: number, y: number) => {
      const un = Math.min(W, H) / 300; // pixels per "speed" unit
      const rnd = () => Math.random() - Math.random();
      glow = { x, y, t: 0, c: live.current.s.ex[0]?.colors[0] ?? 0xffffff };
      for (const e of live.current.s.ex) {
        if (e.shape === 'small_ball' || e.shape === 'large_ball') {
          // createParticleBall: a hollow shell, one spark for every point on the faces of a cube, all about as fast
          const n = e.shape === 'large_ball' ? 4 : 2, speed = n * 35 * un;
          for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) for (let k = -n; k <= n; k++) {
            if (Math.max(Math.abs(i), Math.abs(j), Math.abs(k)) < n) continue;
            const dx = i + rnd() * 0.5, dy = j + rnd() * 0.5, dz = k + rnd() * 0.5, sp = speed * (1 + rnd() * 0.08) / Math.hypot(dx, dy, dz);
            spark(x, y, dx * sp, dy * sp, e);
          }
        } else if (e.shape === 'star' || e.shape === 'creeper') {
          const P = e.shape === 'star' ? STAR : CREEPER, full = P.concat(P.slice().reverse().map(p => [-p[0], p[1]])), speed = 150 * un;
          for (let i = 0; i < full.length; i++) {
            const a = full[i], b = full[(i + 1) % full.length];
            for (let k = 0; k < 8; k++) spark(x, y, (a[0] + (b[0] - a[0]) * k / 8) * speed, -(a[1] + (b[1] - a[1]) * k / 8) * speed, e, 1.4 + Math.random() * 0.4);
          }
        } else { // burst: a wide spray
          for (let i = 0; i < 90; i++) {
            const ang = Math.random() * Math.PI * 2, mag = (40 + Math.random() * 120) * un;
            spark(x, y, Math.cos(ang) * mag, Math.sin(ang) * mag * 0.6 - 30 * un, e, 1 + Math.random() * 0.8);
          }
        }
      }
    };
    const launch = () => {
      const fl = Math.max(0, live.current.flight), { s } = live.current;
      const apex = H * (0.62 - Math.min(3, fl) * 0.12);
      rocket = { x: W * (0.42 + Math.random() * 0.16), y: H * 0.92, apex: Math.max(H * 0.14, apex), life: (10 * (fl + 1) + 6) / 20 * 0.55, t: 0 };
      if (s.burst === 'now' && s.out === 'summon') { explode(rocket.x, H * 0.4); rocket = null; }
    };
    const kick = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
    const tick = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, W, H);
      for (const st of stars) { ctx.fillStyle = 'rgba(255,255,255,' + (0.25 + 0.2 * Math.sin(now / 900 + st[3])) + ')'; ctx.fillRect(st[0], st[1], st[2], st[2]); }
      if (glow && (glow.t += dt) < 1.1) {
        const r = Math.min(W, H) * 0.75, g = ctx.createRadialGradient(glow.x, glow.y, 0, glow.x, glow.y, r), a = 0.3 * Math.min(1, glow.t / 0.12) * (1 - glow.t / 1.1);
        g.addColorStop(0, D.hex(glow.c)); g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.globalAlpha = a; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1;
      }
      if (rocket) {
        rocket.t += dt;
        const k = Math.min(1, rocket.t / rocket.life);
        const y = rocket.y - (rocket.y - rocket.apex) * (1 - Math.pow(1 - k, 2));
        parts.push({ x: rocket.x + (Math.random() - 0.5) * 2, y: y + 6, vx: (Math.random() - 0.5) * 8, vy: 30, c: 0xffd9a0, f: 0x555555, t: 0, life: 0.5, sz: 2, smoke: true });
        ctx.fillStyle = '#fff2d6'; ctx.fillRect(rocket.x - 2, y - 2, 4, 6);
        if (k >= 1) { explode(rocket.x, y); rocket = null; }
      }
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.t += dt;
        if (p.t >= p.life) { parts.splice(i, 1); continue; }
        p.vx *= Math.pow(0.35, dt); p.vy = p.vy * Math.pow(0.35, dt) + 28 * dt; // drag + a little gravity
        p.x += p.vx * dt; p.y += p.vy * dt;
        const age = p.t / p.life;
        let c = p.c;
        if (p.f != null && age > 0.45) { // fade colour takes over
          const m = Math.min(1, (age - 0.45) / 0.3), f = p.f;
          c = (Math.round(((c >> 16) & 255) * (1 - m) + ((f >> 16) & 255) * m) << 16) | (Math.round(((c >> 8) & 255) * (1 - m) + ((f >> 8) & 255) * m) << 8) | Math.round((c & 255) * (1 - m) + (f & 255) * m);
        }
        let a = Math.min(1, (1 - age) * 1.4) * (p.smoke ? 0.35 : 0.95);
        if (p.tw && age > 0.4 && Math.random() < 0.5) a *= 0.15; // twinkle flicker
        ctx.globalAlpha = Math.max(0, a);
        ctx.fillStyle = D.hex(c);
        ctx.fillRect(p.x - p.sz / 2, p.y - p.sz / 2, p.sz, p.sz);
        if (p.trail && !p.smoke && Math.random() < 0.35) parts.push({ x: p.x, y: p.y, vx: 0, vy: 6, c, f: null, t: 0, life: 0.45, sz: 2 });
      }
      ctx.globalAlpha = 1;
      if (!rocket && !parts.length && now >= nextAt && visible) { launch(); nextAt = now + 4200; }
      if (visible && (rocket || parts.length || !reduced)) raf = requestAnimationFrame(tick);
    };
    // reduced motion: one still frame of the burst at its widest
    const still = () => {
      parts = []; launch();
      if (rocket) { explode(rocket.x, rocket.apex); rocket = null; }
      for (let n = 0; n < 18; n++) { last -= 50; tick(last + 50); cancelAnimationFrame(raf); raf = 0; }
    };
    const io = new IntersectionObserver(en => { visible = en[0].isIntersecting; if (visible && !reduced) kick(); });
    io.observe(cv);
    const ro = new ResizeObserver(() => { resize(); if (reduced) still(); });
    ro.observe(cv);
    resize();
    api.current.queue = () => {
      clearTimeout(pending);
      pending = setTimeout(() => api.current.replay(), 220);
    };
    api.current.replay = () => { parts = []; if (reduced) still(); else { launch(); nextAt = performance.now() + 4200; kick(); } };
    api.current.queue();
    return () => { io.disconnect(); ro.disconnect(); cancelAnimationFrame(raf); clearTimeout(pending); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return api;
}

const ex = (shape: string, colors: string, fade = '', trail = false, twinkle = false): Explosion => {
  const dyes = (list: string) => list.split(' ').filter(Boolean).map(id => D.byId(id).fw);
  return { shape, colors: dyes(colors), fade: dyes(fade), trail, twinkle };
};
const SHOW: [name: string, say: string, ex: Explosion[]][] = [
  ['New Year', 'Gold that turns white', [ex('large_ball', 'yellow orange', 'white', true, true)]],
  ['Creeper', 'Its face in lime green', [ex('creeper', 'lime green', 'black')]],
  ['Blue star', 'Holds its shape', [ex('star', 'light_blue cyan', 'white', true)]],
  ['Christmas', 'Green with red inside', [ex('large_ball', 'green lime', 'white'), ex('small_ball', 'red', 'yellow', false, true)]],
  ['Willow', 'Long golden trails', [ex('burst', 'yellow', 'orange brown', true)]],
  ['Cherry blossom', 'Soft pink and white', [ex('large_ball', 'pink white', 'magenta', false, true)]],
  ['Rainbow', 'Three rings at once', [ex('large_ball', 'red orange'), ex('star', 'yellow lime', '', true), ex('small_ball', 'light_blue purple')]],
  ['Grand finale', 'Everything together', [ex('large_ball', 'white', 'red', true, true), ex('burst', 'red magenta', 'orange', true), ex('star', 'yellow', 'white')]],
];
/** A firework at its widest, standing still. */
function Burst({ ex }: { ex: Explosion[] }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const cv = ref.current!, x = cv.getContext('2d')!, W = (cv.width = 220), H = (cv.height = 132);
    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const dot = (a: number, b: number, s: number, c: number, alpha: number) => { x.globalAlpha = alpha; x.fillStyle = D.hex(c); x.fillRect(Math.round(W / 2 + a - s / 2), Math.round(H / 2 + b - s / 2), s, s); };
    for (let i = 0; i < 26; i++) dot((rnd() - 0.5) * W, (rnd() - 0.5) * H, 1, 0xffffff, 0.35);
    for (const e of ex) {
      const spark = (a: number, b: number) => {
        const late = e.fade.length > 0 && rnd() < 0.42, from = late ? e.fade : e.colors, c = from[Math.floor(rnd() * from.length)], dim = e.twinkle && rnd() < 0.25;
        if (e.trail) for (let k = 1; k < 5; k++) dot(a * (1 - k * 0.075), b * (1 - k * 0.075), 1, c, 0.5 - k * 0.09);
        dot(a, b, dim ? 2 : 3, dim ? 0xffffff : c, 1);
      };
      if (e.shape === 'star' || e.shape === 'creeper') {
        const half = e.shape === 'star' ? STAR : CREEPER, all = half.concat(half.slice().reverse().map(p => [-p[0], p[1]])), R = e.shape === 'star' ? 50 : 66;
        all.forEach((p, i) => { const q = all[(i + 1) % all.length]; for (let k = 0; k < 8; k++) spark((p[0] + (q[0] - p[0]) * k / 8) * R, -(p[1] + (q[1] - p[1]) * k / 8) * R); });
      } else if (e.shape === 'burst') for (let i = 0; i < 90; i++) { const t = rnd() * Math.PI * 2, m = 14 + rnd() * 48; spark(Math.cos(t) * m * 1.4, Math.sin(t) * m * 0.75); }
      else for (let i = 0; i < 130; i++) { const t = rnd() * Math.PI * 2, r = Math.sqrt(1 - (rnd() * 2 - 1) ** 2) * (e.shape === 'large_ball' ? 60 : 30); spark(Math.cos(t) * r, Math.sin(t) * r); } // a ball of sparks, seen from the side
    }
  }, [ex]);
  return <canvas ref={ref} className="mk-burst" />;
}

export function Firework() {
  const [s, setS] = useState<S>({ ex: [{ shape: 'large_ball', colors: [D.byId('red').fw, D.byId('yellow').fw], fade: [D.byId('white').fw], trail: true, twinkle: false }], at: 0, flight: 2, ver: 2, out: 'rocket', burst: 'fly', ncolor: '' });
  const [name0, setName] = useState('');
  const [lore0, setLore] = useState('');
  const [n, setN] = useState(1);
  const [tgt, setTgt] = useState('@p');
  const [pos0, setPos] = useState('');
  const [, setLoaded] = useState(0);
  const stage = useRef<HTMLDivElement>(null);
  const sky = useRef<HTMLCanvasElement>(null);
  const custom = useRef<HTMLInputElement>(null);
  const fadeCustom = useRef<HTMLInputElement>(null);
  const cur = s.ex[s.at];
  const flight = Math.min(s.ver === 0 ? 127 : 255, Math.max(0, s.flight));
  const live = useRef({ s, flight });
  live.current = { s, flight };
  const skyApi = useSky(sky, live);
  // a change to the firework (not to its name, lore, count, target or place) launches it again
  const first = useRef(true);
  useEffect(() => { if (first.current) { first.current = false; return; } skyApi.current.queue(); }, [s, skyApi]);
  useEffect(() => {
    for (const p of Object.values(TEX)) D.img(p, () => setLoaded(n => n + 1)); // also when it came in just after the first draw
  }, []);
  const setCur = (fn: (e: Explosion) => Explosion) => setS(x => ({ ...x, ex: x.ex.map((e, i) => (i === x.at ? fn(e) : e)) }));
  const toggle = (key: 'colors' | 'fade', n: number) => setCur(e => ({ ...e, [key]: e[key].indexOf(n) > -1 ? e[key].filter(v => v !== n) : [...e[key], n] }));
  // custom colours come in on the browser's own change event (when the picker closes), as before
  const addRef = useRef((key: 'colors' | 'fade', v: string) => { void key; void v; });
  addRef.current = (key, v) => { const n = D.parse(v); setCur(e => (n != null && e[key].indexOf(n) < 0 ? { ...e, [key]: [...e[key], n] } : { ...e })); };
  useEffect(() => {
    const pairs: [HTMLInputElement, 'colors' | 'fade'][] = [[custom.current!, 'colors'], [fadeCustom.current!, 'fade']];
    const fns = pairs.map(([el, key]) => { const f = () => addRef.current(key, el.value); el.addEventListener('change', f); return f; });
    return () => pairs.forEach(([el], i) => el.removeEventListener('change', fns[i]));
  }, []);

  // ---- commands ----
  const name = name0.trim();
  const loreL = linesOf(lore0), to = tgt.replace(/\s+/g, '') || '@p';
  const nameObj: Record<string, unknown> = { text: name, italic: false };
  if (s.ncolor) nameObj.color = s.ncolor;
  const nameJ = JSON.stringify(nameObj), lore = loreL.map(l => JSON.stringify({ text: l, italic: false }));
  const command = () => {
    const cnt = n > 1 ? ' ' + n : '';
    const fw = s.ver === 0 ? 'Fireworks:{Flight:' + flight + 'b,Explosions:[' + s.ex.map(exOld).join(',') + ']}' : 'fireworks={flight_duration:' + flight + ',explosions:[' + s.ex.map(exNew).join(',') + ']}';
    const newText = () => {
      const c: string[] = [];
      if (name) c.push('custom_name=' + (s.ver === 2 ? nameJ : sq(nameJ)));
      if (lore.length) c.push('lore=[' + (s.ver === 2 ? lore : lore.map(sq)).join(',') + ']');
      return c;
    };
    const oldDisplay = () => {
      const d: string[] = [];
      if (name) d.push('Name:' + sq(nameJ));
      if (lore.length) d.push('Lore:[' + lore.map(sq).join(',') + ']');
      return d.length ? ',display:{' + d.join(',') + '}' : '';
    };
    if (s.out === 'rocket') {
      if (s.ver === 0) return '/give ' + to + ' minecraft:firework_rocket{' + fw + oldDisplay() + '}' + cnt;
      return '/give ' + to + ' minecraft:firework_rocket[' + [fw].concat(newText()).join(',') + ']' + cnt;
    }
    if (s.out === 'star') {
      if (s.ver === 0) return '/give ' + to + ' minecraft:firework_star{Explosion:' + exOld(cur) + oldDisplay() + '}' + cnt;
      return '/give ' + to + ' minecraft:firework_star[' + ['firework_explosion=' + exNew(cur)].concat(newText()).join(',') + ']' + cnt;
    }
    // summon: LifeTime decides when it bursts
    const life = s.burst === 'now' ? 0 : 10 * (flight + 1) + 6;
    const pos = pos0.trim() || '~ ~ ~';
    if (s.ver === 0) return '/summon minecraft:firework_rocket ' + pos + ' {LifeTime:' + life + ',FireworksItem:{id:"minecraft:firework_rocket",Count:1b,tag:{' + fw + '}}}';
    const comps = '"minecraft:fireworks":{flight_duration:' + flight + ',explosions:[' + s.ex.map(exNew).join(',') + ']}';
    return '/summon minecraft:firework_rocket ' + pos + ' {LifeTime:' + life + ',FireworksItem:{id:"minecraft:firework_rocket",count:1,components:{' + comps + '}}}';
  };

  // ---- crafting ----
  const steps: { title: string; slots: ReactNode[]; gives: ReactNode }[] = [], craftNotes = new Set<string>();
  s.ex.forEach((e, i) => {
    const sh = shape(e.shape), many = s.ex.length > 1 ? ' ' + (i + 1) : '', star = <Star e={e} at={String(i)} label="Firework star" />;
    const slots: ReactNode[] = [<img src={item('gunpowder')} alt="Gunpowder" />, ...e.colors.map(dyeCell)];
    if (sh.item === 'creeper_head') slots.push(<Creeper label="Creeper head" />);
    else if (sh.item) slots.push(<img src={item(sh.item)} alt={sh.name} />);
    if (e.trail) slots.push(<img src={item('diamond')} alt="Diamond" />);
    if (e.twinkle) slots.push(<img src={item('glowstone_dust')} alt="Glowstone dust" />);
    steps.push({ title: 'Firework star' + many, slots, gives: star });
    if (slots.length > 9) craftNotes.add('Star' + many + ' needs ' + slots.length + ' items and a crafting table holds 9. Use fewer colours.');
    if ([...e.colors, ...e.fade].some(c => !dyeOf(c))) craftNotes.add('Your own colours (the plain squares) only come from commands.');
    if (e.fade.length) steps.push({ title: 'Add the fade' + (many && ' to star' + many), slots: [star, ...e.fade.map(dyeCell)], gives: star });
  });
  const rocket = [<img src={item('paper')} alt="Paper" />, ...Array.from({ length: Math.min(3, Math.max(1, s.flight)) }, () => <img src={item('gunpowder')} alt="Gunpowder" />), ...s.ex.map((e, i) => <Star e={e} at={String(i)} label="Firework star" />)];
  steps.push({ title: 'Three rockets', slots: rocket, gives: <img src={item('firework_rocket')} alt="Firework rocket" /> });
  if (s.flight < 1 || s.flight > 3) craftNotes.add('Crafting gives a flight of 1 to 3. Flight ' + s.flight + ' only comes from commands.');
  if (rocket.length > 9) craftNotes.add("That many stars and gunpowder don't fit in one crafting table.");

  const set = (p: Partial<S>) => setS(x => ({ ...x, ...p }));
  const colours = (key: 'colors' | 'fade', id: string, title: string, none: string, input: React.RefObject<HTMLInputElement | null>) => (
    <Group title={title} note={cur[key].map(colorName).join(', ') || none} acts={<label className="mk-own"><input type="color" id={id + 'Custom'} defaultValue="#7b2fbe" ref={input} />Any colour</label>}>
      <div className="mb-sws" id={id}>
        {D.LIST.map(d => <button key={d.id} type="button" className="mb-sw" data-dye={d.id} aria-pressed={cur[key].includes(d.fw)} title={d.name} aria-label={d.name} style={{ '--c': D.hex(d.fw) } as React.CSSProperties} onClick={() => toggle(key, d.fw)} />)}
        {cur[key].filter(c => !dyeOf(c)).map(c => <button key={c} type="button" className="mb-sw" data-custom={c} aria-pressed title={'Remove ' + D.hex(c)} aria-label={'Remove your colour ' + D.hex(c)} style={{ '--c': D.hex(c) } as React.CSSProperties} onClick={() => toggle(key, c)} />)}
      </div>
    </Group>
  );
  const named = name || loreL.length > 0;

  return (
    <ToolPage title="Firework Generator" intro="Pick a shape and its colours, watch the rocket go off, then copy the command or craft it.">
      <Bench label="Firework maker" className="mb--pin" left={<>
        <div className="mb-stage mk-sky" ref={stage}>
          <canvas ref={sky} role="img" aria-label="The firework going off in a night sky" />
          {named && <Tip stage={stage} lines={[[{ text: name || (s.out === 'star' ? 'Firework Star' : 'Firework Rocket'), color: COLORS[s.ncolor] || 'ffffff' }], ...loreL.map(l => [{ text: l, color: COLORS.dark_purple }])]} />}
          <button type="button" className="mb-key" id="fwkReplay" onClick={() => skyApi.current.replay()}>Launch again</button>
        </div>
        <Command id="fwkCmd" copyId="fwkCopy" text={command()}>
          <div className="mk-opts">
            <Select label="The command" value={s.out} items={[['rocket', 'Gives the rocket'], ['summon', 'Launches it'], ['star', s.ex.length > 1 ? `Gives star ${s.at + 1}` : 'Gives the star']]} pick={v => set({ out: v as Out })} />
            <Select label="Game version" value={s.ver} items={[[2, '1.21.5 and newer'], [1, '1.20.5 to 1.21.4'], [0, '1.13 to 1.20.4']]} pick={v => set({ ver: +v })} />
            {s.out === 'summon' ? <>
              <Select label="It bursts" value={s.burst} items={[['fly', 'After flying up'], ['now', 'Right away']]} pick={v => set({ burst: v as S['burst'] })} />
              <label className="mb-field"><span>Where (x y z)</span><input id="fwkPos" type="text" placeholder="~ ~ ~" autoComplete="off" spellCheck={false} value={pos0} onChange={e => setPos(e.target.value)} /></label>
            </> : <>
              <GiveTo value={tgt} set={setTgt} />
              <label className="mb-field"><span>How many</span><NumBox id="fwkCount" min="1" max="64" value={n} onCommit={v => setN(Math.min(64, Math.max(1, parseInt(v, 10) || 1)))} /></label>
            </>}
          </div>
        </Command>
      </>} foot={
        <Group title="Craft it in survival">
          <ol className="mk-craft">
            {steps.map((st, i) => (
              <li key={i}><b>{st.title}</b><div><Craft slots={st.slots} label={st.title} /><svg className="mb-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg><span className="mb-slot">{st.gives}{i === steps.length - 1 && <i>3</i>}</span></div></li>
            ))}
          </ol>
          {[...craftNotes].map(c => <p key={c} className="mb-hint">{c}</p>)}
        </Group>
      }>
        <Group title={s.ex.length > 1 ? 'Explosions' : 'Shape'} note={s.ex.length > 1 ? null : shape(cur.shape).name} acts={<>
          {s.ex.length > 1 && <button type="button" id="fwkRemove" onClick={() => setS(x => ({ ...x, ex: x.ex.filter((_, i) => i !== x.at), at: Math.max(0, x.at - 1) }))}>Remove {s.at + 1}</button>}
          {s.ex.length < 7 && <button type="button" data-tab="add" onClick={() => setS(x => ({ ...x, ex: [...x.ex, blank()], at: x.ex.length }))}>Add explosion</button>}
        </>}>
          {s.ex.length > 1 && <div className="mk-gap"><Seg label="Explosion to change" items={s.ex.map((_, i) => [i, i + 1] as const)} value={s.at} pick={at => set({ at })} /></div>}
          <div className="mb-tiles" id="fwkShape">
            {SHAPES.map(sh => <button key={sh.id} type="button" className="mb-tile" data-shape={sh.id} aria-pressed={cur.shape === sh.id} onClick={() => setCur(e => ({ ...e, shape: sh.id }))}>{shapeIcon(sh, cur)}<span>{sh.name.replace(/-shaped| Ball/, '')}</span></button>)}
          </div>
        </Group>
        {colours('colors', 'fwkColors', 'Colours', 'White sparks', custom)}
        {colours('fade', 'fwkFade', 'Fades to', 'Nothing', fadeCustom)}
        <div>
          <Switch label="Trail" note="Every spark leaves a tail" on={cur.trail} set={trail => setCur(e => ({ ...e, trail }))} />
          <Switch label="Twinkle" note="The sparks flicker before they go out" on={cur.twinkle} set={twinkle => setCur(e => ({ ...e, twinkle }))} />
          <div className="mb-switch"><span>Flight<small>1 to 3 can be crafted, up to {s.ver === 0 ? 127 : 255} by command</small></span><NumBox className="mb-num" id="fwkFlightNum" min="0" max="255" value={s.flight} aria-label="Flight" onCommit={v => set({ flight: Math.min(255, Math.max(0, parseInt(v, 10) || 0)) })} /></div>
        </div>
        <Fold title="Name and lore">
          <NameFields name={name0} setName={setName} color={s.ncolor} setColor={ncolor => set({ ncolor })} lore={lore0} setLore={setLore} eg={['New Year Rocket', 'Light it at midnight']} />
        </Fold>
      </Bench>
      <Ready id="fw-ready" title="Ready fireworks" say="Pick one to launch it and change its colours." cols={[4, 4, 2]} list={SHOW.map(([name, say, ex]) => ({
        name, say, pic: <Burst ex={ex} />, load: () => set({ ex, at: 0 }),
      }))} />
    </ToolPage>
  );
}
