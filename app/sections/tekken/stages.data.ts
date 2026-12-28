// Every stage of both games. Sizes, shapes and breaks: wavu.wiki/t/Stage (CC0); Baobab Horizon from tekken8combo.kagewebsite.com.
// Our words for them. A new stage needs a line here and its picture in art/stage/<pic>.webp.
import type { Game } from './data';

/** rect: walls meet in corners. round: the corners are cut or rounded. half: a half circle. */
export type Shape = 'rect' | 'round' | 'oct' | 'hex' | 'circle' | 'half';
export type Break = 'floor' | 'wall' | 'balcony' | 'bound' | 'blast' | 'floor-blast';
export interface Floor { w: number; h: number; shape: Shape; breaks?: [what: Break, count: number][] }
export interface Stage { name: string; pic?: string; floors: Floor[]; note?: string; dlc?: boolean }

export const BREAKS: Record<Break, [name: string, text: string]> = {
  floor: ['Floor break', 'Slam them into the floor and you both drop to the level below. The combo goes on.'],
  wall: ['Wall break', 'Hit them through the wall and the combo goes on behind it.'],
  balcony: ['Balcony break', 'Knock them over the edge to a lower level, and hit them again on the way.'],
  bound: ['Wall bound', 'The wall throws them back at you once, so the combo gets longer.'],
  blast: ['Wall blast', 'The wall blows up once and sends them flying, ready for a longer combo.'],
  'floor-blast': ['Floor blast', 'The floor blows up once and throws them up for a longer combo.'],
};
const f = (w: number, h: number, shape: Shape, ...breaks: [Break, number][]): Floor => ({ w, h, shape, breaks });

