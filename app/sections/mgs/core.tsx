// What every Metal Gear page shares: the two games and the switch between them, the day the facts were checked, Konami's
// pictures, and one Page wrapper with this game's settings.
import { useEffect } from 'react';
import { GameTabs, mapLink, Page, useGameTab, useStored, type PageProps, type Photo, type Source } from '~/sections/aaa';
import { withBase } from '~/shell/paths';
import './mg.css';

export const MG = 'metal-gear';
export const HOME = '/metal-gear';
export const CHECKED = '2026-12-25';

export type Which = 'v' | 'delta';
export const V = 'Metal Gear Solid V', DELTA = 'Snake Eater Delta';
const GAMES = [['v', <><span className="mg-full">{V}</span><span className="mg-brief">MGS V</span></>], ['delta', DELTA]] as const; // the full name doesn't fit beside the other on a phone
export const useWhich = () => useGameTab<Which>(MG, ['v', 'delta']);
/** The two tabs of every page that covers both games. */
export const Tabs = ({ which, pick }: { which: Which; pick: (w: Which) => void }) => <GameTabs label="Which Metal Gear" items={GAMES} value={which} pick={pick} />;
/** Over the title of a page about one of them. Opening it picks that game, so the map and the tools you go to next open on it. */
const Only = ({ game }: { game: Which }) => {
  const [, save] = useStored<Which>(`pc-aaa-${MG}-game`, 'v');
  useEffect(() => save(game), [game]);
  return <span className="mg-only">{game === 'v' ? V : DELTA}</span>;
};
/** A place on the map, in the right one of the two games. */
export const onMap = (id: string) => `${mapLink(MG, id)}&game=${id.startsWith('d-') ? 'delta' : 'v'}`;

/** Konami's own pictures, from the PlayStation Store: public/aaa/metal-gear/<id>.webp, and -s for the small one. */
export const pic = (id: string) => `/aaa/metal-gear/${id}.webp`;
const photo = (id: string, alt: string): Photo => ({ src: pic(id), small: pic(id + '-s'), alt });
export const KONAMI = {
  v: { name: 'Konami, on the PlayStation Store', href: 'https://www.playstation.com/en-us/games/metal-gear-solid-v-the-definitive-experience' },
  delta: { name: 'Konami, on the PlayStation Store', href: 'https://store.playstation.com/en-us/product/JP0101-PPSA15304_00-MGSDELTAMAINGAME' },
} as const;
export const PHOTOS: Record<Which, Photo[]> = {
  v: [
    photo('v5', 'Snake, Miller and Quiet with the staff of Mother Base'), photo('v7', 'Snake aims a rifle beside a hut in Africa'), photo('v6', 'Mother Base at night, with a drone overhead'), photo('v2', 'Skull Face in the rain, from Ground Zeroes'), photo('v1', 'The helipad of Camp Omega by day, from Ground Zeroes'),
    photo('v3', 'Running for the helicopter in the storm, from Ground Zeroes'), photo('v8', 'Snake and Miller side by side'), photo('v9', 'A soldier in a palace hall, from Metal Gear Online'), photo('v10', 'Snake with a squad in Metal Gear Online'),
  ],
  delta: [
    photo('d1', 'Snake takes aim in the jungle'), photo('d4', 'Hanging under the rope bridge at Dolinovodno while guards cross it'), photo('d6', 'Holding a guard in the mountains'), photo('d5', 'Crossing the swamp under a crocodile cap'), photo('d3', 'EVA with her goggles at night'),
    photo('d2', 'Crouching at Groznyj Grad with the camouflage menu open'), photo('d7', 'The fight with Volgin'), photo('d9', 'The Shagohod in the last chase'), photo('d10', 'Snake vs Monkey, the ape hunt on PlayStation and Steam'),
  ],
};

export type Props = Omit<PageProps, 'game' | 'art' | 'checked' | 'top'> & {
  checked?: string; /** The banner's picture: public/aaa/metal-gear/<art>.webp */ art?: string; /** The part of it to keep in view: "50% 30%". */ at?: string;
  /** The page's tabs, or the one game it is about. */ tabs?: PageProps['top']; only?: Which;
};
export const fill = ({ checked = CHECKED, art, at, tabs, only, sources = [], ...rest }: Props) => ({
  ...rest, game: MG, checked, top: tabs ?? (only ? <Only game={only} /> : undefined),
  sources: art ? [...sources, ['Banner picture: ' + KONAMI[art[0] === 'v' ? 'v' : 'delta'].name, KONAMI[art[0] === 'v' ? 'v' : 'delta'].href] as const] : sources,
  art: art && <img key={art} className="pb-art" src={withBase(pic(art))} alt="" decoding="async" fetchPriority="high" style={at ? { objectPosition: at } : undefined} />,
});
export const MgPage = (p: Props) => <Page {...fill(p)} />;

export const src = (...list: Source[]) => list;
