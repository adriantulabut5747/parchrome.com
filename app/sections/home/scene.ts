// What moves behind Jett on PCs: the red glitch marks of his GIF, the dust her wind blows across the banner, and
// the V warming a little with it. Nothing follows the mouse (Adrian took that out). All of it barely there, most of all on the left
// (Adrian, Dec 23 2026: flashes and specks you notice are too much). The Archer Queen has a wood behind her instead (home.css). One canvas and one loop; both rest while the banner is off screen.

export type Box = { x: number; y: number; w: number; h: number };
type Bit = Box & { kind: 'dot' | 'tick' | 'text' | 'line'; a: number; rate: number; phase: number };

/** The video's length, and where in it the wind whips round the knife (RIB in scripts/moving-jett/render.py), in seconds. */
export const LOOP = 5.385;
const BLOWS = 3.05;
const DUST = 16, DUSTY = 3.2, STEP = 85; // specks a gust; seconds until the last one is gone; ms between two states of the glitch

/** How hard it blows `s` seconds into a gust: up fast, down slowly. */
export const gust = (s: number) => (s <= 0 || s >= 1.7 ? 0 : s < 0.25 ? s / 0.25 : (1 - (s - 0.25) / 1.45) ** 2);

const hash = (a: number, b: number) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };

/** The marks of a w by h banner, the same every time, none within 18px of `clear` (the title, the text, the search). */
export function marks(w: number, h: number, clear: Box[]): Bit[] {
  const cols = Math.round(w / 118), rows = Math.round(h / 74), out: Bit[] = [];
  for (let i = 0; i < cols * rows; i++) {
    const r = (n: number) => hash(i + 1, n);
    if (r(1) > 0.5) continue;
    const kind = r(2) < 0.4 ? 'tick' : r(2) < 0.62 ? 'dot' : r(2) < 0.8 ? 'text' : 'line';
    const b: Bit = {
      kind, a: 0.14 + r(3) * 0.1, rate: 0.13 + r(4) * 0.12, phase: r(5),
      x: Math.round(((i % cols) + r(6) * 0.75) * (w / cols)), y: Math.round((Math.floor(i / cols) + 0.15 + r(7) * 0.7) * (h / rows)),
      w: { dot: 4, tick: 9 + r(8) * 9, text: 26 + r(8) * 16, line: 70 + r(8) * 170 }[kind], h: { dot: 4, tick: 2, text: 5, line: 16 }[kind],
    };
    if (!clear.some(c => b.x < c.x + c.w + 18 && b.x + b.w > c.x - 18 && b.y - 10 < c.y + c.h + 18 && b.y + b.h > c.y - 18)) out.push(b);
  }
  return out;
}

/** How much of an effect is left at x: a third of it behind the words, all of it on Jett's side. */
const ease = (x: number, w: number) => 0.34 + 0.66 * Math.min(1, Math.max(0, (x / w - 0.4) / 0.25));

function drawMarks(c: CanvasRenderingContext2D, bits: Bit[], now: number, w: number) {
  c.fillStyle = '#e22a40';
  bits.forEach((b, i) => {
    const q = (now / 1000 * b.rate + b.phase) % 1, a = b.a * ease(b.x, w) * Math.sin(Math.PI * q); // one slow breath in 4 to 8 seconds
    c.globalAlpha = a;
    if (b.kind === 'text') { // too small to read, like the GIF's
      for (let k = 0; k * 5 < b.w; k++) if (hash(i, k) > 0.22) c.fillRect(b.x + k * 5, b.y + (hash(k, i) > 0.7 ? 2 : 0), hash(k, i + 9) > 0.5 ? 4 : 3, hash(i, k + 5) > 0.5 ? 5 : 3);
    } else if (b.kind === 'line') { // grows out of its dot
      c.fillRect(b.x, b.y - 8, 4, 4); c.fillRect(b.x, b.y, b.w * Math.min(1, q * 2), 1);
    } else c.fillRect(b.x, b.y, b.w, b.h);
  });
}

