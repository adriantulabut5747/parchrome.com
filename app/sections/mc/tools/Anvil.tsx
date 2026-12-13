// /minecraft/tools/anvil: the cheapest order to put enchanted books on an item, found by trying
// every way to pair them up. Costs from the 26.3 game files (AnvilMenu + data/minecraft/enchantment):
// a job costs both sides' prior work penalty (2^uses - 1) plus, for every enchantment on the right,
// its level x its anvil cost (halved, at least 1, when the right side is a book). The result's
// uses = the larger side's + 1. 40 levels or more is "Too Expensive!" in Survival.
// The search: for every set of pieces, the cheapest way to build it for each uses count, from the
// cheapest ways to build its two halves (subset DP). The item always stays on the left.
import { useRef, useState, type ReactNode } from 'react';
import { ToolPage } from '../Hero';
import { u } from '../core';

// ---- the search ----
interface Piece { kind: 'item' | 'book'; ench: [string, number, number][]; w: number; name: string }
interface Leaf { leaf: number; w: number }
interface Job { L: Tree; R: Tree; step: number; w: number; no?: number }
type Tree = Leaf | Job;
const isLeaf = (t: Tree): t is Leaf => 'leaf' in t;

export const pen = (w: number) => 2 ** w - 1;
const bits = (m: number) => { let c = 0; for (; m; m >>= 1) c += m & 1; return c; };

/** XP points from level 0 to level L (the game's experience formula). */
export function points(L: number) {
  if (L <= 16) return L * L + 6 * L;
  if (L <= 31) return Math.round(2.5 * L * L - 40.5 * L + 360);
  return Math.round(4.5 * L * L - 162.5 * L + 2220);
}

interface Cell { total: number; leaf?: number; L?: number; R?: number; wl?: number; wr?: number; step?: number }
export function plan(pieces: Piece[], survival: boolean): { total: number; root: Tree; uses: number } | null {
  const n = pieces.length, full = (1 << n) - 1, itemBit = pieces.findIndex(p => p.kind === 'item');
  // what a set of pieces costs as the sacrifice: its enchantments' cost x level
  const val: number[] = [];
  for (let m = 1; m <= full; m++) {
    let v = 0;
    for (let i = 0; i < n; i++) if (m & (1 << i)) for (const e of pieces[i].ench) v += e[1] * Math.max(1, Math.floor(e[2] / (pieces[i].kind === 'book' ? 2 : 1)));
    val[m] = v;
  }
  const best: Record<number, Record<number, Cell>> = {};
  pieces.forEach((p, i) => { best[1 << i] = { [p.w]: { total: 0, leaf: i } }; });
  const masks = Array.from({ length: full }, (_, i) => i + 1).sort((a, b) => bits(a) - bits(b)); // halves first
  for (const S of masks) {
    if (bits(S) < 2) continue;
    const out: Record<number, Cell> = (best[S] = {});
    for (let L = (S - 1) & S; L > 0; L = (L - 1) & S) {
      const R = S ^ L;
      if (itemBit >= 0 && S & (1 << itemBit) && !(L & (1 << itemBit))) continue; // the item stays left
      if (itemBit >= 0 && R & (1 << itemBit)) continue;
      const BL = best[L], BR = best[R];
      if (!BL || !BR) continue;
      for (const wl in BL) for (const wr in BR) {
        const step = pen(+wl) + pen(+wr) + val[R];
        if (survival && step >= 40) continue;
        const w = Math.max(+wl, +wr) + 1, total = BL[wl].total + BR[wr].total + step;
        if (!out[w] || total < out[w].total) out[w] = { total, L, R, wl: +wl, wr: +wr, step };
      }
    }
  }
  const F = best[full];
  if (!F) return null;
  let bw: string | null = null;
  for (const w of Object.keys(F)) if (bw === null || F[w as unknown as number].total < F[bw as unknown as number].total || (F[+w].total === F[+bw].total && +w < +bw)) bw = w;
  if (bw === null) return null;
  const build = (S: number, w: number): Tree => {
    const c = best[S][w];
    return c.leaf != null ? { leaf: c.leaf, w } : { L: build(c.L!, c.wl!), R: build(c.R!, c.wr!), step: c.step!, w };
  };
  return { total: F[+bw].total, root: build(full, +bw), uses: +bw };
}

