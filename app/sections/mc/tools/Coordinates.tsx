// /minecraft/tools/coordinates: Overworld <-> Nether (X and Z divide by 8, rounded down; multiply back
// by 8; Y never scales), an F3 paste, the trip to a second point, and a slime chunk map from the world seed.
// Slime chunks: Java's formula from the 26.3 game files (WorldgenRandom.seedSlimeChunk + Slime, salt
// 987234911), on the same 48-bit generator as java.util.Random. Bedrock picks them another way.
import { useLayoutEffect, useRef, useState } from 'react';
import { ToolPage } from '../Hero';
import { Notes } from '../Ready';
import { Bench, Command, Group } from '../Bench';
import { useSwirl } from '../hub/Mcf';
import { itemPic, u } from '../core';
import './makers.css';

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
  const t = Math.round(d / 5.612), m = Math.floor(t / 60);
  if (m >= 60) return Math.floor(m / 60).toLocaleString('en-US') + ' h ' + (m % 60 ? m % 60 + ' min ' : '') + 'sprinting';
  return (m ? m + ' min ' : '') + (t % 60 || !m ? (t % 60) + ' s ' : '') + 'sprinting';
}
// Minecraft's compass: south is +Z, east is +X
function heading(dx: number, dz: number) {
  if (!dx && !dz) return '';
  const names = ['south', 'south-west', 'west', 'north-west', 'north', 'north-east', 'east', 'south-east'];
  return ' ' + names[(Math.round(Math.atan2(-dx, dz) / Math.PI * 4) + 8) % 8];
}
// the page opens on this world and this second spot, so every part shows what it does
const EXAMPLE = '148';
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

function Xyz({ name, values, onType }: { name: string; values: T; onType: (i: number, v: string) => void }) {
  return (
    <div className="mk-xyz">
      {AXES.map((k, i) => <label key={k}><span>{k.toUpperCase()}</span><input type="number" inputMode="decimal" step="any" value={values[i]} data-axis={k} className={values[i].length > 6 ? 'is-long' : undefined} aria-label={`${name} ${k.toUpperCase()}`} onChange={e => onType(i, e.target.value)} /></label>)}
    </div>
  );
}
const World = ({ id, side, name, src, values, onType }: { id: string; side: 'ow' | 'ne'; name: string; src: boolean; values: T; onType: (i: number, v: string) => void }) => (
  <div role="group" className={`mk-world is-${side}${src ? '' : ' is-answer'}`} id={id} aria-label={name}>
    <p><b>{name}</b>{src ? 'You are here' : 'Build the portal here'}</p>
    <Xyz name={name} values={values} onType={onType} />
  </div>
);

