// /minecraft/tools/circle: a plan for a circle, ellipse, sphere or dome, one square a block (the maths: round.ts).
// Spheres and domes show one layer at a time, counted from the bottom, over a faint picture of the layer below.
import { memo, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Bench, Group, Range, Seg } from '../Bench';
import { u } from '../core';
import { img, ready } from '../dyes';
import { ToolPage } from '../Hero';
import { Ready } from '../Ready';
import { ROUND } from './designs';
import { ball, count, flat, layer, type Grid } from './round';
import './circle.css';

const MAX = 255, NUM = 26; // NUM: room for the numbers along the edges
const BLOCK = '/minecrafticons/blocks/smooth_stone.png';
const stacks = (n: number) => {
  const st = Math.floor(n / 64), r = n % 64;
  return st ? st + (st === 1 ? ' stack' : ' stacks') + (r ? ' + ' + r : '') : '';
};
const say = (n: number) => n.toLocaleString('en-US');
interface Look { cell: number; x: number; y: number } // px a block, and where block 0,0 starts

/** Draws the plan into a w x h box (CSS px) and says where it put it. */
function paint(cv: HTMLCanvasElement, w: number, h: number, dpr: number, grid: Grid, under: Grid | null, zoom: number, mid: [number, number], hover?: [number, number] | null): Look {
  const H = grid.length, W = grid[0].length, x = cv.getContext('2d')!;
  cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
  cv.style.width = w + 'px'; cv.style.height = h + 'px';
  let cell = Math.min((w - 2 * NUM) / W, (h - 2 * NUM) / H) * zoom * dpr;
  if (cell >= 5) cell = Math.floor(cell); // whole screen pixels, so every block is the same size
  const ox = Math.round(w * dpr / 2 - mid[0] * cell), oy = Math.round(h * dpr / 2 - mid[1] * cell);
  const X = (i: number) => Math.round(ox + i * cell), Y = (i: number) => Math.round(oy + i * cell);
  x.fillStyle = 'rgba(8, 9, 11, 0.72)'; x.fillRect(X(0), Y(0), X(W) - X(0), Y(H) - Y(0));
  const tex = img(BLOCK), lit = cell >= 9 && ready(tex);
  x.imageSmoothingEnabled = cell % 16 !== 0;
  const from = (o: number) => Math.max(0, Math.floor(-o / cell)), to = (o: number, size: number, n: number) => Math.min(n, Math.ceil((size - o) / cell));
  for (let j = from(oy), jn = to(oy, cv.height, H); j < jn; j++) for (let i = from(ox), n = to(ox, cv.width, W); i < n; i++) {
    const a = X(i), b = Y(j), cw = X(i + 1) - a, ch = Y(j + 1) - b;
    if (grid[j][i]) {
      if (lit) x.drawImage(tex, a, b, cw, ch);
      x.fillStyle = lit ? 'rgba(255, 255, 255, 0.34)' : '#d6d9de'; x.fillRect(a, b, cw, ch);
    } else if (under?.[j][i]) { x.fillStyle = 'rgba(255, 255, 255, 0.1)'; x.fillRect(a, b, cw, ch); }
  }
  const lines = (every: number, colour: string) => {
    x.fillStyle = colour;
    for (let i = 0; i <= W; i += every) x.fillRect(X(i), Y(0), 1, Y(H) - Y(0));
    for (let j = 0; j <= H; j += every) x.fillRect(X(0), Y(j), X(W) - X(0), 1);
  };
  if (cell >= 5) lines(1, 'rgba(255, 255, 255, 0.07)');
  if (cell >= 2) lines(5, 'rgba(255, 255, 255, 0.13)'); // every fifth a little brighter, for counting
  // the middle, to build outwards from
  x.fillStyle = 'rgba(255, 190, 92, 0.8)';
  const thin = Math.max(1, Math.round(dpr));
  x.fillRect(X(W / 2) - (thin >> 1), Y(0), thin, Y(H) - Y(0)); x.fillRect(X(0), Y(H / 2) - (thin >> 1), X(W) - X(0), thin);
  // a number every five blocks, further apart when they would touch
  x.fillStyle = '#a3a5ab'; x.font = `600 ${11 * dpr}px Sora, sans-serif`; x.textBaseline = 'middle';
  const every = [5, 10, 25, 50].find(n => n * cell >= 24 * dpr) ?? 100, side = Math.max(14 * dpr, Math.min(Y(0) - 12 * dpr, cv.height));
  x.textAlign = 'center';
  for (let i = 0; i < W; i += every) x.fillText(String(i + 1), X(i + 0.5), side);
  x.textAlign = 'right';
  const edge = Math.max(24 * dpr, X(0) - 6 * dpr);
  for (let j = 0; j < H; j += every) if (Y(j) > side + 6 * dpr || side < Y(0)) x.fillText(String(j + 1), edge, Y(j + 0.5));
  if (hover) { x.strokeStyle = '#fff'; x.lineWidth = 2 * thin; x.strokeRect(X(hover[0]) + thin, Y(hover[1]) + thin, X(hover[0] + 1) - X(hover[0]) - 2 * thin, Y(hover[1] + 1) - Y(hover[1]) - 2 * thin); }
  return { cell: cell / dpr, x: ox / dpr, y: oy / dpr };
}

