// The move tables and guides for the tools: big files, so each comes the first time a page needs it and is kept.
import { useEffect, useState } from 'react';
import { loadCombos7, loadGuide, loadMoves, type Combo7, type Game } from './data';
import type { Guide } from './facts';
import type { Move } from './moves';

/** The last answer that came, or null while it loads; 'fail' when it didn't. */
function useFile<T>(key: string, load: () => Promise<T>): T | null | 'fail' {
  const [got, set] = useState<[string, T | 'fail'] | null>(null);
  useEffect(() => { let here = true; load().then(v => here && set([key, v]), () => here && set([key, 'fail'])); return () => { here = false; }; }, [key]); // eslint-disable-line react-hooks/exhaustive-deps
  return got && got[0] === key ? got[1] : null;
}
export const useMoves = (game: Game) => useFile<Record<string, Move[]>>(game, () => loadMoves(game));
export const useCombos7 = () => useFile<Record<string, Combo7[]>>('7', loadCombos7);
/** Tekken 8 only. A null id asks for nothing. */
export const useGuide = (id: string | null) => useFile<Guide | null>(id ?? '', () => (id ? loadGuide(id) : Promise.resolve(null)));