export function Coordinates() {
  const [s, setS] = useState<S>(() => settle({ from: 'ow', ow: [200, 64, -480], ne: [], owT: ['200', '64', '-480'], neT: ['', '', ''] }));
  const [bT, setBT] = useState<T>(['1000', '64', '-400']);
  const [seedT, setSeedT] = useState(EXAMPLE);
  const [paste, setPaste] = useState('');
  const [pasteMsg, setPasteMsg] = useState({ text: '', err: false });
  const map = useRef<HTMLCanvasElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  useSwirl(scene);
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
    if (!m) { setPasteMsg({ text: 'No coordinates in that. Press F3 + C in the game and paste again.', err: true }); return; }
    const p = [num(m[1]), num(m[2]), num(m[3])];
    setS(x => settle(nether ? { ...x, from: 'ne', ne: p, neT: text(block(p)) } : { ...x, from: 'ow', ow: p, owT: text(block(p)) }));
    setPasteMsg({ text: 'Read ' + (nether ? 'Nether' : 'Overworld') + ' ' + block(p).join(', ') + '.', err: false });
  };
  // a chunk on the map: move there
  const onMap = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect(), size = 2 * R + 1;
    const dx = Math.floor((e.clientX - r.left) / r.width * size) - R, dz = Math.floor((e.clientY - r.top) / r.height * size) - R;
    setS(x => { const c = chunkOf(x.ow), ow = [(c[0] + dx) * 16 + 8, x.ow[1], (c[1] + dz) * 16 + 8]; return settle({ ...x, from: 'ow', ow, owT: text(block(ow)) }); });
  };

  const ow = block(s.ow), ne = block(s.ne);
  const c = chunkOf(ow);
  const go = s.from === 'ow' ? tp('the_nether', ne) : tp('overworld', ow);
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

  const dx = b ? b[0] - ow[0] : 0, dz = b ? b[2] - ow[2] : 0, flat = Math.hypot(dx, dz);

  return (
    <ToolPage title="Coordinates" intro="Type where you are in one world to see where the portal goes in the other.">
      <Bench label="Portal coordinates" className="mk-portal" top={
        <div className="mk-worlds" ref={scene}>
          <World id="crdOw" side="ow" name="Overworld" src={s.from === 'ow'} values={s.owT} onType={type('ow')} />
          <World id="crdNe" side="ne" name="Nether" src={s.from === 'ne'} values={s.neT} onType={type('ne')} />
          {/* useSwirl looks for these two classes */}
          <div className="wp-gate mk-gate" aria-hidden="true"><canvas className="wp-swirl" /></div>
        </div>
      } left={<>
        <Command id="crdTp" copyId="crdTpCopy" label={'Teleport to the ' + (s.from === 'ow' ? 'Nether' : 'Overworld') + ' spot'} text={go} />
        <p className="mb-hint">Y stays the same. The two portals link on their own unless another one is closer.</p>
        <Group title="Copy your spot from the game">
          <label className="mb-field"><input id="crdPaste" type="text" aria-label="Paste from the game" placeholder="Press F3 + C, then paste here" autoComplete="off" spellCheck="false" value={paste} onChange={e => onPaste(e.target.value)} /></label>
          <p className={pasteMsg.err ? 'mb-warn' : 'mb-hint'} id="crdPasteMsg" role="status" hidden={!pasteMsg.text}>{pasteMsg.text}</p>
        </Group>
      </>}>
        <Group title="How far to another Overworld spot">
          <div id="crdB"><Xyz name="Other spot" values={bT} onType={(i, v) => setBT(t => t.map((x, j) => (j === i ? v : x)) as T)} /></div>
          {!b ? <p className="mb-hint">See how long the walk is, and how much the Nether saves you.</p> : <dl className="mk-facts" id="crdDist">
            <div><dt>On foot</dt><dd>{fmt(flat)} blocks{heading(dx, dz)}<small>{travel(flat)}</small></dd></div>
            <div><dt>Through the Nether</dt><dd>{fmt(flat / 8)} blocks<small>{travel(flat / 8)}</small></dd></div>
          </dl>}
        </Group>
      </Bench>

      <Bench label="Slime chunks" className="mk-slime" left={
        <div className="mb-stage" style={{ '--wall': `url(${u('/minecrafticons/blocks/oak_planks.png')})` } as React.CSSProperties}>
          <div className="mk-map">
            <canvas id="crdMap" width="450" height="450" role="img" aria-label="The 15 by 15 chunks around you. Green squares are slime chunks." ref={map} onClick={onMap} />
            <img src={u('/minecrafticons/map/player.png')} alt="" />
          </div>
        </div>
      }>
        <Group title="Slime chunks" note="Java only">
          <label className="mb-field"><span>World seed</span><input id="crdSeed" type="text" placeholder="Your world seed" autoComplete="off" spellCheck="false" value={seedT} onFocus={e => e.target.select()} onChange={e => setSeedT(e.target.value)} /></label>
          {seedT === EXAMPLE && <p className="mb-hint">An example world. Type /seed in the game to get yours.</p>}
          <div className={'mk-verdict' + (yes ? ' is-yes' : '')} id="crdSlime" role="status">
            <img src={u('/minecrafticons/eggs/slime.png')} alt="" />
            <p><b>{seed == null ? 'Add your seed' : yes ? 'You are in a slime chunk' : 'Not a slime chunk'}</b>{seed == null ? 'Slime chunks turn green on the map.' : yes ? 'Slimes spawn here below Y 40, even in the light.' : slimeCount + ' of the 225 chunks on the map are. Click one to go there.'}</p>
          </div>
        </Group>
        <Group title="The chunk you are in">
          <dl className="mk-facts">
            <div><dt>Chunk</dt><dd id="crdChunk">{c.join(', ')}</dd></div>
            <div><dt>Its blocks</dt><dd>{`${c[0] * 16}, ${c[1] * 16} to ${c[0] * 16 + 15}, ${c[1] * 16 + 15}`}</dd></div>
            <div><dt>Region file</dt><dd id="crdRegion">{`r.${c[0] >> 5}.${c[1] >> 5}.mca`}</dd></div>
          </dl>
        </Group>
      </Bench>

      <Notes id="crd-tips" title="Portals that go where you want" list={[
        [itemPic('obsidian'), 'Build both sides yourself', 'The game puts the other portal wherever it finds room. Build your own at the spot above and it uses yours.'],
        [itemPic('compass'), 'One block is eight', 'A block walked in the Nether is eight in the Overworld. Up and down stay the same.'],
        [itemPic('ender_eye'), 'Keep them 128 blocks apart', 'Two Overworld portals closer than that can come out of the same one in the Nether.'],
        [itemPic('flint_and_steel'), 'Ten obsidian is enough', 'The smallest portal is 4 wide and 5 high, and it works without its corners. The largest is 23 by 23.'],
        [itemPic('slime_ball'), 'No slimes?', 'One chunk in ten makes them, below Y 40. Light the caves around it, or they fill up with other mobs first.'],
        [itemPic('lily_pad'), 'Swamps work too', 'At night slimes spawn on the grass of a swamp, between Y 51 and 69. The most come with a full moon.'],
      ]} />
    </ToolPage>
  );
}
