// /minecraft/tools/beacon: the stained glass that gives a beam colour, or the colour a stack gives. The search tries every
// order of 1 to 5 glass in a worker (beacon.worker.ts; a sixth adds under 0.3% and takes 30 times as long), keeps the
// closest few by a fast RGB distance, then ranks them by CIEDE2000 for the match %. Glass colours: DyeColor
// textureDiffuseColor. Styles: bench.css, beacon.css.
import { useEffect, useMemo, useRef, useState } from 'react';
import { ToolPage } from '../Hero';
import { AnyColor, Bench, Group, Match, Seg, useWorker } from '../Bench';
import { reducedMotion, u } from '../core';
import * as D from '../dyes';
import { beam, type Found } from './beaconSearch';
import './beacon.css';

const COLS = D.LIST.map(d => d.tex);
const MOST = 5, TALLEST = 10; // glass in an answer, and in a stack of your own
// Colours no single glass gives.
const IDEAS: [string, number][] = [['Gold', 0xffaa00], ['Peach', 0xffb38a], ['Crimson', 0xdc143c], ['Hot pink', 0xff66aa], ['Lavender', 0xb57edc], ['Navy', 0x1f3a8a], ['Turquoise', 0x40e0d0], ['Mint', 0x7be0c3]];
const glassImg = (id: string) => '/minecrafticons/blocks/' + id + '_stained_glass.png';
const beamOf = (ids: string[]) => beam(ids.map(id => D.byId(id).tex));
const last = (ids: string[]) => beamOf(ids).pop();
const names = (ids: string[]) => ids.map(id => D.byId(id).name).join(', ');

interface Answer { ids: string[]; color: number }
/** The closest stack for each number of glass; one more glass only earns a row if the match goes up. */
function rank(best: Found[][], target: number): Answer[] {
  const keep: Answer[] = [];
  let top = -1;
  for (const list of best) {
    const r = list.map(x => ({ ids: x.idx.map(i => D.LIST[i].id), color: x.color, de: D.de(x.color, target) })).sort((a, b) => a.de - b.de)[0];
    if (r && D.match(r.color, target) > top) { keep.push(r); top = D.match(r.color, target); }
  }
  return keep;
}