export const STAGES: Record<Game, Stage[]> = {
  8: [
    { name: 'Arena', pic: 'arena', floors: [f(24, 24, 'oct')] },
    { name: 'Arena (Underground)', pic: 'arena-underground', floors: [f(24, 24, 'oct', ['bound', 4])] },
    { name: 'Urban Square', pic: 'urban-square', floors: [f(24, 24, 'rect')], note: 'You start close to one wall. It also comes in daylight.' },
    { name: 'Yakushima', pic: 'yakushima', floors: [f(80, 120, 'round')] },
    { name: 'Coliseum of Fate', pic: 'coliseum', floors: [f(58, 70, 'circle')] },
    { name: 'Rebel Hangar', pic: 'rebel-hangar', floors: [f(22, 22, 'round', ['balcony', 1]), f(22, 30, 'round', ['blast', 2])] },
    { name: 'Fallen Destiny', pic: 'fallen-destiny', floors: [f(16, 28, 'rect')] },
    { name: 'Descent into Subconscious', pic: 'descent', floors: [f(20, 20, 'round', ['floor', 1]), f(36, 36, 'oct', ['floor', 1]), f(72, 72, 'round')], note: 'The first floor needs a very hard hit to break.' },
    { name: 'Sanctum', pic: 'sanctum', floors: [f(20, 28, 'rect', ['wall', 2]), f(28, 16, 'rect', ['wall', 2])], note: 'It moves to the second area on match point.' },
    { name: 'Into the Stratosphere', pic: 'stratosphere', floors: [f(28, 28, 'oct'), f(18, 24, 'round', ['floor-blast', 1])], note: 'It moves to the second area on match point.' },
    { name: 'Ortiz Farm', pic: 'ortiz-farm', floors: [f(16, 28, 'round', ['balcony', 1]), f(20, 28, 'round', ['floor', 1]), f(20, 20, 'oct', ['bound', 8])] },
    { name: 'Celebration on the Seine', pic: 'seine', floors: [f(20, 24, 'rect')] },
    { name: 'Secluded Training Ground', pic: 'training-ground', floors: [f(20, 24, 'rect', ['wall', 6])] },
    { name: 'Elegant Palace', pic: 'elegant-palace', floors: [f(20, 24, 'rect', ['wall', 1], ['balcony', 1]), f(18, 24, 'round', ['bound', 2])], note: 'The balcony is behind the wall that breaks.' },
    { name: 'Midnight Siege', pic: 'midnight-siege', floors: [f(16, 24, 'rect', ['blast', 1])] },
    { name: 'Seaside Resort', pic: 'seaside', floors: [f(24, 36, 'round')] },
    { name: 'Genmaji Temple', pic: 'genmaji', floors: [f(24, 24, 'oct')], note: 'It also comes in daylight.' },
    { name: 'Phoenix Gate', pic: 'phoenix-gate', floors: [f(24, 26, 'hex', ['bound', 1]), f(50, 60, 'circle', ['floor-blast', 1])], note: 'It moves on after the wall bound, or on match point.' },
    { name: 'Pac-Pixels', pic: 'pac-pixels', floors: [f(24, 28, 'round', ['floor', 1]), f(24, 28, 'round', ['floor-blast', 5])], note: 'You start on a diagonal.' },
    { name: 'Baobab Horizon', pic: 'baobab', floors: [f(50, 120, 'rect')] },
  ],
  7: [
    { name: 'Mishima Dojo', floors: [f(20, 24, 'round')] },
    { name: 'Forgotten Realm', floors: [f(24, 18, 'rect', ['floor', 3])], note: 'You start on a diagonal.' },
    { name: 'Jungle Outpost', floors: [f(23, 13, 'round', ['balcony', 1], ['wall', 1])], note: 'Two versions of it are in the game.' },
    { name: 'Twilight Conflict', floors: [f(22, 19, 'rect', ['balcony', 1])], note: 'Two versions of it are in the game.' },
    { name: 'Dragon’s Nest', floors: [f(24, 24, 'oct')] },
    { name: 'Souq', floors: [f(26.5, 17.5, 'round')], note: 'You start on a diagonal, and no two corners are the same.' },
    { name: 'Devil’s Pit', floors: [f(24, 24, 'oct')] },
    { name: 'Mishima Building', floors: [f(22, 22, 'oct')] },
    { name: 'Abandoned Temple', floors: [f(27, 27, 'oct')] },
    { name: 'Duomo di Sirio', floors: [f(23, 20, 'round', ['balcony', 1])] },
    { name: 'Arena', floors: [f(24, 24, 'oct')] },
    { name: 'G Corp. Helipad', floors: [f(17, 16, 'half', ['wall', 2])], note: 'Two versions of it are in the game.' },
    { name: 'Brimstone and Fire', floors: [f(24, 24, 'oct')] },
    { name: 'Precipice of Fate', floors: [f(24, 24, 'oct')] },
    { name: 'Violet Systems', floors: [f(26, 22.5, 'round')] },
    { name: 'Kinder Gym', floors: [f(24, 24, 'round')] },
    { name: 'Geometric Plane', floors: [f(24, 24, 'round')] },
    { name: 'Arctic Snowfall', floors: [f(Infinity, Infinity, 'rect')] },
    { name: 'Infinite Azure', floors: [f(Infinity, Infinity, 'rect')], note: 'Two versions of it are in the game.' },
    { name: 'Howard Estate', pic: 'howard-estate', dlc: true, floors: [f(22, 15, 'round', ['wall', 3], ['balcony', 1])] },
    { name: 'Hammerhead', pic: 'hammerhead', dlc: true, floors: [f(28, 16, 'rect')], note: 'You start on a diagonal.' },
    { name: 'Last Day on Earth', pic: 'last-day', dlc: true, floors: [f(28, 16, 'rect')] },
    { name: 'Cave of Enlightenment', pic: 'cave', dlc: true, floors: [f(18, 24, 'rect', ['balcony', 1], ['floor', 1])] },
    { name: 'Vermilion Gates', pic: 'vermilion', dlc: true, floors: [f(24, 16, 'rect', ['balcony', 1])] },
    { name: 'Island Paradise', pic: 'island', dlc: true, floors: [] },
  ],
};
export type Size = 'small' | 'normal' | 'big' | 'huge' | 'endless';
/** By its first area, compared with the 24 by 24 most stages have. */
export function sizeOf(s: Stage): Size | null {
  const a = s.floors[0] && s.floors[0].w * s.floors[0].h; return !a ? null : a === Infinity ? 'endless' : a < 470 ? 'small' : a < 700 ? 'normal' : a < 1500 ? 'big' : 'huge';
}
