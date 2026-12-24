// /minecraft/tools/anvil: the cheapest order to put enchanted books on an item, found by trying
// every way to pair them up. Costs from the 26.3 game files (AnvilMenu + data/minecraft/enchantment):
// a job costs both sides' prior work penalty (2^uses - 1) plus, for every enchantment on the right,
// its level x its anvil cost (halved, at least 1, when the right side is a book). The result's
// uses = the larger side's + 1. 40 levels or more is "Too Expensive!" in Survival.
// The search: for every set of pieces, the cheapest way to build it for each uses count, from the
// cheapest ways to build its two halves (subset DP). The item always stays on the left.
// The page: pick the item, tap the level of each book you have, and read the steps as the anvil's own
// two slots and cost (styles: bench.css, anvil.css).
import { useEffect, useMemo, useState } from 'react';
import { ToolPage } from '../Hero';
import { Ready } from '../Ready';
import { SETS } from './designs';
import { Bench, Group, Stepper, Switch } from '../Bench';
import { pen, reducedMotion, u } from '../core';
import './anvil.css';

// ---- the search ----
interface Piece { kind: 'item' | 'book'; ench: [string, number, number][]; w: number; name: string }
interface Leaf { leaf: number; w: number }
interface Job { L: Tree; R: Tree; step: number; w: number; no?: number }
type Tree = Leaf | Job;
const isLeaf = (t: Tree): t is Leaf => 'leaf' in t;

const bits = (m: number) => { let c = 0; for (; m; m >>= 1) c += m & 1; return c; };

const LIMIT = 40; // Survival says "Too Expensive!" from here

