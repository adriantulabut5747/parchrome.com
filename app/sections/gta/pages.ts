// Every GTA IV and San Andreas page but Discover, the way Assassin's Creed does it (../ac/pages.ts): one entry in the game's
// pages.json makes the page's address, its row in the menu, on Discover and in the search, and its title. The page itself is
// routes/<game>/<slug>.tsx. Resources, Tools and Archive come by themselves with the first page in them.
import { ABOUT, hubs, type AcPage as GtaPage } from '../ac/pages';
import four from '../gta-4/pages.json';
import sanAndreas from '../gta-san-andreas/pages.json';

export const GTA_GAMES: readonly { id: string; name: string; pages: readonly GtaPage[] }[] = [
  { id: 'gta-4', name: 'GTA IV', pages: four as GtaPage[] }, { id: 'gta-san-andreas', name: 'GTA San Andreas', pages: sanAndreas as GtaPage[] },
];
const ICON = { Resources: '/aaa/nav/resources.svg', Tools: '/aaa/nav/tools.svg', Archive: '/aaa/nav/archive.svg' };

/** The menu of each game, for shell/nav.ts: "gta-4". */
export const GTA_NAV = Object.fromEntries(GTA_GAMES.map(({ id, name, pages }) => [id, {
  name, home: `/${id}/`, groups: [
    { name: 'Discover', link: `/${id}/`, icon: '/aaa/nav/discover.svg', pages: [] },
    ...hubs(pages).map(g => ({ name: g, link: `/${id}/${g.toLowerCase()}/`, icon: ICON[g], pages: pages.filter(p => p.group === g).map(p => ({ name: p.name, link: `/${id}/${p.slug}`, icon: p.icon, sub: p.sub })) })),
  ],
}]));

/** The same pages for legacy/allPages.ts, which gives each address its layout and title. */
export const GTA_ADDED = GTA_GAMES.flatMap(({ id, name, pages }) => [
  ...hubs(pages).map(g => ({ path: `/${id}/${g.toLowerCase()}/`, key: `${id}/${g.toLowerCase()}/index`, title: `${name} ${g} | Parchrome`, description: `${ABOUT[g]} for ${name}: ${pages.filter(p => p.group === g).map(p => p.name).join(', ')}.` })),
  ...pages.map(p => ({ path: `/${id}/${p.slug}`, key: `${id}/${p.slug}`, title: p.title, description: p.description })),
].map(p => ({ from: `/${id}/`, gameNav: id, ...p })));
