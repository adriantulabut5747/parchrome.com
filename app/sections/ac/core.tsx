// What every Assassin's Creed page shares: which of the five games it is about, Ubisoft's pictures and one Page with those settings.
import { useEffect } from 'react';
import { withBase } from '~/shell/paths';
import { Page, useStored, type PageProps } from '~/sections/aaa';
import { AC, AC_GAMES } from './pages';
import './ac.css';

export type AcId = 'black-flag' | 'shadows' | 'mirage' | 'valhalla' | 'odyssey';
/** The game of an address: /assassins-creed/odyssey/endings. */
export const acOf = (path: string) => AC_GAMES.find(g => path.includes(`/${AC}/${g.id}/`)) ?? AC_GAMES[0];

type Props = Omit<PageProps, 'game' | 'art'> & { game: AcId; /** The banner's picture, 1 to 8 of the lobby's gallery, or an address. */ art: number | string; /** The part of it to keep in view: "50% 30%". */ at?: string };
export function AcPage({ game, art, at, sources = [], className = '', ...p }: Props) {
  const [, save] = useStored(`pc-aaa-${AC}-game`, '');
  useEffect(() => save(game), [game]); // so Discover opens on it
  const src = typeof art === 'number' ? `/aaa/home/${game}/${art}.webp` : art;
  return <Page {...p} game={`${AC}/${game}`} className={`ac is-${game} ${className}`.trim()} sources={[...sources, ['Banner picture: Ubisoft, on Steam', 'https://store.steampowered.com/franchise/assassinscreed']]}
    art={<img key={src} className="pb-art" src={withBase(src)} alt="" decoding="async" fetchPriority="high" style={at ? { objectPosition: at } : undefined} />} />;
}
