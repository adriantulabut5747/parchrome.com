// /minecraft/tools/repair: every way to repair an item, the best one first. From the 26.3 game files:
//   durability   ToolMaterial (wood 59, stone 131, copper 190, iron 250, gold 32, diamond 1561, netherite 2031);
//                armor = the material's multiplier x the piece (helmet 11, chestplate 16, leggings 15, boots 13);
//                Items for the rest (elytra 432, mace 500, trident 250, ...)
//   grindstone or crafting grid   both items' durability + 5% of max, no levels, enchantments removed (curses stay)
//   anvil, two items              both + 12% of max, 2 levels + prior work, keeps enchantments
//   anvil, material               each unit restores max / 4, 1 level each + prior work
//   Mending                       2 durability per XP point
// The bar colour is the game's: the hue runs from green to red as durability falls.
import { useState } from 'react';
import { Bench, Group, Range, Stepper, Switch } from '../Bench';
import { itemPic, nice, pen, u } from '../core';
import { ToolPage } from '../Hero';
import './makers.css';
import './repair.css';

const TOOL: Record<string, [number, string, string]> = { wooden: [59, 'oak_planks', 'Planks'], stone: [131, 'cobblestone', 'Cobblestone'], copper: [190, 'copper_ingot', 'Copper Ingot'], iron: [250, 'iron_ingot', 'Iron Ingot'], golden: [32, 'gold_ingot', 'Gold Ingot'], diamond: [1561, 'diamond', 'Diamond'], netherite: [2031, 'netherite_ingot', 'Netherite Ingot'] };
const ARM: Record<string, [number, string, string]> = { leather: [5, 'leather', 'Leather'], copper: [11, 'copper_ingot', 'Copper Ingot'], chainmail: [15, 'iron_ingot', 'Iron Ingot'], iron: [15, 'iron_ingot', 'Iron Ingot'], golden: [7, 'gold_ingot', 'Gold Ingot'], diamond: [33, 'diamond', 'Diamond'], netherite: [37, 'netherite_ingot', 'Netherite Ingot'] };
const SLOT: Record<string, number> = { helmet: 11, chestplate: 16, leggings: 15, boots: 13 };
interface Item { id: string; kind?: 'tool' | 'armor'; name?: string; max?: number; mat?: [string, string] }
const GROUPS: [string, Item[]][] = [
  ['Tools', ['sword', 'pickaxe', 'axe', 'shovel', 'hoe'].map(id => ({ id, kind: 'tool' as const }))],
  ['Armor', ['helmet', 'chestplate', 'leggings', 'boots'].map(id => ({ id, kind: 'armor' as const }))],
  ['Other', [
    { id: 'elytra', max: 432, mat: ['phantom_membrane', 'Phantom Membrane'] }, { id: 'mace', max: 500, mat: ['breeze_rod', 'Breeze Rod'] },
    { id: 'trident', max: 250 }, { id: 'shield', max: 336, mat: ['oak_planks', 'Planks'] }, { id: 'bow', max: 384 }, { id: 'crossbow_standby', name: 'crossbow', max: 465 },
    { id: 'turtle_helmet', max: 275, mat: ['turtle_scute', 'Turtle Scute'] }, { id: 'wolf_armor', max: 64, mat: ['armadillo_scute', 'Armadillo Scute'] },
    { id: 'fishing_rod', max: 64 }, { id: 'shears', max: 238 }, { id: 'flint_and_steel', max: 64 }, { id: 'brush', max: 64 },
    { id: 'carrot_on_a_stick', max: 25 }, { id: 'warped_fungus_on_a_stick', max: 100 }]],
];
const ITEMS = GROUPS.flatMap(g => g[1]);

interface S { item: Item; mat: string; cur: number; other: number; uses: number; enchanted: boolean }
const maxOf = (s: { item: Item; mat: string }) => (s.item.kind === 'tool' ? TOOL[s.mat][0] : s.item.kind === 'armor' ? ARM[s.mat][0] * SLOT[s.item.id] : s.item.max!);
const materialOf = (s: S): [string, string] | null => (s.item.kind === 'tool' ? [TOOL[s.mat][1], TOOL[s.mat][2]] : s.item.kind === 'armor' ? [ARM[s.mat][1], ARM[s.mat][2]] : s.item.mat || null);
const iconOf = (it: Item, mat: string) => '/minecrafticons/items/' + (it.kind ? mat + '_' : '') + it.id + '.png';
const nameOf = (it: Item) => nice(it.name || it.id);
/** Both durabilities kept between 1 and the item's most. */
const fix = (s: S): S => { const m = maxOf(s); return { ...s, cur: Math.min(m, Math.max(1, s.cur)), other: Math.min(m, Math.max(1, s.other)) }; };

