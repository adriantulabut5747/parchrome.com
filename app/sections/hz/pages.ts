// Every Horizon page but Discover, the way Assassin's Creed does it (../ac/pages.ts): one entry in the game's pages.json makes
// the page's address, its row in the menu, on Discover and in the search, and its title. The page itself is
// routes/hz/<game>/<slug>.tsx. Resources, Tools and Archive come by themselves with the first page in them.
import { ABOUT, hubs, type AcPage as HzPage } from '../ac/pages';
import forbiddenWest from './forbidden-west/pages.json';
import zeroDawn from './zero-dawn/pages.json';

export const HZ = 'horizon';
export const HZ_GAMES: readonly { id: string; name: string; pages: readonly HzPage[] }[] = [
  { id: 'forbidden-west', name: 'Forbidden West', pages: forbiddenWest as HzPage[] }, { id: 'zero-dawn', name: 'Zero Dawn', pages: zeroDawn as HzPage[] },
];
const at = (game: string, slug: string) => `/${HZ}/${game}/${slug}`;

/** The menu of each game, for shell/nav.ts: "horizon/zero-dawn". */
export const HZ_NAV = Object.fromEntries(HZ_GAMES.map(({ id, name, pages }) => [`${HZ}/${id}`, {
  name, home: `/${HZ}/`, groups: [
    { name: 'Discover', link: `/${HZ}/?game=${id}`, icon: '/aaa/nav/discover.svg', pages: [] },
    ...hubs(pages).map(g => ({ name: g, link: at(id, g.toLowerCase()) + '/', icon: `/aaa/nav/${g.toLowerCase()}.svg`, pages: pages.filter(p => p.group === g).map(p => ({ name: p.name, link: at(id, p.slug), icon: p.icon, sub: p.sub })) })),
  ],
}]));

/** The same pages for legacy/allPages.ts, which gives each address its layout and title. */
export const HZ_ADDED = HZ_GAMES.flatMap(({ id, name, pages }) => [
  ...hubs(pages).map(g => ({ path: at(id, g.toLowerCase()) + '/', key: `${HZ}/${id}/${g.toLowerCase()}/index`, title: `Horizon ${name} ${g} | Parchrome`, description: `${ABOUT[g]} for Horizon ${name}: ${pages.filter(p => p.group === g).map(p => p.name).join(', ')}.` })),
  ...pages.map(p => ({ path: at(id, p.slug), key: `${HZ}/${id}/${p.slug}`, title: p.title, description: p.description })),
].map(p => ({ from: `/${HZ}/`, gameNav: `${HZ}/${id}`, ...p })));
