// Snake Eater Delta without an alert: every area in story order. Read in Game8's walkthrough (parts 1 to 8), Into Indie Games' and GameRevolution's; our own words.
export interface Stop { id: string; area: string; tag: string; how: string; lose?: string }
export interface Leg { id: string; name: string; stops: Stop[] }
const s = (id: string, area: string, tag: string, how: string, lose?: string): Stop => ({ id, area, tag, how, lose });
export const LEGS: Leg[] = [
  { id: 'virtuous', name: 'Virtuous Mission', stops: [
    s('v1', 'Dremuchij South', 'No guards', 'Walk to the backpack in the tree and take everything on the way.'),
    s('v2', 'Dremuchij Swampland', 'No guards', 'Only crocodiles. Roll across the mud by the island in the middle.'),
    s('v3', 'Dremuchij North', '3 or 4 guards', 'Wear Leaf and Woodland. Lie in the grass and send each guard to sleep with a dart to the head, then go north to the leaves and leave in the northeast.'),
    s('v4', 'Dolinovodno', '3 guards', 'Shoot the hornet nest above the first guard. He and the two on the bridge run away. Cross, deal with the one in the north and go northwest before they come back.'),
    s('v5', 'Rassvet', '5 guards', 'Two stand north of where you come in and three walk inside the ruin. Take the two first, then wait at a window until the others split up.', 'You leave the ruin with Sokolov: the area closes behind you'),
  ] },
  { id: 'jungle', name: 'Jungle', stops: [
    s('j1', 'Dremuchij North, again', 'Many guards', 'After the crash guards come and the game shows Caution for about a minute and a half. Wait it out in the Swampland, where nobody walks.', 'You drop from the first ledge: a scene takes your gun'),
    s('j2', 'Dolinovodno', '2 or 3 guards', 'They stand at the bridge. Come close from behind and throw each one, one after the other.'),
    s('j3', 'Rassvet', '8 or more guards', 'After the scene lie down under the bed. Throw two stun grenades at the door, drop through the trapdoor beside the bed and crawl out along the east wall. One guard is on the roof.'),
    s('j4', 'Chyornyj Prud', 'No guards', 'Keep to the west wall and swim under the log. The tree in the north takes you to the ledge with the Crocodile Cap. Roll over the trip wire at the end.'),
  ] },
  { id: 'bolshaya', name: 'Bolshaya', stops: [
    s('b1', 'Bolshaya Past South', '4 guards, 1 dog', 'Crawl under the broken wire furthest east. Thermal goggles show the mines. Shoot a control panel to switch the electric fence off, then crawl under the gap and leave in the northwest.'),
    s('b2', 'Bolshaya Past Base', '6 or more guards', 'Come in from the west and follow the trench. Put the man at each machine gun to sleep before you cross open ground. TNT under the helicopter means you never meet it in the mountains.', 'You go on to the Crevice: the base is closed for good'),
    s('b3', 'Bolshaya Past Crevice', 'Ocelot', 'A boss fight. It does not count as an alert.'),
    s('b4', 'Chyornaya Peschera', 'The Pain', 'Stand still until your eyes get used to the dark, or use the night vision goggles. Then northwest and round to the water.'),
  ] },
  { id: 'graniny', name: 'Graniny Gorki', stops: [
    s('g1', 'Ponizovje South', 'Flying guards', 'Wear the Crocodile Cap and Water, stay under the surface and swim north to the fork. West leads to the storehouses, north to the warehouse.'),
    s('g2', 'Ponizovje West', '2 or 3 guards', 'Come up at the south edge of the pier. Take the guard when he looks east, then the one by the radio. The SVD is in the storehouse in the northeast.'),
    s('g3', 'Ponizovje Warehouse', '3 guards', 'Two on the ground floor, one on the balcony of the third. Splitter hides you on concrete. Leave by the door on the third floor.'),
    s('g4', 'Graniny Gorki South', 'Traps', 'Thermal goggles show the pits and wires. The Fear waits here on your way back.'),
    s('g5', 'Lab, outside the walls', '2 guards, 1 dog', 'Follow the electric fence west in the dark. Crawl through the gap furthest west and go up the west wall to a small hole.'),
    s('g6', 'Lab, inside the walls', '2 guards', 'You come out behind two parked trucks. Crawl under the nearest one when the patrol goes north, then through the tall grass. Put on Scientist before you use the side door.'),
    s('g7', 'Graniny Gorki Lab', 'Guards and scientists', 'Wear Scientist with no face paint and walk, don’t run. East stairs to the basement, sleep gas in the guardroom, then straight on to Granin for the key.', 'You talk to Granin and leave: the red door opens and the way on begins'),
  ] },
  { id: 'forest', name: 'Forest', stops: [
    s('f1', 'Svyatogornyj South', 'No guards seen', 'Up the slope on the left and through the narrow gap.'),
    s('f2', 'Svyatogornyj West', 'About 6 guards', 'Up the hill, under the two fallen logs, then right through the tall grass. Look round each corner with the thermal goggles. South leads on, east to the cabin.'),
    s('f3', 'Svyatogornyj East', '3 guards', 'Worth it for the M63 and the camouflage. Take the guard at the back door first.'),
    s('f4', 'Sokrovenno', 'The End', 'East path to the north part, then back south on the raised path to his cliff. Walk up behind him slowly.', 'You climb the long ladder: the forest is closed for good'),
  ] },
  { id: 'mountain', name: 'Krasnogorje', stops: [
    s('m1', 'Mountain Base', '3 or 4 guards', 'One man with an RPG-7 looks down from the east cliff. Drop to the lower ground in the west and crouch round the bend. Put him to sleep from far away.'),
    s('m2', 'Mountainside', 'About 7 guards, a helicopter', 'Two at the gun, two higher up, three in the huts. Hug the wall when the helicopter passes. Take the lower path northeast and wait under the rock until one walks off. Silent guns only.'),
    s('m3', 'Mountaintop', '2 or more guards', 'Into the trench and east to the dugout. Take the east tunnel, go round to the north, then right along the trench. At the fork go south to the ruins.'),
    s('m4', 'Mountaintop, on the way back', 'Flame troopers', 'Wait at the bend until he turns to the gun and send him to sleep. Climb beside the gun and drop down to the red door by the small hut. An alert locks that door.', 'You go through the red door: no way back to the mountain'),
    s('m5', 'Underground Tunnel', 'The Fury', 'Down the stairs, north, left on the metal walkway, then the ladder.'),
  ] },
  { id: 'fortress', name: 'Groznyj Grad', stops: [
    s('z1', 'Southwest', '2 or more guards', 'Up the stairs and past the vehicle bays to the red door in the north.'),
    s('z2', 'Northeast', 'Many guards', 'Watch the walks for a while. Cross from bay to bay when a back is turned. The red door is in the southeast.'),
    s('z3', 'Northwest', 'Guards, a sleeping dog', 'Crouch past the searchlight and stay away from the dog on the right. Put on Cardboard Box A in the truck: it drives you into the lab.'),
    s('z4', 'Weapons Lab, East Wing', 'Guards and scientists', 'Wear Scientist. Wait until Raikov goes to the library, use sleep gas, carry him to the locker upstairs and take his uniform.', 'You enter the West Wing as Raikov: you are caught and lose your things'),
    s('z5', 'The way out of prison', 'Many guards', 'You have nothing. From the cell go southeast, through the crawl hole in the southwest, across the northeast when the guard turns, then under the pipes in the northwest to the ladder.'),
    s('z6', 'Sewers', 'Guards with dogs', 'Stay on the lowest level, follow the main tunnel north, use the crawl holes and keep running to the light.'),
  ] },
  { id: 'escape', name: 'Escape', stops: [
    s('e1', 'Tikhogornyj', 'No guards', 'East along the edge, over the log and up the stream to the waterfall. Tunnel behind it.'),
    s('e2', 'Groznyj Grad, second time', 'Many guards', 'Hug the south wall, then the east wall up to the truck. Cardboard Box A again.'),
    s('e3', 'Weapons Lab, Main Wing', 'Workers and guards', 'Wear Maintenance from the East Wing lockers. Put one C3 on each of the four fuel tanks when nobody looks.', 'You place the last C3: Volgin, the chase and the end follow without a break'),
    s('e4', 'The chase', 'Doesn’t count', 'Everyone sees you, and that is fine. Shoot tyres and drivers with sleep darts if you want no kills.'),
    s('e5', 'Zaozyorje West', 'Patrols', 'EVA is hurt. Treat her in the Cure menu, feed her, and call her often so she keeps up. The exit is in the southeast.'),
    s('e6', 'Zaozyorje East', '9 guards', 'Five in the first clearing, four hidden in the second. Leave EVA behind you, clear the way with the thermal goggles on, then fetch her.'),
  ] },
];
export const STOPS = LEGS.flatMap(l => l.stops);
