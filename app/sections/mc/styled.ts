// A page of styled text edited as plain text: the Book editor's box shows the words, these keep the styles on them.
// No imports that run, so node --test can load it (tests/mc.test.mjs).
import type { Comp } from './text';

export const plain = (list: Comp[]) => list.map(c => c.text).join('');
const look = (c: Comp) => JSON.stringify({ ...c, text: '' });
const bare = (c: Comp): Comp => ({ ...c, color: '', bold: false, italic: false, underlined: false, strikethrough: false, obfuscated: false, click: null, hover: '' });

/** Joins neighbours that look the same and drops empty ones. An empty page keeps one empty part. */
function tidy(list: Comp[]): Comp[] {
  const out: Comp[] = [];
  for (const c of list) {
    const last = out[out.length - 1];
    if (!c.text) continue;
    if (last && look(last) === look(c)) out[out.length - 1] = { ...last, text: last.text + c.text };
    else out.push(c);
  }
  return out.length ? out : [{ ...list[0], text: '' }];
}
/** The text before `from`, up to `to`, and after it. */
export function cut(list: Comp[], from: number, to: number): [Comp[], Comp[], Comp[]] {
  const out: [Comp[], Comp[], Comp[]] = [[], [], []];
  let at = 0;
  for (const c of list) {
    const a = Math.max(0, from - at), b = Math.max(0, to - at);
    [c.text.slice(0, a), c.text.slice(a, b), c.text.slice(b)].forEach((text, i) => { if (text) out[i].push({ ...c, text }); });
    at += c.text.length;
  }
  return out;
}
/** The part the cursor is in (the letter before it), and where that part starts and ends. */
export function partAt(list: Comp[], i: number) {
  let from = 0;
  for (const c of list) {
    const to = from + c.text.length;
    if (i <= to && (c.text || list.length === 1)) return { part: c, from, to };
    from = to;
  }
  return { part: list[list.length - 1], from, to: from };
}
/** The style of what's typed at `i`: the letter before it, but nothing carries on past the end of a link. */
export function penAt(list: Comp[], i: number): Comp {
  const { part, to } = partAt(list, i);
  return part.click && i === to ? bare(part) : part;
}
/** The page after its plain text became `next`: what was typed takes `pen`, the rest keeps its look. */
export function retype(list: Comp[], next: string, pen?: Comp | null): Comp[] {
  const old = plain(list);
  let a = 0, b = 0;
  while (a < old.length && a < next.length && old[a] === next[a]) a++;
  while (b < old.length - a && b < next.length - a && old[old.length - 1 - b] === next[next.length - 1 - b]) b++;
  const [before, , after] = cut(list, a, old.length - b);
  return tidy([...before, { ...(pen ?? penAt(list, a)), text: next.slice(a, next.length - b) }, ...after]);
}
/** The page with `change` on the text from `from` to `to`. */
export function restyle(list: Comp[], from: number, to: number, change: Partial<Comp>): Comp[] {
  const [before, inside, after] = cut(list, from, to);
  return tidy([...before, ...inside.map(c => ({ ...c, ...change })), ...after, ...(inside.length ? [] : list.slice(0, 1).map(c => ({ ...c, text: '' })))]);
}

const TOKEN = /(?<!\w)@[aenprs](?!\w)(?:\[[^\]]*\])?|\{key\.[\w.]+\}|\{score:[^{}]+\}/g;
/** What the game fills in: "@p" and the other selectors, {key.jump} and {score:kills} become parts of their own. */
export const tokens = (list: Comp[]): Comp[] => list.flatMap(c => {
  const out: Comp[] = [];
  let at = 0;
  for (const m of c.text.matchAll(TOKEN)) {
    const t = m[0];
    if (m.index > at) out.push({ ...c, text: c.text.slice(at, m.index) });
    out.push({ ...c, text: '', ...(t[0] === '@' ? { type: 'selector', selector: t } : t[1] === 'k' ? { type: 'keybind', key: t.slice(1, -1) } : { type: 'score', objective: t.slice(7, -1).trim() }) } as Comp);
    at = m.index + t.length;
  }
  if (at < c.text.length || !out.length) out.push(at ? { ...c, text: c.text.slice(at) } : c);
  return out;
});
