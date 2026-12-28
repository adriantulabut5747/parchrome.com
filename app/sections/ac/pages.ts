// Every Assassin's Creed page but Discover. Each game has its own folder with a pages.json: one entry there makes the page's
// address, its row in the menu, on the lobby and in the search, and its title, so nothing is typed twice and two people can work
// on two games at once. The page itself is routes/ac/<game>/<slug>.tsx. Resources, Tools and Archive come by themselves with
// the first page in them.
import blackFlag from './black-flag/pages.json';
import mirage from './mirage/pages.json';
import odyssey from './odyssey/pages.json';
import shadows from './shadows/pages.json';
import valhalla from './valhalla/pages.json';

export const AC = 'assassins-creed';
export interface AcPage {
  /** /assassins-creed/<game>/<slug> */ slug: string; group: 'Resources' | 'Tools' | 'Archive'; name: string;
  /** A line drawing in a 24 box, or a picture's address. */ icon: string; sub: string; /** More words the search finds it by. */ k?: string;
  title: string; description: string;
}
/** Newest first, like the switch. */
export const AC_GAMES: readonly { id: string; name: string; pages: readonly AcPage[] }[] = [
  { id: 'black-flag', name: 'Black Flag', pages: blackFlag as AcPage[] }, { id: 'shadows', name: 'Shadows', pages: shadows as AcPage[] },
  { id: 'mirage', name: 'Mirage', pages: mirage as AcPage[] }, { id: 'valhalla', name: 'Valhalla', pages: valhalla as AcPage[] },
  { id: 'odyssey', name: 'Odyssey', pages: odyssey as AcPage[] },
];

const D = {
  Discover: '<path d="M4 11l8-7 8 7v8.5a.5.5 0 0 1-.5.5H15v-6H9v6H4.5a.5.5 0 0 1-.5-.5z"/>',
  Resources: '<path d="M4 8h16v12H4zM9 8V5h6v3M4 13h16M12 11.500v3"/>',
  Tools: '<path d="M4 5h7v6H4zM13 5h7v6h-7zM4 13h7v6H4zM13 13h7v6h-7z"/>',
  Archive: '<path d="M4 8.500h16V20H4zM3 4.500h18v4H3zM9.500 12h5"/>',
};
const ABOUT = { Resources: 'What to get first and what the game doesn’t tell you', Tools: 'Free tools that work with your own game', Archive: 'Everything to look up' };
const at = (game: string, slug: string) => `/${AC}/${game}/${slug}`;
const hubs = (pages: readonly AcPage[]) => (['Resources', 'Tools', 'Archive'] as const).filter(g => pages.some(p => p.group === g));

/** The menu of each game, for shell/nav.ts: "assassins-creed/odyssey". */
export const AC_NAV = Object.fromEntries(AC_GAMES.map(({ id, name, pages }) => [`${AC}/${id}`, {
  name, home: `/${AC}/`, groups: [
    { name: 'Discover', link: `/${AC}/?game=${id}`, icon: D.Discover, pages: [] },
    ...hubs(pages).map(g => ({ name: g, link: at(id, g.toLowerCase()) + '/', icon: D[g], pages: pages.filter(p => p.group === g).map(p => ({ name: p.name, link: at(id, p.slug), icon: p.icon, sub: p.sub })) })),
  ],
}]));

/** The same pages for legacy/allPages.ts, which gives each address its layout and title. */
export const AC_ADDED = AC_GAMES.flatMap(({ id, name, pages }) => [
  ...hubs(pages).map(g => ({ path: at(id, g.toLowerCase()) + '/', key: `${AC}/${id}/${g.toLowerCase()}/index`, title: `Assassin's Creed ${name} ${g} | Parchrome`, description: `${ABOUT[g]} for Assassin's Creed ${name}: ${pages.filter(p => p.group === g).map(p => p.name).join(', ')}.` })),
  ...pages.map(p => ({ path: at(id, p.slug), key: `${AC}/${id}/${p.slug}`, title: p.title, description: p.description })),
].map(p => ({ from: `/${AC}/`, gameNav: `${AC}/${id}`, ...p })));
