// Some menus hold more than one game, with a switch on the page: Tekken 8 and 7, the Metal Gears, the Hollow Knights, the
// Assassin's Creeds and the Horizons. The menus on PC and phones say which one is on: its name, its picture, its colour on every icon,
// and only its pages (Adrian, Dec 28 2026: "it should be specified here what tekken we playing ... change of icons").
import { useSyncExternalStore, type CSSProperties } from 'react';
import { stored, watch } from '~/sections/aaa/store';
import { GAME, SEVEN } from '~/sections/tekken/kept';
import { gameNav, type NavSection } from './nav';
import { normalizePage } from './paths';

export interface SeriesGame {
  /** What the switch saves. */ id: string; name: string; /** The series, or the rest of the title: a small line under the name. */ of?: string;
  /** Its small square picture, in public/aaa/series. */ pic: string;
  /** Line icons are drawn in it. The Triple A ones are the lobby's own colours (home.json). */ color: string;
  /** What turns painted icons to that colour. */ tint?: string; /** Or a painted set of its own: [the usual folder, this game's]. */ icons?: [string, string];
  /** It has a lobby and nothing else yet. */ bare?: true;
}
interface Series { games: SeriesGame[]; get: () => string; watch: (f: () => void) => () => void }

const series = (key: string, games: Omit<SeriesGame, 'pic'>[], at?: Pick<Series, 'get' | 'watch'>): Series => {
  const kept = `pc-aaa-${key}-game`; // where aaa/GameTabs.tsx saves it
  return { games: games.map(g => ({ ...g, pic: `/aaa/series/${key}-${g.id}.webp` })), ...(at ?? { get: () => stored(kept, ''), watch: f => watch(kept, f) }) };
};
const paint = (hue: number, much: number) => `grayscale(1) sepia(1) hue-rotate(${hue}deg) saturate(${much})`;
const AC = "Assassin's Creed";
/** By the section's key in game-nav.json. The first game is the one shown until another is picked. */
export const SERIES: Record<string, Series> = {
  tekken: series('tekken', [
    { id: '8', name: 'Tekken 8', color: '#6db4ff' },
    { id: '7', name: 'Tekken 7', color: '#f0605a', icons: SEVEN },
  ], { get: GAME.get, watch: GAME.watch }),
  'metal-gear': series('metal-gear', [
    { id: 'v', name: 'MGS V', of: 'The Phantom Pain', color: '#d29a72', tint: paint(-18, 1.9) },
    { id: 'delta', name: 'MGS Delta', of: 'Snake Eater', color: '#8cc178', tint: paint(55, 1.7) },
    { id: 'mgs4', name: 'MGS 4', of: 'Guns of the Patriots', color: '#bfc19a', tint: paint(20, 0.7), bare: true },
  ]),
  'hollow-knight': series('hollow-knight', [{ id: 'hollow-knight', name: 'Hollow Knight', color: '#a9c1e6' }, { id: 'silksong', name: 'Silksong', of: 'Hollow Knight', color: '#ee8686' }]),
  horizon: series('horizon', [{ id: 'forbidden-west', name: 'Forbidden West', of: 'Horizon', color: '#f0948c' }, { id: 'zero-dawn', name: 'Zero Dawn', of: 'Horizon', color: '#79b0f2' }]),
  'assassins-creed': series('assassins-creed', [
    { id: 'black-flag', name: 'Black Flag', of: AC, color: '#8fbfe0' }, { id: 'shadows', name: 'Shadows', of: AC, color: '#ea7a6c' }, { id: 'mirage', name: 'Mirage', of: AC, color: '#dd9a68' },
    { id: 'valhalla', name: 'Valhalla', of: AC, color: '#6cc7b2' }, { id: 'odyssey', name: 'Odyssey', of: AC, color: '#e6c479' },
  ]),
};

const section = (key?: string | null) => (key ?? '').split('/')[0]; // "assassins-creed/odyssey" is a menu of its own, still in the series

/** The game a page's menus are for: the one its address names, the only one the page is about, or else the one picked last. */
export function gameOn(key: string | null | undefined, current: string, picked = SERIES[section(key)]?.get()): SeriesGame | undefined {
  const k = section(key), games = SERIES[k]?.games;
  if (!games) return;
  const by = (id?: string) => games.find(g => g.id === id);
  const only = gameNav[k].groups?.flatMap(g => g.pages).find(p => p.only && normalizePage(p.link) === current)?.only;
  const last = by(picked);
  return games.find(g => current.startsWith(`/${k}/${g.id}/`)) ?? by(only) ?? (last && !(last.bare && current !== normalizePage(gameNav[k].home)) ? last : games[0]);
}

const NONE = { get: () => '', watch: () => () => {} };
/** gameOn, and again whenever another game is picked. The built page has the first one. */
export function useGameOn(key: string | null | undefined, current: string) {
  const s = SERIES[section(key)] ?? NONE;
  return gameOn(key, current, useSyncExternalStore(s.watch, s.get, NONE.get));
}

/** The menu of one game: its own where it has one, else the series' without the other games' pages. */
export function menuOf(key: string, game: SeriesGame): NavSection {
  const k = section(key), own = gameNav[`${k}/${game.id}`];
  if (own) return own;
  const mine = (icon?: string) => (icon && game.icons ? icon.replace(...game.icons) : icon);
  const groups = (gameNav[k].groups ?? []).map(g => ({ ...g, img: mine(g.img), icon: mine(g.icon), pages: g.pages.filter(p => !game.bare && (!p.only || p.only === game.id)).map(p => ({ ...p, icon: mine(p.icon) })), had: g.pages.length }));
  return { ...gameNav[k], groups: groups.filter(g => g.pages.length || !g.had) };
}

/** For the box that holds a menu: series.css colours the icons in it. */
export const dress = (game?: SeriesGame) => (game ? { className: ' in-series', style: { '--gc': game.color, '--gf': game.tint ?? 'none' } as CSSProperties } : { className: '' });
