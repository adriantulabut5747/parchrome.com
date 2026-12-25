// Two games on one page: the switch from the Tekken 8 / Tekken 7 banner. It goes in the lobby's banner (<Hero top>) and in
// every other page's banner (<Page top>), so it's in the same place and looks the same everywhere.
import { useEffect, type ReactNode } from 'react';
import { useStored } from './store';

export type GameTab<T extends string> = readonly [id: T, name: ReactNode];
export const GameTabs = <T extends string>({ label, items, value, pick }: { label: string; items: readonly GameTab<T>[]; value: T; pick: (v: T) => void }) => (
  <span className="aa-games" role="group" aria-label={label}>{items.map(([k, name]) => <button key={k} type="button" aria-pressed={k === value} onClick={() => pick(k)}>{name}</button>)}</span>
);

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
