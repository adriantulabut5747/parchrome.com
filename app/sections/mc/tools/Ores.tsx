// /minecraft/tools/ores: how much of an ore lies at each height. data/mc/ores.json holds the blocks in one layer of a chunk
// (256 blocks), counted by running the 26.4.1 game's own ore placement; the lists start at Y -64, the Nether's at Y 0.
import { useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { Bench, Group, Range, Switch } from '../Bench';
import { itemPic, u } from '../core';
import { ToolPage } from '../Hero';
import { useList } from '../java/parts';
import { Notes } from '../Ready';
import './makers.css';
import './ores.css';

type Data = Record<string, number[]>;
interface Ore { id: string; name: string; block: string; color: string; pick: string; drop: [string, string]; xp: string; tip: string; nether?: true; in?: [string, string]; also?: string }
const ORES: Ore[] = [
  { id: 'diamond', name: 'Diamond', block: 'deepslate_diamond_ore', color: '#54e6df', pick: 'iron', drop: ['diamond', '1, or about 2 with Fortune III'], xp: '3 to 7 XP', tip: 'The deeper, the more. Most of it hides inside the stone and not on cave walls, so digging tunnels beats walking caves.' },
  { id: 'iron', name: 'Iron', block: 'iron_ore', color: '#e2b496', pick: 'stone', drop: ['raw_iron', '1, or about 2 with Fortune III'], xp: '0.7 XP once smelted', tip: 'The most of all is high in a mountain. With no mountain near you, dig at Y 15.' },
  { id: 'coal', name: 'Coal', block: 'coal_ore', color: '#8f949e', pick: 'wooden', drop: ['coal', '1, or about 2 with Fortune III'], xp: '0 to 2 XP', tip: 'Any hill or mountain has plenty. There is none below Y 0.' },
  { id: 'copper', name: 'Copper', block: 'copper_ore', color: '#e8825b', pick: 'stone', drop: ['raw_copper', '2 to 5, or about 8 with Fortune III'], xp: '0.7 XP once smelted', tip: 'Dripstone caves hold far more of it than anywhere else.', in: ['copper_dripstone', 'You are in a dripstone cave'] },
  { id: 'gold', name: 'Gold', block: 'gold_ore', color: '#f8d64e', pick: 'iron', drop: ['raw_gold', '1, or about 2 with Fortune III'], xp: '1 XP once smelted', tip: 'Badlands are full of it from Y 32 up to the surface.', in: ['gold_badlands', 'You are in the badlands'] },
  { id: 'redstone', name: 'Redstone', block: 'deepslate_redstone_ore', color: '#f0564a', pick: 'iron', drop: ['redstone', '4 or 5, or about 6 with Fortune III'], xp: '1 to 5 XP', tip: 'At the same height as diamonds, so one tunnel finds both.' },
  { id: 'lapis', name: 'Lapis Lazuli', block: 'lapis_ore', color: '#5b84ee', pick: 'stone', drop: ['lapis_lazuli', '4 to 9, or about 14 with Fortune III'], xp: '2 to 5 XP', tip: 'Right where stone turns into deepslate.' },
  { id: 'emerald', name: 'Emerald', block: 'emerald_ore', color: '#3fd47a', pick: 'iron', drop: ['emerald', '1, or about 2 with Fortune III'], xp: '3 to 7 XP', tip: 'Only inside mountains, one block at a time. Trading with villagers is much faster.' },
  { id: 'debris', name: 'Ancient Debris', block: 'ancient_debris', color: '#b98a78', pick: 'diamond', drop: ['ancient_debris', '1, smelt it for a netherite scrap'], xp: '2 XP once smelted', tip: 'It never touches air, and explosions don’t break it. Blow tunnels open with beds or TNT.', nether: true },
  { id: 'quartz', name: 'Nether Quartz', block: 'nether_quartz_ore', color: '#e9e0d6', pick: 'wooden', drop: ['quartz', '1, or about 2 with Fortune III'], xp: '2 to 5 XP', tip: 'All over the Nether at any height. It is a quick way to earn XP.', nether: true },
  { id: 'nether_gold', name: 'Nether Gold', block: 'nether_gold_ore', color: '#f8d64e', pick: 'wooden', drop: ['gold_nugget', '2 to 6 nuggets, or about 9 with Fortune III'], xp: '0 or 1 XP', tip: 'Mining it makes piglins angry, even if you wear gold.', nether: true },
];
const blockPic = (o: Ore) => (o.id === 'debris' ? itemPic(o.block) : u(`/minecrafticons/blocks/${o.block}.png`));
const cap = (t: string) => t[0].toUpperCase() + t.slice(1);
/** The world an ore is in: from the lowest block to the top of the chart. */
const world = (o: Ore) => (o.nether ? { low: 0, high: 128 } : { low: -64, high: 320 });
const odds = (n: number) => (n > 0.004 ? '1 in ' + Math.round(256 / n).toLocaleString('en-US') : 'None');

export function Ores() {
  const d = useList<Data>('ores');
  const [ore, setOre] = useState(ORES[0]);
  const [y, setY] = useState(-59);
  const [local, setLocal] = useState(false);
  const chart = useRef<HTMLDivElement>(null);
  const w = world(ore);
  const at = (o: Ore, h: number, l = local) => { const a = d && d[l && o.in ? o.in[0] : o.id]; return a ? a[h - world(o).low] ?? 0 : 0; };
  const list = d && d[local && ore.in ? ore.in[0] : ore.id];
  const max = list ? Math.max(...list) : 1;
  // flat at the top of the curve: the lowest of the best heights
  const best = list ? list.findIndex(v => v > max * 0.995) + w.low : 0;
  const y0 = Math.min(w.high - 1, Math.max(w.low, y));
  // the chart ends a little over the highest one there is, or the lower ores would be squeezed into its bottom
  const last = list ? list.findLastIndex(v => v > max * 0.004) + w.low : w.high, high = Math.min(w.high, Math.max(ore.nether ? 128 : 96, Math.ceil((last + 12) / 32) * 32)), span = high - w.low;
  const top = (h: number) => Math.min(99.5, Math.max(0.5, (high - h - 0.5) / span * 100));

  const pick = (o: Ore) => {
    setOre(o); setLocal(false);
    const a = d && d[o.id];
    if (a) { const m = Math.max(...a); setY(a.findIndex(v => v > m * 0.995) + world(o).low); }
  };
  const drag = (e: PointerEvent) => {
    if (e.type === 'pointerdown') { e.currentTarget.setPointerCapture(e.pointerId); chart.current?.focus({ preventScroll: true }); } else if (!e.buttons) return;
    const b = chart.current!.getBoundingClientRect();
    setY(Math.round(Math.min(high - 1, Math.max(w.low, high - (e.clientY - b.top) / b.height * span - 0.5))));
  };
  const here = ORES.filter(o => !!o.nether === !!ore.nether).map(o => ({ o, n: at(o, y0, o === ore && local) })).sort((a, b) => b.n - a.n);
  const most = Math.max(...here.map(x => x.n), 0.001);
  const share = max ? Math.round(at(ore, y0) / max * 100) : 0;
  const shape = list ? `M0 ${span}` + list.slice(0, span).map((v, i) => `H${(v / max * 100).toFixed(2)}V${span - i - 1}`).join('') + 'H0Z' : '';
  const gap = span > 200 ? 64 : 32, marks = Array.from({ length: Math.floor(span / gap) + 1 }, (_, i) => high - (high % gap) - i * gap).filter(m => m >= w.low);

  return (
    <ToolPage title="Ore Finder" intro="Pick an ore to see the best height to dig for it.">
      <Bench label="Ore finder" className="mb--pin or" left={<>
        <div className="mb-stage or-stage" data-nether={ore.nether || undefined} style={{ '--ore': ore.color } as CSSProperties}>
          <div className="or-say"><img src={blockPic(ore)} alt="" /><p>{d === false ? 'The heights didn’t load. Reload the page.' : <>{ore.name}<b>Dig at Y {best}</b></>}</p></div>
          <div ref={chart} className="or-chart" role="slider" tabIndex={0} style={{ '--zero': (high / span * 100) + '%' } as CSSProperties} aria-label="Your height" aria-orientation="vertical" aria-valuemin={w.low} aria-valuemax={w.high - 1} aria-valuenow={y0} aria-valuetext={`Y ${y0}, ${share} percent of the most there is`}
            onPointerDown={drag} onPointerMove={drag} onKeyDown={e => { const n = { ArrowUp: 1, ArrowDown: -1, PageUp: 16, PageDown: -16 }[e.key]; if (n) { e.preventDefault(); setY(Math.min(w.high - 1, Math.max(w.low, y0 + n))); } }}>
            {marks.map(m => <span key={m} className="or-mark" style={{ top: (high - m) / span * 100 + '%' }}>{Math.abs(top(y0) - (high - m) / span * 100) > 5 && <em>{m}</em>}</span>)}
            <svg viewBox={`0 0 100 ${span}`} preserveAspectRatio="none" aria-hidden="true"><path d={shape} /></svg>
            <span className="or-you" style={{ top: top(y0) + '%' }} data-high={top(y0) < 12 || undefined}><em><b>Y {y0}</b>{share === 100 ? 'the most there is' : share + '% of the most'}</em></span>
          </div>
        </div>
      </>}>
        <Group title="Overworld">
          <div className="mb-tiles or-tiles">{ORES.filter(o => !o.nether).map(o => <Tile key={o.id} o={o} on={o === ore} pick={pick} />)}</div>
        </Group>
        <Group title="Nether">
          <div className="mb-tiles or-tiles">{ORES.filter(o => o.nether).map(o => <Tile key={o.id} o={o} on={o === ore} pick={pick} />)}</div>
        </Group>
        <Group title={ore.name}>
          <p className="or-tip">{ore.tip}</p>
          <ul className="or-facts">
            <li><img src={itemPic(ore.pick + '_pickaxe')} alt="" /><span>{cap(ore.pick)} pickaxe or better</span></li>
            <li><img src={itemPic(ore.drop[0])} alt="" /><span>Drops {ore.drop[1]}</span></li>
            <li><img src={itemPic('experience_bottle')} alt="" /><span>{ore.xp}</span></li>
          </ul>
          {ore.in && <Switch label={ore.in[1]} on={local} set={v => { setLocal(v); const a = d && d[v ? ore.in![0] : ore.id]; if (a) { const m = Math.max(...a); setY(a.findIndex(x => x > m * 0.995) + w.low); } }} />}
        </Group>
        <Group title="What you find at your height" note={'Y ' + y0}>
          <Range label="Your height" value={y0} min={w.low} max={w.high - 1} set={setY} />
          <ol className="or-here">
            {here.map(({ o, n }) => <li key={o.id} data-none={n <= 0.004 || undefined} style={{ '--ore': o.color, '--n': Math.sqrt(n / most) } as CSSProperties}><img src={itemPic(o.drop[0])} alt="" /><span>{o.name}</span><i /><b>{odds(n)}</b></li>)}
          </ol>
          <p className="mb-hint">Blocks you dig through for one ore, on average.</p>
        </Group>
      </Bench>
      <Notes id="or-tips" title="Find more of it" list={[
        [itemPic('diamond_pickaxe'), 'Dig in lines', 'One long tunnel, then side tunnels with two blocks left between them. You see every block and dig only a third.'],
        [itemPic('water_bucket'), 'Bring a water bucket', 'Caves are full of lava at Y −54 and below. Water turns it into obsidian, and puts you out.'],
        [itemPic('enchanted_book'), 'Save the good ones for Fortune', 'Fortune III more than doubles what an ore drops. Leave diamonds where they are until you have it.'],
        [u('/minecrafticons/blocks/raw_iron_block.png'), 'Follow a giant vein', 'Copper with granite around it, or iron with tuff below Y 0, can lead to hundreds of ore in one place.'],
        [itemPic('red_bed'), 'Blow up beds for debris', 'A bed explodes in the Nether and clears the netherrack. Ancient debris survives it. Keep a block between you and the bed.'],
        [itemPic('blast_furnace'), 'Smelt twice as fast', 'A blast furnace takes half the time for ore and raw metal, with the same coal for each piece.'],
      ]} />
    </ToolPage>
  );
}
const Tile = ({ o, on, pick }: { o: Ore; on: boolean; pick: (o: Ore) => void }) => (
  <button type="button" className="mb-tile" aria-pressed={on} onClick={() => pick(o)}><img src={blockPic(o)} alt="" /><span>{o.name}</span></button>
);