// ---- the game's tables ----
// [id, name, max level, items it goes on, anvil cost, set it can't share, version]
const ENCH_TABLE: [string, string, number, string, number, string, number][] = [["protection","Protection",4,"helmet chestplate leggings boots turtle_helmet",1,"armor",0],["fire_protection","Fire Protection",4,"helmet chestplate leggings boots turtle_helmet",2,"armor",0],["blast_protection","Blast Protection",4,"helmet chestplate leggings boots turtle_helmet",4,"armor",0],["projectile_protection","Projectile Protection",4,"helmet chestplate leggings boots turtle_helmet",2,"armor",0],["thorns","Thorns",3,"helmet chestplate leggings boots turtle_helmet",8,"",0],["respiration","Respiration",3,"helmet turtle_helmet",4,"",0],["aqua_affinity","Aqua Affinity",1,"helmet turtle_helmet",4,"",0],["swift_sneak","Swift Sneak",3,"leggings",8,"",0],["feather_falling","Feather Falling",4,"boots",2,"",0],["depth_strider","Depth Strider",3,"boots",4,"boots",0],["frost_walker","Frost Walker",2,"boots",4,"boots",0],["soul_speed","Soul Speed",3,"boots",8,"",0],["sharpness","Sharpness",5,"sword axe spear",1,"damage",0],["smite","Smite",5,"sword axe spear mace",2,"damage",0],["bane_of_arthropods","Bane of Arthropods",5,"sword axe spear mace",2,"damage",0],["knockback","Knockback",2,"sword spear",2,"",0],["fire_aspect","Fire Aspect",2,"sword spear mace",4,"",0],["looting","Looting",3,"sword spear",4,"",0],["sweeping_edge","Sweeping Edge",3,"sword",4,"",0],["lunge","Lunge",3,"spear",2,"",2],["efficiency","Efficiency",5,"pickaxe axe shovel hoe shears",1,"",0],["fortune","Fortune",3,"pickaxe axe shovel hoe",4,"mining",0],["silk_touch","Silk Touch",1,"pickaxe axe shovel hoe",8,"mining",0],["power","Power",5,"bow",1,"",0],["punch","Punch",2,"bow",4,"",0],["flame","Flame",1,"bow",4,"",0],["infinity","Infinity",1,"bow",8,"bow",0],["multishot","Multishot",1,"crossbow",4,"crossbow",0],["piercing","Piercing",4,"crossbow",1,"crossbow",0],["quick_charge","Quick Charge",3,"crossbow",2,"",0],["loyalty","Loyalty",3,"trident",2,"",0],["impaling","Impaling",5,"trident",4,"damage",0],["riptide","Riptide",3,"trident",4,"riptide",0],["channeling","Channeling",1,"trident",8,"",0],["density","Density",5,"mace",2,"damage",1],["breach","Breach",4,"mace",4,"damage",1],["wind_burst","Wind Burst",3,"mace",4,"",1],["luck_of_the_sea","Luck of the Sea",3,"fishing_rod",4,"",0],["lure","Lure",3,"fishing_rod",4,"",0],["unbreaking","Unbreaking",3,"sword spear axe pickaxe shovel hoe helmet chestplate leggings boots turtle_helmet elytra bow crossbow trident mace fishing_rod shears flint_and_steel carrot_on_a_stick",2,"",0],["mending","Mending",1,"sword spear axe pickaxe shovel hoe helmet chestplate leggings boots turtle_helmet elytra bow crossbow trident mace fishing_rod shears flint_and_steel carrot_on_a_stick",4,"",0],["binding_curse","Curse of Binding",1,"helmet chestplate leggings boots turtle_helmet elytra",8,"",0],["vanishing_curse","Curse of Vanishing",1,"sword spear axe pickaxe shovel hoe helmet chestplate leggings boots turtle_helmet elytra bow crossbow trident mace fishing_rod shears flint_and_steel carrot_on_a_stick",8,"",0]];
// [id, name, comes in diamond]
const TYPE_TABLE: [string, string, boolean][] = [["sword","Sword",true],["spear","Spear",true],["axe","Axe",true],["pickaxe","Pickaxe",true],["shovel","Shovel",true],["hoe","Hoe",true],["helmet","Helmet",true],["chestplate","Chestplate",true],["leggings","Leggings",true],["boots","Boots",true],["turtle_helmet","Turtle Shell",false],["elytra","Elytra",false],["bow","Bow",false],["crossbow","Crossbow",false],["trident","Trident",false],["mace","Mace",false],["fishing_rod","Fishing Rod",false],["shears","Shears",false],["flint_and_steel","Flint and Steel",false],["carrot_on_a_stick","Carrot on a Stick",false],["book","Books only",false]];

