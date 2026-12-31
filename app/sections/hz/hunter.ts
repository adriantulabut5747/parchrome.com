// The Machine Hunter of both games: what a machine is made of, and which ones a chosen element is good for (tests/hz.test.mjs).

/** One letter per element: Fire, Z for frost (Zero Dawn says freeze), Shock, Acid, Plasma, W for purgewater, Corruption. */
export type El = 'F' | 'Z' | 'S' | 'A' | 'P' | 'W' | 'C';
/** One kind of the machine. `cans` are the canisters that blow up, by the element that sets them off. */
export interface Kind { n: string; weak: string; strong: string; cans?: string; /** Only one source names its weakness. */ one?: 1 }
export interface Machine {
  n: string; /** The second in the page's video. */ at?: number; /** What lets you override it; nothing if you never can. */ over?: string; kinds: Kind[];
  /** Parts to shoot off, the most useful first; their words are in PARTS. */ stop?: string[]; /** The ones you can pick up and fire yourself. */ gun?: string[]; /** Where every hit does more. */ spots?: string[];
  /** For the search. */ k?: string;
}
/** Words of one game: its elements, its canisters, and what each part does ("Horns", or "Plowhorn Horns" where it differs). */
export interface Words { el: Partial<Record<El, string>>; can: Partial<Record<El, string>>; parts: Record<string, string>; spots: Record<string, string> }

export const idOf = (n: string) => n.toLowerCase().replace(/[^a-z]+/g, '-');
export const wordsOf = (w: Words, letters: string) => [...letters].map(x => w.el[x as El]!);
export const partOf = (w: Words, m: string, part: string) => w.parts[`${m} ${part}`] ?? w.parts[part];

/** 0: some kind is weak to it. 1: it blows up a canister. 2: it works as usual. 3: every kind shrugs it off. */
export const worth = (m: Machine, el: El): 0 | 1 | 2 | 3 => (m.kinds.some(x => x.weak.includes(el)) ? 0 : m.kinds.some(x => x.cans?.includes(el)) ? 1 : m.kinds.every(x => x.strong.includes(el)) ? 3 : 2);
export const and = (a: string[]) => (a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a.at(-1)}` : a.join(''));
/** Which kinds have something, said the shortest way; nothing when all of them do. */
export function whose(m: Machine, has: Kind[]): string {
  if (has.length === m.kinds.length) return '';
  const not = m.kinds.filter(x => !has.includes(x));
  return not.length === 1 && has.length > 0 && not[0].n === 'Apex' ? 'Not on the Apex' : `Only ${and(has.map(x => (x.n === 'Apex' ? 'the Apex' : x.n)))}`;
}
/** Every canister on the machine, and which kinds have it. */
export const cansOf = (m: Machine) => [...new Set(m.kinds.map(x => x.cans ?? '').join(''))].map(el => ({ el: el as El, who: whose(m, m.kinds.filter(x => x.cans?.includes(el))) }));
/** The line under its name in the list: the best thing to do. */
export function lineOf(m: Machine, w: Words, el?: El | ''): string {
  if (el && worth(m, el) === 0 && !m.kinds[0].weak.includes(el)) return whose(m, m.kinds.filter(x => x.weak.includes(el)));
  if (el && worth(m, el) === 1) { const c = cansOf(m).find(x => x.el === el)!; return `Aim for the ${w.can[el]!.toLowerCase()}${c.who ? `. ${c.who}` : ''}`; }
  const weak = wordsOf(w, m.kinds[0].weak), cans = [...(m.kinds[0].cans ?? '')] as El[], part = m.spots?.[0] ?? m.gun?.[0] ?? m.stop?.[0];
  if (weak.length) return `Weak to ${and(weak).toLowerCase()}`;
  return cans.length === 1 ? `${w.el[cans[0]]} blows up its ${w.can[cans[0]]!.toLowerCase()}` : cans.length ? `${and(wordsOf(w, m.kinds[0].cans!)).toLowerCase().replace(/^./, x => x.toUpperCase())} blow up its canisters` : `${m.spots ? 'Aim for' : 'Break'} its ${part!.toLowerCase()}`;
}
