// The seven emblems and their 26 talents, at the emblem's highest level. The numbers are patch 2.2.38 (December 2026), from Liquipedia
// and MLBBHub: Moonton's own public list still has old ones. Check them with every big patch. The heroes' pages read these too.

import type { Lane } from './data';
import type { Taker } from './emblems.server';

/** What it adds: "+16 Adaptive Attack". */
export type Stat = [name: string, value: number, unit?: '%'];
/** `color` is the emblem's own in the game: its light in the shrine. */
export interface Emblem { id: number; n: string; color: string; stats: Stat[] }
/** `tier` 0 and 1 are the two standard talents, 2 is the core one. Those of tier 0 only add stats. `cd`: seconds until it works again. */
export interface Talent { id: number; n: string; tier: 0 | 1 | 2; stats?: Stat[]; t?: string; cd?: number }

export const EMBLEMS: Emblem[] = [
  { id: 20001, n: 'Common', color: '#b9d6ee', stats: [['Hybrid Regen', 12], ['Max HP', 275], ['Adaptive Attack', 22]] },
  { id: 20003, n: 'Tank', color: '#ff8a5c', stats: [['Max HP', 500], ['Hybrid Defense', 10], ['HP Regen', 4]] },
  { id: 20005, n: 'Assassin', color: '#cf82ff', stats: [['Adaptive Penetration', 14], ['Adaptive Attack', 10], ['Movement Speed', 3, '%']] },
  { id: 20006, n: 'Mage', color: '#6cc6ff', stats: [['Magic Power', 30], ['Cooldown Reduction', 5, '%'], ['Magic Penetration', 8]] },
  { id: 20007, n: 'Fighter', color: '#ff6f78', stats: [['Hybrid Lifesteal', 10, '%'], ['Adaptive Attack', 16], ['Hybrid Defense', 8]] },
  { id: 20008, n: 'Support', color: '#79d6a4', stats: [['Healing Effect', 12, '%'], ['Cooldown Reduction', 10, '%'], ['Movement Speed', 6, '%']] },
  { id: 20012, n: 'Marksman', color: '#f0c75e', stats: [['Attack Speed', 15, '%'], ['Adaptive Attack', 16], ['Adaptive Penetration', 10, '%']] },
];

export const TALENTS: Talent[] = [ // each tier has the most used first (Mythic, December 2026)
  { id: 111, tier: 0, n: 'Thrill', stats: [['Adaptive Attack', 16]] },
  { id: 811, tier: 0, n: 'Agility', stats: [['Movement Speed', 4, '%']] },
  { id: 511, tier: 0, n: 'Rupture', stats: [['Adaptive Penetration', 5]] },
  { id: 611, tier: 0, n: 'Inspire', stats: [['Cooldown Reduction', 5, '%'], ['Mana Regen', 2]] },
  { id: 112, tier: 0, n: 'Swift', stats: [['Attack Speed', 10, '%']] },
  { id: 1211, tier: 0, n: 'Fatal', stats: [['Crit Chance', 5, '%'], ['Crit Damage', 5, '%']] },
  { id: 311, tier: 0, n: 'Vitality', stats: [['Max HP', 225]] },
  { id: 711, tier: 0, n: 'Firmness', stats: [['Hybrid Defense', 8]] },
  { id: 122, tier: 1, n: 'Seasoned Hunter', t: 'Deal 15% more damage to the Lord and the Turtle, and half of that to other monsters. Retribution stays the same.' },
  { id: 121, tier: 1, n: 'Wilderness Blessing', t: 'Move 10% faster in the jungle and the river. It is halved while you fight a hero, the Lord or the Turtle.' },
  { id: 621, tier: 1, n: 'Bargain Hunter', t: 'Every item costs 5% less gold.' },
  { id: 721, tier: 1, n: 'Festival of Blood', t: 'Gain 6% Spell Vamp. Each kill or assist adds 0.5%, up to 12% in all.' },
  { id: 1221, tier: 1, n: 'Weapon Master', t: 'Get 8% more Physical Attack and Magic Power from items, emblem, talents and skills.' },
  { id: 521, tier: 1, n: 'Master Assassin', t: 'Deal 7% more damage to an enemy hero who is alone.' },
  { id: 821, tier: 1, n: 'Pull Yourself Together', t: 'Battle spells and the items you press are ready 12% sooner. Each kill or assist adds 1%, up to 20% in all.' },
  { id: 321, tier: 1, n: 'Tenacity', t: 'Take 5% less damage while you are below half health.' },
  { id: 131, tier: 2, n: 'Impure Rage', cd: 5, t: 'A skill that hits deals 4% of the target’s maximum health on top, and gives you 2% of your mana. Heroes without mana get 1% of their health. Monsters and minions take 120 at most.' },
  { id: 331, tier: 2, n: 'Concussive Blast', cd: 15, t: 'Your next basic attack also deals 100 Magic Damage plus 8% of your maximum health to everyone close by. Minions take half.' },
  { id: 631, tier: 2, n: 'Lethal Ignition', cd: 15, t: 'Hit a hero three times in 5 seconds, each for more than 7% of their health, and they burn for 162 to 750 more. It grows with your level.' },
  { id: 531, tier: 2, n: 'Killing Spree', cd: 30, t: 'Damage a hero who is below 30% health. You get back 15% of the health you lost and run 20% faster for 3 seconds. A kill makes it ready again.' },
  { id: 132, tier: 2, n: 'Quantum Charge', cd: 10, t: 'A basic attack gives you 75 to 180 health and makes you 30% faster for 1.5 seconds. Turrets do not count.' },
  { id: 731, tier: 2, n: 'Brave Smite', cd: 6, t: 'A skill that hits a hero gives you 5% of your maximum health.' },
  { id: 134, tier: 2, n: 'Temporal Reign', cd: 20, t: 'After your ultimate, your other skills come back 1.5 times as fast for 4 seconds. A kill or assist adds 2 seconds.' },
  { id: 1231, tier: 2, n: 'Weakness Finder', cd: 10, t: 'A basic attack slows a hero by 50% and their attacks by 30% for 1 second. Every basic attack takes 1 second off the wait, down to 3.' },
  { id: 133, tier: 2, n: 'War Cry', cd: 6, t: 'Hit a hero three times with attacks or skills, and all your damage grows by 8% for 6 seconds.' },
  { id: 831, tier: 2, n: 'Focusing Mark', cd: 4, t: 'After you damage a hero, your teammates deal 6% more damage to them and run 10% faster for 3 seconds.' },
];
export const emblem = (id: number) => EMBLEMS.find(e => e.id === id);
export const talent = (id: number) => TALENTS.find(t => t.id === id);