/** The picture: the beacon on its iron, the glass, and the beam after each one, moving up. Every block is a whole number of screen pixels a texel. */
function useBeam(canvas: React.RefObject<HTMLCanvasElement | null>, ids: string[]) {
  const shown = useRef(ids);
  shown.current = ids;
  const kickRef = useRef(() => {});
  useEffect(() => {
    const cv = canvas.current!, ctx = cv.getContext('2d')!, reduced = reducedMotion(), t0 = performance.now();
    let raf = 0, seen = true;
    const block = (n: string) => D.img('/minecrafticons/blocks/' + n + '.png');
    const beamTex = D.img('/minecrafticons/entity/beacon_beam.png'), core = block('beacon'), shell = block('glass'), iron = block('iron_block'), obsidian = block('obsidian');
    const frame = (now: number) => {
      const W = cv.clientWidth, H = cv.clientHeight, dpr = window.devicePixelRatio || 1;
      if (!W || !H) return;
      const w = Math.round(W * dpr), h = Math.round(H * dpr);
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
      ctx.imageSmoothingEnabled = false;
      ctx.clearRect(0, 0, w, h);
      const ids = shown.current, cols = beamOf(ids);
      // k = screen pixels per texel: the glass, the beacon, one row of iron and room for the beam on top
      const k = Math.max(1, Math.min(Math.round(4 * dpr), Math.floor(h / (16 * (ids.length + 3.2))))), B = 16 * k;
      const x = Math.round(w / 2 - B / 2), base = h - B, top = base - B; // the beacon's own block starts at `top`
      const bw = 6 * k, cx = x + B / 2, scroll = reduced ? 0 : ((now - t0) / 1000 * 20 * k) % B;
      const segs = [{ y0: 0, y1: top + 6 * k, c: 0xffffff }];
      ids.forEach((_, i) => { const y = top - B * (i + 1); segs[i].y0 = y + B; segs.push({ y0: 0, y1: y + B, c: cols[i] }); });
      const glow = B * 1.6;
      for (const g of segs) {
        const hex = D.hex(g.c), grd = ctx.createLinearGradient(cx - glow, 0, cx + glow, 0);
        grd.addColorStop(0, hex + '00'); grd.addColorStop(0.5, hex + '4d'); grd.addColorStop(1, hex + '00');
        ctx.fillStyle = grd;
        if (g !== segs[0] || !ids.length) ctx.fillRect(cx - glow, g.y0, glow * 2, g.y1 - g.y0);
        // the core: the game's beam texture, tinted
        ctx.save();
        ctx.beginPath(); ctx.rect(cx - bw / 2, g.y0, bw, g.y1 - g.y0); ctx.clip();
        ctx.fillStyle = hex; ctx.fillRect(cx - bw / 2, g.y0, bw, g.y1 - g.y0);
        if (D.ready(beamTex)) {
          ctx.globalCompositeOperation = 'multiply';
          for (let y = h - scroll; y > -B; y -= B) ctx.drawImage(beamTex, cx - bw / 2, Math.round(y), bw, B);
          ctx.globalCompositeOperation = 'source-over';
        }
        ctx.restore();
      }
      // the top row of its pyramid, running out of the picture
      if (D.ready(iron)) for (let i = -1; i <= 1; i++) ctx.drawImage(iron, x + i * B, base, B, B);
      ctx.fillStyle = 'rgba(8, 10, 16, 0.42)'; ctx.fillRect(x - B, base, B * 3, B); // night: only the beam is bright
      // the beacon: its core and foot inside the glass, as the block model has them
      if (D.ready(obsidian)) ctx.drawImage(obsidian, 2, 13, 12, 3, x + 2 * k, top + 13 * k, 12 * k, 3 * k);
      if (D.ready(core)) ctx.drawImage(core, 3, 3, 10, 10, x + 3 * k, top + 3 * k, 10 * k, 10 * k);
      if (D.ready(shell)) ctx.drawImage(shell, x, top, B, B);
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';
      ids.forEach((id, i) => {
        const im = D.img(glassImg(id)), y = top - B * (i + 1);
        if (D.ready(im)) ctx.drawImage(im, x, y, B, B);
        ctx.font = `600 ${13 * dpr}px Sora, sans-serif`;
        ctx.fillStyle = '#a3a5ab';
        ctx.fillText(String(i + 1), x + B + 14 * dpr, y + B / 2);
        ctx.fillStyle = '#f2f3f5';
        ctx.fillText(D.byId(id).name, x + B + (i > 8 ? 36 : 30) * dpr, y + B / 2);
      });
      if (!reduced && seen) raf = requestAnimationFrame(frame);
    };
    const kick = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); };
    kickRef.current = kick;
    [beamTex, core, shell, iron, obsidian, ...D.LIST.map(d => D.img(glassImg(d.id)))].forEach(im => im.addEventListener('load', kick));
    const ro = new ResizeObserver(kick);
    ro.observe(cv);
    const io = new IntersectionObserver(e => { seen = e[0].isIntersecting; if (seen) kick(); }); // still while it's off the screen
    io.observe(cv);
    kick();
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); kickRef.current = () => {}; };
  }, [canvas]);
  useEffect(() => kickRef.current(), [ids]);
}

/** A glass block with its own colour behind it: the texture alone is too dark to tell apart. */
const Glass = ({ id }: { id: string }) => <i className="bc-glass" style={{ background: D.hex(D.byId(id).tex) }}><img src={u(glassImg(id))} alt="" /></i>;

// [blocks in all, reach (10 a layer, and 10 more), what it adds]
const TIERS: [number, number, string][] = [[9, 20, 'Speed or Haste'], [34, 30, 'Adds Resistance and Jump Boost'], [83, 40, 'Adds Strength'], [164, 50, 'Adds a second power: Regeneration, or level II of the first']];
const PYRAMIDS = import.meta.glob<string>('./pyramid/*.webp', { eager: true, query: '?no-inline', import: 'default' });

