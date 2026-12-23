// Which Tekken addresses React draws: the lobby and the fighters' pages.

export const TEKKEN = '/tekken';

export function isRebuiltTekken(pathname: string): boolean {
  return /^\/tekken(\/fighters\/[a-z0-9-]+)?$/.test(pathname.toLowerCase().replace(/\.html$/, '').replace(/\/index$/, '').replace(/(.)\/$/, '$1'));
}
