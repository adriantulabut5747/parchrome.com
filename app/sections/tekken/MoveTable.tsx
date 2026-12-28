// The move list of one fighter: search, filters, and columns that sort. On the fighter's page and on Frame Data.
import { useMemo, useState } from 'react';
import type { Game } from './data';
import { blockOf, startOf } from './facts';
import { levels, search, total, type Fighter, type Move } from './moves';
import { Find } from './Page';
import { Cmd, first, Frames, pic } from './parts';

type Filter = [name: string, fits: (m: Move) => boolean, icon?: string];
const tag = (t: string) => (m: Move) => m[8].split(' ').includes(t);
const LOWS: Filter = ['Lows', m => /l/i.test(m[2])], SAFE: Filter = ['Safe', m => blockOf(m) >= -9], THROWS: Filter = ['Throws', m => /^th/.test(m[2])];
const FILTERS: Record<Game, Filter[]> = {
  8: [['All', () => true], LOWS, SAFE, ['Heat engagers', tag('he'), 'heat'], ['Homing', tag('hom'), 'homing'], ['Power crush', tag('pc'), 'power_crush'], THROWS],
  7: [['All', () => true], LOWS, SAFE, ['Launchers', m => m[6] === 'Launch'], ['Screw', tag('ts')], ['Homing', tag('hom')], ['Power crush', tag('pc')], ['Rage', m => tag('ra')(m) || tag('rd')(m)], THROWS],
};
const num = (s: string) => { const n = parseInt(s, 10); return Number.isNaN(n) ? null : n; };
/** What a column sorts by, and whether the small numbers come first. Empty cells always go last. */
const COLS: [name: string, by: (m: Move) => number | null, low?: boolean][] = [
  ['Damage', m => total(m[3]) || null], ['Speed', m => startOf(m) || null, true], ['On block', m => num(m[5])], ['On hit', m => num(m[6]) ?? (/launch|a$/i.test(m[6]) ? 99 : null)],
];

export function MoveTable({ game, f, moves, hint }: { game: Game; f: Fighter; moves: Move[]; hint: string }) {
  const [q, setQ] = useState(''), [by, setBy] = useState(0), [sort, setSort] = useState<[col: number, up: boolean] | null>(null);
  const filters = FILTERS[game], fits = filters[Math.min(by, filters.length - 1)][1];
  const hits = useMemo(() => {
    const list = search(`${f.name} ${q}`, [f], { [f.id]: moves }).map(h => h[1]).filter(fits); if (!sort) return list;
    const [c, up] = sort, value = COLS[c][1];
    return list.map(m => [value(m), m] as const).sort(([a], [b]) => (a === null ? 1 : 0) - (b === null ? 1 : 0) || (up ? a! - b! : b! - a!)).map(x => x[1]);
  }, [f, moves, q, fits, sort]);
  const tap = (c: number) => setSort(s => { const low = !!COLS[c][2]; return !s || s[0] !== c ? [c, low] : s[1] === low ? [c, !low] : null; });
  return (
    <>
      <Find q={q} setQ={setQ} label={`Search ${f.name}’s moves`} hint={hint} />
      <div className="tf-mv-by" role="group" aria-label="Show">{filters.map(([n, , icon], i) => <button key={n} type="button" aria-pressed={i === by} onClick={() => setBy(i)}>{icon && <img src={pic('icon', icon)} alt="" width="20" height="20" />}{n}</button>)}</div>
      <div className="tf-mv tk-box">
        <table>
          <thead><tr><th scope="col">Move</th><th scope="col">Hits</th>{COLS.map(([n], c) => <th key={n} scope="col" aria-sort={sort?.[0] === c ? (sort[1] ? 'ascending' : 'descending') : undefined}><button type="button" onClick={() => tap(c)}>{n}<svg viewBox="0 0 10 14" aria-hidden="true"><path d="M5 1 9 5.500H1z" /><path d="M5 13 1 8.500h8z" /></svg></button></th>)}</tr></thead>
          <tbody>{hits.map((m, i) => <tr key={m[0] + i}><td><Cmd cmd={m[0]} />{m[1] && <small>{m[1]}</small>}</td><td>{levels(m[2])}</td><td>{m[3] || '–'}</td><td><b>{first(m[4])}</b></td><td><Frames v={m[5]} /></td><td><Frames v={m[6]} /></td></tr>)}</tbody>
        </table>
        <p className="tf-mv-n" aria-live="polite">{hits.length ? `${hits.length} ${hits.length === 1 ? 'move' : 'moves'}` : q.trim() ? `Nothing called “${q.trim()}” here.` : `${f.name} has none of these.`}</p>
      </div>
    </>
  );
}
