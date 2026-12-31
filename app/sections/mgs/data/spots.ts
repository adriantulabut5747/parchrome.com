// Snake Eater Delta: the uniforms and face paints that lie around, in story order, with the steps to each. Gameranx, held against PowerPyx and Push Square.
import { CAMOS, FACES } from './camo';

export interface Spot { id: string; name: string; group: string; sub: string; what: string; steps: string[] }
const RAW: [id: string, where: string, steps: string[]][] = [
  ['d-camo-raindrop', 'Dolinovodno', ['Cross the long wooden bridge toward Rassvet.', 'From the end of the bridge, go west to the path that leads down.', 'Hang from the ledge or press against the wall, and move across to the rock under the bridge.']],
  ['d-face-zombie', 'Rassvet, in Operation Snake Eater', ['Go to the northeast corner and take the path behind the building.', 'It lies behind the barrels, in the corner of the fence.']],
  ['d-camo-scientist', 'Rassvet, in Operation Snake Eater', ['EVA gives it to you when you meet her. You can’t miss it.']],
  ['d-camo-gako', 'Chyornyj Prud', ['Swim to the northeast exit.', 'It lies in the shallow water to the right of it.']],
  ['d-camo-splitter', 'Bolshaya Past South', ['Go past the first electric fence and keep to the east side.', 'Climb the small cliff behind the mud.', 'Press your back to the wall and move along the narrow ledge to its end.']],
  ['d-camo-choco', 'Bolshaya Past South', ['Go past the second electric fence, the one with two guards.', 'Turn left. It lies in the hollow tree at the west cliff.']],
  ['d-camo-water', 'Bolshaya Past Base', ['Climb the ladder at the southeast corner of the central building.', 'It lies at the northwest corner of the roof.']],
  ['d-face-snow', 'Bolshaya Past Base', ['Drop into the trench west of the central building.', 'It lies under the wooden bridge over the trench.']],
  ['d-camo-snow', 'Chyornaya Peschera Cave, after Ocelot', ['Take the narrow way on the right as soon as you come in.', 'Go past the M37 shotgun.', 'Crawl through the low hole in the wall. It lies behind it.']],
  ['d-face-desert', 'Ponizovje Warehouse', ['Go to the southwest corner of the ground floor.', 'It lies beside the red door.']],
  ['d-camo-fly', 'Graniny Gorki Lab, second floor', ['Go into the bathroom upstairs, to the stall at the back.', 'Hit its door with three full punch combos until it breaks.']],
  ['d-face-oyama', 'Graniny Gorki Lab', ['Find the hole at the bottom of the west wall, inside the outer fence.', 'Crawl in and go left. It lies at the end of the vent.']],
  ['d-face-water', 'Ponizovje South, after you talk to Granin', ['Go back through the warehouse to the river.', 'It lies in the shallow water at the south end, just outside the cave.']],
  ['d-camo-officer', 'Weapons Lab: East Wing', ['Find Raikov, the officer with the silver hair, on his round.', 'Knock him out with the tranquilizer gun or CQC.', 'Drag him upstairs to the lockers and put him in one. You take his clothes.', 'Put on the Mask with it, or his face gives you away.']],
  ['d-face-kabuki', 'Tikhogornyj, after EVA gives your gear back', ['Go back through the waterfall.', 'Dive to the bottom of the pool under it.']],
  ['d-camo-maintenance', 'Weapons Lab: East Wing, second visit', ['Go upstairs to the lockers.', 'In the row along the window, open the second locker from the left.']],
  ['d-camo-sneaking', 'Weapons Lab: East Wing, second visit', ['Go upstairs to the lockers.', 'Open the locker you hid Raikov in, the one with the red stripe.']],
];
export const SPOTS: Spot[] = RAW.map(([id, sub, steps]) => {
  const face = id.startsWith('d-face'), s = (face ? FACES : CAMOS).find(x => x.id === id)!;
  return { id, name: s.name, group: face ? 'Face paint' : 'Camouflage', sub, what: s.does ?? '', steps };
});
