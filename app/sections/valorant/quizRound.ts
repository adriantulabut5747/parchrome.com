// The Valo Quiz's questions, made from the site's own agents, maps and guns (checked by tests/valorant.test.mjs).
import type { Agent } from './agents';
import type { VMap } from './maps';

export interface QuizGun { name: string; cost: number; icon: string }
export interface Question { ask: string; pic?: string; kind: 'ability' | 'map' | 'minimap' | 'gun' | 'agent' | 'text'; options: string[]; answer: string; after: string; who?: string }

type Rng = () => number;
const shuffle = <T,>(list: T[], rng: Rng): T[] => {
  const a = list.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

export const ROUND = 10;

/** Ten questions; the gun ones become ability ones when the gun list couldn't load. */
export function makeRound(agents: Agent[], maps: VMap[], guns: QuizGun[], rng: Rng = Math.random): Question[] {
  const four = (answer: string, pool: string[]) =>
    shuffle([answer, ...shuffle([...new Set(pool)].filter(x => x !== answer), rng).slice(0, 3)], rng);
  const names = agents.map(a => a.name);
  const ranked = maps.filter(m => m.mode === 'competitive' && m.minimap);
  const mapNames = ranked.map(m => m.name);
  const priced = guns.filter(g => g.cost > 0);
  const homes = agents.filter(a => a.origin && agents.filter(b => b.origin === a.origin).length === 1);

  const who = shuffle(agents, rng);
  const where = shuffle(ranked, rng);
  const shop = shuffle(priced, rng).slice(0, 2);
  const home = shuffle(homes, rng)[0];
  const role = who[who.length - 1];

  const out: Question[] = who.slice(0, 6 - shop.length).map(a => {
    const ab = shuffle(a.abilities.filter(x => x.key && 'CQEX'.includes(x.key)), rng)[0];
    return {
      ask: 'Whose ability is this?', kind: 'ability', pic: `/images/valorant/agents/${a.slug}-${ab.key.toLowerCase()}.webp`,
      options: four(a.name, names), answer: a.name, after: `${ab.name}, ${a.name}'s ${ab.key}.`,
    };
  });
  out.push(
    { ask: 'Which map is this?', kind: 'map', pic: `/images/valorant/maps/${where[0].slug}.webp`, options: four(where[0].name, mapNames), answer: where[0].name, after: where[0].place ? `${where[0].name}: ${where[0].place}.` : `${where[0].name}.` },
    { ask: 'Which map has this layout?', kind: 'minimap', pic: `/images/valorant/maps/${where[1].slug}-minimap.webp`, options: four(where[1].name, mapNames), answer: where[1].name, after: `${where[1].name}: ${where[1].sites}.` },
    { ask: `Which agent comes from ${home.origin}?`, kind: 'text', options: four(home.name, names), answer: home.name, after: `${home.name}: ${home.origin}.`, who: home.name },
    { ask: `What is ${role.name}'s role?`, kind: 'agent', pic: `/images/valorant/agents/${role.slug}.webp`, options: ['Duelist', 'Initiator', 'Controller', 'Sentinel'], answer: role.role, after: `${role.name} is ${/^[AEIOU]/.test(role.role) ? 'an' : 'a'} ${role.role}.`, who: role.name },
  );
  const price = (n: number) => n.toLocaleString('en-US');
  for (const g of shop) {
    out.push({ ask: `What does the ${g.name} cost?`, kind: 'gun', pic: g.icon, options: four(price(g.cost), priced.map(x => price(x.cost))), answer: price(g.cost), after: `The ${g.name} costs ${price(g.cost)} credits.` });
  }
  return shuffle(out, rng);
}
