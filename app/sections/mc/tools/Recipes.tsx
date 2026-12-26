// /minecraft/tools/recipes: how every item is made and what it is used for. The recipes are the game's own (26.4.1),
// packed into data/mc/recipes.json: a row = [kind, what comes out, how many, the slots, xp, the furnaces that do it].
// A slot is an item's place in `items`, -1 = empty, -2 and lower = one of `choices` (any planks), which takes turns
// in the slot like in the game.
import { useCallback, useEffect, useMemo, useState, type CSSProperties } from 'react';
import { Bench, Group } from '../Bench';
import { itemPic, nice, reducedMotion, u } from '../core';
import { ToolPage } from '../Hero';
import { useList } from '../java/parts';
import { NumBox } from '../parts';
import './makers.css';
import './recipes.css';

type Kind = 'c' | 'l' | 'f' | 'm' | 's';
type Row = [kind: Kind, out: number, count: number, slots: number[], xp?: number, where?: string[]];
export interface Data { items: string[]; names: Record<string, string>; kinds: string; stacks: Record<string, string>; choices: { say: string; of: number[] }[]; recipes: Row[] }

const KINDS = [['', 'Everything', 'compass_00'], ['g', 'Tools and gear', 'iron_pickaxe'], ['r', 'Redstone', 'redstone'], ['f', 'Food', 'bread'], ['b', 'Building blocks', 'bricks'], ['m', 'Everything else', 'lava_bucket']] as const;
const ORDER = 'clfms';
const TIME: Record<string, string> = { furnace: '10 seconds in a furnace', smoker: '5 in a smoker', blast_furnace: '5 in a blast furnace', campfire: '30 on a campfire' };

/** The recipes by what they make, and what each item goes into. */
export function book(d: Data) {
  const id = new Map(d.items.map((x, i) => [x, i])), made = new Map<number, Row[]>(), uses = new Map<number, Set<number>>(), stack = new Map<string, number>();
  const of = (s: number) => (s < -1 ? d.choices[-2 - s].of : [s]);
  for (const r of [...d.recipes].sort((a, b) => ORDER.indexOf(a[0]) - ORDER.indexOf(b[0]))) {
    made.set(r[1], [...(made.get(r[1]) ?? []), r]);
    for (const s of r[3]) if (s !== -1) for (const i of of(s)) uses.set(i, (uses.get(i) ?? new Set()).add(r[1]));
  }
  for (const [n, ids] of Object.entries(d.stacks)) for (const x of ids.split(' ')) stack.set(x, +n);
  const name = (i: number) => d.names[d.items[i]] ?? nice(d.items[i]);
  return { id, made, uses, of, name, stack: (i: number) => stack.get(d.items[i]) ?? 64, say: (s: number) => (s < -1 ? d.choices[-2 - s].say : name(s)) };
}
type Book = ReturnType<typeof book>;

/** 200 -> "3 stacks and 8". Nothing below a stack, or for what doesn't stack. */
function stacks(n: number, size: number) {
  if (size === 1 || n < size) return '';
  const s = Math.floor(n / size), rest = n % size;
  return s + (s === 1 ? ' stack' : ' stacks') + (rest ? ' and ' + rest : '');
}
const num = (n: number) => n.toLocaleString('en-US');
const fits2x2 = (r: Row) => (r[0] === 'l' ? r[3].length <= 4 : r[3].every((s, i) => s === -1 || [0, 1, 3, 4].includes(i)));

const ARROW = <svg className="rc-arrow" viewBox="0 0 22 15" aria-hidden="true" shapeRendering="crispEdges"><path d="M0 6h14V0h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1V9H0z" /></svg>;
const FIRE = <svg className="rc-fire" viewBox="0 0 14 14" aria-hidden="true" shapeRendering="crispEdges"><path fill="#ff7a1c" d="M1 6h1v2h1V3h1v3h1V1h1v2h1V0h1v5h1V2h1v4h1V4h1v3h1v5h-1v1H2v-1H1z" /><path fill="#ffd34a" d="M4 9h1V7h1v2h1V6h1v2h1v1h1v3H9v1H5v-1H4z" /></svg>;

export function Recipes() {
  const d = useList<Data>('recipes');
  return (
    <ToolPage title="Crafting Recipes" intro="Search any item to see how it is made and what it is used for.">
      {d ? <Table d={d} /> : (
        <Bench label="Crafting recipes" className="mb--pin rc" left={<div className="mb-stage rc-stage" style={WALL}>{d === false && <p className="mb-hint" role="status">The recipes didn’t load. Reload the page to try again.</p>}</div>}><div className="rc-wait" /></Bench>
      )}
    </ToolPage>
  );
}
const WALL = { '--wall': `url(${u('/minecrafticons/blocks/spruce_planks.png')})` } as CSSProperties;