interface Ench { id: string; name: string; max: number; on: string[]; cost: number; grp: string }
const ENCH: Ench[] = ENCH_TABLE.map(e => ({ id: e[0], name: e[1], max: e[2], on: e[3].split(' '), cost: e[4], grp: e[5] }));
const BY_ID = new Map(ENCH.map(e => [e.id, e]));
const TYPES = TYPE_TABLE.map(t => ({ id: t[0], name: t[1], mats: t[2] }));
const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V'];
const lvl = (n: number) => ROMAN[n] || String(n);
const BOOK = '/minecrafticons/items/enchanted_book.png';
const icon = (t: string) => (t === 'book' ? BOOK : '/minecrafticons/items/' + (TYPES.find(x => x.id === t)?.mats ? 'diamond_' + t : t) + '.png');

type Picked = [string, number][]; // in the order they were picked
interface S { type: string; picked: Picked; uses: number; survival: boolean; rename: boolean }
const START: S = { type: 'sword', picked: [['sharpness', 5], ['unbreaking', 3], ['mending', 1], ['looting', 3], ['fire_aspect', 2]], uses: 0, survival: true, rename: false };

const fits = (type: string, e: Ench) => type === 'book' || e.on.includes(type);
const clashes = (picked: Picked, e: Ench) => (e.grp ? picked.map(([id]) => BY_ID.get(id)!).find(x => x.id !== e.id && x.grp === e.grp) || null : null);