/** The plan on show: hover or tap a block to count its row, zoom in and drag to look around. */
function Plan({ grid, under, name }: { grid: Grid; under: Grid | null; name: string }) {
  const H = grid.length, W = grid[0].length;
  const cv = useRef<HTMLCanvasElement>(null), look = useRef<Look>({ cell: 8, x: 0, y: 0 });
  const drag = useRef<{ x: number; y: number; mid: [number, number]; moved: boolean } | null>(null);
  const [zoom, setZoom0] = useState(1);
  const [mid, setMid] = useState<[number, number] | null>(null); // the block in the middle once it is dragged
  const [hover, setHover] = useState<[number, number] | null>(null);
  const at = hover && hover[0] < W && hover[1] < H ? hover : null, centre: [number, number] = mid ?? [W / 2, H / 2];
  const setZoom = (z: number) => { setZoom0(Math.min(12, Math.max(1, z))); if (z <= 1) setMid(null); };
  useEffect(() => { setMid(null); setZoom0(1); }, [W, H]);
  const draw = () => { const box = cv.current?.parentElement; if (box?.clientWidth) look.current = paint(cv.current!, box.clientWidth, box.clientHeight, window.devicePixelRatio || 1, grid, under, zoom, centre, at); };
  const redraw = useRef(draw);
  redraw.current = draw;
  useLayoutEffect(draw);
  useEffect(() => {
    img(BLOCK, () => redraw.current());
    document.fonts?.ready.then(() => redraw.current());
    const ro = new ResizeObserver(() => redraw.current());
    ro.observe(cv.current!.parentElement!);
    return () => ro.disconnect();
  }, []);
  const block = (e: React.PointerEvent): [number, number] | null => {
    const r = cv.current!.getBoundingClientRect(), { cell, x, y } = look.current, i = Math.floor((e.clientX - r.left - x) / cell), j = Math.floor((e.clientY - r.top - y) / cell);
    return i >= 0 && j >= 0 && i < W && j < H ? [i, j] : null;
  };
  const point = (e: React.PointerEvent) => { const b = block(e); if (b?.join() !== hover?.join()) setHover(b); };
  const move = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) { if (e.pointerType === 'mouse') point(e); return; }
    if (Math.hypot(e.clientX - d.x, e.clientY - d.y) > 4) d.moved = true;
    if (d.moved && zoom > 1) setMid([Math.min(W, Math.max(0, d.mid[0] - (e.clientX - d.x) / look.current.cell)), Math.min(H, Math.max(0, d.mid[1] - (e.clientY - d.y) / look.current.cell))]);
  };
  const inRow = at ? count([grid[at[1]]]) : 0;
  return <>
    <canvas ref={cv} role="img" aria-label={name} data-zoomed={zoom > 1 || undefined}
      onPointerDown={e => { drag.current = { x: e.clientX, y: e.clientY, mid: centre, moved: false }; if (zoom > 1) e.currentTarget.setPointerCapture(e.pointerId); }}
      onPointerMove={move} onPointerUp={e => { if (!drag.current?.moved) point(e); drag.current = null; }} onPointerCancel={() => { drag.current = null; }}
      onPointerLeave={e => { if (e.pointerType === 'mouse' && !drag.current) setHover(null); }} />
    {at && <p className="ci-row" role="status">Row {at[1] + 1}, block {at[0] + 1}<b>{inRow === 1 ? '1 block' : inRow + ' blocks'} in this row</b></p>}
    <div className="ci-zoom" role="group" aria-label="Zoom">
      {zoom > 1 && <button type="button" aria-label="Zoom out" onClick={() => setZoom(zoom / 1.5 < 1.1 ? 1 : zoom / 1.5)}><svg className="mb-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14" /></svg></button>}
      <button type="button" aria-label="Zoom in" disabled={zoom >= 12} onClick={() => setZoom(zoom * 1.5)}><svg className="mb-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg></button>
    </div>
  </>;
}

