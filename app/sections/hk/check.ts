// What a Hollow Knight save says is done. Names of fields are the game's own; the lists and words are ours.
import type { Json, Save } from './save';

interface Line { id: string; name: string; has: (p: Json) => boolean }
const num = (p: Json, k: string) => (typeof p[k] === 'number' ? (p[k] as number) : 0);
const flag = (id: string, name: string, key: string): Line => ({ id, name, has: p => p[key] === true });
const level = (id: string, name: string, key: string, at: number): Line => ({ id, name, has: p => num(p, key) >= at });

const CHARMS = ['Gathering Swarm', 'Wayward Compass', 'Grubsong', 'Stalwart Shell', 'Baldur Shell', 'Fury of the Fallen', 'Quick Focus', 'Lifeblood Heart', 'Lifeblood Core', 'Defender’s Crest',
  'Flukenest', 'Thorns of Agony', 'Mark of Pride', 'Steady Body', 'Heavy Blow', 'Sharp Shadow', 'Spore Shroom', 'Longnail', 'Shaman Stone', 'Soul Catcher',
  'Soul Eater', 'Glowing Womb', 'Fragile Heart', 'Fragile Greed', 'Fragile Strength', 'Nailmaster’s Glory', 'Joni’s Blessing', 'Shape of Unn', 'Hiveblood', 'Dream Wielder',
  'Dashmaster', 'Quick Slash', 'Spell Twister', 'Deep Focus', 'Grubberfly’s Elegy', 'Kingsoul', 'Sprintmaster', 'Dreamshield', 'Weaversong', 'Grimmchild or Carefree Melody'];

export const LINES: { id: string; name: string; sub?: string; lines: Line[] }[] = [
  { id: 'abilities', name: 'Abilities and keys', lines: [
    flag('dash', 'Mothwing Cloak', 'hasDash'), flag('claw', 'Mantis Claw', 'hasWalljump'), flag('heart', 'Crystal Heart', 'hasSuperDash'), flag('wings', 'Monarch Wings', 'hasDoubleJump'),
    flag('isma', 'Isma’s Tear', 'hasAcidArmour'), flag('brand', 'King’s Brand', 'hasKingsBrand'), flag('shade', 'Shade Cloak', 'hasShadowDash'), flag('dream-nail', 'Dream Nail', 'hasDreamNail'),
    flag('lantern', 'Lumafly Lantern', 'hasLantern'), flag('tram', 'Tram Pass', 'hasTramPass'),
  ] },
  { id: 'spells', name: 'Spells', sub: 'Three spells, and the stronger form of each', lines: [
    level('spirit', 'Vengeful Spirit', 'fireballLevel', 1), level('soul', 'Shade Soul', 'fireballLevel', 2), level('dive', 'Desolate Dive', 'quakeLevel', 1),
    level('dark', 'Descending Dark', 'quakeLevel', 2), level('wraiths', 'Howling Wraiths', 'screamLevel', 1), level('shriek', 'Abyss Shriek', 'screamLevel', 2),
  ] },
  // Two of the game's own names are misleading: hasDashSlash is the Great Slash and hasUpwardSlash the Dash Slash.
  { id: 'arts', name: 'Nail arts', lines: [flag('great-slash', 'Great Slash', 'hasDashSlash'), flag('dash-slash', 'Dash Slash', 'hasUpwardSlash'), flag('cyclone', 'Cyclone Slash', 'hasCyclone')] },
  { id: 'nail', name: 'Nail upgrades', lines: [1, 2, 3, 4].map(n => level('nail-' + n, 'Upgrade ' + n, 'nailSmithUpgrades', n)) },
  { id: 'charms', name: 'Charms', sub: 'All 40, in the order of the game’s own screen', lines: CHARMS.map((name, i) => ({
    id: 'charm-' + (i + 1), name,
    has: i === 35 ? (p: Json) => p.gotCharm_36 === true && (num(p, 'royalCharmState') >= 3 || (p.gotQueenFragment === true && p.gotKingFragment === true)) : (p: Json) => p[`gotCharm_${i + 1}`] === true, // one white half is not Kingsoul yet
  })) },
];

export function check({ game, player }: Save) {
  if (game !== 'hk') throw new Error('This is a Silksong save. Only Hollow Knight saves can be read here for now.');
  const done = LINES.flatMap(g => g.lines.filter(l => l.has(player)).map(l => l.id));
  const facts: [string, string][] = [];
  if (typeof player.grubsCollected === 'number') facts.push(['Grubs saved', `${player.grubsCollected} of 46`]);
  if (typeof player.playTime === 'number') facts.push(['Time played', `${Math.floor(player.playTime / 3600)} h ${Math.floor(player.playTime / 60) % 60} min`]);
  const pct = player.completionPercentage;
  return { title: typeof pct === 'number' && pct > 0 ? `${Math.floor(pct)}% complete` : 'Your save, read', facts, done };
}
