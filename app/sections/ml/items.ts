// The shop: every item, what it is good for in plain words, what to buy against a team, and what a set of six adds up to.
// Prices, recipes, stats and effects are ml-items.json (node scripts/ml-meta.mjs items); the words here are ours.
import raw from '~/data/ml-items.json';
import { BEST, H, LANES, pick, ranked } from './data';

export type Kind = 'full' | 'boots' | 'bless' | 'part' | 'extra';
/** made: the items it is made of. by: the most played heroes who mostly build it. use: how often it is among a hero's first three items, to sort by. */
export interface Item { id: number; n: string; kind: Kind; shop: string; gold: number; made: number[]; stats: [string, string][]; pass: [string, string][]; by?: number[]; use?: number }
export const ITEMS = raw.items as unknown as Item[];
const BY = new Map(ITEMS.map(x => [x.id, x]));
export const item = (id: number) => BY.get(id)!;
export const itemSlug = (x: Item) => x.n.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-');
export const bySlug = (s: string | null) => ITEMS.find(x => itemSlug(x) === s);
export const intoOf = (id: number) => ITEMS.filter(x => x.made.includes(id));
/** The items of a hero's most used build, three or four; what only Floryn starts with can't be chosen. */
export const coreOf = (hero: number) => (raw.core as number[][])[hero].filter(id => fits(item(id)));
export const TAKEN = raw.taken;

