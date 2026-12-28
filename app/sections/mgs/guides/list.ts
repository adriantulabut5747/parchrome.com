// The Metal Gear guides that are pages of their own. `of`: the one game it is about; without it, both.
import type { GuideCard } from '~/sections/aaa';
import { HOME, pic, type Which } from '../core';

export interface MgCard extends GuideCard { slug: string; of?: Which }
const g = (slug: string, title: string, sub: string, img: string, of?: Which): MgCard => ({ slug, href: `${HOME}/guides/${slug}`, title, sub, img: pic(img + '-s'), of });
export const GUIDES: MgCard[] = [
  g('play-order', 'Which Metal Gear first', 'The story order of the whole series, with no spoilers.', 'v8'),
  g('delta-last-chances', 'Last chances', 'Everything you can lose, before you lose it.', 'd9', 'delta'),
  g('v-side-ops', 'The best Side Ops', 'Which of the 157 are worth your time.', 'v7', 'v'),
];
/** What to read next: the other guides, for the game the visitor is on. */
export const nextGuides = (slug: string, w: Which) => GUIDES.filter(x => x.slug !== slug && (!x.of || x.of === w));
