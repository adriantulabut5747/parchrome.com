// The questions of the Frame Quiz. Checked by tests/tekken.test.mjs.
import { blockOf, plain } from './facts';
import type { Move } from './moves';

export const ANSWERS = ['No, it’s safe', 'Yes, with a jab', 'Yes, launch it'];
export interface Round { id: string; m: Move; right: number }
/** 0: safe. 1: only something quick reaches. 2: slow enough for anybody's launcher. At -13 and -14 it depends on who you play, so those never come up. */
export const answerOf = (block: number) => (block >= -9 ? 0 : block >= -12 && block <= -10 ? 1 : block <= -15 ? 2 : -1);
const good = (named: boolean) => (m: Move) => answerOf(blockOf(m)) >= 0 && !/!|t/.test(m[2]) && plain(m) && (!named || !!m[1]) && m[0].length < 14;

/** `many` rounds from as many fighters as there are, with the three answers about equally often. */
export function rounds(table: Record<string, Move[]>, many: number, rnd = Math.random): Round[] {
  const ids = Object.keys(table), out: Round[] = [], any = <T,>(l: T[]) => l[Math.floor(rnd() * l.length)], used = new Set<string>();
  const order = Array.from({ length: many }, (_, i) => i % 3).sort(() => rnd() - 0.5);
  for (const right of order) for (let n = 0; n < 60; n++) {
    const id = any(ids); if (used.has(id) && n < 40) continue;
    const list = table[id].filter(good(table[id].some(m => m[1]))).filter(m => answerOf(blockOf(m)) === right); if (!list.length) continue;
    used.add(id); out.push({ id, m: any(list), right }); break;
  }
  return out;
}
