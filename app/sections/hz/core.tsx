// What every Horizon page shares: which of the two games it is about, Sony's pictures and one Page with those settings.
// The lists and boxes are Assassin's Creed's (../ac/ac.css); what only Horizon has is in hz.css.
import { useEffect } from 'react';
import { withBase } from '~/shell/paths';
import { Page, useStored, type PageProps } from '~/sections/aaa';
import '../ac/ac.css';
import './hz.css';
import { HZ, HZ_GAMES } from './pages';

export type HzId = 'forbidden-west' | 'zero-dawn';
/** The game of an address: /horizon/zero-dawn/shield-weaver. */
export const hzOf = (path: string) => HZ_GAMES.find(g => path.includes(`/${HZ}/${g.id}/`)) ?? HZ_GAMES[0];

type Props = Omit<PageProps, 'game' | 'art'> & { game: HzId; /** The banner's picture: the page's own (its card on Discover, 960px wide or more), or 1 to 8 of the gallery. */ art: number | string; /** The part of it to keep in view: "50% 30%". */ at?: string };
export function HzPage({ game, art, at, sources = [], className = '', ...p }: Props) {
  const [, save] = useStored(`pc-aaa-${HZ}-game`, '');
  useEffect(() => save(game), [game]); // so Discover opens on it
  const src = `/aaa/home/${game}/${typeof art === 'number' ? art : 'p/' + art}.webp`;
  return <Page {...p} game={`${HZ}/${game}`} className={`ac hz ${className}`.trim()} sources={[...sources, ['Banner picture: PlayStation', `https://www.playstation.com/en-us/games/horizon-${game}/`]]}
    art={<img key={src} className="pb-art" src={withBase(src)} alt="" decoding="async" fetchPriority="high" style={at ? { objectPosition: at } : undefined} />} />;
}
