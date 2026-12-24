// Brings the Clash of Clans data in public/ up to Town Hall 19 (public/ is not committed: run it again after a fresh
// import-old). Safe to run twice. Usage: node scripts/coc-th19.mjs
// Sources: Supercell's release notes of Nov 16 2026 (squads, levels, Clan Castle 60, Heroic Spell) and the ids and camp
// space (352) in about 5,000 TH19 attacks from the game's battle log, Dec 16-22 2026. Id 196 is the one never seen: it
// sits between the Barch (195) and Wall Breaker (197) squads, which are numbered in unlock order.
import { copyFileSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
const at = (p) => new URL('../' + p, import.meta.url);
const edit = (p, fn) => { const f = at('public/' + p), d = JSON.parse(readFileSync(f, 'utf8')); fn(d); writeFileSync(f, JSON.stringify(d)); };
const put = (list, u) => { const i = list.findIndex((x) => x.id === u.id); if (i < 0) list.push(u); else list[i] = u; };

for (const f of readdirSync(at('app/sections/coc/art/')))
  if (/^(squad-|heroic-)/.test(f)) copyFileSync(at('app/sections/coc/art/' + f), at('public/clashofclans/coctools/units/' + f));
copyFileSync(at('app/sections/coc/art/th19icon.webp'), at('public/icons/th19icon.webp'));
// The TH19 pages: their armies, the Town Hall list with TH19 in it, and the pictures they use.
mkdirSync(at('public/clashofclans/th19army/'), { recursive: true });
for (const [from, to] of [
  ['app/data/th19-army.json', 'th19-army.json'], ['app/data/coc-nav-data.json', 'coc-nav-data.json'],
  ['app/sections/coc/art/barracks-th19.webp', 'clashofclans/th19army/barracks-th19.webp'],
  ['app/sections/coc/art/nav-barracks-th19.webp', 'icons/coc-nav/barracks-th19.webp'], ['app/sections/coc/art/nav-th19.webp', 'icons/coc-nav/th19.webp'],
  ['app/sections/coc/art/og-th19-army.jpg', 'og/th19-army.jpg'],
]) copyFileSync(at(from), at('public/' + to));

// [id, name, Town Hall, housing, picture, housing below TH19 when squad levels change it]
const SQUADS = [
  [195, 'Barch Squad', 8, 15, 'barch'], [196, 'Giant Wizard Squad', 9, 25, 'giant-wizard'], [197, 'Wall Breaker Squad', 10, 8, 'wall-breaker'],
  [198, 'Minion Squad', 11, 12, 'minion'], [199, 'Balloon Squad', 12, 16, 'balloon'], [200, 'Golem Witch Squad', 13, 55, 'golem-witch'],
  [201, 'Hog Rider Squad', 14, 48, 'hog-rider'], [202, 'Miner Squad', 15, 48, 'miner'], [203, 'Healer Squad', 16, 70, 'healer'],
  [204, 'P.E.K.K.A Titan Squad', 17, 44, 'pekka-titan', 46], [205, 'Dragon Squad', 18, 85, 'dragon'], [206, 'Baby Dragon Squad', 19, 24, 'baby-dragon'],
];
edit('coc-army-data.json', (d) => {
  d.townHalls[19] = { troops: 352, spells: 11, sieges: 3, heroes: 4, cc: { troops: 60, spells: 4, sieges: 2 }, icon: '/icons/th19icon.webp' };
  if (!d.enabledTh.includes(19)) d.enabledTh.unshift(19);
  // No ccTh: squads can't be donated.
  for (const [id, name, th, space, pic, spaceTo18] of SQUADS) put(d.troops, { id, name, space, ...(spaceTo18 && { spaceTo18 }), th, squad: true, img: 'squad-' + pic + '.webp' });
  put(d.spells, { id: 153, name: 'Heroic', space: 2, th: 17, ccTh: 2, img: 'heroic-spell.webp' });
  put(d.equipment, { id: 63, name: 'Blizzard Axe', hero: 0, th: 8, legendary: true, img: 'blizzard-axe.webp' });
});
// Balance changes since the equipment file was made (wiki, Dec 22 2026): Frozen Arrow and Fire Heart on Oct 20, Frost Flake on Nov 16.
const split = (s) => s.split(' ');
const ARROW_SLOW = split('30% 30% 35% 35% 35% 40% 40% 40% 42% 42% 42% 45% 45% 45% 50% 50% 50% 55% 55% 55% 60% 60% 60% 65% 65% 65% 70%'), ARROW_DPS = split('35 40 45 50 55 60 66 72 78 85 92 99 105 111 117 122 127 132 136 140 145 150 155 160 165 170 175');
const HEART_HEAL = split('50 50 70 70 70 90 90 90 110 110 110 120 120 120 130 130 130 140'), HEART_HP = split('830 1,100 1,350 1,600 1,850 2,100 2,400 2,600 2,900 3,150 3,400 3,700 3,900 4,200 4,400 4,700 5,000 5,150');
const FLAKE_DPS = split('18 20 23 25 28 30 33 36 39 43 46 50 53 56 59 61 64 66 68 70 72 74 76 78 80 82 84');
edit('coc-equipment.json', (d) => {
  const by = Object.fromEntries(d.equipment.map((e) => [e.id, e]));
  const DPS = { g: 'hero', n: 'Damage per Second Increase' };
  by['blizzard-axe'].gameId = 63;
  const arrow = by['frozen-arrow'], heart = by['fire-heart'], flake = by['frost-flake'];
  arrow.levels.forEach((l, i) => { l.s = [ARROW_SLOW[i], l.s[1], ARROW_DPS[i]]; });
  heart.cols = heart.cols.filter((c) => c.n !== DPS.n);
  heart.levels.forEach((l, i) => { l.s = [l.s[0], HEART_HEAL[i], HEART_HP[i]]; });
  if (!flake.cols.some((c) => c.n === DPS.n)) { flake.cols.splice(3, 0, DPS); flake.levels.forEach((l, i) => l.s.splice(3, 0, FLAKE_DPS[i])); }
  flake.tips[1] = 'Since November 2026 it also adds damage, up to 84 more per second at level 27.';
});

// Levels new at TH19; everything else keeps its TH18 maximum.
const UP = {
  Barbarian: 14, Archer: 15, Giant: 15, Goblin: 11, 'Wall Breaker': 15, Balloon: 14, Wizard: 15, Healer: 12, Dragon: 14, 'P.E.K.K.A': 14, 'Baby Dragon': 13,
  Miner: 13, 'Electro Dragon': 10, Yeti: 9, 'Dragon Rider': 7, 'Electro Titan': 6, 'Root Rider': 5, Thrower: 5, 'Meteor Golem': 4,
  Minion: 15, 'Hog Rider': 16, Valkyrie: 13, Golem: 16, Witch: 9, 'Lava Hound': 9, Bowler: 11, Headhunter: 5, Druid: 7, 'Ruin Witch': 5,
  'Flame Flinger': 6, Healing: 13, Lightning: 14, Totem: 5, Poison: 13, Haste: 8, Bat: 9, Heroic: 4,
  'Barbarian King': 115, 'Archer Queen': 115, 'Minion Prince': 100, 'Grand Warden': 90, 'Royal Champion': 60, 'Dragon Duke': 30,
};
edit('coc-max-levels.json', (d) => {
  for (let th = 8; th <= 18; th++) for (const s of SQUADS) if (s[2] <= th) d.th[th][s[1]] = 1;
  d.th[17].Heroic = 2; d.th[18].Heroic = 3; d.th[18]['Angry Jelly'] = 15;
  d.th[19] = { ...d.th[18], ...UP, ...Object.fromEntries(SQUADS.map((s) => [s[1], 3])) };
});
console.log('Clash of Clans data is at Town Hall 19.');
