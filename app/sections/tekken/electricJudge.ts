// Was that an Electric? Checked by tests/tekken.test.mjs.
import type { Dir } from './moves';

export const FRAME = 1000 / 60;
export type Step = [dir: Dir, at: number];
/** ok: it came out. off: how many frames 2 came after the down-forward, minus is too early. why: what was missing in the stick. */
export interface Verdict { ok: boolean; off: number | null; why: '' | 'neutral' | 'down' | 'dash' | 'slow' | 'early' | 'late' }
/** The whole f, n, d, df has to be done within this many frames. */
export const LONGEST = 30;

/** `steps`: every direction the stick went through, newest last, "n" when it was let go. `hit`: when 2 was pressed.
 *  `give`: how many frames 2 may be away from the down-forward. The game's own Electric is 0. */
export function judge(steps: Step[], hit: number, give: number): Verdict {
  const no = (why: Verdict['why'], off: number | null = null): Verdict => ({ ok: false, off, why });
  const last = steps.findLastIndex(s => s[0] === 'df'); if (last < 0) return no('dash');
  const off = Math.round((hit - steps[last][1]) / FRAME), before = steps.slice(0, last), d = before.at(-1), n = before.at(-2), f = before.at(-3);
  if (d?.[0] !== 'd') return no(before.some(s => s[0] === 'f') ? 'down' : 'dash');
  if (n?.[0] !== 'n') return no(n?.[0] === 'f' || n?.[0] === 'df' ? 'neutral' : 'dash');
  if (f?.[0] !== 'f') return no('dash');
  if (steps[last][1] - f[1] > LONGEST * FRAME) return no('slow', off);
  return Math.abs(off) <= give ? { ok: true, off, why: '' } : no(off < 0 ? 'early' : 'late', off);
}