export function Anvil() {
  const [s, setS] = useState(START);
  const [full, setFull] = useState(false); // "10 max" in the count until the books are drawn again
  const lastNotes = useRef<string[]>([]);
  const set = (p: Partial<S>) => { setFull(false); setS(x => ({ ...x, ...p })); };
  const picked = new Map(s.picked);

  const pickType = (type: string) => set({ type, picked: s.picked.filter(([id]) => fits(type, BY_ID.get(id)!)) });
  const toggle = (e: Ench) => {
    if (picked.has(e.id)) set({ picked: s.picked.filter(([id]) => id !== e.id) });
    else if (s.picked.length >= 10) setFull(true); // the search grows 3x per book
    else set({ picked: [...s.picked, [e.id, e.max]] });
  };
  const level = (id: string, n: number) => set({ picked: s.picked.map(p => (p[0] === id ? [id, n] : p)) });
  const pickAll = () => {
    const next = [...s.picked];
    for (const e of ENCH.filter(x => fits(s.type, x))) if (!next.some(p => p[0] === e.id) && !clashes(next, e) && !/curse/.test(e.id) && next.length < 10) next.push([e.id, e.max]);
    set({ picked: next });
  };

  // ---- the plan ----
  const P: Piece[] = [];
  if (s.type !== 'book') P.push({ kind: 'item', ench: [], w: s.uses, name: TYPES.find(t => t.id === s.type)!.name });
  for (const [id, n] of s.picked) { const e = BY_ID.get(id)!; P.push({ kind: 'book', ench: [[id, n, e.cost]], w: 0, name: e.name + ' ' + lvl(n) }); }
  const res = P.length > 1 ? plan(P, s.survival) : null;

  let tree: ReactNode, steps: ReactNode = null, totals: ReactNode = null, notes: string[] = [];
  if (P.length < 2) tree = <p className="anv-empty">Pick at least {s.type === 'book' ? 'two books' : 'one book'} on the left.</p>;
  else if (!res) {
    tree = <p className="anv-empty is-bad">Every order has a step of 40 levels or more, so Survival says Too Expensive! Use fewer books, lower prior work, or switch Survival off for Creative.</p>;
    notes = lastNotes.current; // the notes stay as they were
  } else {
    // number the jobs in the order you do them (children first)
    const jobs: Job[] = [];
    let maxStep = 0;
    const walk = (t: Tree) => { if (isLeaf(t)) return; walk(t.L); walk(t.R); t.no = jobs.length + 1; maxStep = Math.max(maxStep, t.step); jobs.push(t); };
    walk(res.root);
    const root = res.root as Job;
    if (s.rename) { root.step += 1; maxStep = Math.max(maxStep, root.step); }
    const label = (t: Tree): string => (isLeaf(t) ? P[t.leaf].name : label(t.L) + ' + ' + label(t.R));
    const node = (t: Tree, k?: string): ReactNode => {
      if (isLeaf(t)) {
        const p = P[t.leaf];
        return <div key={k} className={'anv-leaf' + (p.kind === 'item' ? ' is-item' : '')}><img src={u(p.kind === 'item' ? icon(s.type) : BOOK)} alt="" /><span>{p.name}</span></div>;
      }
      return (
        <div key={k} className="anv-node">
          <div className="anv-kids">{node(t.L, 'l')}{node(t.R, 'r')}</div>
          <div className={'anv-step' + (t.step >= 40 ? ' is-bad' : '')}><img src={u('/minecrafticons/blocks/anvil_top.png')} alt="" /><span><b>Step {t.no}</b><small>{t.step + (t.step === 1 ? ' level' : ' levels')}</small></span></div>
        </div>
      );
    };
    tree = node(root);
    steps = jobs.map(j => (
      <li key={j.no}><b>{j.no}</b><span>Put <em>{label(j.L)}</em> on the left and <em>{label(j.R)}</em> on the right{j === root && s.rename ? ', and type the new name' : ''}.</span><strong>{j.step}</strong></li>
    ));
    const total = res.total + (s.rename ? 1 : 0);
    totals = <>
      <div><dt>Total</dt><dd>{total}</dd><span>levels</span></div>
      <div><dt>Hardest step</dt><dd>{maxStep}</dd><span>levels at once</span></div>
      <div><dt>XP to save up</dt><dd>{points(total).toLocaleString('en-US')}</dd><span>points from level 0</span></div>
      <div><dt>Anvil uses after</dt><dd>{res.uses}</dd><span>next job +{pen(res.uses)}</span></div>
    </>;
    if (s.uses) notes.push(`Your item already has ${s.uses} anvil use${s.uses > 1 ? 's' : ''}, so every job on it starts at +${pen(s.uses)} levels.`);
    if (maxStep >= 30 && s.survival) notes.push('The hardest step is close to the 40 level limit. One more book on this item later may be Too Expensive.');
    notes.push('Books are counted as fresh books with one enchantment each. A book that has been on an anvil before costs more.');
  }
  lastNotes.current = notes;

  return (
    <ToolPage title="Anvil" sub="Optimizer.">
      <div className="mch-ch mch-ch--surface" id="ch-tool" role="region" aria-label="Anvil optimizer">
        <div className="mch-frame">
          <section className="mch-sec" id="mc-tool" aria-labelledby="mc-tool-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-tool-t">Spend fewer{' '}<em>levels.</em></h3>
                <p className="mch-sec-sub">Pick the item and the books you have. The calculator tries every order and shows the cheapest one.</p>
              </div>
            </header>
            <div className="mct-gen pt-gen">
              <div className="mct-build pt-build">
                <div className="pt-panel">
                  <h4 className="pt-h">Item</h4>
                  <div className="pt-slots anv-types" id="anvType" role="group" aria-label="Item">
                    {TYPES.map(t => (
                      <button key={t.id} type="button" className="pt-slot pt-slot--item anv-type" data-type={t.id} aria-pressed={t.id === s.type} onClick={() => pickType(t.id)}><img src={u(icon(t.id))} alt="" /><span>{t.name}</span></button>
                    ))}
                  </div>
                  <div className="cir-size" id="anvUsesWrap" hidden={s.type === 'book'}>
                    <label className="pt-lbl" htmlFor="anvUses">Times it has been on an anvil:{' '}<b id="anvUsesV">{s.uses} (+{pen(s.uses)} levels)</b></label>{' '}
                    <input type="range" className="cir-layer" id="anvUses" min="0" max="6" value={s.uses} onChange={e => set({ uses: Math.max(0, Math.min(6, parseInt(e.target.value, 10) || 0)) })} />
                  </div>
                </div>
                <div className="pt-panel">
                  <div className="pt-head">
                    <h4 className="pt-h">Books{' '}<span className="pt-count-badge" id="anvCount">{full ? '10 max' : s.picked.length || ''}</span></h4>
                    <div className="bcn-own-acts">
                      <button type="button" className="pt-link" id="anvMax" onClick={pickAll}>Pick every one</button>
                      <button type="button" className="pt-link" id="anvClear" onClick={() => set({ picked: [] })}>Clear</button>
                    </div>
                  </div>
                  <ul className="anv-books" id="anvBooks">
                    {ENCH.filter(e => fits(s.type, e)).map(e => {
                      const on = picked.get(e.id), cl = !on && clashes(s.picked, e);
                      return (
                        <li key={e.id} className={'anv-book' + (on ? ' is-on' : '') + (cl ? ' is-blocked' : '')}>
                          <button type="button" className="anv-pick" data-ench={e.id} aria-pressed={!!on} disabled={!!cl} title={cl ? "Can't go with " + cl.name : undefined} onClick={() => toggle(e)}>
                            <img src={u(BOOK)} alt="" /><span><b>{e.name}</b><small>{cl ? 'Not with ' + cl.name : `Max ${lvl(e.max)} · cost ${Math.max(1, Math.floor(e.cost / 2))} per level as a book`}</small></span>
                          </button>
                          {on ? (
                            <div className="anv-lv" role="group" aria-label={e.name + ' level'}>
                              {Array.from({ length: e.max }, (_, i) => <button key={i} type="button" data-lv={e.id} data-n={i + 1} aria-pressed={on === i + 1} onClick={() => level(e.id, i + 1)}>{lvl(i + 1)}</button>)}
                            </div>
                          ) : null}
                        </li>
                      );
                    })}
                  </ul>
                </div>
                <div className="pt-panel">
                  <h4 className="pt-h">Options</h4>{' '}
                  <label className="pt-toggle"><input type="checkbox" id="anvSurv" checked={s.survival} onChange={e => set({ survival: e.target.checked })} /><span />Survival: no step of 40 levels or more</label>{' '}
                  <label className="pt-toggle"><input type="checkbox" id="anvRename" checked={s.rename} onChange={e => set({ rename: e.target.checked })} /><span />Rename it on the last step (+1 level)</label>
                </div>
              </div>
              <aside className="mct-out pt-out" aria-label="Plan">
                <div className="anv-board">
                  <dl className="cir-stats anv-totals" id="anvTotals">{totals}</dl>
                  <div className="anv-tree-wrap"><div className="anv-tree" id="anvTree">{tree}</div></div>
                </div>
                <ol className="anv-steps" id="anvSteps">{steps}</ol>
                <ul className="pt-notes" id="anvNotes">{notes.map((x, i) => <li key={i}>{x}</li>)}</ul>
              </aside>
            </div>
          </section>
        </div>
      </div>
    </ToolPage>
  );
}
