// Mobs made in advance, in the shape of a shared link (engine.ts, clean). Their pictures are the page's own 3D preview:
// ready/<id>.webp.
const item = (id: string, more: object = {}) => ({ id, ...more });
export const MOBS: { id: string; name: string; say: string; build: object }[] = [
  { id: 'king', name: 'Fallen king', say: 'A huge zombie with 200 health', build: {
    mob: 'zombie', name: 'The Fallen King', ncolor: 'gold', showName: true, attr: { max_health: 200, scale: 1.8, attack_damage: 12, knockback_resistance: 0.8 }, health: '200',
    eq: { head: item('golden_helmet', { ench: { protection: 4 } }), chest: item('netherite_chestplate', { ench: { protection: 4 } }), legs: item('netherite_leggings'), feet: item('golden_boots'), mainhand: item('golden_axe', { ench: { sharpness: 5 }, drop: 100 }) } } },
  { id: 'jockey', name: 'Chicken jockey', say: 'A baby zombie on a chicken', build: {
    mob: 'chicken', attr: { movement_speed: 0.4 }, riders: [{ mob: 'zombie', opt: { IsBaby: true }, eq: { head: item('iron_helmet'), mainhand: item('golden_sword') } }] } },
  { id: 'charged', name: 'Charged creeper', say: 'Slow fuse, double blast', build: {
    mob: 'creeper', name: 'Do not poke', ncolor: 'aqua', showName: true, opt: { powered: true, Fuse: '60', ExplosionRadius: '6' } } },
  { id: 'horseman', name: 'Skeleton horseman', say: 'An archer on a skeleton horse', build: {
    mob: 'skeleton_horse', attr: { movement_speed: 0.3 }, riders: [{ mob: 'skeleton', eq: { head: item('iron_helmet', { ench: { protection: 4 } }), chest: item('iron_chestplate'), mainhand: item('bow', { ench: { power: 5, flame: 1 } }) } }] } },
  { id: 'warden', name: 'Pocket warden', say: 'Knee high, still angry', build: {
    mob: 'warden', name: 'Pebble', ncolor: 'dark_aqua', showName: true, attr: { scale: 0.35, max_health: 40, attack_damage: 4 }, health: '40' } },
  { id: 'rainbow', name: 'Rainbow sheep', say: 'Its wool goes through every colour', build: { mob: 'sheep', name: 'jeb_' } },
  { id: 'bunny', name: 'Killer Bunny', say: 'It attacks you and your wolves', build: { mob: 'rabbit', name: 'The Killer Bunny', ncolor: 'red', showName: true, opt: { RabbitType: '99' }, attr: { max_health: 20 }, health: '20' } },
  { id: 'knight', name: 'Royal guard', say: 'An iron golem that stays small', build: {
    mob: 'iron_golem', name: 'Royal Guard', ncolor: 'yellow', showName: true, opt: { PlayerCreated: true }, attr: { scale: 0.7, max_health: 300 }, health: '300' } },
];
