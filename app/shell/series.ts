// Some menus hold more than one game, with a switch on the page: Tekken 8 and 7, the Metal Gears, the Hollow Knights, the
// Assassin's Creeds, the Horizons and the GTAs. The menus on PC and phones say which one is on: its name, its picture and only
// its pages (Adrian, Dec 28 2026: "it should be specified here what tekken we playing ... change of icons"). The Triple A icons
// are one silver set for every game (the same day: "so that the whole 3a games is uniformed"); Tekken's two sets are its own.
import { useSyncExternalStore } from 'react';
import eight from '~/data/tekken.json';
import seven from '~/data/tekken7.json';
import { keep, stored, watch } from '~/sections/aaa/store';
import { GAME, SEVEN } from '~/sections/tekken/kept';
import { gameNav, type NavSection } from './nav';
import { normalizePage, underPrefix } from './paths';

export interface SeriesGame {
  /** What the switch saves. */ id: string; name: string; /** The series, or the rest of the title: a small line under the name. */ of?: string;
  /** Its small square picture, in public/aaa/series. */ pic: string;
  /** A set of icons of its own: [the usual folder, this game's]. */ icons?: [string, string];
  /** It has a lobby and nothing else yet. */ bare?: true;
  /** Its id is its address and its key in game-nav.json, beside the section's and not under it: /gta-4/. */ own?: true;
}
interface Series { games: SeriesGame[]; get: () => string; set: (id: string) => void; watch: (f: () => void) => () => void }

const series = (key: string, games: Omit<SeriesGame, 'pic'>[], at?: Pick<Series, 'get' | 'set' | 'watch'>): Series => {
  const kept = `pc-aaa-${key}-game`; // where aaa/GameTabs.tsx saves it
  return { games: games.map(g => ({ ...g, pic: `/aaa/series/${key}-${g.id}.webp` })), ...(at ?? { get: () => stored(kept, ''), set: id => keep(kept, id), watch: f => watch(kept, f) }) };
};
const AC = "Assassin's Creed", GTA = 'Grand Theft Auto';
/** By the section's key in game-nav.json. The first game is the one shown until another is picked. */
export const SERIES: Record<string, Series> = {
  tekken: series('tekken', [
    { id: '8', name: 'Tekken 8' },
    { id: '7', name: 'Tekken 7', icons: SEVEN },
  ], { get: GAME.get, set: id => GAME.set(id as '8' | '7'), watch: GAME.watch }),
  'metal-gear': series('metal-gear', [
    { id: 'v', name: 'MGS V', of: 'The Phantom Pain' },
    { id: 'delta', name: 'MGS Delta', of: 'Snake Eater' },
    { id: 'mgs4', name: 'MGS 4', of: 'Guns of the Patriots', bare: true },
  ]),
  'hollow-knight': series('hollow-knight', [{ id: 'hollow-knight', name: 'Hollow Knight' }, { id: 'silksong', name: 'Silksong', of: 'Hollow Knight' }]),
  horizon: series('horizon', [{ id: 'forbidden-west', name: 'Forbidden West', of: 'Horizon' }, { id: 'zero-dawn', name: 'Zero Dawn', of: 'Horizon' }]),
  'assassins-creed': series('assassins-creed', [
    { id: 'black-flag', name: 'Black Flag', of: AC }, { id: 'shadows', name: 'Shadows', of: AC }, { id: 'mirage', name: 'Mirage', of: AC },
    { id: 'valhalla', name: 'Valhalla', of: AC }, { id: 'odyssey', name: 'Odyssey', of: AC },
  ]),
  'gta-5': series('gta-5', [
    { id: 'gta-5', name: 'GTA V', of: GTA, own: true }, { id: 'gta-4', name: 'GTA IV', of: GTA, own: true },
    { id: 'gta-san-andreas', name: 'San Andreas', of: GTA, own: true },
  ]),
};

const OWN = Object.fromEntries(Object.entries(SERIES).flatMap(([k, s]) => s.games.filter(g => g.own).map(g => [g.id, k])));
const section = (key?: string | null) => { const k = (key ?? '').split('/')[0]; return OWN[k] ?? k; }; // "assassins-creed/odyssey" is a menu of its own, still in the series, and so is "gta-4"