/** One line per item: what it does for you and when to buy it. */
export const SAY: Record<number, string> = {
  2006: 'Every hit takes a slice of the health they have left. Strong early and against heroes with a lot of HP.',
  2008: 'Your hits slow them, and you attack faster the longer you keep hitting.',
  2009: 'Turns crit chance into attack speed and makes every third hit count three times. Buy it with items that work on hit.',
  2011: 'Press it and physical damage can’t touch you. The answer to marksmen and physical assassins.',
  2013: 'You hit harder the longer the fight goes on. For fighters who stay in.',
  2014: 'Finishes enemies on their last bit of health and grows with every kill. Buy it when you are ahead.',
  3001: 'Goes through armor. Buy it when their tanks stop feeling your hits.',
  3002: 'Heals you with every hit, and your crits make you attack faster.',
  3003: 'Makes every crit hit much harder, part of it as True Damage. Only worth it with more crit items.',
  3004: 'After a skill, your next basic attack hits harder and heals you. For heroes who mix skills and attacks.',
  3005: 'Every few seconds one attack jumps to three enemies. Clears minions fast.',
  3007: 'Your first hit after a quiet moment lands hard and slows them. For ambushes.',
  3008: 'The most Physical Attack in the shop, and even more against hurt enemies.',
  3009: 'Hit the same enemy five times in a row and you run much faster. For chasing.',
  3012: 'A shield catches you when your HP drops low. For heroes who get jumped on.',
  3013: 'Cuts their healing and shields by 40%. Buy it against healers.',
  3014: 'Your Ultimate also makes you run faster. For crit heroes who chase or need a way out.',
  3015: 'Goes through armor and lets you attack from farther away. For marksmen.',
  2106: 'Your mana keeps coming back and your skills are ready sooner. For mages who run dry.',
  2107: 'Press it and nothing can hurt you for two seconds. Buys time until your team arrives.',
  2108: 'Every basic attack deals extra magic damage. For mages who fight with basic attacks.',
  2112: 'Land enough magic damage on one hero and it takes 8% of the HP they have left. Good against tanks.',
  3101: 'Goes through magic defense. Buy it when they start buying magic defense.',
  3102: 'The most Magic Power in the shop. Buy it when you can save up for it.',
  3103: 'Heals you as you deal damage and makes long fights go your way.',
  3104: 'Your skills slow whoever they hit, up to three times over.',
  3105: 'Burns tanks and cuts healing by 40%. The mage’s answer to healers.',
  3106: 'After a skill, your next basic attack hits much harder. For mages who fight up close.',
  3108: 'A big shield that comes back after each fight. For mages who get attacked first.',
  3109: 'Every kill or assist brings your Ultimate back sooner.',
  3110: 'Every six seconds your next skill deals a second burst of damage.',
  3111: 'Every hit lowers their magic defense. Good early, before they buy any.',
  3112: 'Your heals and shields save teammates who are nearly dead. For healers.',
  3113: 'Health, mana and toughness that builds up as you deal damage. For mages in the middle of the fight.',
  2207: 'Sends basic attack damage back to the attacker. Buy it against marksmen, above all the ones who crit.',
  2208: 'You take less damage at low HP and hit harder the more hurt you are. For fighters and assassins.',
  2212: 'Every four seconds one attack slows them hard and makes you tougher for the rest of the match.',
  3201: 'Burns everyone close to you. Clears minions and jungle camps fast.',
  3202: 'The most HP in the shop, and it heals you quickly between fights.',
  3203: 'Enemies who hit you with skills lose Physical Damage. Buy it against fighters and assassins.',
  3204: 'Heals and shields on you work 25% better. Buy it if you heal yourself or have a healer.',
  3205: 'Takes a quarter off their magic damage right when it lands. Buy it against mages.',
  3206: 'Cuts healing and shields around you by 40% and makes you tougher in a crowd.',
  3207: 'You get up again after dying. Buy it late, as your last item.',
  3208: 'You get faster and hit harder as the fight goes on. For tanks and fighters who chase.',
  3210: 'Magic defense that grows with every hit you take. Buy it against mages who hit again and again.',
  3212: 'Slows the attacks of anyone who hits you and heals you when you are low. Buy it against fast attackers.',
  2301: 'Armor that grows while you are being hit. Against marksmen and physical fighters.',
  2302: 'Stuns and slows let go of you sooner. Against mages and teams that stun a lot.',
  2303: 'Your skills are ready sooner. For anyone who lives on skills.',
  2304: 'More magic damage early on. For mages.',
  2305: 'You attack faster. For marksmen and anyone who lives on basic attacks.',
  2306: 'The fastest boots in the shop, and slows hold you less. For roaming between lanes.',
  2308: 'Mana back from every minion. For mages who run out of it.',
  1411: 'Retribution on an enemy hero steals their speed for a moment. For chasing.',
  1412: 'Retribution on an enemy hero steals their attack for a moment. For duels.',
  1413: 'Retribution on an enemy hero steals their HP. For tanky junglers.',
  1511: 'Press it to hide everyone near you and run 40% faster for 5 seconds, once a minute. For starting fights.',
  1512: 'Teammates near you get 20 Physical and Magic Defense, all the time.',
  1513: 'Every 15 seconds your next heal or shield also gives 400 HP to the teammate who needs it most.',
  1514: 'Walking makes you faster and charges a hit. From half a charge on, your next attack or skill deals extra True Damage.',
  1010: 'Two minutes of extra attack. Buy it again and again once all six slots are full.',
  1110: 'Two minutes of extra Magic Power. Buy it again and again once all six slots are full.',
  1210: 'Two minutes of extra HP. Buy it again and again once all six slots are full.',
  1111: 'Your team’s Jawhead can’t throw you.', 1113: 'Lets your team’s Jawhead throw you again.',
  1112: 'Your team’s Cecilion can’t pull you into his dance.', 1114: 'Lets your team’s Cecilion dance with you again.',
  10001: 'Floryn starts with it and it takes one of her slots.', 10003: 'Floryn gives it to a teammate. It takes no slot.',
};
const JUNGLE = 'Free with your boots when you carry Retribution. It wakes up after 5 creeps, kills or assists together.';
const ROAM = 'Free with your boots, for the one who roams. It wakes up once it has earned you 1,000 gold.';
/** Where a blessing comes from; every other item has a price. */
export const free = (x: Item) => (x.kind !== 'bless' ? '' : x.shop === 'Jungle' ? JUNGLE : ROAM);

