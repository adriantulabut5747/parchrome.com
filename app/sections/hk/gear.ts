// The nail or needle you picked, shared by Hits to Kill and the boss guides.
import { useStored, useTicks } from '~/sections/aaa';
import type { Foe, Setup } from './damage';
import type { Which } from './data';
import foes from './hits.json';

export const FOES = foes as unknown as Record<string, Foe>;
export const ROMAN = ['I', 'II', 'III', 'IV', 'V'];
type Kept = { level: number | null; crest: string; on: readonly string[] };
const NEW: Kept = { level: null, crest: 'hunter', on: [] };
/** What you wear, and how to keep a change. Until you pick a level it is the one Save Check found in your save. */
export function useGear(w: Which): readonly [Setup, (change: Partial<Kept>) => void] {
  const [kept, keep] = useStored('pc-hk-hits-' + w, NEW), t = useTicks();
  return [{ ...kept, level: kept.level ?? [1, 2, 3, 4].filter(n => t.has(`${w === 'hk' ? 'nail' : 'ss-needle'}-${n}`)).length }, change => keep({ ...kept, ...change })];
}
