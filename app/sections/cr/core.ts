// Clash Royale: what every /clash-royale/ page shares (ported from cr-core.js, plan: docs/clash-royale-plan.md):
// card data, card pictures, deck maths, deck names and the game's copy-deck link.
// A deck everywhere = [[id] | [id, 1 = evolution / 2 = hero], ...] (the shape cr-decks.json uses).
import { withBase } from '~/shell/paths';
import { feedbackFirestore } from '~/shell/feedback';

export type Slot = [number] | [number, number];
export type Deck = Slot[];
export interface Card {
  id: number; name: string; rarity: string; elixir?: number; type?: string; evo?: number; hero?: number; icon?: string;
  games?: number; winRate?: number; usage?: number; evoGames?: number; heroGames?: number; [k: string]: unknown;
}
export interface CardsFile { updated: string; from?: string; to?: string; days?: number; battles?: number; games?: number; cards: Card[]; towers: Card[]; byId: Map<number, Card> }
export interface DeckRow { cards: Deck; tower?: number; games: number; wins?: number; winRate: number; usage?: number; [k: string]: unknown }
export interface DecksFile { updated: string; from?: string; to?: string; days?: number; battles: number; games: number; floor?: number; decks: DeckRow[] }

/** An address from the site root, with the base path when there is one. */
export const u = (p: string) => withBase(p);
export const num = (n: number) => Number(n).toLocaleString('en-US');

// .github/workflows/cr-meta.yml counts the newest battles every three hours and puts the files on this branch, so no new build is needed
const LIVE = 'https://raw.githubusercontent.com/adriantulabut5747/parchrome.com/cr-meta';
/** One of the three number files: the live one, or the copy the site was built with when that is newer or the only one. Rejects when there is neither. */
export async function json<T>(path: string): Promise<T> {
  const url = u(path), at = (d: unknown) => (d as { updated?: string } | null)?.updated ?? '';
  const [live, built] = await Promise.all([
    fetch(LIVE + path, { signal: AbortSignal.timeout(4000) }).then(r => (r.ok ? r.json() : null)).catch(() => null),
    (window.pcJSON ? window.pcJSON(url) : fetch(url).then(r => (r.ok ? r.json() : null))).catch(() => null),
  ]);
  const d = at(live) > at(built) ? live : built;
  return d == null ? Promise.reject(new Error('no ' + path)) : (d as T);
}

// cr-cards.json (scripts/cr-meta.mjs): every card + tower troop, keyed by id
let cardsP: Promise<CardsFile> | null = null;
let known: Map<number, Card> | undefined;
export const cards = () =>
  (cardsP ||= json<Omit<CardsFile, 'byId'>>('/cr-cards.json').then(d => ({ ...d, byId: (known = new Map([...d.cards, ...d.towers].map(c => [c.id, c]))) })))
    .catch(e => { cardsP = null; throw e; });

// pictures baked by scripts/cr-assets.py
export const img = (id: number, evo?: number) => u('/images/clash-royale/cards/' + id + (evo === 1 ? '-evo' : evo === 2 ? '-hero' : '') + '.webp');
/** An <img>'s src + its frame: rarity rim, evo / hero glow (cr.css "RARITY FRAMES"). Use after cards() has loaded. */
export const src = (id: number, evo?: number) => ({
  src: img(id, evo),
  'data-r': known?.get(id)?.rarity || 'common',
  'data-f': evo === 1 ? 'evo' : evo === 2 ? 'hero' : undefined,
});

// The game's deck order: its first slots hold the evolution / hero cards (slot 1 evo, slot 2 hero, then
// any other), then the rest cheapest first.
export const order = (deck: Deck, byId: Map<number, Card>): Deck => {
  const cost = (c: Slot) => byId.get(c[0])?.elixir ?? 99;
  const evo = deck.filter(c => c[1] === 1);
  const hero = deck.filter(c => c[1] === 2);
  const front = [evo.shift(), hero.shift(), ...evo, ...hero].filter(Boolean) as Deck;
  return front.concat(deck.filter(c => !c[1]).sort((a, b) => cost(a) - cost(b)));
};

// shortcut: Mirror has no fixed cost in the API, so it's left out of both numbers; fine until a Mirror deck clears the floor.
const costs = (deck: Deck, byId: Map<number, Card>) => deck.map(c => byId.get(c[0])?.elixir).filter((n): n is number => n != null);
export const avgElixir = (deck: Deck, byId: Map<number, Card>) => {
  const c = costs(deck, byId);
  return c.length ? c.reduce((a, b) => a + b, 0) / c.length : 0;
};
// the 4-card cycle = the 4 cheapest cards' cost (what it takes to get back to a card)
export const cycle = (deck: Deck, byId: Map<number, Card>) => costs(deck, byId).sort((a, b) => a - b).slice(0, 4).reduce((a, b) => a + b, 0);

