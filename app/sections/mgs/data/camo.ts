// Snake Eater Delta: what to wear in each area, all 59 camouflages and all 25 face paints, in the game's own order.
// Picks: GameRevolution's Snake Eater walkthrough and Game8's Delta walkthrough, held against the ground types in Samurai Gamers' list.
// Effects: Push Square. How to get them: PowerPyx, Push Square, GamingBolt and Gameranx.
export type Board = 'jungle' | 'bolshaya' | 'graniny' | 'forest' | 'mountain' | 'fortress' | 'escape';
export const BOARDS = [['jungle', 'Jungle'], ['bolshaya', 'Bolshaya'], ['graniny', 'Graniny Gorki'], ['forest', 'Forest'], ['mountain', 'Mountain'], ['fortress', 'Groznyj Grad'], ['escape', 'Escape']] as const;
/** sure: guides name this pick for this very place; otherwise it comes from the kind of ground there. */
export interface Pick { board: Board; area: string; camo: string; face: string; why: string; or?: string; get?: string; sure?: boolean; boss?: boolean }
export const PICKS: Pick[] = [
  { board: 'jungle', area: 'Dremuchij, by day', camo: 'Leaf', face: 'Woodland', why: 'Grass and fallen leaves everywhere. You have both from the start.', or: 'Flecktarn, once you own it.', sure: true },
  { board: 'jungle', area: 'Dremuchij, by night', camo: 'Black', face: 'Black', why: 'Soldiers search the woods right after you land. Lie still in the long grass.', sure: true },
  { board: 'jungle', area: 'Dolinovodno', camo: 'Leaf', face: 'Woodland', why: 'The guards stand near grass at both ends of the bridge.' },
  { board: 'jungle', area: 'Rassvet', camo: 'Squares', face: 'Splitter', why: 'Broken brick walls and bare floors. Squares is in your backpack.', get: 'd-camo-start', sure: true },
  { board: 'jungle', area: 'Chyornyj Prud', camo: 'Any, with the Crocodile Cap', face: 'Any', why: 'You swim most of it. The cap makes you look like one more crocodile.', get: 'd-gear-croc', sure: true },
  { board: 'bolshaya', area: 'Bolshaya Past South', camo: 'Choco Chip', face: 'Woodland', why: 'Dry soil between the fences. The camo lies by the tree stump in the northwest.', get: 'd-camo-choco', sure: true },
  { board: 'bolshaya', area: 'Bolshaya Past Base', camo: 'Choco Chip', face: 'Woodland', why: 'Trenches and bare earth. Stay in the trench and the color does the rest.' },
  { board: 'bolshaya', area: 'The Pain', camo: 'Water', face: 'Brown', why: 'You dive between his attacks. Brown saves your air under water.', or: 'Any dark paint if you don’t own Brown yet.', get: 'd-camo-water', sure: true, boss: true },
  { board: 'graniny', area: 'Ponizovje South and West', camo: 'Water', face: 'Any', why: 'Swim under the Hover Soldiers with the Crocodile Cap on.', get: 'd-camo-water', sure: true },
  { board: 'graniny', area: 'Ponizovje Warehouse', camo: 'Splitter', face: 'Splitter', why: 'Concrete floors and brick.', or: 'Zombie face paint works too.', get: 'd-camo-splitter', sure: true },
  { board: 'graniny', area: 'Graniny Gorki South', camo: 'Leaf', face: 'Woodland', why: 'Thick forest full of traps.', or: 'Flecktarn, once you own it.', sure: true },
  { board: 'graniny', area: 'Lab: Outside Walls', camo: 'Black', face: 'Black', why: 'It is dark. Follow the fence on its west side.', sure: true },
  { board: 'graniny', area: 'Inside the lab', camo: 'Scientist', face: 'No Paint', why: 'Guards let a scientist walk by. Other scientists don’t, so keep away from them. You can’t use CQC in it.', get: 'd-camo-scientist', sure: true },
  { board: 'graniny', area: 'The Fear', camo: 'Leaf', face: 'Woodland', why: 'He hides, so you should too. Thermal Goggles find him.', or: 'Flecktarn, once you own it.', sure: true, boss: true },
  { board: 'forest', area: 'Svyatogornyj', camo: 'Leaf', face: 'Woodland', why: 'Tall grass on both paths.', or: 'Moss, if you carry it over from an earlier run.' },
  { board: 'forest', area: 'The End, in Sokrovenno', camo: 'Leaf', face: 'Woodland', why: 'A long hunt in thick green.', or: 'Flecktarn or DPM. Moss gives STAMINA back in the sun.', sure: true, boss: true },
  { board: 'mountain', area: 'Mountain Base', camo: 'Choco Chip', face: 'Desert', why: 'Bare yellow rock. Lie flat and even the lookout misses you.', or: 'Desert Tiger, once you own it.', get: 'd-camo-choco', sure: true },
  { board: 'mountain', area: 'Mountainside', camo: 'Choco Chip', face: 'Desert', why: 'The same rock, plus a helicopter. Hug the cliff when it passes.', get: 'd-face-desert', sure: true },
  { board: 'mountain', area: 'Mountaintop', camo: 'Choco Chip', face: 'Desert', why: 'Move through the trenches, never over them.', get: 'd-camo-choco', sure: true },
  { board: 'fortress', area: 'Underground Tunnel and The Fury', camo: 'Splitter', face: 'Black', why: 'Gray pillars and dark halls.', or: 'Black, if you like the dark better.', get: 'd-camo-splitter', sure: true, boss: true },
  { board: 'fortress', area: 'Groznyj Grad, outside', camo: 'Splitter', face: 'Black', why: 'Concrete between buildings. Keep out of the searchlights.', get: 'd-camo-splitter' },
  { board: 'fortress', area: 'East Wing, first visit', camo: 'Scientist, then Officer', face: 'No Paint, then Mask', why: 'Go in as a scientist, take Raikov’s uniform, and put on his face with it.', get: 'd-camo-officer', sure: true },
  { board: 'fortress', area: 'East Wing, after the river', camo: 'Scientist, then Maintenance', face: 'No Paint', why: 'The Officer no longer works once you lost an eye. Maintenance is in the lockers upstairs.', get: 'd-camo-maintenance', sure: true },
  { board: 'fortress', area: 'Main Wing', camo: 'Maintenance', face: 'No Paint', why: 'You can walk round the Shagohod. The repair crew itself still knows you, so keep your distance.', get: 'd-camo-maintenance', sure: true },
  { board: 'fortress', area: 'Volgin', camo: 'Sneaking Suit', face: 'Any', why: 'It halves every hit. Put on the Mask once for a free moment.', get: 'd-camo-sneaking', sure: true, boss: true },
  { board: 'escape', area: 'Zaozyorje', camo: 'Leaf', face: 'Woodland', why: 'Forest again, with soldiers lying in the grass.', or: 'Moss, if you got it from The End.' },
  { board: 'escape', area: 'The Boss, in the flower field', camo: 'Snow', face: 'Snow', why: 'The whole field is white. Crouch along the edges.', get: 'd-camo-snow', sure: true, boss: true },
];

