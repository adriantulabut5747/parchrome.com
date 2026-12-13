// Firework shapes and explosion NBT, old (Explosions) and new (explosions). Shared by the firework
// tool and the mob summoner (a mob can drop a rocket or a star). Field names from the 26.3 game files
// (Fireworks, FireworkExplosion).
export interface Shape { id: string; n: number; name: string; item: string | null; icon: string }
export const SHAPES: Shape[] = [
  { id: 'small_ball', n: 0, name: 'Small Ball', item: null, icon: 'firework_star' },
  { id: 'large_ball', n: 1, name: 'Large Ball', item: 'fire_charge', icon: 'fire_charge' },
  { id: 'star', n: 2, name: 'Star-shaped', item: 'gold_nugget', icon: 'gold_nugget' },
  { id: 'creeper', n: 3, name: 'Creeper-shaped', item: 'creeper_head', icon: 'creeper' },
  { id: 'burst', n: 4, name: 'Burst', item: 'feather', icon: 'feather' },
];
export interface Explosion { shape: string; colors: number[]; fade: number[]; trail: boolean; twinkle: boolean }
export const shape = (id: string) => SHAPES.find(x => x.id === id)!;
const ints = (a: number[]) => '[I;' + a.join(',') + ']';
/** 1.20.5+: {shape:"small_ball",colors:[I;..],fade_colors:[I;..],has_trail:true,has_twinkle:true} */
export function exNew(e: Explosion) {
  const o = ['shape:"' + e.shape + '"'];
  if (e.colors.length) o.push('colors:' + ints(e.colors));
  if (e.fade.length) o.push('fade_colors:' + ints(e.fade));
  if (e.trail) o.push('has_trail:true');
  if (e.twinkle) o.push('has_twinkle:true');
  return '{' + o.join(',') + '}';
}
/** 1.13-1.20.4: {Type:0b,Colors:[I;..],FadeColors:[I;..],Trail:1b,Flicker:1b} */
export function exOld(e: Explosion) {
  const o = ['Type:' + shape(e.shape).n + 'b'];
  if (e.colors.length) o.push('Colors:' + ints(e.colors));
  if (e.fade.length) o.push('FadeColors:' + ints(e.fade));
  if (e.trail) o.push('Trail:1b');
  if (e.twinkle) o.push('Flicker:1b');
  return '{' + o.join(',') + '}';
}