// The game's own deck link. Supercell doesn't document it: the format comes from open-source deck tools
// (docs/clash-royale-plan.md 4c). slots: 1 = evolution; 2 for a hero form is a guess (it matches the battle
// log's evolutionLevel) until Adrian tests it in game. Pass the deck in order() order.
export const copyLink = (deck: Deck, tower?: number) =>
  'https://link.clashroyale.com/en/?clashroyale://copyDeck?deck=' + deck.map(c => c[0]).join(';') +
  '&slots=' + deck.map(c => c[1] || 0).join(';') + (tower ? '&tt=' + tower : '') + '&l=Royals';

// Phones open the game straight away; a computer can't, so it copies the link to send to a phone.
export const touch = () => typeof matchMedia === 'function' && matchMedia('(hover: none) and (pointer: coarse)').matches;
/** Opens or copies a deck; `said` gets "Link copied" / "Copy failed" for the key's label (computers only). */
export async function copyDeck(deck: Deck, tower: number | undefined, said?: (s: string) => void) {
  const link = copyLink(deck, tower);
  if (touch()) return void (location.href = link);
  let ok = false;
  try { await navigator.clipboard.writeText(link); ok = true; } catch { /* said below */ }
  said?.(ok ? 'Link copied' : 'Copy failed');
}