/** A shape's little picture, or (wide, on) a sphere from the side with the layer you're on lit. */
function Mini({ rows, on }: { rows: number[]; on?: number }) {
  const cv = useRef<HTMLCanvasElement>(null), n = Math.max(...rows);
  useLayoutEffect(() => {
    const c = cv.current!, x = c.getContext('2d')!;
    c.width = n; c.height = rows.length;
    rows.forEach((w, i) => { const y = rows.length - 1 - i; x.fillStyle = on == null ? '#c9ccd2' : i === on ? '#ffbe5c' : i < on ? '#8b9099' : '#3b3e48'; x.fillRect((n - w) / 2, y, w, 1); });
  });
  return <canvas ref={cv} aria-hidden="true" />;
}
function Icon({ grid }: { grid: Grid }) {
  const cv = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = cv.current!, x = c.getContext('2d')!;
    c.width = c.height = 16; x.fillStyle = '#d6d9de';
    const ox = (16 - grid[0].length) >> 1, oy = (16 - grid.length) >> 1;
    grid.forEach((r, j) => r.forEach((v, i) => { if (v) { x.globalAlpha = v; x.fillRect(ox + i, oy + j, 1, 1); } }));
  }, [grid]);
  return <canvas ref={cv} aria-hidden="true" />;
}
// a ball lit from the top left; a dome is its top half on the ground
const shaded = flat(14, 14, 'filled').map((r, j) => r.map((v, i) => v * Math.max(0.35, 1 - Math.hypot(i - 4, j - 3) / 14)));
const SHAPES: [string, string, Grid][] = [
  ['circle', 'Circle', flat(14, 14, 'thin')], ['ellipse', 'Ellipse', flat(16, 10, 'thin')], ['sphere', 'Sphere', shaded],
  ['dome', 'Dome', [...Array.from({ length: 3 }, () => Array(14).fill(0)), ...shaded.slice(0, 7), Array(14).fill(0.9), ...Array.from({ length: 3 }, () => Array(14).fill(0))]],
];
interface S { shape: string; w: number; h: number; d: number; style: string; layer: number }