export const stat = ([n, v, unit]: Stat) => `+${v}${unit ?? ''} ${n}`;
/** What it does in one text, for the heroes' pages. */
export const effect = (x: Emblem | Talent) => ('t' in x && x.t ? x.t + (x.cd ? ` Ready every ${x.cd} seconds.` : '') : x.stats!.map(stat).join(', '));
/** Everything a set gives before the match starts, the same stat added up. A share and a plain number stay apart. */
export function total(e: Emblem, first: Talent): Stat[] {
  const out = e.stats.map(s => [...s] as Stat);
  for (const [n, v, unit] of first.stats ?? []) { const had = out.find(s => s[0] === n && s[2] === unit); if (had) had[1] += v; else out.push([n, v, unit]); }
  return out;
}

/** An emblem and one talent of each tier. In an address: "assassin.511.122.531". */
export type Set4 = [emblem: number, first: number, second: number, core: number];
export const same = (a: Set4, b: Set4) => a.filter((x, k) => x === b[k]).length;
export const write = ([e, ...t]: Set4) => [emblem(e)!.n.toLowerCase(), ...t].join('.');
export function read(s: string | null): Set4 | null {
  const [n, ...t] = (s ?? '').split('.'), e = EMBLEMS.find(x => x.n.toLowerCase() === n), ids = t.map(Number);
  return e && ids.length === 3 && ids.every((x, k) => talent(x)?.tier === k) ? [e.id, ...ids] as Set4 : null;
}

/** Who plays this very set, the most common first, in one lane or in all. A hero of two lanes stands here once, in the lane where it is played more. */
export const players = (takers: Taker[], set: Set4, lane?: Lane) => takers
  .flatMap(([i, l, sets]) => (lane && l !== lane ? [] : sets.filter(s => same(s[0], set) === 4).map(s => ({ i, l, picks: s[2] }))))
  .sort((a, b) => b.picks - a.picks).filter((x, k, all) => all.findIndex(y => y.i === x.i) === k);
/** The three sets most heroes of a lane play. */
export const common = (takers: Taker[], lane: Lane) => {
  const sets = new Set(takers.flatMap(([, l, own]) => (l === lane ? own.map(s => write(s[0])) : []))), sum = (p: { picks: number }[]) => p.reduce((n, x) => n + x.picks, 0);
  return [...sets].map(k => ({ set: read(k)!, by: players(takers, read(k)!, lane) })).sort((a, b) => b.by.length - a.by.length || sum(b.by) - sum(a.by)).slice(0, 3);
};