export const GROUPS: { k: string; name: string; note?: string; list: Item[] }[] = [
  ...['Attack', 'Magic', 'Defense'].map(k => ({ k, name: k, list: ITEMS.filter(x => x.kind === 'full' && x.shop === k) })),
  { k: 'Boots', name: 'Boots', list: ITEMS.filter(x => x.kind === 'boots') },
  { k: 'Boots', name: 'Blessings', note: 'Free with your boots', list: ITEMS.filter(x => x.kind === 'bless') },
  { k: 'Parts', name: 'Parts', note: 'What the others are made of', list: ITEMS.filter(x => x.kind === 'part') },
  { k: 'Parts', name: 'Potions and extras', list: ITEMS.filter(x => x.kind === 'extra') },
];
export const SHELVES = ['All', 'Attack', 'Magic', 'Defense', 'Boots', 'Parts'];
// what players call it, and what the shop calls it
const ALSO: Record<string, string> = { cdr: 'cooldown', armor: 'physical defense', armour: 'physical defense', 'anti heal': 'lifebane', antiheal: 'lifebane', 'anti-heal': 'lifebane', health: 'hp', 'crit rate': 'crit chance', crit: 'crit chance', attack: 'physical attack', damage: 'physical attack', physical: 'physical attack', ad: 'physical attack', magic: 'magic power', ap: 'magic power', speed: 'movement speed', penetration: 'physical penetration' };
const typed = (q: string) => q.trim().toLowerCase().replace(/’/g, "'"); // an iPhone types the curly one
/** The stat a search asks for, if it asks for one: its number then stands on every card. */
export const statOf = (q: string) => { const w = ALSO[typed(q)] ?? typed(q); return w.length > 1 && ITEMS.some(x => statIn(x, w)) ? w : ''; };
export const statIn = (x: Item, stat: string) => (x.stats.find(s => s[0].toLowerCase() === stat) ?? x.stats.find(s => s[0].toLowerCase().startsWith(stat)))?.[1] ?? '';
/** The shop, filtered: what is bought most comes first, or whoever gives the most of the stat asked for. */
export function shelf(kind: string, q: string) {
  const t = typed(q), w = ALSO[t] ?? t, stat = statOf(q), much = (x: Item) => (stat ? parseFloat(statIn(x, stat)) || 0 : x.use ?? 0);
  const match = (x: Item) => !t || x.n.toLowerCase().includes(t) || (stat ? !!statIn(x, stat) : [...x.pass.flat(), SAY[x.id] ?? ''].join(' ').toLowerCase().includes(w));
  return GROUPS.filter(g => kind === 'All' || g.k === kind).map(g => ({ ...g, list: g.list.filter(match).sort((a, b) => much(b) - much(a) || a.gold - b.gold) })).filter(g => g.list.length);
}

