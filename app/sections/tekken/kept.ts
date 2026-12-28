// The two choices every Tekken page shares: which game, and which controller the buttons are drawn for. Kept in this browser.
import { useSyncExternalStore } from 'react';
import type { Game } from './data';

function kept<T extends string>(key: string, all: readonly T[]) {
  let now: T | null = null;
  const subs = new Set<() => void>(), sub = (f: () => void) => { subs.add(f); return () => { subs.delete(f); }; };
  const get = (): T => { try { now ??= localStorage.getItem(key) as T; } catch { /* storage is off: the first one */ } return now && all.includes(now) ? now : all[0]; };
  return {
    get, watch: sub, use: () => useSyncExternalStore(sub, get, () => all[0]), // the built page is drawn with the first one
    set(v: T) { now = v; try { localStorage.setItem(key, v); } catch { /* it just isn't remembered */ } subs.forEach(f => f()); },
  };
}
export const GAME = kept<Game>('pc-tekken-game', ['8', '7']);
/** Tekken 7's own menu pictures: the folder beside Tekken 8's (scripts/tekken-icons.mjs). */
export const SEVEN: [string, string] = ['/tekken-nav/', '/tekken-nav/7/'];
export type Pad = 'game' | 'ps' | 'xbox';
export const PAD = kept<Pad>('pc-tekken-pad', ['game', 'ps', 'xbox']);
