// What one skin is and how it is said. A hero's guide needs only this; the list of every skin is in skins.ts.
export type Tier = -1 | 0 | 1 | 2 | 3 | 4 | 5; // a place in TIERS; -1 is the hero's own look
export interface Skin { id: number; hero: number; name: string; day: string; tier: Tier; series: string; price: number; shop: boolean; how: string; whole: boolean; key: string }

/** What a skin of each tier adds and where it comes from: the wiki's table of skin effects, and the prices in the list. */
export const TIERS: [name: string, about: string][] = [
  ['Supreme', 'The most a skin can have, down to its own recall, skill icons and avatar border. You win them from the Magic Wheel.'],
  ['Grand', 'Adds its own recall and skill icons. Nearly all came with an event, like a collab or a squad.'],
  ['Exquisite', 'Adds its own voice lines and lobby scene. They come from the Collector draw and the Lucky Box.'],
  ['Deluxe', 'Adds its own loading screen, idle animation and skill sounds. Usually 899 diamonds when the shop has it.'],
  ['Exceptional', 'New skill effects and a lobby animation. Usually 749 diamonds, or a StarLight reward.'],
  ['Common', 'A new outfit for 269 diamonds. The 599 ones also recolor the skills.'],
];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const released = (day: string) => { const [y, m, d] = day.split('-'); return !y ? 'Not known' : [m && MONTHS[+m - 1], d && +d + ',', y].filter(Boolean).join(' '); };
export const howToGet = (s: Skin) => (s.tier < 0 ? 'Comes with the hero' : s.shop ? `${s.price} diamonds in the shop` : s.how || (s.price ? `Was ${s.price} diamonds, not in the shop now` : 'Limited, not in the shop now'));
