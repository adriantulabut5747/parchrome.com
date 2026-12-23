// A lineup: where you stand and where the ability lands on a map's minimap, in % of the picture. Its share link
// holds all of it: ?m=<map>&a=<agent>&k=<C|Q|E|X>&s=<x>,<y>&t=<x>,<y>&n=<note> (checked by tests/valorant.test.mjs).
export type Spot = [number, number];
export interface Lineup { m: string; a: string; k: string; s: Spot; t: Spot; n: string }

export const NOTE_MAX = 200;
export const clamp = (v: number) => Math.round(Math.min(100, Math.max(0, v)) * 10) / 10;

export const toSearch = (l: Lineup) =>
  '?' + new URLSearchParams({ m: l.m, a: l.a, k: l.k, s: l.s.join(','), t: l.t.join(','), ...(l.n && { n: l.n }) });

/** A link's lineup, or null when any part of it isn't one (links and saved lists come from outside). */
export function fromSearch(search: string, ok: (m: string, a: string, k: string) => boolean): Lineup | null {
  const q = new URLSearchParams(search);
  const spot = (v: string | null): Spot | null => {
    const p = (v || '').split(',').map(x => (x.trim() ? Number(x) : NaN));
    return p.length === 2 && p.every(n => n >= 0 && n <= 100) ? [clamp(p[0]), clamp(p[1])] : null;
  };
  const m = q.get('m') || '', a = q.get('a') || '', k = q.get('k') || '';
  const s = spot(q.get('s')), t = spot(q.get('t'));
  return s && t && ok(m, a, k) ? { m, a, k, s, t, n: (q.get('n') || '').slice(0, NOTE_MAX) } : null;
}

/** The callout closest to a spot ("A Main"), or '' when none is near: the map names the place, you don't have to. */
export function near(groups: Array<{ items: Array<{ label: string; spots: string[][] }> }>, [x, y]: Spot): string {
  let best = 14, name = '';
  for (const g of groups) for (const c of g.items) for (const [l, t] of c.spots) {
    const d = Math.hypot(Number(l) - x, Number(t) - y);
    if (d < best) { best = d; name = c.label; }
  }
  return name;
}
