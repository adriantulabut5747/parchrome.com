// Build-time only: everything one hero's page shows, so a visitor gets one hero's words and pictures and not all 134.
import articles from '~/data/articles.json';
import builds from '~/data/ml-builds.json';
import guides from '~/data/ml-heroes.json';
import videos from '~/data/ml-videos.json';
import { H, type Lane } from './data';
import { effect, emblem as emblemOf, talent as talentOf } from './emblems';
import { item, itemSlug } from './items';
import { beats, goesWith, losesTo, tips } from './pairs';
import { looks } from './skins';

type Version = [id: number, name: string, cost: string, words: string];
interface Raw { line: string; order: number[]; slots: Version[][]; combos: ['fight' | 'lane' | 'jungle', string, string[]][] }
/** Every hero's first video is the main one, the rest are more to pick from. id, channel, its address, the day it came out, seconds, and what it leaves out.
 *  thumb: YouTube has no large picture for it. The maker has to speak English: here YouTube plays the first voice, never its dub. */
export interface Video { id: string; by: string; href: string; on: string; secs: number; lacks: string[]; thumb?: 'sddefault' }
type Row = [items: number[], emblem: number, talents: number[], spell: number, wins: number, picks: number];

const GUIDE = guides as unknown as Raw[], VIDEO = videos as unknown as Record<string, Video[]>, BUILD = builds.heroes as unknown as Record<Lane, Row[]>[];
const NAME = builds.names as unknown as { item: Record<number, string>; spell: Record<number, [string, string]> };
// "no-inline": a small picture would otherwise be written into every page's data as text
const art = import.meta.glob<string>('./art/{b,s}/*.webp', { eager: true, query: '?url&no-inline', import: 'default' });
const pic = (file: string) => { const a = art[`./art/${file}.webp`]; if (!a) throw new Error(`Mobile Legends: no picture ${file}`); return a; };
const thing = (kind: 'talent' | 'spell' | 'emblem', id: number) => {
  const x = kind === 'spell' ? { n: NAME.spell[id][0], t: NAME.spell[id][1] } : (kind === 'talent' ? talentOf : emblemOf)(id); if (!x) throw new Error(`Mobile Legends: no ${kind} ${id} (emblems.ts)`);
  return { id, n: x.n, t: 'id' in x ? effect(x) : x.t, pic: pic(`b/${kind[0]}${id}`) };
};

// under 40% wins is players in the wrong lane, not a build to copy: those rows are left out below
const NO_ULT = ['Julian', 'Hirara', 'Suyou']; // three plain skills, or two
const ARTICLE: Record<Lane, string> = { Roam: 'roam', Jungle: 'jungle', Mid: 'mid-lane', Gold: 'gold-lane', EXP: 'exp-lane' };

/** Beatrix's skills come once per weapon with the same words around each: told once, with every weapon's line and picture. */
function told(slot: Version[]) {
  const parts = slot.map(v => v[3].split(/\n{2,}/)), same = parts[0].filter(x => parts.every(p => p.includes(x))), at = parts[0].findIndex(x => !same.includes(x));
  const one = slot.length > 1 && slot.every(v => v[1] === slot[0][1] && v[2] === slot[0][2]) && (same.length > 0 || slot.every(v => v[3].length < 90));
  if (!one) return slot.map(v => ({ v, words: v[3], ids: [v[0]] }));
  const own = parts.map(p => p.filter(x => !same.includes(x)).join('\n\n'));
  return [{ v: slot[0], words: [...parts[0].slice(0, at), ...(same.length ? own : [own.join('\n')]), ...parts[0].slice(at).filter(x => same.includes(x))].join('\n\n'), ids: (same.length ? slot : slot.slice(0, 1)).map(v => v[0]) }];
}

export type HeroGuide = ReturnType<typeof readHero>;
export function readHero(i: number) {
  const h = H[i], { line, order, slots, combos } = GUIDE[i];
  const ult = NO_ULT.includes(h.n) ? 9 : slots.length > 4 ? Math.max(3, order[0]) : 3; // with five, the first one to level is the ultimate
  const label = (k: number) => (!k ? 'Passive' : k === ult ? 'Ultimate' : k > ult ? 'Extra skill' : `Skill ${k}`);
  const cost = (s: string) => { const g = (re: RegExp) => s.match(re)?.[1], cd = g(/CD: ([\d.]+)/), mana = g(/Mana Cost: ([\d.]+)/), en = g(/Energy Cost: ([\d.]+)/); return [+cd! ? `${cd} s cooldown` : '', mana && `${mana} mana`, en && `${en} energy`].filter(Boolean).join(', '); };
  const slotOf = (same: (x: string) => boolean) => slots.findIndex(s => s.some(v => same(String(v[0]))));
  const step = (id: string) => {
    let k = slotOf(x => x === id);
    if (k < 0) k = slotOf(x => x.slice(0, -1) === id.slice(0, -1)); // a second form with the same words was left out of the skills
    return { label: id[0] === 'a' ? 'Basic attack' : k < 0 ? 'Skill' : label(k), pic: pic('s/' + id) };
  };
  return {
    line,
    order: order.map(k => ({ label: label(k), n: slots[k][0][1], pic: pic('s/' + slots[k][0][0]) })),
    skills: slots.map((s, k) => ({ label: label(k), list: told(s).map(({ v: [, n, c], words, ids }, j, l) => ({ n, cost: cost(c), again: j > 0 && l[j - 1].v[1] === n, words, pics: ids.map(id => pic('s/' + id)) })) })),
    combos: combos.map(([where, words, ids]) => ({ where, words, steps: ids.map(step) })),
    builds: Object.fromEntries(h.l.map(l => [l, BUILD[i][l].filter(b => b[4] >= 40).map(([items, emblem, talents, spell, wins, picks]) => ({
      items: items.map(x => ({ n: NAME.item[x], slug: itemSlug(item(x)), pic: pic('b/i' + x) })), emblem: thing('emblem', emblem), talents: talents.map(t => thing('talent', t)), spell: thing('spell', spell), wins, picks,
    }))])),
    taken: builds.taken,
    read: Object.fromEntries(h.l.map(l => { const a = articles.articles.find(x => x.game === 'mobile-legends' && x.id === ARTICLE[l])!; return [l, { href: `/articles/mobile-legends/${a.id}`, title: a.title }]; })),
    videos: VIDEO[h.id] ?? [],
    good: beats(i).slice(0, 5), bad: losesTo(i).slice(0, 5), mates: goesWith(i).slice(0, 5), tips: tips[i], skins: looks(i),
  };
}
