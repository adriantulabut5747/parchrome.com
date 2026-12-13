// /minecraft/tools/firework. Rockets with one or more explosions as /give, /summon or a firework star,
// the survival crafting grids, and a night sky that launches the rocket.
//   1.20.5+     fireworks={flight_duration:1,explosions:[..]}   (flight 0-255)
//   1.13-1.20.4 {Fireworks:{Flight:1b,Explosions:[..]}}          (flight 0-127)
// Spark colours = DyeColor fireworkColor (dyes.ts). A summoned rocket needs LifeTime, or it bursts the
// tick it spawns: the game gives a crafted rocket 10 x (flight + 1) + 0-11 ticks, so the command uses
// 10 x (flight + 1) + 6. The sky is an impression: shapes follow the game's star and creeper outlines
// (FireworkParticles), sizes and timing are approximate.
import { Fragment, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { ToolPage } from '../Hero';
import { CopyBtn, NumBox } from '../parts';
import { reducedMotion, u } from '../core';
import * as D from '../dyes';
import { exNew, exOld, shape, SHAPES, type Explosion, type Shape } from '../firework';

const COLORS: Record<string, string> = {
  white: 'ffffff', gray: 'aaaaaa', dark_gray: '555555', black: '000000', red: 'ff5555', dark_red: 'aa0000', gold: 'ffaa00', yellow: 'ffff55',
  green: '55ff55', dark_green: '00aa00', aqua: '55ffff', dark_aqua: '00aaaa', blue: '5555ff', dark_blue: '0000aa', light_purple: 'ff55ff', dark_purple: 'aa00aa',
};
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
const dyeCell = (n: number) => { const d = dyeOf(n); return d ? <img src={u('/minecrafticons/dyes/' + d.id + '_dye.png')} alt={d.name + ' dye'} /> : <span className="fwk-cell-custom" style={{ background: D.hex(n) }} />; };
function Grid({ cells, result, label }: { cells: ReactNode[]; result: ReactNode; label: string }) {
  const slots: ReactNode[] = [];
  for (let i = 0; i < 9; i++) slots.push(cells[i] || null);
  return (
    <div className="fwk-craft"><span className="fwk-craft-k">{label}</span><div className="fwk-craft-row"><div className="pt-slots fwk-grid">
      {slots.map((c, i) => <span key={i} className="pt-slot fwk-cell">{c}</span>)}
    </div><svg className="fwk-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg><span className="pt-slot fwk-cell fwk-result">{result}</span></div></div>
  );
}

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
    let last = 0, raf = 0, visible = true, nextAt = 0, W = 0, H = 0, pending: ReturnType<typeof setTimeout> | undefined;
    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = [];
      for (let i = 0; i < 70; i++) stars.push([Math.random() * W, Math.random() * H * 0.8, Math.random() * 1.2 + 0.3, Math.random() * 6]);
    };
    const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
    const spark = (x: number, y: number, vx: number, vy: number, e: Explosion, life?: number) => {
      parts.push({ x, y, vx, vy, c: e.colors.length ? pick(e.colors) : 0xffffff, f: e.fade.length ? pick(e.fade) : null, t: 0, life: life || 1.4 + Math.random() * 0.5, trail: e.trail, tw: e.twinkle, sz: 3 });
    };
    const explode = (x: number, y: number) => {
      const un = Math.min(W, H) / 300; // pixels per "speed" unit
      for (const e of live.current.s.ex) {
        if (e.shape === 'small_ball' || e.shape === 'large_ball') {
          const big = e.shape === 'large_ball', n = big ? 4 : 2, speed = (big ? 0.5 : 0.25) * 260 * un;
          for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) for (let k = -n; k <= n; k++) {
            const r = Math.sqrt(i * i + j * j + k * k);
            if (!r) continue;
            const sp = speed / (r + Math.random() * 0.5) * (r / n);
            spark(x, y, i / r * sp * (0.85 + Math.random() * 0.3), j / r * sp * (0.85 + Math.random() * 0.3), e);
          }
        } else if (e.shape === 'star' || e.shape === 'creeper') {
          const P = e.shape === 'star' ? STAR : CREEPER, full = P.concat(P.slice().reverse().map(p => [-p[0], p[1]]));
          const speed2 = 0.5 * 260 * un;
          for (let i = 0; i < full.length; i++) {
            const a = full[i], b = full[(i + 1) % full.length];
            for (let k = 0; k < 6; k++) {
              const tt = k / 6, px = a[0] + (b[0] - a[0]) * tt, py = a[1] + (b[1] - a[1]) * tt;
              spark(x, y, px * speed2, -py * speed2, e, 1.3 + Math.random() * 0.3);
            }
          }
        } else { // burst: a wide spray
          for (let i = 0; i < 90; i++) {
            const ang = Math.random() * Math.PI * 2, mag = (40 + Math.random() * 110) * un;
            spark(x, y, Math.cos(ang) * mag, Math.sin(ang) * mag * 0.6 - 30 * un, e, 1 + Math.random() * 0.8);
          }
        }
      }
    };
    const launch = () => {
      const fl = Math.max(0, live.current.flight), { s } = live.current;
      const apex = H * (0.62 - Math.min(3, fl) * 0.12);
      rocket = { x: W * (0.42 + Math.random() * 0.16), y: H - 30, apex: Math.max(H * 0.14, apex), life: (10 * (fl + 1) + 6) / 20 * 0.55, t: 0 };
      if (s.burst === 'now' && s.out === 'summon') { explode(rocket.x, H * 0.4); rocket = null; }
    };
    const kick = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
    const tick = (now: number) => {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.globalCompositeOperation = 'source-over';
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, '#05070d'); g.addColorStop(0.7, '#0d1220'); g.addColorStop(1, '#151a27');
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      for (const st of stars) { ctx.fillStyle = 'rgba(255,255,255,' + (0.25 + 0.2 * Math.sin(now / 900 + st[3])) + ')'; ctx.fillRect(st[0], st[1], st[2], st[2]); }
      ctx.fillStyle = '#0a0b0d'; ctx.fillRect(0, H - 22, W, 22); // ground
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
      pending = setTimeout(() => { parts = []; launch(); nextAt = performance.now() + 4200; kick(); }, 220);
    };
    api.current.replay = () => { parts = []; if (reduced) still(); else { launch(); nextAt = performance.now() + 4200; kick(); } };
    api.current.queue();
    const st = reduced ? setTimeout(still, 300) : undefined;
    return () => { io.disconnect(); ro.disconnect(); cancelAnimationFrame(raf); clearTimeout(pending); clearTimeout(st); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return api;
}

