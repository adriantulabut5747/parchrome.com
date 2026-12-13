// /minecraft/tools/repair: every way to repair an item, compared. From the 26.3 game files:
//   durability   ToolMaterial (wood 59, stone 131, copper 190, iron 250, gold 32, diamond 1561, netherite 2031);
//                armor = the material's multiplier x the piece (helmet 11, chestplate 16, leggings 15, boots 13);
//                Items for the rest (elytra 432, mace 500, trident 250, ...)
//   grindstone or crafting grid   both items' durability + 5% of max, no levels, enchantments removed (curses stay)
//   anvil, two items              both + 12% of max, 2 levels + prior work, keeps enchantments
//   anvil, material               each unit restores max / 4, 1 level each + prior work
//   Mending                       2 durability per XP point
// The bar colour is the game's: the hue runs from green to red as durability falls.
import { useState } from 'react';
import { ToolPage } from '../Hero';
import { NumBox } from '../parts';
import { nice, pen, u } from '../core';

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
const pct = (v: number) => Math.max(0, Math.min(100, v)) + '%';
const Bar = ({ d, m, before }: { d: number; m: number; before?: number }) => (
  <div className="rep-bar"><i style={{ width: pct(d / m * 100), background: barColor(d, m) }} />{before != null ? <s style={{ width: pct(before / m * 100) }} /> : null}</div>
);