export function Beacon() {
  const [want, setWant] = useState(IDEAS[3][1]);
  const [mode, setMode] = useState<'match' | 'own'>('match');
  const [at, setAt] = useState<number | null>(null); // which answer shows; the closest until one is picked
  const [own, setOwn] = useState<string[] | null>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const { found, busy, failed } = useWorker<object, { target: number; best: Found[][] }>(() => new Worker(new URL('./beacon.worker.ts', import.meta.url), { type: 'module' }), { cols: COLS, target: want, max: MOST });
  const answers = useMemo(() => (found ? rank(found.best, found.target) : []), [found]);
  const pick = answers[at ?? answers.length - 1] ?? answers[answers.length - 1];
  const mine = own ?? [];
  const ids = mode === 'own' ? mine : pick?.ids ?? mine;
  useBeam(canvas, ids);
  const color = (n: number) => { setWant(n); setAt(null); };
  const result = last(mine);

  return (
    <ToolPage title="Beacon Colour" intro="Pick a beam colour and see which stained glass to put on the beacon.">
      <Bench label="Beacon colour" className="mb--pin bc" left={<div className="mb-stage"><canvas ref={canvas} role="img" aria-label={ids.length ? 'A beacon with, from the bottom up: ' + names(ids) : 'A beacon with no glass'} /></div>}>
        <Seg label="What to do" value={mode} items={[['match', 'Match a colour'], ['own', 'Stack your own']]} pick={v => { setMode(v); if (v === 'own' && !own) setOwn(pick?.ids ?? []); }} />
        {mode === 'match' ? <>
          <Group title="Colour you want">
            <div className="mb-sws">
              {IDEAS.map(([name, n]) => <button key={name} type="button" className="mb-sw" style={{ '--c': D.hex(n) } as React.CSSProperties} title={name} aria-label={name} aria-pressed={n === want} onClick={() => color(n)} />)}
            </div>
            <AnyColor value={want} pick={color} />
          </Group>
          <Group title="Glass to use" note="from the bottom up">
            {failed ? <p className="mb-warn">The search didn’t start. Reload the page to try again.</p> : <>
              <ol className="mb-picks" aria-busy={busy}>
                {answers.map((r, i) => (
                  <li key={r.ids.length}><button type="button" className="mb-pick" aria-pressed={r === pick} aria-label={`${names(r.ids)}: ${D.match(r.color, found!.target)}% match`} onClick={() => setAt(i)}>
                    <span className="bc-stack">{r.ids.map((id, k) => <Glass key={k} id={id} />)}</span>
                    <Match want={found!.target} get={r.color} />
                  </button></li>
                ))}
              </ol>
              <p className="mb-hint">Each swatch shows your colour on the left and the beam on the right.</p>
            </>}
          </Group>
        </> : <>
          <Group title="Add glass on top">
            <div className="mb-sws bc-all">
              {D.LIST.map(d => <button key={d.id} type="button" className="mb-sw" title={d.name} aria-label={`Add ${d.name}`} disabled={mine.length >= TALLEST} onClick={() => setOwn([...mine, d.id])}><Glass id={d.id} /></button>)}
            </div>
          </Group>
          <Group title="Your stack" note={mine.length ? 'from the bottom up' : undefined} acts={<button type="button" disabled={!mine.length} onClick={() => setOwn([])}>Clear</button>}>
            <div className="bc-mine">
              {mine.length ? mine.map((id, i) => <button key={i} type="button" title={`Take off ${D.byId(id).name}`} aria-label={`Glass ${i + 1}, ${D.byId(id).name}: take off`} onClick={() => setOwn(mine.filter((_, k) => k !== i))}><Glass id={id} /></button>)
                : <p className="mb-hint">Nothing yet. The beam is white.</p>}
            </div>
            {result != null && <p className="bc-result"><i style={{ background: D.hex(result) }} />The beam is <b>{D.hex(result)}</b></p>}
          </Group>
        </>}
      </Bench>
      <section className="mb-more" aria-labelledby="bc-build">
        <h2 className="ct-title" id="bc-build">Build the pyramid</h2>
        <p>Use blocks of iron, gold, emerald, diamond or netherite, mixed as you like. Then feed the beacon one ingot or gem. The sky above it must be open: only glass and other see-through blocks may stand in the beam.</p>
        <ol className="bc-build">
          {TIERS.map(([blocks, reach, gives], i) => (
            <li key={blocks}><img src={PYRAMIDS[`./pyramid/${i + 1}.webp`]} alt="" width="480" height="360" loading="lazy" />
              <div><h3>{i ? i + 1 + ' layers' : '1 layer'}<span>{blocks} blocks</span></h3><p>{gives}</p><small>Reaches {reach} blocks each way</small></div></li>
          ))}
        </ol>
      </section>
    </ToolPage>
  );
}
