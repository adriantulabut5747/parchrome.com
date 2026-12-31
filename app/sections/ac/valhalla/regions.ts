// Valhalla's regions with the power the game's own map suggests, in the order of that power (gamepressure's list).
export interface Region { id: string; name: string; /** 0 = no number. */ power: number; what: string; note?: string }
export const REGIONS: readonly Region[] = ([
  ['ledecestrescire', 'Ledecestrescire', 20, 'The Huntsman helm and cloak, and Harpoon Impalement, the best ability against one strong enemy.'],
  ['grantebridgescire', 'Grantebridgescire', 20, 'The Incendiary Powder Trap, which opens every weak wall in the game, and the rest of the Huntsman set.'],
  ['east-anglia', 'East Anglia', 55, 'Your settlement reaches level 3 at the end, and that lets you build the Seer’s Hut.'],
  ['oxenefordscire', 'Oxenefordscire', 90, 'Vengeance of Thor and three pieces of the Magister’s set.'],
  ['lunden', 'Lunden', 90, 'Three of the Order, the way to Vinland, and the Hidden Ones mask.'],
  ['vinland', 'Vinland', 0, 'You arrive with nothing, so your power doesn’t count. Gorm of the Order hides here.', 'Opens after Lunden'],
  ['asgard', 'Asgard', 90, 'A long story of its own. You can wake up and leave after its first quest.', 'Needs the Seer’s Hut'],
  ['sciropescire', 'Sciropescire', 130, 'The Brigandine cape and helm, and the giant bear under Uriconium.'],
  ['cent', 'Cent', 130, 'The rest of the Brigandine set, and Woden with a tablet for Excalibur.'],
  ['lincolnscire', 'Lincolnscire', 160, 'Three pieces of the Galloglach set and the second level of Focus of the Nornir.'],
  ['suthsexe', 'Suthsexe', 160, 'The first Mentor’s pieces, and Hrothgar with a tablet for Excalibur.'],
  ['essexe', 'Essexe', 160, 'The second level of Harpoon Impalement, and Heike with the last tablet.'],
  ['eurvicscire', 'Eurvicscire', 190, 'Noden’s Arc, two pieces of the Thegn’s set and two Lost Drengr.'],
  ['jorvik', 'Jorvik', 190, 'A short one inside the city. Three of the Order fall in the story.'],
  ['glowecestrescire', 'Glowecestrescire', 220, 'After it your trading post sells much stronger weapons.'],
  ['snotinghamscire', 'Snotinghamscire', 250, 'The Mentor’s cloak and mask, and the last tablet cave.'],
  ['wincestre', 'Wincestre', 250, 'The Thegn’s great helm. It opens the end of your brother’s story.'],
  ['hordafylke', 'Hordafylke, Norway', 280, 'Gungnir, Mjolnir, and the end of your brother’s story.', 'Opens near the end'],
  ['hamtunscire', 'Hamtunscire', 340, 'Excalibur waits under Stonehenge. The last region of England.'],
] as const).map(([id, name, power, what, note]) => ({ id: 'reg-' + id, name, power, what, note }));
/** How far above you a region may be before it hurts. */
export const REACH = 30;
/** Which are open to you now, which wait: finished ones are out. */
export function plan(power: number, done: (id: string) => boolean) {
  const left = REGIONS.filter(r => !done(r.id)), open = (r: Region) => r.power <= power + REACH && (r.id !== 'reg-vinland' || done('reg-lunden'));
  return { now: left.filter(open), later: left.filter(r => !open(r)), over: REGIONS.filter(r => done(r.id)) };
}
