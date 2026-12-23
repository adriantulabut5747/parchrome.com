// Small choices kept in this browser (localStorage), no account needed.
import { useLayoutEffect, useState } from 'react';

export const read = <T>(k: string, d: T): T => {
  try { return (JSON.parse(localStorage.getItem(k) || 'null') as T) ?? d; } catch { return d; }
};
export const write = (k: string, v: unknown) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* private mode */ } };

/** State that survives a refresh. The built HTML has `init`; the saved value lands before the page shows. */
export function useSaved<T>(key: string, init: T) {
  const [value, set] = useState(init);
  useLayoutEffect(() => set(read(key, init)), []); // the key never changes
  // Starts from what is stored now, so a second tab's changes are not overwritten.
  const save = (change: (v: T) => T) => { const next = change(read(key, value)); write(key, next); set(next); };
  return [value, save] as const;
}