// ---- DECK NAMES (Oct 31 2026): what players call a deck = its win condition, plus the average elixir for
// cycle decks ("2.6 Hog", "3.0 X-Bow") or the card it's built around ("Giant Graveyard", "PEKKA Bridge Spam").
// The community's archetype names first, then the win condition + its biggest partner.
// style = the playstyle tray on the Decks page.
const SHORT: Record<string, string> = {
  'P.E.K.K.A': 'PEKKA', 'Mini P.E.K.K.A': 'Mini PEKKA', 'Electro Wizard': 'E-Wiz', 'Electro Giant': 'E-Giant',
  'Elite Barbarians': 'E-Barbs', 'Electro Dragon': 'E-Dragon', 'Three Musketeers': '3M', 'Hog Rider': 'Hog', 'Goblin Drill': 'Drill',
};
const short = (n: string) => SHORT[n] || n;
// win conditions, strongest claim first: [card, playstyle]
const WINCONS: [string, string][] = [
  ['X-Bow', 'siege'], ['Mortar', 'siege'], ['Lava Hound', 'beatdown'], ['Golem', 'beatdown'], ['Electro Giant', 'beatdown'],
  ['Three Musketeers', 'beatdown'], ['Graveyard', 'control'], ['Goblin Barrel', 'bait'], ['Skeleton Barrel', 'bait'],
  ['Royal Hogs', 'cycle'], ['Hog Rider', 'cycle'], ['Goblin Drill', 'cycle'], ['Royal Giant', 'beatdown'], ['Goblin Giant', 'beatdown'],
  ['Elixir Golem', 'beatdown'], ['Ram Rider', 'bridge'], ['Giant', 'beatdown'], ['Rune Giant', 'beatdown'], ['Minion Giant', 'beatdown'],
  ['Balloon', 'beatdown'], ['P.E.K.K.A', 'bridge'], ['Mega Knight', 'bridge'], ['Giant Skeleton', 'bridge'], ['Battle Ram', 'bridge'],
  ['Miner', 'control'], ['Wall Breakers', 'bait'], ['Royal Recruits', 'bridge'], ['Goblin Machine', 'bridge'], ['Boss Bandit', 'bridge'],
  ['Sparky', 'beatdown'], ['Suspicious Bush', 'bait'],
];
/** The playstyles above, as the filters name them. */
export const STYLES: [string, string][] = [['beatdown', 'Beatdown'], ['cycle', 'Cycle'], ['bridge', 'Bridge Spam'], ['siege', 'Siege'], ['bait', 'Bait'], ['control', 'Control']];
const RANK: Record<string, number> = { champion: 4, legendary: 3, epic: 2, rare: 1, common: 0 };
export interface DeckName { name: string; style: string; wincon: number | undefined; hasWin: boolean }
export const name = (deck: Deck, byId: Map<number, Card>): DeckName => {
  const cs = deck.map(c => byId.get(c[0])).filter((c): c is Card => !!c);
  const has = (n: string) => cs.some(c => c.name === n);
  const avg = avgElixir(deck, byId).toFixed(1);
  const wc = WINCONS.find(([n]) => has(n));
  const w = wc ? wc[0] : '';
  // the card the deck is built around: its best non-spell (3+ elixir) that isn't the win condition
  const partner = () => {
    const p = cs
      .filter(c => c.type !== 'spell' && c.name !== w && (c.elixir ?? 0) >= 3)
      .sort((a, b) => RANK[b.rarity] - RANK[a.rarity] || (b.elixir ?? 0) - (a.elixir ?? 0))[0];
    return p ? short(p.name) : '';
  };
  // hasWin = the deck has a real win condition (false = "X Control", whose wincon is just its first card)
  const out = (n: string, style: string): DeckName => ({ name: n.trim(), style, wincon: wc ? cs.find(c => c.name === w)!.id : cs[0]?.id, hasWin: !!wc });
  if (!wc) return out(partner() + ' Control', 'control');
  const bridge = ['Battle Ram', 'Bandit', 'Royal Ghost', 'Prince', 'Dark Prince'].some(has);
  if (w === 'Lava Hound') return out(has('Balloon') ? 'LavaLoon' : 'Lava Hound', 'beatdown');
  if (w === 'X-Bow' || (w === 'Mortar' && +avg <= 3.3)) return out(avg + ' ' + w, 'siege');
  if (w === 'Mortar') return out(partner() + ' Mortar', 'siege');
  if (w === 'Golem') return out(has('Night Witch') ? 'Golem Night Witch' : has('Lumberjack') ? 'Lumber Golem' : 'Golem Beatdown', 'beatdown');
  if (w === 'Electro Giant') return out('E-Giant ' + (has('Bowler') ? 'Bowler' : has('Tornado') ? 'Tornado' : partner()), 'beatdown');
  if (w === 'Three Musketeers') return out(has('Elixir Collector') ? '3M Pump' : '3M', 'beatdown');
  if (w === 'Graveyard') {
    const splash = ['Baby Dragon', 'Ice Wizard', 'Tornado', 'Bowler', 'Executioner', 'Wizard'].filter(has).length;
    return out(
      has('Giant') ? 'Giant Graveyard' : has('Freeze') ? 'Freezeyard' : has('Poison') && splash >= 2 ? 'Splashyard' : has('Poison') ? 'Graveyard Poison' : 'Graveyard',
      'control',
    );
  }
  if (w === 'Goblin Barrel') return out(has('Wall Breakers') && !has('Princess') ? 'Wall Breakers Bait' : 'Log Bait', 'bait');
  if (w === 'Skeleton Barrel') return out('Skeleton Barrel Bait', 'bait');
  if (w === 'Hog Rider' || w === 'Royal Hogs') {
    const n = short(w);
    if (has('Earthquake')) return out((w === 'Hog Rider' ? avg + ' ' : '') + n + ' EQ', 'cycle');
    if (has('Executioner')) return out(n + (has('Tornado') ? ' ExeNado' : ' Executioner'), 'cycle');
    if (has('Freeze')) return out(n + ' Freeze', 'cycle');
    return out(w === 'Hog Rider' ? avg + ' Hog' : n, 'cycle');
  }
  if (w === 'Goblin Drill') return out(avg + ' Drill', 'cycle');
  if (['Giant', 'Goblin Giant', 'Royal Giant', 'Rune Giant', 'Minion Giant', 'Elixir Golem'].includes(w)) {
    if (has('Sparky')) return out(short(w) + ' Sparky', 'beatdown');
    if (has('Prince') && has('Dark Prince')) return out(short(w) + ' Double Prince', 'beatdown');
    if (has('Rage')) return out(short(w) + ' Rage', 'beatdown');
    if (+avg <= 3.0) return out(avg + ' ' + short(w), 'cycle');
    return out(short(w) + ' ' + partner(), 'beatdown');
  }
  if (['P.E.K.K.A', 'Mega Knight', 'Giant Skeleton'].includes(w) && bridge) return out(short(w) + ' Bridge Spam', 'bridge');
  if (w === 'Battle Ram' && bridge) return out(has('Elixir Collector') ? 'Bridge Spam Pump' : 'Bridge Spam', 'bridge');
  return out(short(w) + ' ' + partner(), wc[1]);
};
// the evo / hero cards = the deck's variant line under its name
export const specials = (deck: Deck, byId: Map<number, Card>) => deck.filter(c => c[1]).map(c => (c[1] === 1 ? 'Evo ' : 'Hero ') + (byId.get(c[0])?.name || ''));
// one deck = one key whatever the order (likes): sorted ids, e = evo, h = hero
export const key = (deck: Deck) => deck.map(c => c[0] + (c[1] === 1 ? 'e' : c[1] === 2 ? 'h' : '')).sort().join('_');
// our own address for a deck: the Deck Builder with it loaded (share links + the edit pen)
export const builderLink = (deck: Deck, tower?: number) =>
  u('/clash-royale/deck-builder?deck=' + deck.map(c => c[0]).join(',') + '&slots=' + deck.map(c => c[1] || 0).join(',') + (tower ? '&tt=' + tower : ''));

/** Firestore (the feedback box's project; likes go in layoutLikes like the CoC cards), loaded on first use. */
export const firestore = () => feedbackFirestore();
