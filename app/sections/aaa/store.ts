// What the Triple A games keep in this browser (localStorage), shared live between every part of a page: pick your buttons
// in the bar and every key on the page changes, tick a pin on the map and the save check has it too.
import { createContext, useCallback, useContext, useMemo, useSyncExternalStore } from 'react';
import { read, write } from '~/shell/saved';

const mem = new Map<string, unknown>(); // what is stored now, parsed once
const subs = new Map<string, Set<() => void>>();
const tell = (key: string) => subs.get(key)?.forEach(f => f());
if (typeof window !== 'undefined') addEventListener('storage', e => { if (e.key) { mem.delete(e.key); tell(e.key); } }); // another tab

/** What is kept under `key` now, and `f` again each time it changes: for what isn't a part of one page (shell/series.ts). */
export const stored = <T>(key: string, init: T) => { if (!mem.has(key)) mem.set(key, read(key, init)); return mem.get(key) as T; };
/** Keeps `v` under `key` and tells every part that reads it. */
export const keep = (key: string, v: unknown) => { mem.set(key, v); write(key, v); tell(key); };
export const watch = (key: string, f: () => void) => {
  if (!subs.has(key)) subs.set(key, new Set());
  subs.get(key)!.add(f);
  return () => { subs.get(key)!.delete(f); };
};

/** State kept under `key`. Every part that reads the same key changes together. The built HTML has `init`. */
export function useStored<T>(key: string, init: T) {
  const sub = useCallback((f: () => void) => watch(key, f), [key]), now = () => stored(key, init);
  const value = useSyncExternalStore(sub, now, () => init);
  const save = (next: T | ((v: T) => T)) => keep(key, typeof next === 'function' ? (next as (v: T) => T)(now()) : next);
  return [value, save] as const;
}

/** Which game a page belongs to ("gta-5"): <Page> sets it, and the ticks are kept per game. */
export const Game = createContext('');
export const useGame = () => useContext(Game);

export type Pad = 'ps' | 'xbox' | 'pc';
/** The buttons picked once for every game. */
export const usePad = () => useStored<Pad>('pc-aaa-buttons', 'ps');
/** Are spoilers shown? Off until switched on. */
export const useSpoilers = () => useStored('pc-aaa-spoilers', false);

const NONE: string[] = [];
/** Things ticked off in this game: pins found, checklist lines done. `name` keeps another list apart from the shared one. */
export function useTicks(name = 'found') {
  const [list, save] = useStored(`pc-aaa-${useGame()}-${name}`, NONE);
  const set = useMemo(() => new Set(list), [list]);
  return {
    has: (id: string) => set.has(id),
    toggle: (id: string) => save(l => (l.includes(id) ? l.filter(x => x !== id) : [...l, id])),
    add: (ids: string[]) => save(l => [...new Set([...l, ...ids])]),
    remove: (ids: string[]) => save(l => { const off = new Set(ids); return l.filter(x => !off.has(x)); }),
    count: (ids: string[]) => ids.reduce((n, x) => n + (set.has(x) ? 1 : 0), 0),
    size: set.size,
  };
}
