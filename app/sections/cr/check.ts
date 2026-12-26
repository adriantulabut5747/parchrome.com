// Deck Check: what a deck needs and which cards bring it. The cards are typed by hand (Dec 26 2026): a new card goes in its lists here.
// How much a need matters is not our opinion: it is how many of the top decks in cr-decks.json have it.
// Checked that day: a win condition, two cards that hit air and the rest of the first six are in 98 to 100% of them, a big spell or a building in half.
import type { Card, Deck } from './core';

const names = (s: string) => new Set(s.split(', '));
export interface Need { key: string; name: string; why: string; count: number; has: (c: Card) => boolean }
const by = (key: string, name: string, why: string, list: string, count = 1): Need => { const set = names(list); return { key, name, why, count, has: c => set.has(c.name) }; };

export const NEEDS: Need[] = [
  by('win', 'A way to win', 'A card that goes for the towers.', 'X-Bow, Mortar, Lava Hound, Golem, Electro Giant, Three Musketeers, Graveyard, Goblin Barrel, Skeleton Barrel, Royal Hogs, Hog Rider, Goblin Drill, Royal Giant, Goblin Giant, Elixir Golem, Ram Rider, Giant, Rune Giant, Minion Giant, Balloon, P.E.K.K.A, Mega Knight, Giant Skeleton, Battle Ram, Miner, Wall Breakers, Royal Recruits, Goblin Machine, Boss Bandit, Sparky, Suspicious Bush'),
  by('air', 'Two cards that hit air', 'One is easy to lose to a spell, and then a Balloon walks in.', 'Archers, Minions, Witch, Musketeer, Baby Dragon, Wizard, Spear Goblins, Minion Horde, Ice Wizard, Princess, Three Musketeers, Ice Spirit, Fire Spirit, Electro Spirit, Heal Spirit, Inferno Dragon, Mega Minion, Dart Goblin, Goblin Gang, Electro Wizard, Hunter, Executioner, Night Witch, Bats, Ram Rider, Zappies, Rascals, Flying Machine, Goblin Giant, Magic Archer, Electro Dragon, Firecracker, Archer Queen, Skeleton Dragons, Mother Witch, Phoenix, Little Prince, Goblinstein, Spirit Empress, Inferno Tower, Tesla, Goblin Hut, Furnace', 2),
  by('splash', 'Something for a swarm', 'A card on the field that hits many at once.', 'Valkyrie, Bomber, Baby Dragon, Wizard, Ice Wizard, Princess, Dark Prince, Witch, Bowler, Executioner, Electro Dragon, Firecracker, Magic Archer, Mega Knight, Bomb Tower, Sparky, Skeleton King, Royal Ghost, Skeleton Dragons, Goblin Demolisher, Mortar, Giant Skeleton, Furnace, Fire Spirit, Ice Spirit, Electro Spirit, Heal Spirit'),
  by('tank', 'Something for a tank', 'A card that stops a Giant or a Golem before the tower.', 'Mini P.E.K.K.A, P.E.K.K.A, Inferno Tower, Inferno Dragon, Hunter, Elite Barbarians, Barbarians, Minion Horde, Skeleton Army, Mighty Miner, Lumberjack, Prince, Three Musketeers, Cannon Cart, Goblin Gang, Goblins, Bandit, Boss Bandit, Berserker, Knight, Skeletons, Guards, Tesla, Cannon, Electro Wizard, Monk'),
  by('small', 'A small spell', 'Cheap help against goblins, skeletons and bats.', 'Zap, The Log, Arrows, Giant Snowball, Barbarian Barrel, Royal Delivery, Goblin Curse, Tornado, Vines'),
  { key: 'cheap', name: 'A cheap card', why: 'One or two elixir, so your best cards come back sooner.', count: 1, has: c => (c.elixir ?? 9) <= 2 },
  by('big', 'A big spell', 'It takes the last bit off a tower.', 'Fireball, Poison, Lightning, Rocket, Earthquake, Void'),
  by('building', 'A building', 'It pulls Hog Rider and the giants away from your towers.', 'Cannon, Inferno Tower, Bomb Tower, Tesla, Tombstone, Goblin Cage, Goblin Hut, Barbarian Hut, Furnace'),
];

export interface Result { need: Need; mine: Card[]; ok: boolean; share: number; must: boolean; tips: Card[] }
/** Every need against your deck. `share` = how many of the top decks (0 to 1) have it, `tips` = the most played cards that bring it. */
export function check(deck: number[], byId: Map<number, Card>, top: Deck[]): Result[] {
  const cards = (ids: number[]) => ids.map(id => byId.get(id)).filter((c): c is Card => !!c);
  const mine = cards(deck), decks = top.map(d => cards(d.map(c => c[0]))), used = [...byId.values()].filter(c => c.usage).sort((a, b) => b.usage! - a.usage!);
  return NEEDS.map(need => {
    const have = mine.filter(need.has), share = decks.length ? decks.filter(d => d.filter(need.has).length >= need.count).length / decks.length : 0;
    return { need, mine: have, ok: have.length >= need.count, share, must: share >= 0.75, tips: used.filter(c => need.has(c) && !deck.includes(c.id)).slice(0, 5) };
  });
}
