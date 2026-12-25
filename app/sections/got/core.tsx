// What every Ghost of Tsushima page shares: the game's key, the day its facts were checked, the official pictures and
// one Page wrapper that names the middle buttons "Xbox controller on PC" (the game never came out on Xbox).
import type { ReactNode } from 'react';
import { Guide, Page, to, type GuidePart, type PageProps, type Photo, type Source } from '~/sections/aaa';
import SRC from './data/sources.json';
import TITLES from './data/source-titles.json';
import './got.css';

export const GOT = 'ghost-of-tsushima';
export const HOME = '/ghost-of-tsushima';
export const CHECKED = '2026-12-25';
export const XBOX = 'Xbox controller on PC';

/** Sony's own pictures from the PlayStation Store page of the Director's Cut, cut free of the black film bars Sony
 *  put around them, in public/aaa/ghost-of-tsushima/photos: the full one and a small one ("-s", 720 wide). */
export const P = { bridge: 'bridge', lilies: 'lilies', coast: 'coast', ride: 'ride', duel: 'duel', temple: 'temple', iki: 'iki' } as const;
export const pic = (k: keyof typeof P, small = false) => `/aaa/ghost-of-tsushima/photos/${P[k]}${small ? '-s' : ''}.webp`;
/** Sony's pictures are from the PlayStation Store page; the Iki one is from Sucker Punch's post on the PlayStation Blog. */
export const SONY = { name: 'Sony Interactive Entertainment, PlayStation Store and PlayStation Blog', href: 'https://store.playstation.com/en-us/concept/235227' };
const photo = (k: keyof typeof P, alt: string): Photo => ({ src: pic(k), small: pic(k, true), alt });
export const PHOTOS: Photo[] = [
  photo('lilies', 'Jin in a straw hat stands in a field of red spider lilies at sunset, a torii gate and riders beyond'),
  photo('bridge', 'Jin in a straw hat and cape crosses a rope bridge under purple wisteria'),
  photo('coast', 'A tall rock island rises out of a turquoise bay while Jin watches from the grass'),
  photo('ride', 'Riding through a golden field toward the low sun, smoke rising from a village'),
  photo('duel', 'Two swordsmen face each other on a carpet of red maple leaves'),
  photo('temple', 'A temple courtyard with a great bronze Buddha, raked gravel and red maples'),
  photo('iki', 'Sunset over a rock tower off the coast of Iki Island, a lone pine on the cliff'),
];
/** The art of each page's banner, one of Sony's pictures. */
export const ART = (k: keyof typeof P) => pic(k);

type GotProps = Omit<PageProps, 'game' | 'checked' | 'xboxName'> & { checked?: string; children: ReactNode };
/** A Ghost of Tsushima page: the shared Triple A frame with this game's settings. */
export const GotPage = ({ checked = CHECKED, className = '', ...p }: GotProps) => <Page game={GOT} checked={checked} xboxName={XBOX} className={('got-page ' + className).trim()} {...p} />;

export const src = (...list: Source[]) => list;

const SITE: Record<string, string> = {
  'powerpyx.com': 'PowerPyx', 'fextralife.com': 'Fextralife wiki', 'gamespot.com': 'GameSpot', 'gamesradar.com': 'GamesRadar', 'pushsquare.com': 'Push Square',
  'samurai-gamers.com': 'Samurai Gamers', 'gamerguides.com': 'Gamer Guides', 'gamepressure.com': 'Gamepressure', 'gamingbolt.com': 'GamingBolt', 'thegamer.com': 'TheGamer',
  'sportskeeda.com': 'Sportskeeda', 'fandom.com': 'Ghost of Tsushima fan wiki', 'collider.com': 'Collider', 'segmentnext.com': 'SegmentNext', 'playstation.com': 'PlayStation',
  'nexusmods.com': 'Nexus Mods', 'nixxes.com': 'Nixxes', 'steamdb.info': 'SteamDB', 'wikipedia.org': 'Wikipedia', 'twinfinite.net': 'Twinfinite', 'kotaku.com': 'Kotaku',
  'gameskinny.com': 'GameSkinny', 'steamdeckhq.com': 'Steam Deck HQ', 'digitec.ch': 'Digitec', 'beebom.com': 'Beebom', 'pcgamer.com': 'PC Gamer', 'epicgames.com': 'Epic Games Store',
  'medium.com': 'SuperJump', 'tomsguide.com': "Tom's Guide", 'svg.com': 'SVG', 'siliconera.com': 'Siliconera', 'culturedvultures.com': 'Cultured Vultures', 'dotesports.com': 'Dot Esports',
  'avclub.com': 'The A.V. Club', 'usgamer.net': 'USgamer', 'hyperx.com': 'HyperX', 'tvtropes.org': 'TV Tropes', 'androidcentral.com': 'Android Central', 'gamespark.jp': 'Game*Spark',
  'progameguides.com': 'Pro Game Guides', 'gematsu.com': 'Gematsu', 'gameinformer.com': 'Game Informer', 'keyboardista.pages.dev': 'Keyboardista', 'tutorialtactic.com': 'TutorialTactic',
  'gamingonlinux.com': 'GamingOnLinux', 'primagames.com': 'Prima Games', 'gamerant.com': 'Game Rant', 'shacknews.com': 'Shacknews', 'inverse.com': 'Inverse',
};
/** A source's name from its address: the site, then the page's own words. */
/** Every source's own title, written by hand in data/source-titles.json; a new address without one falls back to its site and path. */
const TITLE = TITLES as Record<string, string>;
export function named(url: string): Source {
  if (TITLE[url]) return [TITLE[url], url];
  const u = new URL(url), host = u.hostname.toLowerCase().replace(/^www\./, ''), site = Object.entries(SITE).find(([d]) => host.endsWith(d))?.[1] ?? host;
  const last = decodeURIComponent(u.pathname.split('/').filter(x => x && !/^\d|^z[0-9a-f]{4,}$|^1100-/.test(x)).pop() ?? '').replace(/^ghost-of-tsushima-?/i, '').replace(/[-+_]/g, ' ').replace(/\.html?$/, '').trim();
  return [last ? `${site}: ${last[0].toUpperCase()}${last.slice(1)}` : site, url];
}
/** Sources from a data file's list of addresses, one per page, sorted by site. */
/** One line per page: two addresses of the same page share a title, so the title keeps one. */
export const sources = (urls: readonly string[]) => [...new Map(urls.map(named).map(x => [x[0], x])).values()].sort((a, b) => a[0].localeCompare(b[0]));

type GuideProps = Omit<PageProps, 'game' | 'checked' | 'xboxName' | 'children' | 'hero' | 'sources'> & { parts: readonly GuidePart[]; lead?: ReactNode; after?: ReactNode; checked?: string; sources: readonly number[] };
/** A Ghost of Tsushima guide. `sources` are places in data/sources.json's guides list. */
export const GotGuide = ({ checked = CHECKED, sources: n, className = '', ...p }: GuideProps) => <Guide game={GOT} checked={checked} xboxName={XBOX} className={('got-page ' + className).trim()} sources={sources(n.map(i => SRC.guides[i]))} {...p} />;

/** A link inside this game: <Go href="guides/lethal">, with the site's base path on the test site. */
export const Go = ({ href, children }: { href: string; children: ReactNode }) => <a {...to(href.startsWith('/') || href.startsWith('http') ? href : `${HOME}/${href}`)}>{children}</a>;