/** Dust `s` seconds into a gust: it starts round the knife, flies left past her and slows down on the way. It passes behind the words. */
function drawDust(c: CanvasRenderingContext2D, s: number, w: number, knife: { x: number; y: number }, words: Box[]) {
  for (let i = 0; i < DUST; i++) {
    const r = (n: number) => hash(i + 40, n), t = s - r(1) * 0.55, life = 1.1 + r(2) * 1.5;
    if (t <= 0 || t >= life) continue;
    const reach = w * (0.25 + r(3) * 0.6), k = 2.2, gone = (1 - Math.exp(-k * t)) / (1 - Math.exp(-k * life));
    const x = knife.x - 60 + r(4) * (w - knife.x + 160) - reach * gone, y = knife.y + (r(5) - 0.45) * 330 + Math.sin(t * 3 + i) * 12 + t * 14;
    const size = 1 + r(6) * 0.6, long = size + reach * Math.exp(-k * t) * 0.02;
    if (words.some(b => x < b.x + b.w + 6 && x + long > b.x - 6 && y < b.y + b.h + 2 && y + size > b.y - 2)) continue;
    c.globalAlpha = Math.min(1, t / 0.12) * (1 - t / life) * (0.12 + r(7) * 0.12) * ease(x, w);
    c.fillStyle = r(8) < 0.3 ? '#e8465a' : r(8) < 0.5 ? '#9fb4c4' : '#e8dcd6';
    c.fillRect(x, y, long, size);
  }
}

/** Runs it until the returned stop(); `blow()` sends an extra gust. With `still` it draws the marks once and leaves it. */
export function startScene(hero: HTMLElement, still: boolean) {
  const at = <T extends HTMLElement>(s: string) => hero.querySelector<T>(s)!;
  const canvas = at<HTMLCanvasElement>('canvas'), c = canvas.getContext('2d')!, jett = at('.hh-jett'), lit = hero.querySelector<SVGElement>('.hh-lit')!;
  let w = 0, h = 0, bits: Bit[] = [], words: Box[] = [], knife = { x: 0, y: 0 }, raf = 0, last = -1, dusty = false, extra = -1e9, seen = true, flare = 0;

  const draw = (now: number) => {
    raf = still || !seen ? 0 : requestAnimationFrame(draw);
    const video = hero.querySelector('video'), v = video && !video.paused ? video.currentTime : (now / 1000) % LOOP;
    const s1 = (v - BLOWS + LOOP) % LOOP, s2 = (now - extra) / 1000, g = Math.max(gust(s1), gust(s2)), step = Math.floor(now / STEP), dust = Math.min(s1, s2) < DUSTY && !still;
    if (step !== last || dust || dusty) {
      last = step; dusty = dust;
      c.clearRect(0, 0, w, h);
      drawMarks(c, bits, now, w);
      if (dust && s1 < DUSTY) drawDust(c, s1, w, knife, words);
      if (dust && s2 < DUSTY) drawDust(c, s2, w, knife, words);
      if (g !== flare) lit.style.opacity = ((flare = g) * 0.12).toFixed(3);
    }
  };
  const run = () => { raf ||= requestAnimationFrame(draw); };

  const measure = () => {
    const o = hero.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = o.width; h = o.height;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    const rows = (e: Element) => { const r = document.createRange(); r.selectNodeContents(e); return [...r.getClientRects()]; }; // the words themselves, not their full-width boxes
    words = [...hero.querySelectorAll('.hh-word, .hh-beta, .hh-line, .hh-title p')].flatMap(rows).concat(at('.hh-search').getBoundingClientRect() as DOMRect)
      .map(r => ({ x: r.x - o.x, y: r.y - o.y, w: r.width, h: r.height }));
    bits = marks(w, h, words);
    knife = { x: jett.offsetLeft + jett.offsetWidth * 0.78, y: jett.offsetTop + jett.offsetHeight * 0.3 };
    last = -1;
    cancelAnimationFrame(raf);
    draw(still ? 0 : performance.now()); // at once: a new size clears the canvas
  };
  const size = new ResizeObserver(measure), view = new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !still) run(); });
  size.observe(hero); size.observe(at('.hh-title')); view.observe(hero);
  at('.hh-title').addEventListener('animationend', measure); // the words slide in: measure where they end up
  return {
    blow: () => { extra = performance.now(); },
    stop: () => { cancelAnimationFrame(raf); size.disconnect(); view.disconnect(); at('.hh-title').removeEventListener('animationend', measure); },
  };
}
