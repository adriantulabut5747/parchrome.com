// Every skin, and how one is found. It carries the whole list (written by scripts/ml-skins.py), so only the skins page and the build load it.
import raw from '~/data/ml-skins.json';
import { H } from './data';
import type { Skin, Tier } from './skin';

export * from './skin';

/** Worlds that aren't Moonton's own. */
const GUESTS = new Set(['Naruto', 'Jujutsu Kaisen', 'HUNTER×HUNTER', 'Attack on Titan', 'Saint Seiya', 'KOF', 'Street Fighter', 'Transformers', 'Star Wars', 'Sanrio', 'Kung Fu Panda', 'SpongeBob', 'Ducati', 'Neymar Jr', 'Manny Pacquiao']);

/** Where a word too long for a small card may break. The hyphen shows only when it does. */
const BREAKS = ['Command|ment', 'Extra|terrestrial', 'Arch|magister', 'Constel|lation', 'Hydro|mancer', 'Dragon|sworn', 'Sword|master', 'Under|ground', 'Dread|nought', 'Wave|breaker', 'Cheer|gunner', 'Dream|bound', 'Unre|strained', 'Inter|national'].map(w => [w.replace('|', ''), w.replace('|', '\u00ad')]);
export const soft = (name: string) => BREAKS.reduce((n, [w, s]) => n.replace(w, s), name);

/** "S.A.B.E.R." and "Yi Sun-shin" are found as they are typed. The space in front lets a search match the start of a word only, so "ling" isn't "Starling". */
export const plain = (s: string) => ' ' + s.toLowerCase().replace(/['’.]/g, '').replace(/×/g, ' x ').replace(/[^a-z0-9]+/g, ' ').trim();

type Row = [id: number, hero: number, name: string, day: string, tier: Tier, series: number, shop: number, price: number, how: string, whole: number];
const ROWS = (raw.skins as Row[]).map(([id, hero, name, day, tier, s, shop, price, how, whole]): Skin => {
  const series = raw.series[s] ?? '';
  return { id, hero, name: name.replace(' - ', '\u00a0- ') /* a line never starts with the dash */, day, tier, series, price, shop: !!shop && price > 0, how, whole: !!whole, key: plain(`${name} ${H[hero].n} ${series}`) };
});
/** Every skin, newest first, without the heroes' own looks. */
export const SKINS = ROWS.filter(s => s.tier >= 0);
export const byId = new Map(ROWS.map(s => [s.id, s]));
const group = (l: Skin[], by: (s: Skin) => string) => { const m = new Map<string, Skin[]>(); for (const s of l) { const k = by(s); m.get(k)?.push(s) ?? m.set(k, [s]); } return [...m]; };
/** A hero's skins, newest first, its own look last. */
export const looks = (hero: number) => ROWS.filter(s => s.hero === hero).sort((a, b) => +(a.tier < 0) - +(b.tier < 0));

export const SERIES = group(SKINS.filter(s => s.series), s => s.series).map(([name, l]) => ({ name, n: l.length, pic: l[0].id, guest: GUESTS.has(name) })).sort((a, b) => b.n - a.n || a.name.localeCompare(b.name));

export interface Want { q: string; tier: number; series: string; show: string }
export const find = ({ q, tier, series, show }: Want) => {
  const t = plain(q).trimEnd();
  return SKINS.filter(s => (tier < 0 || s.tier === tier) && (!series || s.series === series) && (show !== 'shop' || s.shop) && s.key.includes(t));
};
/** A long list goes by year. A short one stays whole, or one hero's skins would be one lonely card per year. */
export const byYear = (l: Skin[]): [year: string | null, list: Skin[]][] => (l.length > 60 ? group(l, s => s.day.slice(0, 4)) : l.length ? [[null, l]] : []);
