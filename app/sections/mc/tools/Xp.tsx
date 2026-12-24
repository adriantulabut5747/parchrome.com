// /minecraft/tools/xp: the points between two levels, and what gives them. Each source is what one gives on average in 26.4.
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { Bench, Group, Range } from '../Bench';
import { itemPic, u } from '../core';
import * as F from '../font';
import { ToolPage } from '../Hero';
import { NumBox } from '../parts';
import { sized } from './ColorCodes';
import { levelOf, total } from './levels';
import back from './hud/experience_bar_background.png';
import full from './hud/experience_bar_progress.png';
import './makers.css';
import './xp.css';

const egg = (m: string) => u(`/minecrafticons/eggs/${m}.png`);
interface Source { name: string; pic: string; xp: number; each: string }
const WAYS: { title: string; list: Source[] }[] = [
  { title: 'Fighting', list: [
    { name: 'Zombies, skeletons or creepers', pic: egg('zombie'), xp: 5, each: '5 each' },
    { name: 'Blazes or guardians', pic: egg('blaze'), xp: 10, each: '10 each' },
    { name: 'Piglin brutes or ravagers', pic: egg('ravager'), xp: 20, each: '20 each' },
    { name: 'Withers', pic: egg('wither'), xp: 50, each: '50 each' },
    { name: 'Ender Dragon, brought back', pic: egg('ender_dragon'), xp: 500, each: '500 each, 12,000 for the very first' },
  ] },
  { title: 'Mining', list: [
    { name: 'Nether quartz ore', pic: itemPic('quartz'), xp: 3.5, each: '2 to 5 each' },
    { name: 'Redstone ore', pic: itemPic('redstone'), xp: 3, each: '1 to 5 each' },
    { name: 'Lapis ore', pic: itemPic('lapis_lazuli'), xp: 3.5, each: '2 to 5 each' },
    { name: 'Diamond or emerald ore', pic: itemPic('diamond'), xp: 5, each: '3 to 7 each' },
    { name: 'Sculk', pic: itemPic('sculk'), xp: 1, each: '1 each' },
    { name: 'Spawners', pic: itemPic('spawner'), xp: 29, each: '15 to 43 each' },
  ] },
  { title: 'Quiet ways', list: [
    { name: 'Bottles o’ Enchanting', pic: itemPic('experience_bottle'), xp: 7, each: '3 to 11 each' },
    { name: 'Animals bred', pic: itemPic('wheat'), xp: 4, each: '1 to 7 each' },
    { name: 'Fish caught', pic: itemPic('fishing_rod'), xp: 3.5, each: '1 to 6 each' },
    { name: 'Villager trades', pic: itemPic('emerald'), xp: 4.5, each: '3 to 6 each' },
    { name: 'Gold or cactus smelted', pic: itemPic('gold_ingot'), xp: 1, each: '1 each' },
    { name: 'Iron or copper smelted', pic: itemPic('iron_ingot'), xp: 0.7, each: '0.7 each' },
  ] },
];
const PLANS = [[0, 30, 'First level 30', 'The best an enchanting table can do'], [27, 30, 'Back to 30', 'After a top enchantment took 3 levels'], [0, 39, 'The dearest anvil job', 'An anvil stops at 39 levels'], [30, 50, 'Level 50', 'Just to show off']] as const;
const MAX = 200;
const n = (x: number) => Math.round(x).toLocaleString('en-US');