export type Got = 'start' | 'found' | 'clear' | 'deluxe';
export const GOT = [['', 'All'], ['start', 'From the start'], ['found', 'Found'], ['clear', 'After the story'], ['deluxe', 'Deluxe']] as const;
export interface Skin { n: number; id: string; name: string; got: Got; does?: string; how: string; pin?: string }
/** The 18 that were free downloads for the 2004 game. */
export const old = 'One finished story.', dlx = 'Digital Deluxe Edition, or its extra pack.';
const S = (n: number, name: string, got: Got, how: string, does?: string, pin?: string): Skin => ({ n, id: (n === 9 ? '' : pin) || 'd-camo-' + name.toLowerCase().replace(/[^a-z]+/g, '-').replace(/-$/, ''), name, got, how, does, pin });
export const CAMOS: Skin[] = [
  S(1, 'Naked', 'start', 'Take your uniform off.', 'No cover at all, and STAMINA runs out faster.'),
  S(2, 'Olive Drab', 'start', 'You wear it at the start.', 'Weak nearly everywhere. Change out of it at once.'),
  S(3, 'Tiger Stripe', 'start', 'In your list from the start.', 'Good in woods, on grass and on soil.'),
  S(4, 'Leaf', 'start', 'In your list from the start.', 'Good on the forest floor and in bushes.'),
  S(5, 'Tree Bark', 'found', 'In your backpack, Dremuchij South.', 'Best when you stand flat against a tree.', 'd-camo-start'),
  S(6, 'Choco Chip', 'found', 'Bolshaya Past South, by the tree stump in the northwest.', 'Good on sand, soil and bare rock.', 'd-camo-choco'),
  S(7, 'Splitter', 'found', 'Bolshaya Past South, across the ledge on the east side.', 'Good on concrete and brick, and in rooms.', 'd-camo-splitter'),
  S(8, 'Raindrop', 'found', 'Dolinovodno, in the nook under the bridge.', 'Good in the rain.', 'd-camo-raindrop'),
  S(9, 'Squares', 'found', 'In your backpack, together with Tree Bark.', 'Good on brown walls and brown ground.', 'd-camo-start'),
  S(10, 'Water', 'found', 'Bolshaya Past Base, on the roof of the central building.', 'Good under water.', 'd-camo-water'),
  S(11, 'Black', 'start', 'In your list from the start.', 'Good in the dark.'),
  S(12, 'Snow', 'found', 'Chyornaya Peschera Cave, at the end of the crawl space on the right.', 'Good on snow and in white flowers.', 'd-camo-snow'),
  S(13, 'Animals', 'found', 'Drain Ocelot’s STAMINA. It lies in front of you in Cave Branch.', 'Your hands don’t shake when you aim.', 'd-camo-animals'),
  S(14, 'Hornet Stripe', 'found', 'Drain The Pain’s STAMINA.', 'Hornets, spiders and leeches leave you alone.', 'd-camo-hornet'),
  S(15, 'Spider', 'found', 'Drain The Fear’s STAMINA.', 'Very strong cover, but it eats your own STAMINA.', 'd-camo-spider'),
  S(16, 'Moss', 'found', 'Hold up The End.', 'STAMINA comes back in sunlight.', 'd-camo-moss'),
  S(17, 'Fire', 'found', 'Drain The Fury’s STAMINA.', 'Halves damage from fire and explosions.', 'd-camo-fire'),
  S(18, 'Spirit', 'found', 'Walk The Sorrow’s river to its end.', 'Silent steps, and choking an enemy refills your STAMINA.', 'd-camo-spirit'),
  S(19, 'Cold War', 'found', 'Drain Volgin’s STAMINA and pick it up at once.', 'Soviet soldiers wait a moment before they shoot.', 'd-camo-cold-war'),
  S(20, 'Snake', 'found', 'Drain The Boss’s STAMINA and pick it up before the scene.', 'Good on almost any ground. The best one to own.', 'd-camo-snake'),
  S(21, 'GA-KO', 'found', 'Chyornyj Prud, in the shallow water by the northeast exit.', 'You hear frogs and ducks that are near.', 'd-camo-gako'),
  S(22, 'Fly', 'found', 'Graniny Gorki Lab, upstairs, third toilet stall.', 'Guards who come close hesitate, because you smell.', 'd-camo-fly'),
  S(23, 'Desert Tiger', 'clear', 'One finished story, or “I like MGS2” at the start.', 'Suppressors don’t wear out.'),
  S(24, 'DPM', 'clear', 'One finished story, or “I like MGS1” at the start.', 'LIFE comes back twice as fast. Good in forests.'),
  S(25, 'Flecktarn', 'clear', 'One finished story, or “I like MGS3” at the start.', 'Your battery doesn’t drain. Good in forests.'),
  S(26, 'Auscam', 'clear', 'One finished story, or “I like MGS1” at the start.', 'You take a third less damage. Good on sand and white.'),
  S(27, 'Banana', 'clear', 'One finished story, or “I like Peace Walker” at the start.', 'All food tastes good.'),
  S(28, 'Grenade', 'clear', 'One finished story, or “I like every Metal Gear” at the start.', 'Grenades never run out.'),
  S(29, 'Mummy', 'clear', 'One finished story, or “this is my first Metal Gear” at the start.', 'You need no bandages.'),
  ...['Santa Claus', 'St. Valentine', 'Former East Germany', 'Former West Germany', 'Soviet Woodland', 'Urban Tiger', 'KLMK', 'Rainbow', 'Chameleon', 'Barracuda', 'Festival', 'Dododo', 'Rock', 'Watersnake', 'Night Desert', 'Swamp', 'Flower', 'Anubis'].map((name, i) => S(30 + i, name, 'clear', old)),
  S(48, 'Scientist', 'found', 'EVA gives it to you at Rassvet.', 'Walk among the lab guards. No CQC in it.', 'd-camo-scientist'),
  S(49, 'Officer', 'found', 'Knock Raikov out and lock him in the East Wing locker.', 'With the Mask you pass as Raikov. No CQC in it.', 'd-camo-officer'),
  S(50, 'Maintenance', 'found', 'East Wing lockers, on your second visit.', 'Walk round the Shagohod. No CQC in it.', 'd-camo-maintenance'),
  S(51, 'Sneaking Suit', 'found', 'East Wing, the locker with the red stripe, on your second visit.', 'Halves damage and saves STAMINA.', 'd-camo-sneaking'),
  S(52, 'Sneaking Suit (Peace Walker)', 'deluxe', dlx, 'Silent steps, and LIFE comes back.'),
  S(53, 'Battle Dress (Peace Walker)', 'deluxe', dlx, 'Much less damage and LIFE comes back faster, but you move slowly.'),
  S(54, 'Tuxedo', 'clear', 'One finished story.', 'For looks.'),
  S(55, 'White Tuxedo', 'deluxe', dlx, 'Silent steps, and LIFE comes back twice as fast until it gets dirty.'),
  S(56, 'Crocodile Suit', 'deluxe', dlx, 'All food tastes good and you crawl faster, but STAMINA drops faster too.'),
  S(57, 'Naked Woodland', 'deluxe', dlx, 'Body paint, for looks.'),
  S(58, 'Naked Ammunition Belt', 'deluxe', dlx, 'Belts of ammo, for looks.'),
  S(59, 'Gold', 'deluxe', dlx, 'You move faster, but everyone sees you.'),
];
const F = (n: number, name: string, got: Got, how: string, does?: string, pin?: string): Skin => ({ ...S(n, name, got, how, does, pin), id: pin ?? 'd-face-' + name.toLowerCase().replace(/[^a-z]+/g, '-') });
const flag = 'One finished story, or “I like MGSV” at the start.';
export const FACES: Skin[] = [
  F(1, 'No Paint', 'start', 'Always there.', 'Wear none with the Scientist and Maintenance clothes.'),
  F(2, 'Woodland', 'start', 'In your list from the start.', 'Good in grass, by trees and on soil. The one you use most.'),
  F(3, 'Water', 'found', 'Ponizovje South, in the shallows outside the cave, after you meet Granin.', 'Good under water.', 'd-face-water'),
  F(4, 'Desert', 'found', 'Ponizovje Warehouse, ground floor, by the red door.', 'Good on soil, sand and rock.', 'd-face-desert'),
  F(5, 'Splitter', 'start', 'In your list from the start.', 'Good in rooms and on brick.'),
  F(6, 'Snow', 'found', 'Bolshaya Past Base, in the west trench.', 'Good on snow, by white walls and in white flowers.', 'd-face-snow'),
  ...['Soviet Union', 'United Kingdom', 'France', 'Germany', 'Italy', 'Spain', 'Sweden', 'Japan', 'United States'].map((name, i) => F(7 + i, name, 'clear', flag, 'A flag, for looks.')),
  F(16, 'Kabuki', 'found', 'Tikhogornyj, at the bottom of the pool by the waterfall.', 'Good in leaves, rooms and flowers.', 'd-face-kabuki'),
  F(17, 'Zombie', 'found', 'Rassvet, behind the building, on your second visit.', 'Good in rooms and by gray walls.', 'd-face-zombie'),
  F(18, 'Oyama', 'found', 'Graniny Gorki Lab, in an air vent on the west side.', 'Good in bright rooms and in flowers.', 'd-face-oyama'),
  F(19, 'Black', 'start', 'In your list from the start.', 'Good at night and in the dark.'),
  F(20, 'Green', 'clear', 'One finished story, or “I like MGS4” at the start.', 'You can hang on without losing grip.'),
  F(21, 'Brown', 'clear', 'One finished story, or “I like MGS4” at the start.', 'You don’t run out of air under water.'),
  F(22, 'Infinity', 'clear', 'Bring a live Tsuchinoko to the end, or finish with a FOXHOUND rank.', 'Ammo never runs out. It blocks the top ranks.'),
  F(23, 'Mask', 'found', 'In your backpack, Dremuchij South.', 'Raikov’s face, for the Weapons Lab.', 'd-face-mask'),
  F(24, 'Glasses', 'deluxe', dlx, 'For looks.'),
  F(25, 'Sunglasses', 'deluxe', dlx, 'For looks.'),
];

const FILE: Record<string, string> = { 'Choco Chip': 'choco', 'Hornet Stripe': 'hornet', 'Sneaking Suit': 'sneaking', 'GA-KO': 'gako' }, slug = (n: string) => n.toLowerCase().replace(/[^a-z]+/g, '-').replace(/-$/, '');
/** The picture of a uniform, and of a face paint. Six paints have no portrait anywhere: they keep our drawing of the pattern. */
export const camoPic = (name: string) => 'camo-' + (FILE[name] ?? slug(name));
export const facePic = (name: string) => (['Water', 'Desert', 'Snow', 'Kabuki', 'Zombie', 'Oyama'].includes(name) ? undefined : 'face-' + slug(name));