interface Method { key: string; name: string; img: string; after: number; cost: number; costTxt: string; detail: string; warn: string }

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

  const m = maxOf(s), d = s.cur, dmg = m - d, mat = materialOf(s), w = s.uses;
  const methods: Method[] = [];
  const g5 = Math.floor(m * 5 / 100), g12 = Math.floor(m * 12 / 100);
  methods.push({ key: 'grind', name: 'Grindstone or crafting grid', img: '/minecrafticons/blocks/grindstone_side.png', after: Math.min(m, d + s.other + g5), cost: 0, costTxt: 'Free',
    detail: 'Two ' + nameOf(s.item).toLowerCase() + 's + 5% bonus (' + g5 + ')', warn: s.enchanted ? 'Removes the enchantments (curses stay).' : '' });
  const ac = 2 + pen(w) + pen(0);
  methods.push({ key: 'anvil', name: 'Anvil, two items', img: '/minecrafticons/blocks/anvil_top.png', after: Math.min(m, d + s.other + g12), cost: ac, costTxt: ac + ' levels',
    detail: 'Two items + 12% bonus (' + g12 + ')', warn: 'Plus the cost of any enchantments on the second item.' });
  if (mat) {
    const per = Math.floor(m / 4);
    let units = 0, left = dmg;
    while (left > 0 && units < 64) { left -= Math.min(left, per); units++; }
    const mc = units + pen(w);
    methods.push({ key: 'mat', name: 'Anvil, ' + mat[1].toLowerCase(), img: '/minecrafticons/items/' + mat[0] + '.png', after: m, cost: mc, costTxt: units ? mc + ' levels' : 'Not needed',
      detail: units ? units + ' × ' + mat[1] + ' (each fixes up to ' + per + ')' : 'Already full', warn: mc >= 40 ? 'Too Expensive! in Survival.' : '' });
  }
  const xp = Math.ceil(dmg / 2);
  methods.push({ key: 'mend', name: 'Mending', img: '/minecrafticons/items/experience_bottle.png', after: m, cost: -1, costTxt: xp + ' XP points',
    detail: xp ? 'About ' + Math.ceil(xp / 7) + ' Bottles o’ Enchanting (3 to 11 XP each)' : 'Already full', warn: 'Needs the Mending enchantment on the item.' });
  const useful = methods.filter(x => x.after > d);
  let best = (useful.find(x => x.key === 'mat' && x.cost < 40) || useful.find(x => x.key === 'anvil' && x.cost < 40) || useful[0])?.key;
  if (!s.enchanted && useful.some(x => x.key === 'grind')) best = 'grind';

  const mats = s.item.kind === 'tool' ? Object.keys(TOOL) : s.item.kind === 'armor' ? Object.keys(ARM) : [];
  const title = s.item.kind ? nice(s.mat + ' ' + s.item.id) : nameOf(s.item);

  return (
    <ToolPage title="Tool" sub="Repair.">
      <div className="mch-ch mch-ch--surface" id="ch-tool" role="region" aria-label="Tool repair calculator">
        <div className="mch-frame">
          <section className="mch-sec" id="mc-tool" aria-labelledby="mc-tool-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-tool-t">Fix it the cheap{' '}<em>way.</em></h3>
                <p className="mch-sec-sub">Set how worn your item is. Every way to repair it is compared on the right, with what it costs.</p>
              </div>
            </header>
            <div className="mct-gen pt-gen">
              <div className="mct-build pt-build">
                <div className="pt-panel">
                  <h4 className="pt-h">Item</h4>
                  <div className="pt-browse" id="repItems">
                    {GROUPS.map(([name, items]) => (
                      <div key={name} className="pt-group"><h5 className="pt-group-h">{name}</h5><div className="pt-slots rep-grid">
                        {items.map(it => (
                          <button key={it.id} type="button" className="pt-slot rep-it" data-item={it.id} aria-pressed={s.item === it} title={nameOf(it)} onClick={() => pickItem(it)}>
                            <img src={u(iconOf(it, it.kind === 'armor' ? 'iron' : 'diamond'))} alt="" /><span>{nameOf(it)}</span>
                          </button>
                        ))}
                      </div></div>
                    ))}
                  </div>
                  <div id="repMatWrap" hidden={!mats.length}>
                    <span className="pt-lbl">Material</span>{' '}
                    <div className="pt-slots rep-mats" id="repMat" role="group" aria-label="Material">
                      {mats.map(k => (
                        <button key={k} type="button" className="pt-slot rep-mat" data-mat={k} aria-pressed={s.mat === k} onClick={() => pickMat(k)}>
                          <img src={u(iconOf(s.item, k))} alt="" /><span>{nice(k === 'golden' ? 'gold' : k === 'wooden' ? 'wood' : k)}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="pt-panel">
                  <h4 className="pt-h">Durability</h4>
                  <div className="cir-size">
                    <label className="pt-lbl" htmlFor="repCurN">Your item now</label>{' '}
                    <div className="cir-range">
                      <input type="range" id="repCur" min="1" max={m} value={s.cur} aria-label="Durability now" onChange={e => set(x => ({ ...x, cur: +e.target.value }))} />
                      <NumBox className="pt-input" id="repCurN" min="1" max={m} value={s.cur} aria-label="Durability now, number" onCommit={v => set(x => ({ ...x, cur: +v || 1 }))} />
                    </div>
                    <div className="pt-filter rep-quick" id="repQuick" role="group" aria-label="Quick set">
                      {['0.1', '0.25', '0.5', '0.75'].map(q => (
                        <button key={q} type="button" data-q={q} onClick={() => set(x => ({ ...x, cur: Math.max(1, Math.round(maxOf(x) * +q)) }))}>{+q * 100}%</button>
                      ))}
                    </div>
                  </div>
                  <div className="cir-size">
                    <label className="pt-lbl" htmlFor="repOtherN">A second one to combine with</label>{' '}
                    <div className="cir-range">
                      <input type="range" id="repOther" min="1" max={m} value={s.other} aria-label="Second item durability" onChange={e => set(x => ({ ...x, other: +e.target.value }))} />
                      <NumBox className="pt-input" id="repOtherN" min="1" max={m} value={s.other} aria-label="Second item durability, number" onCommit={v => set(x => ({ ...x, other: +v || 1 }))} />
                    </div>
                  </div>
                  <div className="cir-size">
                    <label className="pt-lbl" htmlFor="repUses">Times it has been on an anvil:{' '}<b id="repUsesV">{s.uses} (+{pen(s.uses)} levels)</b></label>{' '}
                    <input type="range" className="cir-layer" id="repUses" min="0" max="6" value={s.uses} onChange={e => set(x => ({ ...x, uses: +e.target.value }))} />
                  </div>{' '}
                  <label className="pt-toggle"><input type="checkbox" id="repEnch" checked={s.enchanted} onChange={e => set(x => ({ ...x, enchanted: e.target.checked }))} /><span />It has enchantments I want to keep</label>
                </div>
                <div className="pt-panel rep-tips">
                  <h4 className="pt-h">Tips</h4>
                  <ul>
                    <li><b>Mending first.</b>{' '}An item with Mending repairs itself from XP orbs, 2 durability per point. Hold it while you farm XP and you never need an anvil.</li>
                    <li><b>Use materials, not a second item.</b>{' '}On an anvil, one unit of the material fixes a quarter of the item for 1 level, cheaper than giving up a second item.</li>
                    <li><b>Watch the prior work.</b>{' '}Every anvil job doubles the next one's base cost (+1, +3, +7, +15, +31). After about six jobs the item hits Too Expensive.</li>
                    <li><b>Rename on a job you're already doing.</b>{' '}Renaming costs 1 level and doesn't add an anvil use if you do it in the same job.</li>
                    <li><b>Grindstones are free but wipe enchantments.</b>{' '}Fine for plain tools; never for gear with Mending or Protection.</li>
                    <li><b>Wood, stone and gold are cheap to remake.</b>{' '}Crafting a new one is often quicker than repairing it.</li>
                  </ul>
                </div>
              </div>
              <aside className="mct-out pt-out" aria-label="Repair options">
                <div className="rep-head" id="repHead">
                  <span className="pt-slot rep-icon"><img src={u(iconOf(s.item, s.mat))} alt="" />{d < m ? <span className="rep-mini"><i style={{ width: Math.round(d / m * 13) / 13 * 100 + '%', background: barColor(d, m) }} /></span> : null}</span>
                  <div><b>{title}</b><span>{d} / {m} ({Math.round(d / m * 100)}%)</span></div>
                  <Bar d={d} m={m} />
                </div>
                <ol className="rep-methods" id="repMethods">
                  {methods.map(x => (
                    <li key={x.key} className={'rep-method' + (x.key === best ? ' is-best' : '')}>
                      <div className="rep-m-head"><img src={u(x.img)} alt="" /><b>{x.name}</b>{x.key === best ? <em>Best here</em> : null}<strong>{x.costTxt}</strong></div>
                      <Bar d={x.after} m={m} before={d} />
                      <div className="rep-m-foot"><span>{x.after} / {m} <small>+{x.after - d}</small></span><small>{x.detail}</small></div>
                      {x.warn ? <p className="rep-warn">{x.warn}</p> : null}
                    </li>
                  ))}
                </ol>
                <p className="crd-hint rep-nomat" id="repNoMat" hidden={!!mat}>{mat ? '' : nameOf(s.item) + ' has no repair material: combine two of them, or use Mending.'}</p>
                <ul className="pt-notes">
                  <li>Durability values are Java Edition 26.3. The grey part of each bar is what the item had before.</li>
                  <li>A job of 40 levels or more shows Too Expensive! in Survival.</li>
                </ul>
              </aside>
            </div>
          </section>
        </div>
      </div>
    </ToolPage>
  );
}