/** The item bar's colour: green at full, red near breaking (Item.getBarColor). */
function barColor(d: number, m: number) {
  const h = Math.max(0, d / m) / 3, f = h * 6, i = Math.floor(f) % 6, q = f - Math.floor(f);
  const rgb = [[1, q, 0], [1 - q, 1, 0], [0, 1, q], [0, 1 - q, 1], [q, 0, 1], [1, 0, 1 - q]][i];
  return 'rgb(' + rgb.map(v => Math.round(v * 255)).join(',') + ')';
}
const cap = (t: string) => t[0].toUpperCase() + t.slice(1);
const num = (n: number) => n.toLocaleString('en-US');
const levels = (n: number) => n + (n === 1 ? ' level' : ' levels');
const TOO_MUCH = 40; // Survival's "Too Expensive!"
interface Way { key: string; name: string; img: string; after: number; cost: string; levels: number; note: string }

/** Every way that leaves the item better off, best first. */
function ways(s: S): Way[] {
  const m = maxOf(s), d = s.cur, dmg = m - d, mat = materialOf(s), what = nameOf(s.item).toLowerCase(), other = (/s$/.test(what) ? 'another pair of ' : 'another ') + what;
  const list: Way[] = [];
  if (mat) {
    const per = Math.floor(m / 4), units = Math.ceil(dmg / per), cost = units + pen(s.uses);
    list.push({ key: 'mat', name: units + ' ' + mat[1].toLowerCase() + (units > 1 && !/planks|cobblestone|leather/i.test(mat[1]) ? 's' : '') + ' on an anvil', img: itemPic(mat[0]), after: m, cost: levels(cost), levels: cost, note: '' });
  }
  const two = 2 + pen(s.uses);
  list.push({ key: 'anvil', name: cap(other) + ' on an anvil', img: itemPic('anvil'), after: Math.min(m, d + s.other + Math.floor(m * 12 / 100)), cost: levels(two), levels: two, note: 'Enchantments on the second one cost extra' });
  list.push({ key: 'grind', name: cap(other) + ' on a grindstone', img: itemPic('grindstone'), after: Math.min(m, d + s.other + Math.floor(m * 5 / 100)), cost: 'Free', levels: 0, note: s.enchanted ? 'Removes the enchantments' : 'A crafting table works too' });
  const xp = Math.ceil(dmg / 2);
  list.push({ key: 'mend', name: 'XP, if it has Mending', img: itemPic('experience_bottle'), after: m, cost: num(xp) + ' XP', levels: 0, note: 'About ' + (Math.ceil(xp / 7) === 1 ? '1 bottle' : Math.ceil(xp / 7) + ' bottles') + ' o’ enchanting' });
  const best = (!s.enchanted ? 'grind' : list.find(x => /mat|anvil/.test(x.key) && x.levels < TOO_MUCH)?.key ?? 'grind');
  return dmg ? list.sort((a, b) => +(b.key === best) - +(a.key === best)) : [];
}