function Table({ d }: { d: Data }) {
  const b = useMemo(() => book(d), [d]);
  const [item, setItem] = useState(() => b.id.get(new URLSearchParams(location.search).get('item') ?? '') ?? b.id.get('enchanting_table')!);
  const [way, setWay] = useState(0);
  const [want, setWant] = useState(1);
  const [from, setFrom] = useState<number[]>([]); // the items he came through, for the way back
  const [q, setQ] = useState('');
  const [kind, setKind] = useState('');
  const [using, setUsing] = useState<number | null>(null);

  const show = useCallback((i: number) => {
    setItem(i); setWay(0);
    history.replaceState(history.state, '', location.pathname + '?item=' + d.items[i]);
  }, [d]);
  const pick = useCallback((i: number) => { setFrom([]); show(i); }, [show]);
  const open = (i: number) => { if (i !== item) { setFrom(f => [...f, item]); show(i); } };
  const back = () => { const i = from.at(-1)!; setFrom(f => f.slice(0, -1)); show(i); };

  const ways = b.made.get(item) ?? [], r = ways[way], uses = b.uses.get(item)?.size ?? 0;
  // any planks, any wool: the slot goes through them
  const [tick, setTick] = useState(0);
  const turns = !!r?.[3].some(s => s < -1);
  useEffect(() => {
    setTick(0);
    if (!turns || reducedMotion()) return;
    const t = setInterval(() => setTick(x => x + 1), 1300);
    return () => clearInterval(t);
  }, [r, turns]);

  const slot = (s: number | undefined, key: number) => {
    if (s == null || s === -1) return <span key={key} className="mb-slot" />;
    const of = b.of(s), i = of[tick % of.length];
    return <button key={key} type="button" className="mb-slot" title={b.say(s)} aria-label={b.say(s)} onClick={() => open(i)}><img src={itemPic(d.items[i])} alt="" /></button>;
  };

  const times = r ? Math.ceil(want / r[2]) : 0;
  const need = new Map<number, number>();
  for (const s of r?.[3] ?? []) if (s !== -1) need.set(s, (need.get(s) ?? 0) + times);
  // "Door Oak", "Door Birch": the last word first keeps one kind of thing together, whatever its colour or wood
  const kin = (i: number) => b.name(i).split(' ').reverse().join(' ');
  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const list = useMemo(() => {
    const all = using != null ? [...b.uses.get(using) ?? []] : words.length ? d.items.map((_, i) => i) : [...b.made.keys()];
    return all.filter(i => (!kind || d.kinds[i] === kind) && words.every(w => b.name(i).toLowerCase().includes(w)))
      // what starts with the words first, then what can be made
      .sort((x, y) => (words.length ? +b.name(y).toLowerCase().startsWith(words[0]) - +b.name(x).toLowerCase().startsWith(words[0]) || +b.made.has(y) - +b.made.has(x) : 0) || kin(x).localeCompare(kin(y)));
  }, [b, d, using, kind, words.join(' ')]); // eslint-disable-line react-hooks/exhaustive-deps
  const named = words.length > 0 || using != null;

  return (
    <Bench label="Crafting recipes" className="mb--pin rc" top={
      <div className="rc-find">
        <label className="mb-field"><span>Item</span><input type="search" value={q} placeholder="Hopper, rail, golden apple…" autoComplete="off" spellCheck={false} onChange={e => { setQ(e.target.value); setUsing(null); }} onKeyDown={e => { if (e.key === 'Enter' && list.length) pick(list[0]); }} /></label>
        <div className="mb-field"><span>{KINDS.find(k => k[0] === kind)![1]}</span>
          <div className="mk-chest mk-chest--row rc-kinds" role="group" aria-label="Kind of item">
            {KINDS.map(([k, name, img]) => <button key={k} type="button" className="mk-cell" aria-pressed={kind === k} aria-label={name} title={name} onClick={() => setKind(k)}><img src={itemPic(img)} alt="" /></button>)}
          </div>
        </div>
      </div>
    } left={<>
      <div className="mb-stage rc-stage" style={WALL}>
        <div className="rc-head">
          <h2>{b.name(item)}</h2>
          {from.length > 0 && <button type="button" className="mb-key" onClick={back}><svg className="mb-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>{b.name(from.at(-1)!)}</button>}
        </div>
        {r ? (
          <div className={'rc-make is-' + r[0]} key={item + '-' + way}>
            {r[0] === 'c' || r[0] === 'l' ? <div className="mb-craft">{Array.from({ length: 9 }, (_, i) => slot(r[3][i], i))}</div>
              : <div className="rc-in">{r[3].map(slot)}{r[0] === 'f' && FIRE}</div>}
            {ARROW}
            <span className="mb-slot rc-out"><img src={itemPic(d.items[item])} alt={b.name(item)} />{r[2] > 1 && <i>{r[2]}</i>}</span>
          </div>
        ) : <div className="rc-make"><span className="mb-slot rc-out"><img src={itemPic(d.items[item])} alt="" /></span></div>}
        <p className="rc-where">{r ? where(r) : 'It can’t be crafted. You find it, mine it or get it from a mob.'}</p>
      </div>
      <div className="rc-need">
        {ways.length > 1 && (
          <Group title="Ways to make it">
            <div className="rc-ways">{ways.map((w, i) => <button key={i} type="button" className="mb-tile" aria-pressed={i === way} onClick={() => setWay(i)}><img src={itemPic(d.items[b.of(w[3].find(s => s !== -1)!)[0]])} alt="" /><span>{w[0] === 'f' ? 'Smelt' : w[0] === 's' ? 'Stonecutter' : w[0] === 'm' ? 'Smith' : 'Craft'} {b.say(w[3].filter(s => s !== -1).at(w[0] === 'm' ? 1 : 0)!).toLowerCase()}</span></button>)}</div>
          </Group>
        )}
        {r && (
          <Group title="What you need" acts={<label className="rc-want">To make<NumBox className="mb-num" min={1} max={9999} value={want} aria-label={'How many ' + b.name(item)} onCommit={v => setWant(Math.min(9999, Math.max(1, Math.round(+v) || 1)))} /></label>}>
            <ul className="rc-list">
              {[...need].map(([s, n]) => {
                const of = b.of(s), i = of[tick % of.length], more = stacks(n, b.stack(of[0]));
                return <li key={s}><button type="button" onClick={() => open(i)}><img src={itemPic(d.items[i])} alt="" width="32" height="32" /><span>{b.say(s)}{more && <small>{more}</small>}</span><b>{num(n)}</b></button></li>;
              })}
            </ul>
            {times * r[2] > want && <p className="mb-hint">One go makes {r[2]}, so you end up with {num(times * r[2])}.</p>}
          </Group>
        )}
        {uses > 0 && using !== item && <button type="button" className="mb-key rc-uses" onClick={() => { setUsing(item); setQ(''); setKind(''); document.querySelector('.rc .mb-panel')?.scrollIntoView({ block: 'nearest' }); }}>See the {uses === 1 ? 'one thing' : uses + ' things'} it makes</button>}
      </div>
    </>}>
      {named ? (
        <Group title={using != null ? 'Made with ' + b.name(using) : 'Found'} note={num(list.length)} acts={<button type="button" onClick={() => { setUsing(null); setQ(''); }}>All items</button>}>
          {list.length ? <Items d={d} b={b} list={list} cur={item} pick={pick} named /> : <p className="mb-hint" role="status">No item by that name. Try one word of it.</p>}
        </Group>
      ) : KINDS.filter(k => k[0] && (!kind || k[0] === kind)).map(([k, name]) => {
        const some = list.filter(i => d.kinds[i] === k);
        return <Group key={k} title={name} note={num(some.length)}><Items d={d} b={b} list={some} cur={item} pick={pick} /></Group>;
      })}
    </Bench>
  );
}

function where(r: Row) {
  if (r[0] === 'f') return r[5]!.map((x, i) => (i || x === 'furnace' ? TIME[x] : TIME[x].replace(/^\d+/, '$& seconds'))).join(', ') + (r[4] ? `. ${r[4]} XP each` : '');
  if (r[0] === 's') return 'In a stonecutter';
  if (r[0] === 'm') return 'On a smithing table';
  return fits2x2(r) ? 'Fits the small grid in your inventory' : 'On a crafting table' + (r[0] === 'l' ? ', in any order' : '');
}

/** The items to pick from: only their pictures, or with their names once a search has cut the list down. */
function Items({ d, b, list, cur, pick, named }: { d: Data; b: Book; list: number[]; cur: number; pick: (i: number) => void; named?: boolean }) {
  return useMemo(() => (
    <div className={named ? 'rc-named' : 'mk-chest rc-all'} style={named ? undefined : { containIntrinsicHeight: `auto ${Math.ceil(list.length / 7) * 48}px` }}>
      {list.map(i => (
        <button key={i} type="button" className={named ? 'mb-pick' : 'mk-cell'} aria-pressed={i === cur} aria-label={b.name(i)} title={named ? undefined : b.name(i)} onClick={() => pick(i)}>
          <img src={itemPic(d.items[i])} alt="" width="32" height="32" loading="lazy" decoding="async" />{named && <span>{b.name(i)}</span>}
        </button>
      ))}
    </div>
  ), [d, b, list.join(), cur, pick, named]); // eslint-disable-line react-hooks/exhaustive-deps
}