// how a ready build looks when it stands: its colour, and how high a flat shape goes up
const LOOK: Record<string, [tone: number, high?: number]> = { Well: [0x9a9ea6, 2], Watchtower: [0xa8987c, 15], 'Castle keep': [0x8f949d, 12], Arena: [0xd8c48c, 5], Igloo: [0xeaf2f8], Greenhouse: [0x8fcfb2], 'Hot air balloon': [0xd9574c], Planet: [0x5f8fd0] };
/** A ready build, seen from a corner: every block with the sides the eye can see. */
const Built = memo(({ name }: { name: string }) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const [, , shape, w, h, style] = ROUND.find(r => r[0] === name)!, [tone, high = 0] = LOOK[name], cv = ref.current!, x = cv.getContext('2d')!;
    const floor = shape === 'dome' ? Math.floor(w / 2) : 0, flatOne = high > 0;
    const levels: Grid[] = flatOne ? Array(high).fill(flat(w, h, style)) : Array.from({ length: w - floor }, (_, i) => layer(w, floor + i, false));
    const H = levels.length, D = levels[0].length, W = levels[0][0].length, has = (y: number, j: number, i: number) => !!levels[y]?.[j]?.[i];
    cv.width = 480; cv.height = 280;
    const a = Math.min(460 / (W + D), 264 / ((W + D) / 2 + H * 1.1)), up = a * 1.1, ox = 240 - (W - D) * a / 2, oy = (280 - ((W + D) / 2 * a + H * up)) / 2 + H * up;
    const face = (k: number, ...p: number[]) => {
      x.fillStyle = x.strokeStyle = `rgb(${[16, 8, 0].map(s => Math.min(255, Math.round(((tone >> s) & 255) * k))).join()})`;
      x.beginPath(); for (let i = 0; i < p.length; i += 2) x.lineTo(p[i], p[i + 1]); x.closePath(); x.fill(); x.stroke(); // the line closes the seams
    };
    x.lineWidth = 0.7;
    for (let y = 0; y < H; y++) for (let j = 0; j < D; j++) for (let i = 0; i < W; i++) {
      if (!has(y, j, i)) continue;
      const X = ox + (i - j) * a, Y = oy + (i + j) * a / 2 - y * up, k = 1 - ((i * 7 + j * 13 + y * 5) % 5) * 0.025; // no two blocks quite the same
      if (!has(y, j + 1, i)) face(0.62 * k, X - a, Y + a / 2, X, Y + a, X, Y + a - up, X - a, Y + a / 2 - up);
      if (!has(y, j, i + 1)) face(0.8 * k, X + a, Y + a / 2, X, Y + a, X, Y + a - up, X + a, Y + a / 2 - up);
      if (!has(y + 1, j, i)) face(1.04 * k, X, Y - up, X + a, Y + a / 2 - up, X, Y + a - up, X - a, Y + a / 2 - up);
    }
  }, [name]);
  return <canvas ref={ref} className="ci-built" />;
});

