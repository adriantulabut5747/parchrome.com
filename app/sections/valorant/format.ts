// Small helpers shared by the Valorant pages (ported from scripts/valorant-*.py in parcore.com).
import type { CSSProperties } from 'react';
import { withBase } from '~/shell/paths';

/** A picture or page address from the site root, with the base path when there is one. */
export const u = (p: string) => withBase(p);

const MONTHS = 'January February March April May June July August September October November December'.split(' ');

/** "2020-04-07" -> "Apr 7, 2020" (long: "April 7, 2020"). */
export function day(iso: string, long = false): string {
  const [y, m, d] = iso.split('-').map(Number);
  const mon = MONTHS[m - 1];
  return `${long ? mon : mon.slice(0, 3)} ${d}, ${y}`;
}

/** "11.08" -> "Patch 11.08"; "Closed beta" stays as it is. */
export const patchText = (patch: string) => (/^\d/.test(patch) ? `Patch ${patch}` : patch);

/** Inline CSS variables (--ac, --n...) for style={}. */
export const vars = (v: Record<string, string | number>) => v as CSSProperties;
