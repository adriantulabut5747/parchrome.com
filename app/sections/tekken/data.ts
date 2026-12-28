// Both casts and Tekken's fixed lists. Tekken 8 and Tekken 7 are different games: whatever is asked for here names its game.
import { withBase } from '~/shell/paths';
import nav from '~/data/game-nav.json';
import list from '~/data/tekken.json';
import seven from '~/data/tekken7.json';
import type { Guide } from './facts';
import { SEVEN } from './kept';
import type { Fighter, Move } from './moves';

export type Game = '8' | '7';
export const F: Fighter[] = list.fighters;
export const F7: (Fighter & { line: string })[] = seven.fighters;
export const CAST: Record<Game, Fighter[]> = { 8: F, 7: F7 };
/** The day the move data was taken from TekkenDocs. */
export const MOVES_DAY = new Date(list.date + 'T00:00:00Z').toLocaleDateString('en-US', { timeZone: 'UTC', month: 'long', day: 'numeric', year: 'numeric' });
/** A fighter's page. It needs a picture in art/body (art/seven/body), an entry in legacy/added.json and, for Tekken 8, data/tekken/<id>.json. */
export const pageOf = (id: string, game: Game = '8') => withBase((game === '8' ? '/tekken/fighters/' : '/tekken/7/') + id);
/** Where the head is across the tall picture (0.5 is the middle), for the ones it isn't in the middle of. */
const HEAD: Record<Game, Record<string, number>> = {
  8: { alisa: 0.62, anna: 0.6, dragunov: 0.57, hwoarang: 0.78, jun: 0.38, law: 0.38, panda: 0.58, steve: 0.38, xiaoyu: 0.38, zafina: 0.35 },
  7: { alisa: 0.34, bob: 0.6, dragunov: 0.68, feng: 0.6, 'jack-7': 0.42, josie: 0.7, law: 0.6, leo: 0.34, lili: 0.42, marduk: 0.38, noctis: 0.7, yoshimitsu: 0.4, zafina: 0.38 },
};
/** How far to push that picture, in % of its own width, to bring the head to the middle. */
export const lean = (id: string, game: Game) => Math.round((0.5 - (HEAD[game][id] ?? 0.5)) * 100);
export const by = Object.fromEntries(F.map(f => [f.id, f])), by7 = Object.fromEntries(F7.map(f => [f.id, f]));
export const who = (game: Game, id: string): Fighter | undefined => (game === '8' ? by : by7)[id];
/** The same person in the other game. Jack and Raven are not the same one twice, and Tekken 7's Kuma and Panda share a move list. */
export const twin = (game: Game, id: string) => (who(game === '8' ? '7' : '8', id) ? id : null);
/** Every move of every fighter. It is a big file, so it comes the first time someone searches. */
export const loadMoves = (game: Game = '8') => (game === '8' ? import('~/data/tekken-moves.json') : import('~/data/tekken7-moves.json')).then(m => m.default as unknown as Record<string, Move[]>);
const GUIDES = import.meta.glob<Guide>('../../data/tekken/*.json', { import: 'default' });
export const loadGuide = (id: string) => GUIDES[`../../data/tekken/${id}.json`]();
/** damage, commands, hits, what it needs (counter, wall, rage, art), its number on tekken7combo.kagewebsite.com, the season it is from */
export type Combo7 = [dmg: number, text: string, hits: number, needs: string, no: number, season: number];
export const loadCombos7 = () => import('~/data/tekken7-combos.json').then(m => m.default as unknown as Record<string, Combo7[]>);

export interface Tool { name: string; link: string; icon: string; sub: string; group: string; only?: Game }
/** Discover lists what the menu lists, so the two can't drift apart. `only`: the one game it works for. */
export const TOOLS: Tool[] = nav.tekken.groups.flatMap(g => (g.pages as Omit<Tool, 'group'>[]).map(p => ({ ...p, group: g.name })));

/** A menu picture as this game has it. */
export const iconFor = (game: Game, icon: string) => (game === '7' ? icon.replace(...SEVEN) : icon);

/** The banner, left to right. All of them fight in both games. */
export const LINEUP = ['king', 'kazuya', 'law', 'jin', 'heihachi', 'devil-jin', 'yoshimitsu', 'nina'];
/** Newest first: change these when a fighter comes out. */
export const NEWEST = [['roger-jr', 'Out since November'], ['bob', 'Out since August 19'], ['kunimitsu', 'Out since June 2']];

export interface Video { id: string; title: string; from: string }
const v = (id: string, title: string, from: string): Video => ({ id, title, from });
/** The first one is the big one. A new video needs its picture in art/vid/<id>.webp. */
export const VIDEOS: Record<Game, Video[]> = {
  8: [
    v('8KOrsaqp8mk', 'Best moments of the Esports World Cup', 'Esports World Cup'),
    v('FsbLumb6iuU', 'Evo 2026 grand final: Arslan Ash vs Rangchu', 'Evo Events'),
    v('wYiBklJhSgA', 'Evo Japan 2026 grand final: Ikari vs Knee', 'Evo Events'),
    v('B-Er3-TNKm8', 'Evo France final: JeonDDing vs Arslan Ash', 'NEXUS E-Sports Series'),
    v('LyrXkKUeyt4', 'Genuinely impossible comeback', 'PhiDX'),
    v('WqJPv5YqL14', 'Clutch Lars: insane comebacks', 'Gani Gaming'),
    v('0CwgNelL-go', 'Evo 2026 winners final: Rangchu vs Arslan Ash', 'Evo Events'),
  ],
  7: [
    v('RtBfKWRkdh0', 'Best of Tekken 7 at Evo', 'Evo Events'),
    v('dI2hp976Gow', 'Evo 2019 grand finals: Arslan Ash vs Knee', 'Evo Events'),
    v('xJLGoIwD-CA', 'Top 5 moments from Evo 2019', 'ESPN Esports'),
    v('MeE0_ox9AAg', 'Evo 2022 best moments and comebacks', 'Gamezilla'),
    v('0c3HNrJVxyQ', 'Evo 2023: the best of Arslan Ash', 'Evo Events'),
    v('z-hWS6vCaRg', 'The best of the Evo 2023 top 6', 'Brawlpro'),
    v('7pKYujZX8xk', 'Tekken 7 best moments', 'Arsenalty'),
  ],
};

export const ICONS = [
  ['heat', 'Heat engager', 'Land one and you enter Heat with a free dash in.'],
  ['homing', 'Homing', 'Follows a sidestep. Use it when they keep walking around you.'],
  ['power_crush', 'Power crush', 'Takes a high or mid hit and keeps going. Lows and throws beat it.'],
  ['tornado', 'Tornado', 'Spins them in the air so the combo can go on. One per combo.'],
  ['wall_break', 'Balcony break', 'Knocks them through the edge to a lower area, on some stages.'],
  ['floor_break', 'Floor break', 'Slams them through a weak floor, and the combo keeps going.'],
  ['chip', 'Chip damage', 'Hurts a little even when they block it.'],
  ['force_crouch', 'Force crouch', 'Leaves them crouching after the hit. Follow it with a mid.'],
];