/* ---------- what to buy against them ---------- */
export const ROLES = ['Marksman', 'Fighter', 'Assassin', 'Mage', 'Tank', 'Support'] as const;
export type Role = (typeof ROLES)[number];
const TRAITS = raw.traits as string[][];
// shortcut: our own picks by role, look them over after a big item patch. Order: Marksman, Fighter, Assassin, Mage, Tank, Support; 0 is no answer
const ANSWER: [trait: string, least: number, one: string, many: string, items: number[]][] = [
  ['heal', 1, 'heals or shields a lot', 'heal or shield a lot', [3013, 3013, 3013, 3105, 3206, 3206]],
  ['magic', 2, 'deals magic damage', 'deal magic damage', [3205, 3205, 3205, 3205, 3205, 3205]],
  ['crit', 1, 'crits', 'crit', [2011, 2207, 2011, 2107, 2207, 2207]],
  ['speed', 1, 'attacks fast', 'attack fast', [2011, 3212, 2011, 2107, 3212, 3212]],
  ['tank', 1, 'is hard to kill', 'are hard to kill', [3001, 3001, 3001, 3101, 0, 0]],
  ['burst', 1, 'jumps on you', 'jump on you', [2011, 2208, 3207, 2107, 3207, 3207]],
  ['phys', 3, 'deals physical damage', 'deal physical damage', [2301, 3203, 2301, 2301, 3203, 3203]],
  ['stun', 2, 'stuns you', 'stun you', [2302, 2302, 2302, 2302, 2302, 2302]],
];
export interface Answer { x: Item; why: { say: string; who: number[] }[] }
/** The items that answer a team, the one that answers the most heroes first. An item that fits two problems is named once. */
export function against(foes: number[], role: Role): Answer[] {
  const out = new Map<number, Answer['why']>();
  for (const [trait, least, one, many, items] of ANSWER) {
    const id = items[ROLES.indexOf(role)], magic = trait === 'burst' && id === 2011; // Wind of Nature does nothing against a magic assassin
    const who = foes.filter(i => TRAITS[i].includes(trait) && !(magic && TRAITS[i].includes('magic')) && !(trait === 'speed' && id === 2011 && TRAITS[i].includes('magic')));
    if (id && who.length >= least) out.set(id, [...(out.get(id) ?? []), { say: who.length > 1 ? many : one, who }]);
  }
  const reach = (w: Answer['why']) => new Set(w.flatMap(y => y.who)).size, boots = (x: Item) => +(x.kind === 'boots');
  const list = [...out].map(([id, why]) => ({ x: item(id), why })).sort((a, b) => boots(a.x) - boots(b.x) || reach(b.why) - reach(a.why));
  return list.filter((a, k) => a.x.kind !== 'boots' || list.findIndex(b => b.x.kind === 'boots') === k); // one pair of boots
}
/** The team the page opens on: the most played hero of each lane. */
export const EXAMPLE = LANES.map(l => ranked(pick, BEST).find(i => H[i].l[0] === l.k)!);

/* ---------- a set of six ---------- */
export const SLOTS = 6;
export const fits = (x: Item) => x.kind === 'full' || x.kind === 'boots';
/** Puts an item in, or takes it out when it is in already. A second pair of boots takes the place of the first. */
export function toggle(set: number[], id: number): number[] {
  if (set.includes(id)) return set.filter(x => x !== id);
  const old = item(id).kind === 'boots' ? set.findIndex(x => item(x).kind === 'boots') : -1;
  return old >= 0 ? set.map((x, k) => (k === old ? id : x)) : set.length < SLOTS ? [...set, id] : set;
}
const ORDER = ['Physical Attack', 'Magic Power', 'Adaptive Attack', 'Attack Speed', 'Crit Chance', 'Crit Damage', 'Physical Penetration', 'Magic Penetration', 'HP', 'Physical Defense', 'Magic Defense', 'Cooldown Reduction', 'Movement Speed', 'Lifesteal', 'Spell Vamp', 'Hybrid Lifesteal'];
/** What a set costs and adds up to, and the effects two items share: those work once. */
export function total(set: number[]) {
  const sum = new Map<string, number>(), named = new Map<string, Item[]>();
  for (const x of set.map(item)) {
    for (const [n, v] of x.stats) { const k = v.endsWith('%') ? n + '%' : n; sum.set(k, (sum.get(k) ?? 0) + parseFloat(v)); }
    for (const [n] of x.pass) named.set(n, [...(named.get(n) ?? []), x]);
  }
  const at = (n: string) => (ORDER.indexOf(n) + 99) % 99;
  const cap = set.includes(2106) ? 45 : 40; // Enchanted Talisman lifts the limit
  return {
    gold: set.reduce((n, id) => n + item(id).gold, 0),
    // a stat given both ways, as Movement Speed is, stays one line
    stats: [...new Set([...sum.keys()].map(k => k.replace('%', '')))].sort((a, b) => at(a) - at(b)).map(n => [n, [sum.has(n) && '+' + sum.get(n)!.toLocaleString('en-US'), sum.has(n + '%') && `+${sum.get(n + '%')}%`].filter(Boolean).join(' and ')] as [string, string]),
    twice: [...named].filter(x => x[1].length > 1).map(([n, l]) => ({ n, l })),
    over: (sum.get('Cooldown Reduction%') ?? 0) > cap ? cap : 0,
  };
}