/** The game a page's menus are for: the one its address names, the only one the page is about, or else the one picked last. */
export function gameOn(key: string | null | undefined, current: string, picked = SERIES[section(key)]?.get()): SeriesGame | undefined {
  const k = section(key), games = SERIES[k]?.games;
  if (!games) return;
  const by = (id?: string) => games.find(g => g.id === id);
  const only = gameNav[k].groups?.flatMap(g => g.pages).find(p => p.only && normalizePage(p.link) === current)?.only;
  const last = by(picked);
  return games.find(g => underPrefix(current, g.own ? '/' + g.id : `/${k}/${g.id}`)) ?? by(only) ?? (last && !(last.bare && current !== normalizePage(gameNav[k].home)) ? last : games[0]);
}

const NONE = { get: () => '', watch: () => () => {} };
/** gameOn, and again whenever another game is picked. The built page has the first one. */
export function useGameOn(key: string | null | undefined, current: string) {
  const s = SERIES[section(key)] ?? NONE;
  return gameOn(key, current, useSyncExternalStore(s.watch, s.get, NONE.get));
}

const ownMenu = (k: string, g: SeriesGame): NavSection | undefined => gameNav[g.own ? g.id : `${k}/${g.id}`];
/** The menu of one game: its own where it has one, else the series' without the other games' pages. */
export function menuOf(key: string, game: SeriesGame): NavSection {
  const k = section(key), own = ownMenu(k, game);
  if (own) return own;
  const mine = (icon?: string) => (icon && game.icons ? icon.replace(...game.icons) : icon);
  const groups = (gameNav[k].groups ?? []).map(g => ({ ...g, img: mine(g.img), icon: mine(g.icon), pages: g.pages.filter(p => !game.bare && (!p.only || p.only === game.id)).map(p => ({ ...p, icon: mine(p.icon) })), had: g.pages.length }));
  return { ...gameNav[k], groups: groups.filter(g => g.pages.length || !g.had) };
}

/** The same page under another address in another game of the series. */
const SAME: Record<string, string> = {
  'rare-cars': 'cars', shortcuts: 'controls', girlfriends: 'friends', 'choices-and-romance': 'choices',
  'weapons-and-outfits': 'gear', 'weapons-and-armor': 'gear', 'legendary-gear': 'gear',
};
const slug = (link: string) => { const s = normalizePage(link).split('/').pop()!; return SAME[s] ?? s; };
const FIGHTERS: Record<string, { id: string }[]> = { 8: eight.fighters, 7: seven.fighters };

export interface SeriesLink { game: SeriesGame; href: string }
/** The row of pictures under the name (SeriesRow.tsx): each game of the series, and this page in it, or its Discover where it has no such page. */
export function seriesLinks(key: string, current: string): SeriesLink[] | undefined {
  const k = section(key), series = SERIES[k];
  if (!series) return;
  const home = gameNav[k].home, listed = (gameNav[k].groups ?? []).flatMap(g => [{ link: g.link, only: undefined }, ...g.pages]).find(p => p.link && normalizePage(p.link) === current);
  const fighter = k === 'tekken' ? /^\/tekken\/(?:fighters|7)\/([^/]+)$/.exec(current)?.[1] : undefined;
  return series.games.map(game => {
    const own = ownMenu(k, game);
    if (own) {
      const all = (own.groups ?? []).flatMap(g => [g.link, ...g.pages.filter(p => !p.soon).map(p => p.link)]).filter(l => !!l) as string[];
      return { game, href: all.find(l => normalizePage(l) === current) ?? all.find(l => slug(l) === slug(current)) ?? all[0] };
    }
    if (fighter) return { game, href: FIGHTERS[game.id].some(f => f.id === fighter) ? `/tekken/${game.id === '7' ? '7' : 'fighters'}/${fighter}` : `/tekken/fighters/?game=${game.id}` };
    const here = underPrefix(current, '/' + k) && !game.bare && (!listed?.only || listed.only === game.id);
    return { game, href: `${here ? listed?.link ?? current : home}?game=${game.id}` };
  });
}

/** Another game on the page you are on: the page changes in place and its address says which one, as with the page's own switch. */
export function pickGame(key: string, id: string) {
  const u = new URL(location.href), s = SERIES[section(key)];
  for (const q of ['pin', 'kind']) u.searchParams.delete(q); // they point at something in the other game, and so does the hash
  if (id === s.games[0].id) u.searchParams.delete('game'); else u.searchParams.set('game', id);
  const hash = u.hash;
  u.hash = '';
  history.replaceState(history.state, '', u);
  if (hash) dispatchEvent(new HashChangeEvent('hashchange'));
  s.set(id);
}
