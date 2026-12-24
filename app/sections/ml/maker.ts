// A tier list of your own: its rows, moving heroes between them, and the short text a link and this browser keep it as.
export interface Row { name: string; c: number; h: number[] } // c is a colour of COLOURS, h the heroes' places in H
export interface List { title: string; size: number; names: boolean; rows: Row[] }

export const MAX_ROWS = 12, NAME_MAX = 12, TITLE_MAX = 40;
/** A saved list and a link keep a colour's place in here, so only ever add at the end. Each one can be read as text on the dark board. Red, Copper, Gold, Steel, Slate and Ash are the tier table's own, S to E (tiers.css). */
export const COLOURS: [name: string, hex: string][] = [['Red', '#ee6259'], ['Dusty red', '#be7a83'], ['Steel', '#86a9cc'], ['Slate', '#9aa5bb'], ['Ash', '#828894'], ['Copper', '#e39a63'], ['Gold', '#d9bd72'], ['Green', '#8fbf8c'], ['Teal', '#74b9b2'], ['Blue', '#7ba4ea'], ['Violet', '#ab95de'], ['Pink', '#d98cb0']];
export const SIZES: [name: string, px: number][] = [['Small', 44], ['Medium', 56], ['Large', 72]];

const rows = (...n: [string, number][]): Row[] => n.map(([name, c]) => ({ name, c, h: [] }));
/** Empty lists to begin with. */
export const SETS: { key: string; name: string; sub: string; title: string; rows: Row[] }[] = [
  { key: 'd', name: 'S to D', sub: 'Five tiers, best on top', title: 'My tier list', rows: rows(['S', 0], ['A', 5], ['B', 6], ['C', 2], ['D', 3]) },
  { key: 'f', name: 'S to F', sub: 'Seven tiers, for a longer list', title: 'My tier list', rows: rows(['S', 0], ['A', 5], ['B', 6], ['C', 2], ['D', 3], ['E', 4], ['F', 1]) },
  { key: 'me', name: 'My heroes', sub: 'What you main, play and avoid', title: 'My heroes', rows: rows(['I main', 0], ['I can play', 9], ['Learning', 7], ['Never again', 4]) },
  { key: 'ban', name: 'Ban or pick', sub: 'A plan for ranked', title: 'My ranked plan', rows: rows(['Always ban', 0], ['Pick first', 9], ['Good answer', 7], ['Leave open', 3]) },
];
export const fresh = (key = 'd'): List => { const s = SETS.find(x => x.key === key)!; return { title: s.title, size: 1, names: true, rows: s.rows }; };

export const placed = (l: List) => new Set(l.rows.flatMap(r => r.h));
/** Puts a hero in a row, before place `at` of that row without him, or at its end. Row -1 takes him off. Rows that don't change stay the same objects. */
export const put = (l: List, hero: number, row: number, at = Infinity): List => ({
  ...l, rows: l.rows.map((r, k) => {
    if (k !== row && !r.h.includes(hero)) return r;
    const h = r.h.filter(x => x !== hero); if (k === row) h.splice(at, 0, hero);
    return h.length === r.h.length && h.every((x, n) => x === r.h[n]) ? r : { ...r, h };
  }),
});
export const swapRows = (l: List, k: number, by: number): List => { const rows = [...l.rows], n = k + by; if (rows[n]) [rows[k], rows[n]] = [rows[n], rows[k]]; return { ...l, rows }; };

/** Heroes go by the game's own number, two signs each, so an old link still fits after new heroes come out. */
export const pack = (l: List, ids: number[]) => String(new URLSearchParams([
  ['t', l.title], ['s', l.size + (l.names ? '' : 'n')],
  ...l.rows.map(r => ['r', `${r.c}.${r.h.map(i => ids[i].toString(36).padStart(2, '0')).join('')}.${r.name}`]),
]));
/** Null when there is no list in it. Heroes we don't know, or twice in the list, are left out. */
export function unpack(text: string, ids: number[]): List | null {
  const q = new URLSearchParams(text), used = new Set<number>(), size = parseInt(q.get('s') ?? '', 10);
  const rows = q.getAll('r').slice(0, MAX_ROWS).map((s): Row | null => {
    const m = s.match(/^(\d+)\.([0-9a-z]*)\.(.*)$/s); if (!m) return null;
    const h = (m[2].match(/../g) ?? []).map(x => ids.indexOf(parseInt(x, 36))).filter(i => i >= 0 && !used.has(i) && used.add(i));
    return { name: m[3].slice(0, NAME_MAX), c: COLOURS[+m[1]] ? +m[1] : 3, h };
  }).filter(r => r !== null);
  return rows.length ? { title: (q.get('t') ?? '').slice(0, TITLE_MAX), size: SIZES[size] ? size : 1, names: !q.get('s')?.endsWith('n'), rows } : null;
}
