// The Tekken lobby's fixed lists. Tekken 8 only, apart from the videos: no Tekken 7 move data yet.
import { withBase } from '~/shell/paths';
import nav from '~/data/game-nav.json';
import list from '~/data/tekken.json';
import type { Fighter, Move } from './moves';

export const F: Fighter[] = list.fighters;
/** The day the move data was taken from TekkenDocs. */
export const MOVES_DAY = new Date(list.date + 'T00:00:00Z').toLocaleDateString('en-US', { timeZone: 'UTC', month: 'long', day: 'numeric', year: 'numeric' });
/** A fighter's page. It needs data/tekken/<id>.json, art/body/<id>.webp and an entry in legacy/added.json. */
export const pageOf = (id: string) => withBase('/tekken/fighters/' + id);
export const by = Object.fromEntries(F.map(f => [f.id, f]));
/** Every move of every fighter. It is a big file, so it comes the first time someone searches. */
export const loadMoves = () => import('~/data/tekken-moves.json').then(m => m.default as unknown as Record<string, Move[]>);

export type Game = '8' | '7';
export interface Tool { name: string; link?: string; icon: string; sub: string; soon?: boolean; group: string; both?: boolean }
/** The lobby lists what the menu lists, so the two can't drift apart. `both`: it works for Tekken 7 too. */
export const TOOLS: Tool[] = nav.tekken.groups.flatMap(g => (g.pages as Omit<Tool, 'group'>[]).map(p => ({ ...p, group: g.name })));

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