interface Cell { total: number; leaf?: number; L?: number; R?: number; wl?: number; wr?: number; step?: number }
function plan(pieces: Piece[], rename: number): { total: number; root: Tree; uses: number } | null {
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
        if (step + (S === full ? rename : 0) >= LIMIT) continue; // the new name is typed on the last step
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
// [id, name, comes in diamond]: weapons and tools first, then what you wear and the rest, ten each
const TYPES: [string, string, boolean][] = [["sword","Sword",true],["spear","Spear",true],["axe","Axe",true],["pickaxe","Pickaxe",true],["shovel","Shovel",true],["hoe","Hoe",true],["mace","Mace",false],["trident","Trident",false],["bow","Bow",false],["crossbow","Crossbow",false],["helmet","Helmet",true],["chestplate","Chestplate",true],["leggings","Leggings",true],["boots","Boots",true],["turtle_helmet","Turtle Shell",false],["elytra","Elytra",false],["fishing_rod","Fishing Rod",false],["shears","Shears",false],["flint_and_steel","Flint and Steel",false],["carrot_on_a_stick","Carrot on a Stick",false]];

interface Ench { id: string; name: string; max: number; on: string[]; cost: number; grp: string }
const ENCH: Ench[] = ENCH_TABLE.map(e => ({ id: e[0], name: e[1], max: e[2], on: e[3].split(' '), cost: e[4], grp: e[5] }));
const BY_ID = new Map(ENCH.map(e => [e.id, e]));
const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V'];
/** "Sharpness V"; the ones with a single level carry no number, as in game. */
const named = (e: Ench, n: number) => (e.max === 1 ? e.name : e.name + '\u00a0' + ROMAN[n]);
const BOOK = '/minecrafticons/items/enchanted_book.png';
const icon = (t: (typeof TYPES)[number]) => '/minecrafticons/items/' + (t[2] ? 'diamond_' : '') + t[0] + '.png';
const MOST = 10; // books: the search triples with each one

type Picked = [string, number][]; // in the order they were picked
const START: Picked = [['sharpness', 5], ['unbreaking', 3], ['mending', 1], ['looting', 3], ['fire_aspect', 2]];
const clash = (picked: Picked, e: Ench) => (e.grp ? picked.map(([id]) => BY_ID.get(id)!).find(x => x.id !== e.id && x.grp === e.grp) : undefined);
const levels = (n: number) => n + (n === 1 ? ' level' : ' levels');

/** One slot of a step: what goes in, what is on it so far, and the step it came from. */
interface Side { icon: string; name: string; on: string }
const spoken = (x: Side) => x.name + (x.on ? ' (' + x.on + ')' : '');

export function Anvil() {
  const [type, setType] = useState(TYPES[0]);
  const [picked, setPicked] = useState(START);
  const [uses, setUses] = useState(0);
  const [rename, setRename] = useState(false);
  const [booksOnly, setBooksOnly] = useState(false);
  const has = new Map(picked);
  const fits = ENCH.filter(e => e.on.includes(type[0]));
  const full = picked.length >= MOST;

  const pickType = (t: (typeof TYPES)[number]) => { setType(t); setPicked(picked.filter(([id]) => BY_ID.get(id)!.on.includes(t[0]))); };
  /** A level puts the book on the list; the level it already has takes it off. */
  const set = (e: Ench, n: number) => {
    if (has.get(e.id) === n) setPicked(picked.filter(([id]) => id !== e.id));
    else if (has.has(e.id)) setPicked(picked.map(p => (p[0] === e.id ? [e.id, n] : p)));
    else if (!full) setPicked([...picked, [e.id, n]]);
  };
  const addAll = () => {
    const next = [...picked];
    for (const e of fits) if (!next.some(p => p[0] === e.id) && !clash(next, e) && !/curse/.test(e.id) && next.length < MOST) next.push([e.id, e.max]);
    setPicked(next);
  };

  // ---- the steps ----
  const need = booksOnly ? 2 : 1;
  const steps = useMemo(() => {
    const pieces: Piece[] = booksOnly ? [] : [{ kind: 'item', ench: [], w: uses, name: type[1] }];
    for (const [id, n] of picked) { const e = BY_ID.get(id)!; pieces.push({ kind: 'book', ench: [[id, n, e.cost]], w: 0, name: named(e, n) }); }
    if (picked.length < need) return [];
    const res = plan(pieces, +rename);
    if (!res) return null;
    const jobs: Job[] = []; // in the order you do them: both halves before the job that joins them
    const walk = (t: Tree) => { if (isLeaf(t)) return; walk(t.L); walk(t.R); t.no = jobs.length + 1; jobs.push(t); };
    walk(res.root);
    const leaves = (t: Tree): Piece[] => (isLeaf(t) ? [pieces[t.leaf]] : [...leaves(t.L), ...leaves(t.R)]);
    const side = (t: Tree): Side => {
      const all = leaves(t), item = all[0].kind === 'item', books = all.filter(p => p.kind === 'book').map(p => p.name);
      if (isLeaf(t)) return { icon: item ? icon(type) : BOOK, name: all[0].name, on: '' };
      return { icon: item ? icon(type) : BOOK, name: (item ? type[1] : 'Book') + ' from step\u00a0' + t.no, on: books.join(', ') };
    };
    return jobs.map((j, i) => ({ left: side(j.L), right: side(j.R), cost: j.step + (rename && i === jobs.length - 1 ? 1 : 0) }));
  }, [type, picked, uses, rename, booksOnly, need]);
  const total = steps?.reduce((n, x) => n + x.cost, 0) ?? 0, hardest = steps ? Math.max(0, ...steps.map(x => x.cost)) : 0;

  // one column: the running total goes away once the steps themselves are on screen
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting || e.boundingClientRect.top < 0), { rootMargin: '0px 0px -80px' });
    io.observe(document.querySelector('.av .mb-panel')!);
    return () => io.disconnect();
  }, []);

  return (
    <ToolPage title="Anvil Optimizer" intro="Pick your item and your books. You get the cheapest order to combine them.">
      <Bench label="Anvil optimizer" className="av" top={
        <Group title="Item">
          <div className="mb-tiles av-items">
            {TYPES.map(t => <button key={t[0]} type="button" className="mb-tile" aria-pressed={t === type} onClick={() => pickType(t)}><img src={u(icon(t))} alt="" /><span>{t[1]}</span></button>)}
          </div>
        </Group>
      } left={
        <Group title="Books you have" note={full ? 'that’s the most, ' + MOST : picked.length || ''} acts={<>
          <button type="button" onClick={addAll}>Add all</button>
          <button type="button" disabled={!picked.length} onClick={() => setPicked([])}>Clear</button>
        </>}>
          <ul className="av-books">
            {fits.map(e => {
              const on = has.get(e.id), no = !on && clash(picked, e), off = !on && full;
              return (
                <li key={e.id} data-on={on ? '' : undefined} data-no={no ? '' : undefined}>
                  <span id={'av-' + e.id}>{e.name}{no && <small>Not with {no.name}</small>}</span>
                  {!no && <div role="group" aria-labelledby={'av-' + e.id}>
                    {Array.from({ length: e.max }, (_, i) => i + 1).map(n => (
                      <button key={n} type="button" aria-pressed={on === n} aria-label={e.max > 1 ? 'Level ' + n : 'Add'} disabled={off} onClick={() => set(e, n)}>
                        {e.max > 1 ? ROMAN[n] : <svg className="mb-i" viewBox="0 0 24 24" aria-hidden="true"><path d={on ? 'M5 12.5l4.5 4.5L19 7.5' : 'M12 5v14M5 12h14'} /></svg>}
                      </button>
                    ))}
                  </div>}
                </li>
              );
            })}
          </ul>
          <div className="av-more">
            {!booksOnly && <div className="mb-switch"><span>Past anvil uses<small>{uses ? `Adds ${levels(pen(uses))} to its next step` : 'Leave at 0 for a new item'}</small></span><Stepper label="Past anvil uses of the item" value={uses} max={5} set={setUses} /></div>}
            <Switch label="Rename it too" note="Adds 1 level to the last step" on={rename} set={setRename} />
            <Switch label="Combine the books only" note="For an item you don’t have yet" on={booksOnly} set={setBooksOnly} />
          </div>
          {(steps === null || !!steps.length) && <button type="button" className="mb-key av-jump" data-off={inView || undefined} onClick={() => document.querySelector('.av .mb-panel')?.scrollIntoView({ block: 'start', behavior: reducedMotion() ? 'auto' : 'smooth' })}>
            <b>{steps ? levels(total) : 'Too expensive'}</b><span>See the {steps ? 'steps' : 'reason'}</span><svg className="mb-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6" /></svg>
          </button>}
        </Group>
      }>
        <Group title="Do it in this order">
          <div aria-live="polite">
            {steps === null ? <p className="av-none"><b>Too expensive.</b> Every order needs a step of {LIMIT} levels or more, and Survival doesn’t allow that. Take a book off{uses ? ', or use an item that was on an anvil fewer times' : ''}.</p>
              : !steps.length ? <p className="av-none">Tap a level on {need === 2 && !picked.length ? 'two books' : need === 2 ? 'one more book' : 'a book'} to see the steps.</p>
              : <p className="av-total"><b>{levels(total)}</b><span>in {steps.length + (steps.length === 1 ? ' step' : ' steps')}{steps.length > 1 && `, at most ${hardest} at once`}</span></p>}
          </div>
          {!!steps?.length && <>
            <ol className="av-steps">
              {steps.map((x, i) => (
                <li key={i} aria-label={`Step ${i + 1}: put ${spoken(x.left)} on the left and ${spoken(x.right)} on the right. ${levels(x.cost)}.`}>
                  <b>{i + 1}</b>
                  {[x.left, x.right].map((y, k) => <div key={k}><i className="mb-slot"><img src={u(y.icon)} alt="" /></i><span>{y.name}{y.on && <small>{y.on}</small>}</span></div>)}
                  <em><b>{x.cost}</b> {x.cost === 1 ? 'level' : 'levels'}</em>
                </li>
              ))}
            </ol>
            {hardest >= 30 && <p className="mb-warn">One step is close to the {LIMIT} level limit. Another book later may be too expensive.</p>}
            <p className="mb-hint">Counts books with one enchantment each that were never on an anvil.</p>
          </>}
        </Group>
      </Bench>
      <Ready id="av-sets" title="The best books for each item" say="Pick one to see the cheapest way to put it together." row cols={[2, 2, 1]} list={SETS.map(x => {
        const t = TYPES.find(y => y[0] === x.type)!;
        return { name: x.name, say: x.ench.map(([id, n]) => named(BY_ID.get(id)!, n)).join(', '), pic: <img src={u(icon(t))} alt="" />, load: () => { setType(t); setPicked(x.ench); } };
      })} />
    </ToolPage>
  );
}
