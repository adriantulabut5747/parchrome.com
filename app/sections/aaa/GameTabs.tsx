// Two games on one page: which one is on. The switch is the row of pictures in the side menus (shell/SeriesRow.tsx).
import { useEffect } from 'react';
import { useStored } from './store';

/** The game that was picked. It is kept on the device, so the map and the tools open on the same one, and `?game=<id>` in a link wins. */
export function useGameTab<T extends string>(game: string, ids: readonly T[]) {
  const [value, save] = useStored<T>(`pc-aaa-${game}-game`, ids[0]);
  useEffect(() => { const q = new URLSearchParams(location.search).get('game') as T | null; if (q && ids.includes(q)) save(q); }, []); // after React has the built page
  const pick = (v: T) => {
    const u = new URL(location.href);
    if (v === ids[0]) u.searchParams.delete('game'); else u.searchParams.set('game', v);
    history.replaceState(history.state, '', u);
    save(v);
  };
  return [ids.includes(value) ? value : ids[0], pick] as const;
}
