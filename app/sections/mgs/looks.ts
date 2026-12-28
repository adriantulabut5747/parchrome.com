// The painted icon of each part of a guide, and one of Konami's pictures for some: LOOKS[guide][part] = [icon, picture].
// Where both games have a part of the same name, "part:delta" is the one of Snake Eater Delta.
import type { Which } from './core';

type Look = readonly [icon: string, pic?: string];
export const LOOKS: Record<string, Record<string, Look>> = {
  'play-order': { two: ['play-order', 'd4'], release: ['clock'], story: ['tape', 'v4'], where: ['bag'] },
  'delta-last-chances': { how: ['save-files'], one: ['house', 'd6'], two: ['truck'], three: ['mushroom', 'd4'], four: ['door'], five: ['key', 'd2'], six: ['c4'] },
  'v-side-ops': { first: ['side-ops'], smith: ['rifle', 'v4'], money: ['diamond'], story: ['tape', 'v8'], fun: ['photo'] },
};
export const look = (slug: string, part: string, w: Which) => { const g = LOOKS[slug]; return g?.[part + ':' + w] ?? g?.[part]; };
