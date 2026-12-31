// CJ's six girlfriends: when they are home, what they want from him, and what he gets. The numbers are the bars of the game, in percent.
import type { Body } from './body';
export interface Girl {
  id: string; name: string; /** Hours, over midnight too. */ home: readonly (readonly [from: number, to: number])[]; lives: string; meet: string;
  /** What she asks of a stranger. Nothing for the two you meet in the story. */ asks?: { fat?: readonly [number, number]; muscle?: readonly [number, number]; looks?: number };
  eat: string; near: string; not: string; drive: string; extra?: string; car: string; carPic: string; suit?: string;
}
export const GIRLS: readonly Girl[] = [
  { id: 'denise', name: 'Denise', home: [[16, 6]], lives: 'Ganton, Los Santos', meet: 'You save her from a fire in the mission Burning Desire.', eat: 'Fast food, a bar', near: 'Ten Green Bottles, one block away', not: 'Diners, restaurants', drive: 'Around Ganton and Idlewood, at any speed. In the streets of another gang she shoots out of the window, and that makes her happy too.', car: 'A green Hustler', carPic: 'hustler', suit: 'Pimp Suit' },
  { id: 'helena', name: 'Helena', home: [[8, 12], [14, 2]], lives: 'A farm in Flint County', meet: 'She shoots at targets next to the Ammu-Nation in Blueberry. From the mission The Green Sabre on.', asks: { fat: [0, 20], muscle: [0, 20], looks: 60 }, eat: 'A good restaurant', near: 'World of Coq in Rodeo, Los Santos', not: 'Fast food, diners, bars', drive: 'Slowly, in the fields around her farm.', extra: 'A chainsaw, a pistol, a flamethrower and Molotovs in her barn, from the first day.', car: 'The Bandito', carPic: 'bandito', suit: 'Rural Clothes' },
  { id: 'katie', name: 'Katie', home: [[12, 24]], lives: 'Juniper Hollow, San Fierro', meet: 'She trains behind some bushes at the corner of the golf club in San Fierro, around noon.', asks: { muscle: [75, 100], looks: 60 }, eat: 'A diner', near: 'The diner next to the Gant Bridge', not: 'Fast food, restaurants, bars', drive: 'Around her own block, not too fast. She says faster, but the bar says slower.', extra: 'You keep your weapons when you die.', car: 'A white Romero', carPic: 'romero', suit: 'Medic Uniform' },
  { id: 'michelle', name: 'Michelle', home: [[0, 12]], lives: 'Downtown San Fierro', meet: 'In the driving school in Doherty, by the water cooler. If she isn’t there, go out and come back.', asks: { fat: [55, 100], looks: 60 }, eat: 'A bar', near: 'Misty’s in Garcia', not: 'Fast food, diners, restaurants', drive: 'Fast, in Doherty and Garcia. Sometimes she wants to drive. Let her, and don’t jump out.', extra: 'A free respray in her garage.', car: 'The Monster', carPic: 'monster', suit: 'Racing Suit' },
  { id: 'barbara', name: 'Barbara', home: [[16, 6]], lives: 'The police station in El Quebrados', meet: 'In front of her station. From the mission Yay Ka-Boom-Boom on.', asks: { fat: [60, 100] }, eat: 'A diner', near: 'Jays Diner, on the highway to the southwest', not: 'Fast food, restaurants, bars', drive: 'As fast as the other cars, around El Quebrados.', extra: 'You keep your weapons when the police get you.', car: 'The police Ranger', carPic: 'ranger', suit: 'Cop Outfit' },
  { id: 'millie', name: 'Millie', home: [[12, 22]], lives: 'Prickle Pine, Las Venturas', meet: 'In the mission Key to Her Heart, for the casino heist.', eat: 'A restaurant, a bar', near: 'The Steakhouse, southwest of her house', not: 'Fast food, diners', drive: 'Around her own streets, not too slow and not too fast.', extra: 'Her keycard for the heist, at about 35% to 40%.', car: 'A pink Club', carPic: 'club' },
];
export const isHome = (g: Girl, h: number) => g.home.some(([a, b]) => (a < b ? h >= a && h < b : h >= a || h < b));
/** The hour she is home again. */
export const homeAt = (g: Girl, h: number) => { for (let i = 1; i <= 24; i++) if (isHome(g, (h + i) % 24)) return (h + i) % 24; return h; };
/** What a girl still misses in CJ. Empty: she says yes. */
export function missing(g: Girl, b: Body): string[] {
  if (!g.asks || b.oysters) return [];
  const { fat, muscle, looks } = g.asks, out: string[] = [], say = (name: string, now: number, r?: readonly [number, number]) => { if (r && now < r[0]) out.push(`${r[0] - now}% more ${name}`); if (r && now > r[1]) out.push(`${now - r[1]}% less ${name}`); };
  say('fat', b.fat, fat); say('muscle', b.muscle, muscle); say('sex appeal', b.looks, looks ? [looks, 100] : undefined);
  return out;
}
