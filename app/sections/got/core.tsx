// What every Ghost of Tsushima page shares: the game's key, the day its facts were checked, the official pictures and
// one Page wrapper that names the middle buttons "Xbox controller on PC" (the game never came out on Xbox).
import type { ReactNode } from 'react';
import { Page, type PageProps, type Photo, type Source } from '~/sections/aaa';
import './got.css';

export const GOT = 'ghost-of-tsushima';
export const HOME = '/ghost-of-tsushima';
export const CHECKED = '2026-12-25';
export const XBOX = 'Xbox controller on PC';

/** Sony's own pictures from the PlayStation Store page of the Director's Cut, served by Sony at the size asked for. */
const ps = (id: string) => `https://image.api.playstation.com/vulcan/ap/rnd/202106/2421/${id}.jpg`;
export const pic = (id: string, w = 1920) => `${ps(id)}?w=${w}`;
export const SONY = { name: 'Sony Interactive Entertainment, PlayStation Store', href: 'https://store.playstation.com/en-us/concept/235227' };
export const P = {
  bridge: '9aEkJHtCUpzrb2Q0AnCVIcnP', lilies: 'l5YvmKvdOEQWtZhG8OvzuUZ3', coast: 'PwmZsqd06reQh2PeKCAcsTP6',
  ride: 'X3sBXPnfS1siCnwBuH3MbZgJ', duel: 'Xx08FFrFWxL8cXVxmGMaMRe1', temple: 'QrheFgIhKj2VW7FrQgpDOdcD',
} as const;
const photo = (k: keyof typeof P, alt: string): Photo => ({ src: pic(P[k]), small: pic(P[k], 800), alt });
export const PHOTOS: Photo[] = [
  photo('lilies', 'Jin in a straw hat stands in a field of red spider lilies at sunset, a torii gate and riders beyond'),
  photo('bridge', 'Jin in a straw hat and cape crosses a rope bridge under purple wisteria'),
  photo('coast', 'A tall rock island rises out of a turquoise bay while Jin watches from the grass'),
  photo('ride', 'Riding through a golden field toward the low sun, smoke rising from a village'),
  photo('duel', 'Two swordsmen face each other on a carpet of red maple leaves'),
  photo('temple', 'A temple courtyard with a great bronze Buddha, raked gravel and red maples'),
];
/** The art of each page's banner, one of Sony's pictures. */
export const ART = (k: keyof typeof P) => pic(P[k], 1600);

type GotProps = Omit<PageProps, 'game' | 'checked' | 'xboxName'> & { checked?: string; children: ReactNode };
/** A Ghost of Tsushima page: the shared Triple A frame with this game's settings. */
export const GotPage = ({ checked = CHECKED, ...p }: GotProps) => <Page game={GOT} checked={checked} xboxName={XBOX} {...p} />;

export const src = (...list: Source[]) => list;
