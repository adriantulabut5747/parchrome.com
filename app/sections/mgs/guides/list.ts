// Every Metal Gear guide in reading order. `of`: the one game it is about; without it, both.
import type { GuideCard } from '~/sections/aaa';
import { HOME, pic, type Which } from '../core';

export interface MgCard extends GuideCard { slug: string; of?: Which }
const g = (slug: string, title: string, sub: string, img: string, of?: Which): MgCard => ({ slug, href: `${HOME}/guides/${slug}`, title, sub, img: pic(img + '-s'), of });
export const GUIDES: MgCard[] = [
  g('play-order', 'Which Metal Gear first', 'The story order of the whole series, with no spoilers.', 'v8'),
  g('before-you-start', 'Before you start', 'Short tips for both games. No spoilers.', 'd4'),
  g('common-mistakes', 'Common mistakes', 'What new players get wrong, and what it costs.', 'd8'),
  g('where-players-stop', 'Where players stop', 'The hard spots, by the numbers.', 'd7'),
  g('coming-back', 'Coming back', 'The buttons and the story so far.', 'v3'),
  g('delta-stealth', 'Stealth in Snake Eater', 'Colors, footsteps and CQC, made simple.', 'd6', 'delta'),
  g('delta-healing', 'Food and healing', 'Every wound, and what cures it.', 'd5', 'delta'),
  g('delta-last-chances', 'Last chances', 'Everything you can lose, before you lose it.', 'd9', 'delta'),
  g('delta-tips', 'Hidden tips for Delta', 'What the game never tells you.', 'd10', 'delta'),
  g('delta-second-run', 'Difficulty and New Game+', 'What to pick, and what carries over.', 'd1', 'delta'),
  g('delta-foxhound', 'The FOXHOUND rank', 'A plan for the hardest title.', 'd2', 'delta'),
  g('v-stealth', 'Stealth in MGS V', 'Look first, sleep second, never the same trick twice.', 'v4', 'v'),
  g('v-shortcuts', 'Shortcuts in MGS V', 'Fast travel, quick exits and less waiting.', 'v1', 'v'),
  g('v-side-ops', 'The best Side Ops', 'Which of the 157 are worth your time.', 'v7', 'v'),
  g('v-quiet', 'Quiet, start to finish', 'Get her, raise her bond and keep her.', 'v5', 'v'),
  g('v-tips', 'Hidden tips for MGS V', 'Small tricks that change how you play.', 'v6', 'v'),
  g('v-true-ending', 'The real ending', 'The road to the hidden Mission 46.', 'v2', 'v'),
];
export const guide = (slug: string) => GUIDES.find(x => x.slug === slug)!;
export const pickGuides = (...slugs: string[]) => slugs.map(guide);
const V = ['before-you-start', 'v-stealth', 'v-shortcuts', 'v-side-ops', 'v-quiet', 'v-tips', 'v-true-ending', 'where-players-stop'];
const DELTA = ['before-you-start', 'delta-stealth', 'delta-healing', 'delta-last-chances', 'delta-tips', 'delta-second-run', 'delta-foxhound', 'where-players-stop'];
/** The next three in reading order, for the game the visitor is on. */
export function nextGuides(slug: string, w: Which) {
  const row = w === 'v' ? V : DELTA, at = row.indexOf(slug), from = at < 0 ? 0 : at + 1;
  return [0, 1, 2].map(i => guide(row[(from + i) % row.length]));
}
/** The guides for one game: its own and the ones for both. */
export const guidesOf = (w: Which) => GUIDES.filter(x => !x.of || x.of === w);
