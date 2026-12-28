// Real ranked games from the last seven days (scripts/tekken-live.mjs, counted from Wavu Wank). Tekken 8 only: nobody records Tekken 7.
import { useEffect, useState } from 'react';
import built from '~/data/tekken-live.json';
import { by } from './data';

export type Top = [name: string, code: string, fighter: number, games: number, rating: number];
/** all, high: a row for each fighter of `ids`: games against the first one, wins against them, games against the second one, ... */
export interface Live { updated: string; days: number; games: number; ranks: number[]; ids: string[]; all: number[][]; high: number[][]; regions: { id: string; name: string; top: Top[] }[] }
export type Who = 'all' | 'high';

// .github/workflows/tekken-live.yml counts again every day and puts the file on this branch, so no new build is needed
const URL = 'https://raw.githubusercontent.com/adriantulabut5747/parchrome.com/tekken-live/tekken-live.json';
let newest = built as unknown as Live, asked: Promise<void> | null = null;
const fits = (d: Live) => d?.updated > newest.updated && d.ids?.every((id, i) => by[id] && d.all[i]?.length === d.ids.length * 2 && d.high[i]?.length === d.ids.length * 2) && d.regions?.length > 0 && d.ranks?.length === 30;
/** The numbers the site was built with, then the newer ones when there are any. */
export function useLive(): Live {
  const [live, set] = useState(built as unknown as Live);
  useEffect(() => {
    let here = true;
    asked ??= fetch(URL, { signal: AbortSignal.timeout(6000) }).then(r => (r.ok ? r.json() : null)).then(d => { if (d && fits(d)) newest = d; }).catch(() => { /* the built ones stay */ });
    asked.then(() => here && set(newest)); return () => { here = false; };
  }, []);
  return live;
}

/** a against b: games played, and a's win rate in %. Against themselves nobody wins. */
export const versus = (l: Live, w: Who, a: number, b: number): [games: number, rate: number | null] => { const g = l[w][a][b * 2]; return [g, a === b || !g ? null : (l[w][a][b * 2 + 1] / g) * 100]; };
export interface Stat { id: string; i: number; games: number; rate: number; pick: number; best: number; worst: number }
/** Below this many games a number says little, and it isn't called a good or bad matchup. */
export const FEW = 100;
export function stats(l: Live, w: Who): Stat[] {
  const sum = l.ids.map((_, a) => l.ids.reduce((s, _x, b) => (a === b ? s : [s[0] + l[w][a][b * 2], s[1] + l[w][a][b * 2 + 1]]), [0, 0])), picks = sum.map((s, a) => s[0] + 2 * l[w][a][a * 2]), all = picks.reduce((a, b) => a + b, 0);
  return l.ids.map((id, i) => {
    const known = l.ids.map((_, b) => b).filter(b => b !== i && l[w][i][b * 2] >= FEW).sort((a, b) => versus(l, w, i, b)[1]! - versus(l, w, i, a)[1]!);
    return { id, i, games: picks[i], rate: sum[i][0] ? (sum[i][1] / sum[i][0]) * 100 : 50, pick: (picks[i] / all) * 100, best: known[0] ?? -1, worst: known.at(-1) ?? -1 };
  });
}
export const day = (iso: string) => new Date(iso).toLocaleDateString('en-US', { month: 'long', day: 'numeric', timeZone: 'UTC' });
export const num = (n: number) => n.toLocaleString('en-US');
