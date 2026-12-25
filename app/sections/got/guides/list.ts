// The guides, newest first: the cards on the lobby and the guides page, and the menu order in game-nav.json.
import type { GuideCard } from '~/sections/aaa';
import { HOME, P, pic } from '../core';

const g = (slug: string, title: string, sub: string, img: keyof typeof P): GuideCard => ({ href: `${HOME}/guides/${slug}`, title, sub, img: pic(P[img], 640) });
export const GUIDE_CARDS: GuideCard[] = [
  g('before-you-start', 'Before you start', 'Short tips, no spoilers', 'bridge'),
  g('first-hours', 'The first hours', 'What to do first in Izuhara', 'lilies'),
  g('hidden-tips', 'Hidden tips', 'What the game never tells you', 'coast'),
  g('fastest-100', 'The fastest 100%', 'The order that wastes nothing', 'ride'),
  g('lethal', 'Lethal difficulty', 'What changes and how to win', 'duel'),
  g('iki-island', 'When to go to Iki', 'When it opens and what to bring', 'coast'),
  g('where-players-stop', 'Where players stop', 'The hard spots, by the numbers', 'duel'),
  g('common-mistakes', 'Common mistakes', 'What new players get wrong', 'temple'),
  g('coming-back', 'Coming back', 'A story recap and the controls', 'lilies'),
  g('photo-mode', 'Photo Mode and spots', 'The settings and the places', 'bridge'),
  g('new-game-plus', 'New Game+', 'What carries over', 'temple'),
  g('ghost-weapons', 'Skills and Ghost weapons', 'What to unlock first', 'ride'),
  g('tales-and-allies', 'Tales and allies', 'Every ally story and its reward', 'lilies'),
];