export function Circle() {
  const [s, setS] = useState<S>({ shape: 'circle', w: 31, h: 21, d: 21, style: 'thin', layer: 10 });
  const is3 = s.shape === 'sphere' || s.shape === 'dome', filled = s.style === 'filled';
  // a dome is the sphere's top half, its layers counted from the floor
  const floor = s.shape === 'dome' ? Math.floor(s.d / 2) : 0, layers = s.d - floor;
  const [W, H] = is3 ? [s.d, s.d] : s.shape === 'circle' ? [s.w, s.w] : [s.w, s.h];
  const { grid, under } = useMemo(() => is3
    ? { grid: layer(s.d, floor + s.layer, filled), under: s.layer > 0 ? layer(s.d, floor + s.layer - 1, filled) : null }
    : { grid: flat(W, H, s.style), under: null }, [s, W, H]); // eslint-disable-line react-hooks/exhaustive-deps
  const whole = useMemo(() => (is3 ? ball(s.d, floor, filled) : null), [is3, s.d, floor, filled]);
  const here = count(grid), all = whole?.total ?? here, shape = SHAPES.find(x => x[0] === s.shape)!;
  const put = (p: Partial<S>) => setS(x => { const y = { ...x, ...p }; return { ...y, layer: Math.min(y.layer, y.shape === 'dome' ? Math.ceil(y.d / 2) - 1 : y.d - 1) }; });

  const save = () => {
    const cell = Math.max(8, Math.min(24, Math.floor(2400 / Math.max(W, H)))), cv = document.createElement('canvas'), a = document.createElement('a');
    paint(cv, W * cell + 2 * NUM, H * cell + 2 * NUM, 1, grid, null, 1, [W / 2, H / 2]);
    const x = cv.getContext('2d')!; x.globalCompositeOperation = 'destination-over'; x.fillStyle = '#0f1013'; x.fillRect(0, 0, cv.width, cv.height);
    a.download = `parchrome-${s.shape}-${is3 ? s.d + '-layer-' + (s.layer + 1) : W + 'x' + H}.png`;
    a.href = cv.toDataURL('image/png');
    a.click();
  };

  return (
    <ToolPage title="Pixel Circle" intro="Pick a shape and a size, then build it block by block from the plan.">
      <Bench label="Pixel circle maker" className="mb--pin ci" left={<>
        <div className="mb-stage ci-stage" style={{ '--wall': `url(${u('/minecrafticons/blocks/stone.png')})` } as React.CSSProperties}>
          <Plan grid={grid} under={under} name={`Plan of the ${s.shape}${is3 ? ', layer ' + (s.layer + 1) + ' of ' + layers : ''}: ${here} blocks`} />
        </div>
        <div className="mb-cmd">
          <div className="mb-cmdline">
            <div className="mb-codebox ci-count"><span>{is3 ? 'Blocks for the whole ' + s.shape : 'Blocks you need'}</span><p>{say(all)}{stacks(all) && <small>{stacks(all)}</small>}</p></div>
            <button type="button" className="mb-copy" onClick={save}>Save picture</button>
          </div>
        </div>
      </>}>
        <Group title="Shape">
          <div className="mb-tiles" style={{ '--cols': 4 } as React.CSSProperties}>
            {SHAPES.map(([id, name, g]) => <button key={id} type="button" className="mb-tile" aria-pressed={s.shape === id} onClick={() => put({ shape: id, style: s.style === 'thick' && (id === 'sphere' || id === 'dome') ? 'thin' : s.style })}><Icon grid={g} /><span>{name}</span></button>)}
          </div>
        </Group>
        {is3 && whole && <Group title="Layer" note={`${here === 1 ? '1 block' : say(here) + ' blocks'}`} acts={<>
          <button type="button" aria-label="Layer below" title="Layer below" disabled={s.layer < 1} onClick={() => put({ layer: s.layer - 1 })}><svg className="mb-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6" /></svg></button>
          <button type="button" aria-label="Layer above" title="Layer above" disabled={s.layer >= layers - 1} onClick={() => put({ layer: s.layer + 1 })}><svg className="mb-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" /></svg></button>
        </>}>
          <div className="ci-layer"><Mini rows={whole.wide} on={s.layer} /><Range label={`Counted from the bottom, ${layers} in all`} value={s.layer + 1} min={1} max={layers} set={n => put({ layer: n - 1 })} /></div>
          <p className="mb-hint">The faint squares are the layer below.</p>
        </Group>}
        <Group title="Size">
          <Range label={s.shape === 'ellipse' ? 'Width' : 'Across'} value={is3 ? s.d : s.w} min={3} max={MAX} set={n => put(is3 ? { d: n } : { w: n })} />
          {s.shape === 'ellipse' && <Range label="Length" value={s.h} min={3} max={MAX} set={h => put({ h })} />}
          <p className="mb-hint">Odd sizes have one block in the middle, even sizes have two.</p>
        </Group>
        <Group title={is3 ? 'Inside' : 'Line'}>
          {is3 ? <Seg label="Inside" items={[['thin', 'Hollow'], ['filled', 'Filled']]} value={s.style} pick={style => put({ style })} />
            : <Seg label="Line" items={[['thin', 'Thin'], ['thick', 'Thick'], ['filled', 'Filled']]} value={s.style} pick={style => put({ style })} />}
          {!is3 && s.style === 'thin' && <p className="mb-hint">Thin blocks touch at the corners. Pick Thick for a wall without gaps.</p>}
        </Group>
      </Bench>
      <Ready id="ci-ready" title="Ready builds" say="Pick one to open its plan." cols={[4, 4, 2]} list={ROUND.map(([name, what, shape, w, h, style]) => ({
        name, say: what, pic: <Built name={name} />, load: () => put(shape === 'sphere' || shape === 'dome' ? { shape, d: w, style, layer: 0 } : { shape, w, h, style }),
      }))} />
    </ToolPage>
  );
}