export function Xp() {
  const [from, setFrom] = useState(0);
  const [to, setTo] = useState(30);
  const need = total(to) - total(from);
  const low = (v: number) => { setFrom(v); if (v >= to) setTo(Math.min(MAX, v + 1)); };
  const high = (v: number) => { setTo(v); if (v <= from) setFrom(Math.max(0, v - 1)); };
  return (
    <ToolPage title="XP Calculator" intro="See how much experience a level takes, and the quickest way to get it.">
      <Bench label="XP calculator" className="mb--pin xp" left={
        <div className="mb-stage xp-stage" style={{ '--wall': `url(${u('/minecrafticons/blocks/bookshelf.png')})` } as CSSProperties}>
          <div className="xp-say"><p>From level {from} to level {to}</p><strong>{n(need)}<span>XP</span></strong><p>{n(Math.ceil(need / 7))} bottles o’ enchanting, or {n(Math.ceil(need / 5))} zombies</p></div>
          <Bar level={to} have={total(from) / total(to)} />
        </div>
      } foot={
        <div className="xp-ways">
          {WAYS.map(w => (
            <div key={w.title}>
              <h2>{w.title}</h2>
              <ul>{w.list.map(s => <li key={s.name}><img src={s.pic} alt="" loading="lazy" /><span>{s.name}<small>{s.each}</small></span><b>{n(Math.ceil(need / s.xp))}</b></li>)}</ul>
            </div>
          ))}
        </div>
      }>
        <Group title="Levels">
          <Range label="Your level" value={from} max={MAX - 1} set={low} />
          <Range label="Level you want" value={to} min={1} max={MAX} set={high} />
        </Group>
        <Group title="Common goals">
          <ul className="mb-picks">
            {PLANS.map(([a, b, name, why]) => <li key={name}><button type="button" className="mb-pick" aria-pressed={from === a && to === b} onClick={() => { setFrom(a); setTo(b); }}><span>{name}<small>{why}</small></span><b>{n(total(b) - total(a))} XP</b></button></li>)}
          </ul>
        </Group>
        <Group title="Points to levels">
          <div className="mb-switch"><span>Total points at level {to}<small>All of them, from level 0</small></span><b className="xp-total">{n(total(to))}</b></div>
          <Points />
        </Group>
      </Bench>
    </ToolPage>
  );
}

/** Points in, the level they make out. */
function Points() {
  const [p, setP] = useState(1000);
  const { level, over } = levelOf(p);
  return <div className="mb-switch"><span>Points you have<small>Enough for level {level}{over ? `, and ${n(over)} over` : ''}</small></span><NumBox className="mb-num xp-points" min={0} max={9999999} value={p} aria-label="Points you have" onCommit={v => setP(Math.min(9999999, Math.max(0, Math.round(+v) || 0)))} /></div>;
}

/** The game's own bar with the level to reach over it, as full as what you already have. */
function Bar({ level, have }: { level: number; have: number }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const [pics, setPics] = useState<HTMLImageElement[] | null>(null);
  const [font, setFont] = useState(false);
  useEffect(() => {
    let on = true;
    F.load(() => on && setFont(true));
    Promise.all([back, full].map(src => new Promise<HTMLImageElement>((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; }))).then(p => on && setPics(p), () => {});
    return () => { on = false; };
  }, []);
  useEffect(() => {
    const c = cv.current;
    if (!c || !pics || !font) return;
    const draw = () => {
      const k = Math.max(1, Math.min(4, Math.floor((c.parentElement!.clientWidth - 24) / 182)));
      const x = sized(c, 182 * k, 17 * k);
      x.scale(k, k);
      x.imageSmoothingEnabled = false;
      x.drawImage(pics[0], 0, 12);
      const f = Math.round(182 * have);
      if (f) x.drawImage(pics[1], 0, 0, f, 5, 0, 12, f, 5);
      const run = (color: string) => [{ text: String(level), color }], w = F.width(run('')), left = Math.round((182 - w) / 2);
      for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) F.draw(x, run('000000'), left + a, 3 + b, { shadow: false });
      F.draw(x, run('80ff20'), left, 3, { shadow: false });
    };
    draw();
    const o = new ResizeObserver(draw);
    o.observe(c.parentElement!);
    return () => o.disconnect();
  }, [level, have, pics, font]);
  return <canvas ref={cv} aria-hidden="true" />;
}