export function Repair() {
  const [s, setS] = useState<S>({ item: GROUPS[0][1][1], mat: 'diamond', cur: 900, other: 900, uses: 0, enchanted: true });
  const set = (f: (s: S) => S) => setS(x => fix(f(x)));
  const pickItem = (item: Item) => set(x => {
    let mat = x.mat;
    if (item.kind === 'armor' && !ARM[mat]) mat = 'iron';
    if (item.kind === 'tool' && !TOOL[mat]) mat = 'diamond';
    const m = maxOf({ item, mat });
    return { ...x, item, mat, cur: Math.round(m * 0.58), other: Math.round(m * 0.5) };
  });
  const pickMat = (mat: string) => set(x => {
    const k = x.cur / maxOf(x), m = maxOf({ item: x.item, mat });
    return { ...x, mat, cur: Math.round(m * k), other: Math.round(m * 0.5) };
  });

  const m = maxOf(s), list = ways(s), best = list[0], what = nameOf(s.item).toLowerCase();
  const mats = s.item.kind === 'tool' ? Object.keys(TOOL) : s.item.kind === 'armor' ? Object.keys(ARM) : [];
  const title = s.item.kind ? nice(s.mat + ' ' + s.item.id) : nameOf(s.item);

  return (
    <ToolPage title="Repair Calculator" intro="Set how worn your item is and see the cheapest repair.">
      <Bench label="Tool repair calculator" className="mb--pin rp" left={<>
        <div className="mb-stage rp-stage" style={{ '--wall': `url(${u('/minecrafticons/blocks/polished_deepslate.png')})` } as React.CSSProperties}>
          <div className="rp-item">
            <img src={u(iconOf(s.item, s.mat))} alt="" />
            <b>{title}</b>
            <span className="rp-bar"><i style={{ width: s.cur / m * 100 + '%', background: barColor(s.cur, m) }} /></span>
            <p>{num(s.cur)} of {num(m)} durability</p>
            {best && <p className="rp-best">{best.name}<em>{best.cost}</em></p>}
          </div>
        </div>
        <div className="rp-ways">
          <h2>{best ? 'Ways to repair it' : 'Nothing to repair'}</h2>
          {!best && <p className="mb-hint">It is at full durability.</p>}
          <ol>
            {list.map((x, i) => (
              <li key={x.key} data-best={i === 0 || undefined}>
                <span className="mb-slot"><img src={x.img} alt="" /></span>
                <div><b>{x.name}</b><small>{[i === 0 && 'Best for this item', x.after < m && `Only up to ${num(x.after)}`, x.note].filter(Boolean).join('. ')}</small></div>
                <strong>{x.cost}{x.levels >= TOO_MUCH && <small>Too expensive in Survival</small>}</strong>
              </li>
            ))}
          </ol>
        </div>
      </>}>
        <Group title="Item" note={nameOf(s.item)}>
          <div className="mk-chest rp-items">
            {ITEMS.map(it => <button key={it.id} type="button" className="mk-cell" data-item={it.id} aria-pressed={s.item === it} aria-label={nameOf(it)} title={nameOf(it)} onClick={() => pickItem(it)}><img src={u(iconOf(it, it.kind === 'armor' ? 'iron' : 'diamond'))} alt="" /></button>)}
            <span className="mk-cell" />
          </div>
        </Group>
        {mats.length > 0 && <Group title="Material" note={nice(s.mat === 'golden' ? 'gold' : s.mat === 'wooden' ? 'wood' : s.mat)}>
          <div className="mk-chest mk-chest--row">
            {mats.map(k => <button key={k} type="button" className="mk-cell" data-mat={k} aria-pressed={s.mat === k} aria-label={nice(k)} title={nice(k)} onClick={() => pickMat(k)}><img src={u(iconOf(s.item, k))} alt="" /></button>)}
          </div>
        </Group>}
        <Group title="Durability left">
          <Range label={'Your ' + what} value={s.cur} min={1} max={m} set={cur => set(x => ({ ...x, cur }))} />
          <Range label={'Another ' + (/s$/.test(what) ? 'pair' : 'one') + ' to combine with it'} value={s.other} min={1} max={m} set={other => set(x => ({ ...x, other }))} />
        </Group>
        <Group title="Its past">
          <div className="mb-switch"><span>Past anvil uses<small>{s.uses ? `Adds ${levels(pen(s.uses))} to each anvil job` : 'Each one makes the next cost more'}</small></span><Stepper label="Past anvil uses" value={s.uses} max={6} set={uses => set(x => ({ ...x, uses }))} /></div>
          <Switch label="It has enchantments to keep" on={s.enchanted} set={enchanted => set(x => ({ ...x, enchanted }))} />
        </Group>
      </Bench>
      <section className="mb-more" aria-labelledby="rp-all">
        <h2 className="ct-title" id="rp-all">How long everything lasts</h2>
        <p>Blocks broken, hits or uses until it breaks. Unbreaking III makes a tool last about four times as long.</p>
        <div className="mb-lists">
          <section className="mb-list"><h3><img src={itemPic('diamond_pickaxe')} alt="" />Any tool or sword</h3>
            <ul className="rp-bars">{Object.entries(TOOL).sort((a, b) => b[1][0] - a[1][0]).map(([k, [n, mat]]) => <li key={k} style={{ '--n': n / TOOL.netherite[0] } as React.CSSProperties}><img src={itemPic(mat)} alt="" /><b>{nice(k === 'golden' ? 'gold' : k === 'wooden' ? 'wood' : k)}</b><i /><span>{num(n)}</span></li>)}</ul>
          </section>
          <section className="mb-list"><h3><img src={itemPic('diamond_chestplate')} alt="" />Armor</h3>
            <table className="rp-table"><thead><tr><td />{Object.keys(SLOT).map(k => <th key={k} scope="col"><img src={itemPic('iron_' + k)} alt={nice(k)} title={nice(k)} /></th>)}</tr></thead>
              <tbody>{Object.entries(ARM).sort((a, b) => b[1][0] - a[1][0]).map(([k, [n]]) => <tr key={k}><th scope="row">{nice(k === 'golden' ? 'gold' : k)}</th>{Object.values(SLOT).map(x => <td key={x}>{num(n * x)}</td>)}</tr>)}</tbody></table>
          </section>
          <section className="mb-list"><h3><img src={itemPic('elytra')} alt="" />Everything else</h3>
            <ul className="rp-other">{GROUPS[2][1].slice().sort((a, b) => b.max! - a.max!).map(it => <li key={it.id}><img src={itemPic(it.id)} alt="" /><b>{nameOf(it)}</b><span>{num(it.max!)}</span></li>)}</ul>
          </section>
        </div>
      </section>
    </ToolPage>
  );
}