export function Firework() {
  const [s, setS] = useState<S>({ ex: [{ shape: 'large_ball', colors: [D.byId('red').fw, D.byId('yellow').fw], fade: [D.byId('white').fw], trail: true, twinkle: false }], at: 0, flight: 2, ver: 2, out: 'rocket', burst: 'fly', ncolor: '' });
  const [name0, setName] = useState('');
  const [lore0, setLore] = useState('');
  const [count, setCount] = useState('1');
  const [tgt, setTgt] = useState('@p');
  const [pos0, setPos] = useState('');
  const [, setLoaded] = useState(0);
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
    for (const p of Object.values(TEX)) { const im = D.img(p); if (!D.ready(im)) im.addEventListener('load', () => setLoaded(n => n + 1), { once: true }); }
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
  const loreL = lore0.split('\n').map(l => l.trim()).filter(Boolean);
  const nameObj: Record<string, unknown> = { text: name, italic: false };
  if (s.ncolor) nameObj.color = s.ncolor;
  const nameJ = JSON.stringify(nameObj), lore = loreL.map(l => JSON.stringify({ text: l, italic: false }));
  const command = () => {
    const n = Math.min(64, Math.max(1, parseInt(count, 10) || 1)), cnt = n > 1 ? ' ' + n : '';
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
      if (s.ver === 0) return '/give ' + tgt + ' minecraft:firework_rocket{' + fw + oldDisplay() + '}' + cnt;
      return '/give ' + tgt + ' minecraft:firework_rocket[' + [fw].concat(newText()).join(',') + ']' + cnt;
    }
    if (s.out === 'star') {
      if (s.ver === 0) return '/give ' + tgt + ' minecraft:firework_star{Explosion:' + exOld(cur) + oldDisplay() + '}' + cnt;
      return '/give ' + tgt + ' minecraft:firework_star[' + ['firework_explosion=' + exNew(cur)].concat(newText()).join(',') + ']' + cnt;
    }
    // summon: LifeTime decides when it bursts
    const life = s.burst === 'now' ? 0 : 10 * (flight + 1) + 6;
    const pos = pos0.trim() || '~ ~ ~';
    if (s.ver === 0) return '/summon minecraft:firework_rocket ' + pos + ' {LifeTime:' + life + ',FireworksItem:{id:"minecraft:firework_rocket",Count:1b,tag:{' + fw + '}}}';
    const comps = '"minecraft:fireworks":{flight_duration:' + flight + ',explosions:[' + s.ex.map(exNew).join(',') + ']}';
    return '/summon minecraft:firework_rocket ' + pos + ' {LifeTime:' + life + ',FireworksItem:{id:"minecraft:firework_rocket",count:1,components:{' + comps + '}}}';
  };
  const out = command();

  // ---- tooltip (Fireworks.addToTooltip) ----
  const exLines = (e: Explosion) => {
    const o = [shape(e.shape).name];
    if (e.colors.length) o.push('  ' + e.colors.map(colorName).join(', '));
    if (e.fade.length) o.push('  Fade to ' + e.fade.map(colorName).join(', '));
    if (e.trail) o.push('  Trail');
    if (e.twinkle) o.push('  Twinkle');
    return o;
  };
  const tipLines = s.out === 'star' ? exLines(cur) : ['Flight Duration: ' + flight, ...s.ex.flatMap(exLines)];

  const notes: string[] = [];
  if (s.out === 'star') notes.push('The star holds explosion ' + (s.at + 1) + ', the one open on the left.');
  if (s.out === 'summon') notes.push(s.burst === 'now' ? 'LifeTime 0: the rocket bursts the moment it spawns, good for shows.' : 'The rocket flies for ' + (10 * (flight + 1) + 6) + ' ticks, about as long as a crafted one.');
  if (s.ex.some(e => !e.colors.length)) notes.push('An explosion with no colours still bursts, but its sparks are white.');
  notes.push('Bedrock has no firework commands. Craft the rocket with the grids below the builder.');

  // ---- crafting grids ----
  const crafts: ReactNode[] = [], craftNotes: string[] = [];
  s.ex.forEach((e, i) => {
    const sh = shape(e.shape), cells: ReactNode[] = [<img src={item('gunpowder')} alt="Gunpowder" />];
    for (const n of e.colors) cells.push(dyeCell(n));
    if (sh.item === 'creeper_head') cells.push(<Creeper label="Creeper head" />);
    else if (sh.item) cells.push(<img src={item(sh.item)} alt={sh.name} />);
    if (e.trail) cells.push(<img src={item('diamond')} alt="Diamond" />);
    if (e.twinkle) cells.push(<img src={item('glowstone_dust')} alt="Glowstone dust" />);
    crafts.push(<Grid key={'s' + i} cells={cells} label={'Star ' + (s.ex.length > 1 ? i + 1 : '')} result={<Star e={e} at={String(i)} label="Firework star" />} />);
    if (cells.length > 9) craftNotes.push('Star ' + (i + 1) + ' needs ' + cells.length + ' items, more than a crafting grid holds. Use fewer colours.');
    if (e.colors.some(n => !dyeOf(n))) craftNotes.push('Custom colours (the coloured squares) only come from commands.');
    if (e.fade.length) {
      const f: ReactNode[] = [<Star e={e} at={String(i)} label="Firework star" />, ...e.fade.map(dyeCell)];
      crafts.push(<Grid key={'f' + i} cells={f} label="Add the fade" result={<Star e={e} at={String(i)} label="Firework star with fade" />} />);
    }
  });
  const r: ReactNode[] = [<img src={item('paper')} alt="Paper" />];
  for (let k = 0; k < Math.min(3, Math.max(1, s.flight)); k++) r.push(<img src={item('gunpowder')} alt="Gunpowder" />);
  s.ex.forEach((e, i) => r.push(<Star e={e} at={String(i)} label="Firework star" />));
  crafts.push(<Grid key="r" cells={r} label="Rocket" result={<><img src={item('firework_rocket')} alt="Firework rocket" /><b className="fwk-count">3</b></>} />);
  if (s.flight < 1 || s.flight > 3) craftNotes.push('Crafting gives flight 1 to 3 (one gunpowder each). Flight ' + s.flight + ' only comes from commands.');
  if (r.length > 9) craftNotes.push("That many stars and gunpowder don't fit in one grid.");

  const grid = (key: 'colors' | 'fade') => <>
    {D.LIST.map(d => <button key={d.id} type="button" className="pt-slot fwk-dye" data-dye={d.id} aria-pressed={cur[key].indexOf(d.fw) > -1} title={d.name} aria-label={d.name} onClick={() => toggle(key, d.fw)}><img src={u('/minecrafticons/dyes/' + d.id + '_dye.png')} alt="" /><i style={{ background: D.hex(d.fw) }} /></button>)}
    {cur[key].filter(n => !dyeOf(n)).map(n => <button key={n} type="button" className="pt-slot fwk-dye fwk-custom" data-custom={n} aria-pressed="true" title={'Custom ' + D.hex(n) + ', click to remove'} aria-label={'Custom colour ' + D.hex(n) + ', remove'} onClick={() => toggle(key, n)}><span style={{ background: D.hex(n) }} /></button>)}
  </>;
  const plus = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>;
  const set = (p: Partial<S>) => setS(x => ({ ...x, ...p }));

  return (
    <ToolPage title="Fireworks" sub="Generator.">
      <div className="mch-ch mch-ch--surface" id="ch-tool" role="region" aria-label="Firework generator">
        <div className="mch-frame">
          <section className="mch-sec" id="mc-tool" aria-labelledby="mc-tool-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-tool-t">Light the{' '}<em>sky.</em></h3>
                <p className="mch-sec-sub">Design each explosion, watch it go off on the right, then copy the rocket.</p>
              </div>
            </header>
            <div className="mct-gen pt-gen fwk-gen">
              <div className="mct-build pt-build">
                <div className="pt-panel">
                  <div className="pt-head">
                    <div className="fwk-tabs" id="fwkTabs" role="group" aria-label="Explosions">
                      {s.ex.map((e, i) => <button key={i} type="button" data-tab={i} aria-pressed={i === s.at} onClick={() => set({ at: i })}><Star e={e} at={String(i)} />{'Explosion ' + (i + 1)}</button>)}
                      {s.ex.length < 7 ? <button type="button" className="fwk-add" data-tab="add" onClick={() => setS(x => ({ ...x, ex: [...x.ex, blank()], at: x.ex.length }))}>{plus}Add</button> : null}
                    </div>{' '}
                    <button type="button" className="pt-link" id="fwkRemove" hidden={s.ex.length < 2} onClick={() => setS(x => (x.ex.length < 2 ? x : { ...x, ex: x.ex.filter((_, i) => i !== x.at), at: Math.max(0, x.at - 1) }))}>Remove this one</button>
                  </div>
                  <h4 className="pt-h">Shape</h4>
                  <div className="pt-slots fwk-shapes" id="fwkShape" role="group" aria-label="Shape">
                    {SHAPES.map(sh => <button key={sh.id} type="button" className="pt-slot pt-slot--item fwk-shape" data-shape={sh.id} aria-pressed={cur.shape === sh.id} onClick={() => setCur(e => ({ ...e, shape: sh.id }))}>{shapeIcon(sh, cur)}<span>{sh.name.replace('-shaped', '')}</span></button>)}
                  </div>
                </div>
                <div className="pt-panel">
                  <div className="pt-head">
                    <h4 className="pt-h">Colours</h4>{' '}
                    <label className="fwk-plus"><input type="color" id="fwkCustom" defaultValue="#7b2fbe" aria-label="Add a custom colour" ref={custom} />{plus}Custom</label>
                  </div>
                  <div className="pt-slots fwk-dyes" id="fwkColors" role="group" aria-label="Colours. Each spark takes one at random.">{grid('colors')}</div>
                  <p className="crd-hint">Each spark takes one of these at random.</p>
                </div>
                <div className="pt-panel">
                  <div className="pt-head">
                    <h4 className="pt-h">Fade to{' '}<span className="pt-opt">optional</span></h4>{' '}
                    <label className="fwk-plus"><input type="color" id="fwkFadeCustom" defaultValue="#ffffff" aria-label="Add a custom fade colour" ref={fadeCustom} />{plus}Custom</label>
                  </div>
                  <div className="pt-slots fwk-dyes" id="fwkFade" role="group" aria-label="Fade colours">{grid('fade')}</div>
                </div>
                <div className="pt-panel pt-two">
                  <div className="pt-field">
                    <h4 className="pt-h">Effects</h4>
                    <div className="pt-slots fwk-fx fwk-fx--2">
                      <button type="button" className="pt-slot pt-slot--item" id="fwkTrail" aria-pressed={cur.trail} onClick={() => setCur(e => ({ ...e, trail: !e.trail }))}><img src={item('diamond')} alt="" /><span>Trail</span></button>{' '}
                      <button type="button" className="pt-slot pt-slot--item" id="fwkTwinkle" aria-pressed={cur.twinkle} onClick={() => setCur(e => ({ ...e, twinkle: !e.twinkle }))}><img src={item('glowstone_dust')} alt="" /><span>Twinkle</span></button>
                    </div>
                  </div>
                  <div className="pt-field">
                    <h4 className="pt-h">Flight</h4>
                    <div className="pt-slots fwk-fx" id="fwkFlight" role="group" aria-label="Flight duration">
                      {[1, 2, 3].map(f => <Fragment key={f}>{f > 1 ? ' ' : null}<button type="button" className="pt-slot pt-slot--item" data-flight={f} aria-pressed={s.flight === f} onClick={() => set({ flight: f })}><img src={item('gunpowder')} alt="" /><span>{f}</span></button></Fragment>)}
                    </div>{' '}
                    <label className="pt-mini fwk-flightnum">Or any flight for commands{' '}<NumBox className="pt-input" id="fwkFlightNum" min="0" max="255" value={s.flight} onCommit={v => set({ flight: Math.min(255, Math.max(0, parseInt(v, 10) || 0)) })} /></label>
                  </div>
                </div>
                <div className="pt-panel">
                  <h4 className="pt-h">Name and lore{' '}<span className="pt-opt">optional</span></h4>
                  <div className="pt-text">
                    <label className="pt-lbl" htmlFor="fwkName">Name</label>{' '}
                    <input className="pt-input" id="fwkName" type="text" maxLength={50} placeholder="New Year Rocket" autoComplete="off" spellCheck="false" value={name0} onChange={e => setName(e.target.value)} />{' '}
                    <div className="pt-swatches" id="fwkNameColor" role="group" aria-label="Name colour">
                      <button type="button" className="pt-sw pt-sw--none" data-ncolor="" aria-pressed={s.ncolor === ''} aria-label="White, the default" onClick={() => set({ ncolor: '' })}>Aa</button>
                      {Object.keys(COLORS).map(c => <button key={c} type="button" className="pt-sw" data-ncolor={c} aria-pressed={s.ncolor === c} aria-label={c.replace('_', ' ')} title={c.replace('_', ' ')} style={{ background: '#' + COLORS[c] }} onClick={() => set({ ncolor: c })} />)}
                    </div>{' '}
                    <label className="pt-lbl" htmlFor="fwkLore">Lore, one line per row</label>{' '}
                    <textarea className="pt-input" id="fwkLore" rows={2} placeholder="Light it at midnight" spellCheck="false" defaultValue="" onChange={e => setLore(e.target.value)} />
                  </div>
                </div>
                <div className="pt-panel">
                  <h4 className="pt-h">Craft it in survival</h4>
                  <div className="fwk-crafts" id="fwkCraft">{crafts}</div>
                  <ul className="pt-notes" id="fwkCraftNote">{craftNotes.map((n, i) => <li key={i}>{n}</li>)}</ul>
                </div>
              </div>
              <aside className="mct-out pt-out fwk-out" aria-label="Result">
                <div className="fwk-stage">
                  <canvas id="fwkSky" aria-label="Night sky preview of the firework" ref={sky} />{' '}
                  <button type="button" className="fwk-replay" id="fwkReplay" onClick={() => skyApi.current.replay()}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4" /></svg>
                    Launch again
                  </button>{' '}
                  <div className="mct-tip pt-tip fwk-tip" id="fwkTip" aria-hidden="true">
                    <div>
                      <b style={{ fontWeight: 400, color: '#' + (COLORS[s.ncolor] || 'ffffff') }}>{name || (s.out === 'star' ? 'Firework Star' : 'Firework Rocket')}</b>
                      {tipLines.map((l, i) => <span key={i} className="fwk-tip-k">{l}</span>)}
                      {loreL.map((l, i) => <span key={'l' + i} className="is-lore">{l}</span>)}
                    </div>
                  </div>
                </div>
                <div className="pt-cmd">
                  <div className="pt-cmd-head fwk-heads">
                    <div className="pt-ver" id="fwkOut" role="group" aria-label="Command">
                      {([['rocket', 'Rocket'], ['summon', 'Launch it'], ['star', 'Star']] as [Out, string][]).map(([v, l]) => <button key={v} type="button" data-out={v} aria-pressed={s.out === v} onClick={() => set({ out: v })}>{l}</button>)}
                    </div>
                    <div className="pt-ver" id="fwkVer" role="group" aria-label="Game version">
                      {([[2, '1.21.5+'], [1, '1.20.5 – 1.21.4'], [0, '1.13 – 1.20.4']] as [number, string][]).map(([v, l]) => <button key={v} type="button" data-ver={v} aria-pressed={s.ver === v} onClick={() => set({ ver: v })}>{l}</button>)}
                    </div>
                  </div>
                  <div className="fwk-summon" id="fwkSummonOpts" hidden={s.out !== 'summon'}>
                    <div className="pt-seg" id="fwkBurst" role="group" aria-label="When it bursts">
                      <button type="button" data-burst="fly" aria-pressed={s.burst === 'fly'} onClick={() => set({ burst: 'fly' })}>Fly, then burst</button>
                      <button type="button" data-burst="now" aria-pressed={s.burst === 'now'} onClick={() => set({ burst: 'now' })}>Burst right away</button>
                    </div>{' '}
                    <label className="pt-mini">Where{' '}<input className="pt-input" id="fwkPos" type="text" placeholder="~ ~ ~" autoComplete="off" spellCheck="false" value={pos0} onChange={e => setPos(e.target.value)} /></label>
                  </div>
                  <div className="mch-term mct-term pt-term">
                    <code className="mct-code" id="fwkCmd">{out}</code>{' '}
                    <div className="mct-term-foot">
                      <span className="mct-meta" id="fwkMeta" role="status" aria-live="polite">{out.length + ' characters'}{out.length > 256 ? <>{' '}<span className="mch-term-flags"><em className="is-block">Command block only</em></span></> : null}</span>{' '}
                      <CopyBtn className="pt-copy" id="fwkCopy" text={out} aria-label="Copy the command" />
                    </div>
                  </div>
                  <div className="pt-send" id="fwkSend" hidden={s.out === 'summon'}>
                    <label className="pt-mini">How many{' '}<input className="pt-input" id="fwkCount" type="number" min="1" max="64" value={count} onChange={e => setCount(e.target.value)} /></label>{' '}
                    <label className="pt-mini">Give to{' '}
                      <select className="pt-input" id="fwkTarget" value={tgt} onChange={e => setTgt(e.target.value)}>
                        <option value="@p">@p, nearest player</option>
                        <option value="@s">@s, yourself</option>
                        <option value="@a">@a, everyone</option>
                        <option value="@r">@r, a random player</option>
                      </select>
                    </label>
                  </div>
                </div>
                <ul className="pt-notes" id="fwkNote">{notes.map((n, i) => <li key={i}>{n}</li>)}</ul>
              </aside>
            </div>
          </section>
        </div>
      </div>
    </ToolPage>
  );
}
