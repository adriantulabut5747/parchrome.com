// /minecraft/tools/coordinates: Overworld <-> Nether (X and Z divide by 8, rounded down; multiply back
// by 8; Y never scales), chunk and region file, distance and travel time to a second point, an F3 paste,
// and a slime chunk map from the world seed.
// Slime chunks: Java's formula from the 26.3 game files (WorldgenRandom.seedSlimeChunk + Slime, salt
// 987234911), on the same 48-bit generator as java.util.Random. Bedrock picks them another way.
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { ToolPage } from '../Hero';
import { CopyBtn } from '../parts';
import { u } from '../core';

// ---- slime chunks ----
const MASK = (1n << 48n) - 1n, MULT = 0x5DEECE66Dn;
const i32 = (n: bigint) => Number(BigInt.asIntN(32, n));
/** java.util.Random(chunk seed).nextInt(10) == 0 */
export function slime(seed: bigint, x: number, z: number) {
  let s = BigInt.asIntN(64, seed + BigInt(Math.imul(Math.imul(x, x), 4987142)) + BigInt(Math.imul(x, 5947611)) + BigInt(Math.imul(z, z)) * 4392871n + BigInt(Math.imul(z, 389711)));
  s = BigInt.asIntN(64, s ^ 987234911n);
  let r = (s ^ MULT) & MASK;
  for (;;) {
    r = (r * MULT + 0xBn) & MASK;
    const v = i32(r >> 17n), m = v % 10; // next(31)
    if (((v - m + 9) | 0) >= 0) return m === 0;
  }
}
/** A seed typed as text becomes Java's String.hashCode, like the world creation screen. */
export function parseSeed(v: string): bigint | null {
  v = v.trim();
  if (!v) return null;
  if (/^-?\d+$/.test(v)) { const b = BigInt(v); if (b >= -(1n << 63n) && b < 1n << 63n) return b; }
  let h = 0;
  for (let i = 0; i < v.length; i++) h = (Math.imul(31, h) + v.charCodeAt(i)) | 0;
  return BigInt(h);
}

type P = [number, number, number];
type T = [string, string, string];
const num = (v: string) => { const n = parseFloat(String(v).replace(',', '.')); return isFinite(n) ? n : 0; };
const block = (p: number[]): P => [Math.floor(p[0]), Math.floor(p[1]), Math.floor(p[2])];
const chunkOf = (p: number[]) => { const b = block(p); return [b[0] >> 4, b[2] >> 4]; };
const text = (p: number[]): T => [String(p[0]), String(p[1]), String(p[2])];
const fmt = (n: number) => (Math.round(n * 10) / 10).toLocaleString('en-US');
const tp = (dim: string, p: number[]) => '/execute in minecraft:' + dim + ' run tp @s ' + p.join(' ');
// sprinting is 5.612 blocks a second on flat ground (the wiki's measured speed)
function travel(d: number) {
  const t = d / 5.612;
  if (t < 60) return Math.round(t) + ' s sprinting';
  const m = Math.floor(t / 60), x = Math.round(t % 60);
  return m + ' min ' + (x ? x + ' s ' : '') + 'sprinting';
}
// Minecraft's compass: south is +Z, east is +X. Yaw 0 = south.
function heading(dx: number, dz: number) {
  if (!dx && !dz) return 'Same spot';
  const yaw = Math.atan2(-dx, dz) * 180 / Math.PI;
  const names = ['south', 'south-west', 'west', 'north-west', 'north', 'north-east', 'east', 'south-east'];
  return names[((Math.round(yaw / 45) % 8) + 8) % 8] + ' (yaw ' + Math.round(yaw) + '°)';
}
const R = 7; // the map: 15 x 15 chunks around you

/** Where the point stands: the side being edited, both points (the other one worked out), and what each box shows. */
interface S { from: 'ow' | 'ne'; ow: number[]; ne: number[]; owT: T; neT: T }
/** Works out the other side from the side being edited and writes it into the other side's boxes. */
function settle(s: S): S {
  if (s.from === 'ow') { const ne = [Math.floor(s.ow[0] / 8), Math.floor(s.ow[1]), Math.floor(s.ow[2] / 8)]; return { ...s, ne, neT: text(ne) }; }
  const ow = [Math.floor(s.ne[0]) * 8, Math.floor(s.ne[1]), Math.floor(s.ne[2]) * 8];
  return { ...s, ow, owT: text(ow) };
}
const AXES = ['x', 'y', 'z'] as const;

