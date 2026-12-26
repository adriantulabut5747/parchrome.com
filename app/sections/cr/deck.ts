// A deck you are putting together: its special slots, and reading one from a link. No page code, so the tests read it alone.
import type { Card } from './core';

export type Slot = [number, number]; // a card and its form: 0 normal, 1 evolution, 2 hero
const TOWERS = 159000000;
export const canEvo = (c: Card) => ((c.evo || 0) & 1) === 1;
export const canHero = (c: Card) => ((c.evo || 0) & 2) === 2;

/** Why a card can't take a slot right now ('' = it can): at most 2 evolutions, 2 heroes and 3 special cards in all. */
export function blocked(deck: Slot[], id: number, slot: number) {
  const s = deck.filter(c => c[0] !== id), evo = s.filter(c => c[1] === 1).length, hero = s.filter(c => c[1] === 2).length;
  if (evo + hero >= 3) return 'All 3 special slots are taken';
  if (slot === 1 && evo >= 2) return 'Both evolution slots are taken';
  if (slot === 2 && hero >= 2) return 'Both hero slots are taken';
  return '';
}
export const withSlot = (deck: Slot[], id: number, slot: number): Slot[] => {
  const s = slot && blocked(deck, id, slot) ? 0 : slot;
  return deck.map(c => (c[0] === id ? [id, s] : c));
};

/** The deck in a link: ours (?deck=1,2&slots=1,0&tt=9) or the game's own (deck=1;2&slots=1;0&tt=9). Every value is checked: it comes from anywhere. */
export function readDeck(text: string, byId: Map<number, Card>): { deck: Slot[]; tower?: number } {
  const list = (k: string) => (text.replace(/%3B|%2C/gi, ',').match(new RegExp(`[?&]${k}=([\\d,;]+)`))?.[1] || '').split(/[,;]/).filter(Boolean).map(Number);
  const slots = list('slots'), tower = list('tt')[0];
  let deck: Slot[] = [];
  list('deck').forEach((id, i) => {
    const c = byId.get(id);
    if (!c || id >= TOWERS || deck.length >= 8 || deck.some(x => x[0] === id)) return;
    deck.push([id, 0]);
    deck = withSlot(deck, id, slots[i] === 1 && canEvo(c) ? 1 : slots[i] === 2 && canHero(c) ? 2 : 0);
  });
  return { deck, tower: tower >= TOWERS && byId.has(tower) ? tower : undefined };
}
