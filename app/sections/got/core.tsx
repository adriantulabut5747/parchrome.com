// What every Ghost of Tsushima page shares: the game's key, the day its facts were checked, the official pictures and
// one Page wrapper that names the middle buttons "Xbox controller on PC" (the game never came out on Xbox).
import type { ReactNode } from 'react';
import { Guide, Page, to, type GuidePart, type PageProps, type Photo, type Source } from '~/sections/aaa';
import { withBase } from '~/shell/paths';
import SRC from './data/sources.json';
import TITLES from './data/source-titles.json';
import './got.css';

export const GOT = 'ghost-of-tsushima';
export const HOME = '/ghost-of-tsushima';
export const CHECKED = '2026-12-25';
export const XBOX = 'Xbox controller on PC';

/** Sony's own pictures in public/aaa/ghost-of-tsushima/photos, each a full one and a small one ("-s", 720 wide), cut free
 *  of the black film bars and the "Captured on PS4 Pro" line. The first seven are from the PlayStation Store page of the
 *  Director's Cut (the Iki one from Sucker Punch's Director's Cut post), the next seventeen from Sucker Punch's Photo
 *  Mode gallery on the PlayStation Blog, and the Legends art from PlayStation's own Legends page. */
const KEYS = ['bridge', 'lilies', 'coast', 'ride', 'duel', 'temple', 'iki', 'grass', 'flute', 'rider', 'bamboo', 'roof', 'ishikawa', 'traveler',
  'katana', 'fox', 'foxden', 'haiku', 'bird', 'vista', 'rope', 'swords', 'autumn', 'kurosawa', 'iki-flute', 'legends'] as const;
export type PicKey = typeof KEYS[number];
export const P = Object.fromEntries(KEYS.map(k => [k, k])) as { [K in PicKey]: K };
export const pic = (k: PicKey, small = false) => `/aaa/ghost-of-tsushima/photos/${P[k]}${small ? '-s' : ''}.webp`;
/** Sony's pictures: the PlayStation Store, PlayStation's Legends page and Sucker Punch's posts on the PlayStation Blog. */
export const SONY = { name: 'Sony Interactive Entertainment, PlayStation Store and PlayStation Blog', href: 'https://blog.playstation.com/2020/07/16/ghost-of-tsushima-photo-mode-gallery-and-tips-guide/' };
export const ALT: Record<PicKey, string> = {
  lilies: 'Jin in a straw hat stands in a field of red spider lilies at sunset, a torii gate and riders beyond',
  bridge: 'Jin in a straw hat and cape crosses a rope bridge under purple wisteria',
  coast: 'A tall rock island rises out of a turquoise bay while Jin watches from the grass',
  ride: 'Riding through a golden field toward the low sun, smoke rising from a village',
  duel: 'Two swordsmen face each other on a carpet of red maple leaves',
  temple: 'A temple courtyard with a great bronze Buddha, raked gravel and red maples',
  iki: 'Sunset over a rock tower off the coast of Iki Island, a lone pine on the cliff',
  grass: 'Jin as a dark shape in tall golden grass, his scarf blowing in the wind',
  flute: 'Jin plays his flute on a hilltop as the sun sets into the mist',
  rider: 'A rider on a hill of golden grass, the sun low behind the trees',
  bamboo: 'Jin on his horse in a bamboo forest at dusk',
  roof: 'Jin on a temple roof at night, raising his sword over a moonlit sea',
  ishikawa: 'Sensei Ishikawa close up, Jin in his clan armor behind him',
  traveler: 'Jin in his straw hat and travel clothes rides through a green forest',
  katana: 'Jin’s katana and tanto at his belt, a village far below',
  fox: 'A red fox looks back at the camera from a grey cliff',
  foxden: 'Jin kneels in the grass while a fox comes to him',
  haiku: 'Jin on a rock by the sea at sunset, a bent pine beside him',
  bird: 'A golden bird lands on Jin’s straw hat by a waterfall',
  vista: 'Jin on a rock high above a misty forest',
  rope: 'Jin walks a rope across a red sky',
  swords: 'Two sword hilts at Jin’s belt in black and white',
  autumn: 'Jin with his katana by a lake of golden leaves',
  kurosawa: 'Jin draws his bow in black and white, in the film mode',
  'iki-flute': 'Jin with his flute and bow on Iki Island at sunset',
  legends: 'A spirit’s face over a red torii gate, the key art of Ghost of Tsushima: Legends',
};
const photo = (k: PicKey): Photo => ({ src: pic(k), small: pic(k, true), alt: ALT[k] });
/** The lobby's photos, the best first. Thirteen fill the grid with the big first one, on phone and PC. */
export const PHOTOS: Photo[] = (['lilies', 'bridge', 'coast', 'flute', 'roof', 'haiku', 'foxden', 'bird', 'temple', 'rope', 'bamboo', 'kurosawa', 'iki'] as const).map(photo);
/** The art of each page's banner, one of Sony's pictures. */
export const ART = (k: PicKey) => pic(k);
/** One of Sony's pictures inside a page, with what it shows underneath. */
export const Fig = ({ k, note, side = false }: { k: PicKey; note?: ReactNode; side?: boolean }) => (
  <figure className={'got-fig' + (side ? ' got-fig-side' : '')}>
    <img src={withBase(pic(k, true))} alt={ALT[k]} width="720" height="374" loading="lazy" decoding="async" />
    <figcaption>{note ?? ALT[k]}<small>Picture: Sony Interactive Entertainment</small></figcaption>
  </figure>
);
/** A small line icon in a 24 box. */
export const Ico = ({ d, className = 'got-ico' }: { d: string; className?: string }) => <svg className={className} viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>;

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