function World({ id, side, name, img, src, values, onType, chunk, chunkId }: { id: string; side: string; name: string; img: string; src: boolean; values: T; onType: (i: number, v: string) => void; chunk: string; chunkId: string }) {
  return (
    <fieldset className={`crd-world is-${side}${src ? ' is-src' : ''}`} id={id} aria-label={name + ' coordinates'}>
      <div className="crd-world-h" aria-hidden="true"><img src={u(img)} alt="" />{name}</div>
      <div className="crd-xyz">
        {AXES.map((k, i) => (
          <Spaced key={k} i={i}><label><span>{k.toUpperCase()}</span><input className="pt-input" type="number" inputMode="decimal" step="any" value={values[i]} data-axis={k} aria-label={`${name} ${k.toUpperCase()}`} onChange={e => onType(i, e.target.value)} /></label></Spaced>
        ))}
      </div>
      <p className="crd-world-note">Chunk{' '}<b id={chunkId}>{chunk}</b></p>
    </fieldset>
  );
}
/** A space before every item but the first, as the old markup had between them. */
const Spaced = ({ i, children }: { i: number; children: ReactNode }) => <>{i ? ' ' : null}{children}</>;

export function Coordinates() {
  const [s, setS] = useState<S>(() => settle({ from: 'ow', ow: [0, 64, 0], ne: [0, 64, 0], owT: ['0', '64', '0'], neT: ['0', '64', '0'] }));
  const [bT, setBT] = useState<T>(['', '', '']);
  const [seedT, setSeedT] = useState('');
  const [paste, setPaste] = useState('');
  const [pasteMsg, setPasteMsg] = useState({ text: '', err: false });
  const map = useRef<HTMLCanvasElement>(null);
  const seed = parseSeed(seedT);
  const b = bT.some(v => v.trim() !== '') ? bT.map(num) : null;

  const type = (side: 'ow' | 'ne') => (i: number, v: string) => setS(x => {
    const t = [...x[side === 'ow' ? 'owT' : 'neT']] as T;
    t[i] = v;
    return side === 'ow' ? settle({ ...x, from: 'ow', owT: t, ow: t.map(num) }) : settle({ ...x, from: 'ne', neT: t, ne: t.map(num) });
  });
  // F3 paste: "XYZ: 12.3 / 64 / -5.7", F3+C "/execute in minecraft:the_nether run tp @s 1 2 3 ...", or three numbers.
  const onPaste = (v: string) => {
    setPaste(v);
    if (!v.trim()) { setPasteMsg(m => ({ ...m, text: '' })); return; }
    const nether = /the_nether/.test(v);
    const m = v.match(/XYZ:\s*(-?[\d.]+)\s*\/\s*(-?[\d.]+)\s*\/\s*(-?[\d.]+)/) || v.match(/tp\s+@s\s+(-?[\d.]+)\s+(-?[\d.]+)\s+(-?[\d.]+)/) || v.match(/(-?[\d.]+)[\s,/]+(-?[\d.]+)[\s,/]+(-?[\d.]+)/);
    if (!m) { setPasteMsg({ text: 'No coordinates found. Paste the XYZ line from F3, or press F3 + C in game and paste.', err: true }); return; }
    const p = [num(m[1]), num(m[2]), num(m[3])];
    setS(x => settle(nether ? { ...x, from: 'ne', ne: p, neT: text(block(p)) } : { ...x, from: 'ow', ow: p, owT: text(block(p)) }));
    setPasteMsg({ text: 'Read ' + (nether ? 'Nether' : 'Overworld') + ' ' + block(p).join(', ') + '.', err: false });
  };
  // jump to the other side: the worked-out point becomes the one you edit
  const swap = () => setS(x => settle(x.from === 'ow' ? { ...x, from: 'ne', neT: text(block(x.ne)) } : { ...x, from: 'ow', owT: text(block(x.ow)) }));
  // a chunk on the map: move there
  const onMap = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect(), size = 2 * R + 1;
    const dx = Math.floor((e.clientX - r.left) / r.width * size) - R, dz = Math.floor((e.clientY - r.top) / r.height * size) - R;
    setS(x => { const c = chunkOf(x.ow), ow = [(c[0] + dx) * 16 + 8, x.ow[1], (c[1] + dz) * 16 + 8]; return settle({ ...x, from: 'ow', ow, owT: text(block(ow)) }); });
  };

  const ow = block(s.ow), ne = block(s.ne);
  const [src, dst] = s.from === 'ow' ? [ow, ne] : [ne, ow];
  const c = chunkOf(ow), cn = chunkOf(ne);
  const tpOw = tp('overworld', ow), tpNe = tp('the_nether', ne);
  const yes = seed != null && slime(seed, c[0], c[1]);

  let slimeCount = 0;
  if (seed != null) for (let dz = -R; dz <= R; dz++) for (let dx = -R; dx <= R; dx++) if (slime(seed, c[0] + dx, c[1] + dz)) slimeCount++;
  useLayoutEffect(() => {
    const cv = map.current!, ctx = cv.getContext('2d')!, size = 2 * R + 1, cell = cv.width / size;
    ctx.clearRect(0, 0, cv.width, cv.height);
    for (let dz = -R; dz <= R; dz++) for (let dx = -R; dx <= R; dx++) {
      const x = c[0] + dx, z = c[1] + dz, px = (dx + R) * cell, pz = (dz + R) * cell;
      const on = seed != null && slime(seed, x, z);
      ctx.fillStyle = on ? '#6fbf4a' : (x + z) & 1 ? 'rgba(80,60,30,0.10)' : 'rgba(80,60,30,0.04)';
      ctx.fillRect(px + 1, pz + 1, cell - 2, cell - 2);
      if (on) { ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.fillRect(px + 1, pz + 1, cell - 2, 3); }
    }
    // you
    ctx.strokeStyle = '#2b1d0e';
    ctx.lineWidth = 3;
    ctx.strokeRect(R * cell + 1.5, R * cell + 1.5, cell - 3, cell - 3);
  });

  let dist: ReactNode = <p className="crd-hint">Type a second point to measure the trip to it.</p>;
  if (b) {
    const dx = b[0] - ow[0], dy = b[1] - ow[1], dz = b[2] - ow[2];
    const flat = Math.sqrt(dx * dx + dz * dz), full = Math.sqrt(dx * dx + dy * dy + dz * dz);
    dist = <>
      <div><dt>Straight line</dt><dd>{fmt(full)} blocks</dd></div>
      <div><dt>Flat (X and Z)</dt><dd>{fmt(flat)} blocks</dd></div>
      <div><dt>On foot</dt><dd>{travel(flat)}</dd></div>
      <div><dt>Through the Nether</dt><dd>{fmt(flat / 8)} blocks, {travel(flat / 8)}</dd></div>
      <div><dt>Direction</dt><dd>{heading(dx, dz)}</dd></div>
    </>;
  }

  return (
    <ToolPage title="Nether" sub="Portals.">
      <div className="mch-ch mch-ch--surface" id="ch-tool" role="region" aria-label="Coordinate calculator">
        <div className="mch-frame">
          <section className="mch-sec" id="mc-tool" aria-labelledby="mc-tool-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-tool-t">Link the{' '}<em>portals.</em></h3>
                <p className="mch-sec-sub">Type your position on either side and the other one updates. Your portal goes at the spot on the right.</p>
              </div>
            </header>
            <div className="mct-gen pt-gen crd-gen">
              <div className="mct-build pt-build">
                <div className="pt-panel crd-paste">
                  <label className="pt-h" htmlFor="crdPaste">Paste from the game{' '}<span className="pt-opt">optional</span></label>{' '}
                  <input className="pt-input crd-paste-in" id="crdPaste" type="text" placeholder="Press F3 + C in game, then paste here" autoComplete="off" spellCheck="false" value={paste} onChange={e => onPaste(e.target.value)} />{' '}
                  <p className={'crd-paste-msg' + (pasteMsg.err ? ' is-error' : '')} id="crdPasteMsg" role="status">{pasteMsg.text}</p>
                </div>
                <div className="crd-worlds">
                  <World id="crdOw" side="ow" name="Overworld" img="/minecrafticons/items/compass_00.png" src={s.from === 'ow'} values={s.owT} onType={type('ow')} chunk={c[0] + ', ' + c[1]} chunkId="crdChunk" />{' '}
                  <button type="button" className="crd-swap" id="crdSwap" aria-label="Switch which side you are editing" onClick={swap}>
                    <span>×8</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16M7 20l-4-4M7 20l4-4M17 20V4M17 4l-4 4M17 4l4 4" /></svg><span>÷8</span>
                  </button>{' '}
                  <World id="crdNe" side="ne" name="Nether" img="/minecrafticons/blocks/obsidian.png" src={s.from === 'ne'} values={s.neT} onType={type('ne')} chunk={cn[0] + ', ' + cn[1]} chunkId="crdChunkNe" />
                </div>
                <div className="pt-panel">
                  <h4 className="pt-h">Chunk and region</h4>
                  <dl className="crd-facts">
                    <div><dt>Block in the chunk</dt><dd id="crdInChunk">{(ow[0] & 15) + ', ' + (ow[2] & 15)}</dd></div>
                    <div><dt>Chunk covers</dt><dd id="crdChunkFrom">{`${c[0] * 16}, ${c[1] * 16} to ${c[0] * 16 + 15}, ${c[1] * 16 + 15}`}</dd></div>
                    <div><dt>Region file</dt><dd id="crdRegion">{`r.${c[0] >> 5}.${c[1] >> 5}.mca`}</dd></div>
                    <div><dt>Chunk section (Y)</dt><dd id="crdSection">{String(ow[1] >> 4)}</dd></div>
                  </dl>
                  <p className="crd-hint">For the Overworld point. The region file sits in your world's{' '}<code>region</code>{' '}folder.</p>
                </div>
                <div className="pt-panel">
                  <h4 className="pt-h">Distance to another point</h4>
                  <fieldset className="crd-xyz crd-b" id="crdB">
                    <legend className="crd-sr">Second point</legend>{' '}
                    {AXES.map((k, i) => (
                      <Spaced key={k} i={i}><label><span>{k.toUpperCase()}</span><input className="pt-input" type="number" inputMode="decimal" step="any" placeholder={['1000', '64', '-400'][i]} data-axis={k} aria-label={'Second point ' + k.toUpperCase()} value={bT[i]} onChange={e => { const v = e.target.value; setBT(t => t.map((x, j) => (j === i ? v : x)) as T); }} /></label></Spaced>
                    ))}
                  </fieldset>
                  <dl className="crd-facts crd-dist" id="crdDist">{dist}</dl>
                </div>
                <div className="pt-panel crd-slimes">
                  <div className="pt-head"><h4 className="pt-h">Slime chunks{' '}<span className="pt-opt">Java</span></h4></div>{' '}
                  <label className="pt-lbl" htmlFor="crdSeed">World seed</label>{' '}
                  <input className="pt-input" id="crdSeed" type="text" placeholder="Type /seed in game and paste the number" autoComplete="off" spellCheck="false" value={seedT} onChange={e => setSeedT(e.target.value)} />{' '}
                  <p className="crd-seed-note" id="crdSeedNote">{seed == null ? '' : /^-?\d+$/.test(seedT.trim()) ? 'Number seed' : 'Text seed, read as ' + seed.toString()}</p>
                  {seed == null
                    ? <div className="crd-slime" id="crdSlime" role="status"><b>Slime chunk?</b><span>Add your world seed to check.</span></div>
                    : <div className={'crd-slime ' + (yes ? 'is-yes' : 'is-no')} id="crdSlime" role="status"><b>{yes ? 'Slime chunk' : 'Not a slime chunk'}</b><span>Chunk {c[0]}, {c[1]}{yes ? ': slimes spawn here below Y 40 in any light.' : '. The map shows the nearest ones.'}</span></div>}
                  <div className="crd-map">
                    <div className="crd-map-in">
                      <canvas id="crdMap" width="450" height="450" aria-label="Map of the 15 by 15 chunks around you. Green squares are slime chunks. Click a chunk to move there." ref={map} onClick={onMap} />
                      <img className="crd-map-pin" id="crdMapPin" src={u('/minecrafticons/map/player.png')} alt="" style={{ left: (R + 0.5) / (2 * R + 1) * 100 + '%', top: (R + 0.5) / (2 * R + 1) * 100 + '%' }} />
                    </div>
                  </div>
                  <p className="crd-hint" id="crdMapCount">{seed == null ? 'Enter your seed to see them' : slimeCount + ' slime chunks in this 15 x 15 area'}</p>
                </div>
              </div>
              <aside className="mct-out pt-out crd-out" aria-label="Result">
                <div className={'crd-out-world is-' + (s.from === 'ow' ? 'ne' : 'ow')} id="crdOutWorld">
                  <span className="crd-out-k" id="crdOutK">{s.from === 'ow' ? 'Build the Nether portal at' : 'Build the Overworld portal at'}</span>{' '}
                  <div className="crd-out-xyz">
                    {AXES.map((k, i) => <div key={k}><small>{k.toUpperCase()}</small><b id={'crdOut' + k.toUpperCase()}>{dst[i].toLocaleString('en-US')}</b></div>)}
                  </div>{' '}
                  <span className="crd-out-from" id="crdOutFrom">{'From ' + (s.from === 'ow' ? 'Overworld ' : 'Nether ') + src.join(', ')}</span>
                </div>
                <div className="pt-cmd">
                  <div className="crd-tp"><span className="crd-tp-k">Teleport to the Overworld point</span>{' '}<code id="crdTpOw">{tpOw}</code>{' '}<CopyBtn text={tpOw} id="crdTpOwCopy" aria-label="Copy the Overworld teleport" /></div>
                  <div className="crd-tp"><span className="crd-tp-k">Teleport to the Nether point</span>{' '}<code id="crdTpNe">{tpNe}</code>{' '}<CopyBtn text={tpNe} id="crdTpNeCopy" aria-label="Copy the Nether teleport" /></div>
                </div>
                <ul className="pt-notes">
                  <li>Y stays the same on both sides. Only X and Z are divided or multiplied by 8.</li>
                  <li>Light the portal on the Nether side at these coordinates and the game links it, as long as no other portal is closer. It searches 16 blocks around in the Nether and 128 in the Overworld.</li>
                  <li>The End uses Overworld coordinates, so nothing to convert there.</li>
                </ul>
              </aside>
            </div>
          </section>
        </div>
      </div>
    </ToolPage>
  );
}
