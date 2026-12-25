// The guides, newest first: the cards on the lobby and the guides page, and the menu order in game-nav.json.
import type { GuideCard } from '~/sections/aaa';
import { HOME, pic, type PicKey } from '../core';

const g = (slug: string, title: string, sub: string, img: PicKey): GuideCard => ({ href: `${HOME}/guides/${slug}`, title, sub, img: pic(img, true) });
export const GUIDE_CARDS: GuideCard[] = [
  g('before-you-start', 'Before you start', 'Short tips, no spoilers', 'bridge'),
  g('first-hours', 'The first hours', 'What to do first in Izuhara', 'traveler'),
  g('hidden-tips', 'Hidden tips', 'What the game never tells you', 'bird'),
  g('fastest-100', 'The fastest 100%', 'The order that wastes nothing', 'rider'),
  g('lethal', 'Lethal difficulty', 'What changes and how to win', 'kurosawa'),
  g('iki-island', 'When to go to Iki', 'When it opens and what to bring', 'iki-flute'),
  g('where-players-stop', 'Where players stop', 'The hard spots, by the numbers', 'vista'),
  g('common-mistakes', 'Common mistakes', 'What new players get wrong', 'grass'),
  g('coming-back', 'Coming back', 'A story recap and the controls', 'flute'),
  g('photo-mode', 'Photo Mode and spots', 'The settings and the places', 'haiku'),
  g('new-game-plus', 'New Game+', 'What carries over', 'temple'),
  g('ghost-weapons', 'Skills and Ghost weapons', 'What to unlock first', 'roof'),
  g('tales-and-allies', 'Tales and allies', 'Every ally story and its reward', 'ishikawa'),
];
