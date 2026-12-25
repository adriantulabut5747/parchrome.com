"""Snake Eater Delta: every place on the map, in story order. at = a spot in the 610 square of its plate (plates.py).
Frogs and ducks: PowerPyx and PC Gamer agree on each place, Gamepressure's map on where it lies. Films: Game8 and
Gameranx. Camos, paints, food, weapons and gear: two or more of PowerPyx, Push Square, GamingBolt, Gameranx, PC Gamer, Game8."""
from delta_video import clip
P = []
def add(kind, id, plate, x, y, name, how, gets='', **more): P.append(dict(id='d-' + id, kind=kind, plate=plate, at=(x, y), name=name, how=how, gets=gets, **more))
VM, SE = 'Virtuous Mission (the first mission)', 'Operation Snake Eater'

# ---- 64 Kerotans, in story order. (plate, x, y, short area, how, extra) ----
K = [
 ('drem-s', 315, 240, 'Dremuchij South', 'On a raised rock up the east slope, to the left of the tree that holds your backpack. A GA-KO sits next to it.', dict(needs=VM)),
 ('swamp', 385, 168, 'Dremuchij Swampland', 'Cross the swamp going north. It is on a rock in the woods to your right, by the second patch of grass.', dict(needs=VM)),
 ('drem-n', 364, 200, 'Dremuchij North', 'Take the right-hand path to the northeast. It sits on a big tree stump.', dict(needs=VM)),
 ('dolin', 318, 400, 'Dolinovodno', 'On top of the left post at the south end of the rope bridge. Look up before you cross.', dict(needs=VM)),
 ('rassvet', 214, 262, 'Rassvet', 'In the first ruined building, look through the gap in the wall under the stairs.', dict(needs=VM)),
 ('drem-e', 268, 214, 'Dremuchij East', 'Right after you land: under the fallen log shelter on the left. A GA-KO shares the spot.', dict(needs=SE)),
 ('drem-n', 214, 210, 'Dremuchij North, second visit', 'Stand by the tree you can climb and look west. It is on the rocks.', dict(needs=SE)),
 ('swamp', 238, 232, 'Dremuchij Swampland, second visit', 'Behind trees on the west bank, on the side where the crocodiles rest.', dict(needs=SE)),
 ('drem-s', 208, 205, 'Dremuchij South, second visit', 'On a rocky outcrop northwest of the landing spot, past the logs.', dict(needs=SE)),
 ('dolin', 408, 240, 'Dolinovodno, second visit', 'On the ledge above the grass, just after the bridge. A GA-KO is beside it.', dict(needs=SE)),
 ('rassvet', 186, 205, 'Rassvet, second visit', 'Under the staircase in the left corner of the ruins.', dict(needs=SE)),
 ('prud', 262, 196, 'Chyornyj Prud', 'Under water, at the foot of the big tree at the north end. Dive and shoot it from below the surface.', {}),
 ('bp-south', 332, 205, 'Bolshaya Past South', 'Between trees on the right, along the last electric fence.', {}),
 ('base', 330, 332, 'Bolshaya Past Base', 'Inside the central building, under a desk and its chair.', {}),
 ('crevice', 342, 346, 'Bolshaya Past Crevice', 'By a tree on the other side of the gap. You see it while you fight Ocelot.', dict(lose=dict(title='Only during the fight', before='you beat Ocelot'))),
 ('cave-br', 354, 330, 'Cave Branch', 'Above the hole full of water, near the Night Vision Goggles. You reach that room by crawling through the small tunnels.', {}),
 ('cave', 338, 170, 'The Cave', 'In a hole in the ceiling, above the platform where The Pain stands.', {}),
 ('cave-ent', 280, 232, 'Cave Entrance', 'Go into the side nook on the left with the claymores, then turn round and look up at the opening.', {}),
 ('pon-south', 226, 476, 'Ponizovje South', 'On the rocks to your immediate left as you start up the river.', {}),
 ('pon-west', 384, 250, 'Ponizovje West', 'Under water behind a barred grate, in the northwest.', {}),
 ('wh-ext', 224, 440, 'Warehouse: Exterior', 'On top of the red floodgate on the left. A GA-KO is on the wall next to it.', {}),
 ('warehouse', 284, 270, 'Ponizovje Warehouse', 'On a stone beam under the ceiling. The ground floor has the best view of it.', {}),
 ('gg-south', 266, 206, 'Graniny Gorki South', 'On a branch to the left of the north exit.', {}),
 ('walls', 106, 412, 'Lab, Outside Walls', 'On a raised ledge between two trees, on the west side past the fence.', {}),
 ('walls', 404, 338, 'Lab, Inside Walls', 'In a window of the building with the boarded-up door, on the east side.', {}),
 ('walls', 366, 176, 'Lab 1F', 'On top of the lockers down the right-hand corridor.', {}),
 ('lab', 268, 268, 'Lab B1 East', 'In the last cell at the end of the row.', {}),
 ('lab', 268, 160, 'Lab B1 West', 'On a shelf in the office where one scientist watches TV.', {}),
 ('sv-south', 97, 356, 'Svyatogornyj South', 'Turn round as you come out: it is above the doorway behind you.', {}),
 ('sv-west', 205, 412, 'Svyatogornyj West', 'On the left path, by a log and a tree you can climb.', dict(warn='')),
 ('sv-east', 368, 176, 'Svyatogornyj East', 'In the cabin, on a shelf in the left-hand room.', {}),
 ('sok-south', 187, 206, 'Sokrovenno South', 'On the rocks behind the weapon storage building, in the northwest.', {}),
 ('sok-north', 221, 404, 'Sokrovenno North', 'Behind a tree that stands alone, close to where you come in.', {}),
 ('sok-west', 352, 494, 'Sokrovenno West', 'In a small arch at the south end of the stream.', {}),
 ('ktunnel', 304, 332, 'Krasnogorje Tunnel', 'Stop near the ladder and look back. It is by the second light, on the pillar to the right.', {}),
 ('mbase', 205, 62, 'Mountain Base', 'On the cliff above and to the left of the exit.', {}),
 ('mside', 474, 260, 'Mountainside', 'On the roof of the storage building near the two anti-air guns.', {}),
 ('mtop', 262, 362, 'Mountaintop', 'In the southeast corner by the snowy ravine, left of the anti-air gun.', {}),
 ('ruins', 333, 56, 'Behind Ruins', 'On the radio tower above the number 07. Use a sniper rifle, and reach the red door without an alert or it locks.', {}),
 ('ruins', 284, 474, 'Mountaintop Ruins', 'On the shelf above the bed.', {}),
 ('under', 310, 228, 'Underground Tunnel', 'On a pipe in the big room with the pillars.', dict(lose=dict(title='You can’t come back here', before='you beat The Fury'))),
 ('grad', 214, 500, 'Groznyj Grad Southwest', 'Look through the half-open hangar door: it sits on the barrel of the tank inside.', {}),
 ('grad', 114, 246, 'Groznyj Grad Northwest', 'At the top of the stairs inside the fenced part behind the red gate, by a metal door.', {}),
 ('grad', 420, 388, 'Groznyj Grad Southeast', 'On the corner of the main building’s roof.', {}),
 ('torture', 102, 104, 'Torture Room', 'In the small guard room, under the desk.', dict(needs='You have no gun here at first. Come back with your gear, or use the Fork.')),
 ('grad', 470, 152, 'Groznyj Grad Northeast', 'Crawl into the space beside the food storage, go right, and look behind the bars.', {}),
 ('wlab-e', 130, 100, 'Weapons Lab: East Wing', 'Upstairs, on a bookshelf in the room next to the lockers.', {}),
 ('wlab-w', 190, 92, 'Weapons Lab: West Wing', 'Look out of the left window: it is on the speaker pole outside.', dict(lose=dict(title='Take both before the guards', before='you walk up to the two guards: a long scene starts and you lose your gear'))),
 ('tikho', 340, 452, 'Tikhogornyj', 'On a fallen log at the south end of the river, behind you when you wake up. The Fork reaches it if you have no gun.', {}),
 ('behind', 248, 149, 'Behind Waterfall', 'On a pipe high up in the room with the ladder.', dict(lose=dict(title='Before you go back up', before='you climb the ladder to Groznyj Grad'))),
 ('wlab', 84, 210, 'Weapons Lab: Main Wing', 'On the left side of the Shagohod, between the green control panels.', dict(lose=dict(title='Before the bombs', before='you set the last explosive: the Volgin fight starts'))),
 ('wlab', 424, 326, 'Volgin’s arena', 'Up on the edge of the arena, in the back corner by the crates.', dict(lose=dict(title='Only during the fight', before='you beat Volgin'))),
 ('chase', 110, 132, 'Chase: Groznyj Grad', 'On the guard tower straight ahead at the first stop.', {}),
 ('chase', 390, 128, 'Chase: Runway South', 'On the left forklift at the first stop.', {}),
 ('chase', 690, 200, 'Chase: Runway', 'By the runway marker with the number 7. It goes past fast: aim before you get there.', {}),
 ('chase', 850, 128, 'Chase: Runway, second part', 'By the runway marker with the number 18.', {}),
 ('bridge', 176, 486, 'Rail Bridge', 'Before you shoot the bombs: on the bridge support at the bottom left. Stand up to see it.', dict(lose=dict(title='Before the bridge goes', before='you shoot the explosives'))),
 ('bridge', 140, 198, 'Rail Bridge, Shagohod fight', 'At the foot of the radio tower in the northwest.', dict(lose=dict(title='Only during the fight', before='you destroy the Shagohod'))),
 ('chase', 1060, 132, 'Chase: Rail Bridge North', 'Between two red and white barriers.', {}),
 ('chase', 1300, 200, 'Chase: Lazorevo South', 'In front of a rock beside the track, seconds after the start.', {}),
 ('chase', 1610, 128, 'Chase: Lazorevo North', 'On a rock to the left of the track, a few seconds in.', {}),
 ('zao-w', 232, 412, 'Zaozyorje West', 'Take the right path. It is on a ledge in the ravine, below the log bridge.', {}),
 ('zao-e', 304, 362, 'Zaozyorje East', 'Behind the big tree where the path splits.', {}),
 ('rok', 318, 340, 'Rokovoj Bereg', 'At the top of the tall tree near the middle of the field.', dict(lose=dict(title='The last one', before='you beat The Boss'))),
]
for n, (plate, x, y, area, how, more) in enumerate(K, 1):
  more = {k: v for k, v in more.items() if v}; add('kerotan', f'kerotan-{n}', plate, x, y, f'Kerotan {n}: {area}', how, 'One of the 64 frogs behind the Stealth Camo.', video=clip(n), **more)

# ---- 64 GA-KOs ----
G = [
 ('drem-s', 330, 228, 'Dremuchij South', 'On the same rock as the first Kerotan, up the east slope.', dict(needs=VM)),
 ('swamp', 312, 262, 'Dremuchij Swampland', 'Among the trees on the island in the middle. Two crocodiles and a hornets’ nest are close.', dict(needs=VM)),
 ('drem-n', 172, 128, 'Dremuchij North', 'By a log near the north exit, on the left.', dict(needs=VM)),
 ('dolin', 362, 166, 'Dolinovodno', 'On the ledge by the trees past the bridge, right of the exit.', dict(needs=VM)),
 ('rassvet', 300, 172, 'Rassvet', 'On a shelf behind the crates in the northernmost room of the factory.', dict(needs=VM)),
 ('drem-e', 240, 190, 'Dremuchij East', 'Inside the log shelter, with the Kerotan.', dict(needs=SE)),
 ('drem-n', 170, 332, 'Dremuchij North, second visit', 'On the burnt tree by the wreck in the south.', dict(needs=SE)),
 ('swamp', 346, 294, 'Dremuchij Swampland, second visit', 'On a fallen log by the trees. Stand on the middle island to see it.', dict(needs=SE)),
 ('drem-s', 214, 416, 'Dremuchij South, second visit', 'On a cliff ledge southwest of the start.', dict(needs=SE)),
 ('dolin', 386, 250, 'Dolinovodno, second visit', 'On the rock ledge to the right after the bridge.', dict(needs=SE)),
 ('rassvet', 300, 226, 'Rassvet, second visit', 'On a roof beam of the building where you meet EVA. A ladder at the side takes you up.', dict(needs=SE)),
 ('prud', 310, 178, 'Chyornyj Prud', 'On a branch of the tree in the water at the north end.', {}),
 ('bp-south', 216, 402, 'Bolshaya Past South', 'On the tree you can climb, over the second electric fence.', {}),
 ('base', 522, 114, 'Bolshaya Past Base', 'On the roof of the small concrete building in the northeast.', {}),
 ('crevice', 244, 272, 'Bolshaya Past Crevice', 'On the rocks above the grass, far left on Ocelot’s side.', dict(lose=dict(title='Only during the fight', before='you beat Ocelot'))),
 ('cave-br', 288, 304, 'Cave Branch', 'On the rocks at the waterfalls, in the north room.', {}),
 ('cave', 268, 214, 'The Cave', 'On a ledge you see through a hole in the ceiling, after The Pain.', {}),
 ('cave-ent', 336, 88, 'Cave Entrance', 'In a crack full of sunlight near the exit.', {}),
 ('pon-south', 234, 249, 'Ponizovje South', 'On the fallen branches on the left side of the river.', {}),
 ('pon-west', 430, 280, 'Ponizovje West', 'On the wall by the wooden pier and the yellow door.', {}),
 ('wh-ext', 226, 412, 'Warehouse: Exterior', 'On the wall next to the red floodgate.', {}),
 ('warehouse', 254, 290, 'Ponizovje Warehouse', 'On the silver air duct. You see it from the top floor.', {}),
 ('gg-south', 304, 294, 'Graniny Gorki South', 'On top of the short tree in the middle of the area.', {}),
 ('walls', 271, 412, 'Lab, Outside Walls', 'On top of the main gate.', {}),
 ('walls', 206, 296, 'Lab, Inside Walls', 'On the light post to the left of the trucks.', {}),
 ('walls', 336, 194, 'Lab 1F', 'In the courtyard, on the stone frame of a window.', {}),
 ('lab', 340, 262, 'Lab B1 East', 'On a bookcase in the first room on the right.', {}),
 ('lab', 344, 150, 'Lab B1 West', 'On a desk in the scientists’ room.', {}),
 ('sv-south', 202, 252, 'Svyatogornyj South', 'By the tree you can climb: check the rocks, then the branches.', {}),
 ('sv-west', 298, 392, 'Svyatogornyj West', 'On a stump on the right path. Watch the pitfall right next to it.', {}),
 ('sv-east', 290, 186, 'Svyatogornyj East', 'On a mound to the left of the cabin.', {}),
 ('sok-south', 301, 184, 'Sokrovenno South', 'On a ledge of the north wall, by a tree you can climb.', {}),
 ('sok-north', 320, 262, 'Sokrovenno North', 'Below the cliff, by a hollow log.', {}),
 ('sok-west', 298, 82, 'Sokrovenno West', 'In the arch at the north end of the stream.', {}),
 ('ktunnel', 284, 194, 'Krasnogorje Tunnel', 'On a pipe at the top of the long ladder.', {}),
 ('mbase', 216, 214, 'Mountain Base', 'On the raised rocks on the left.', {}),
 ('mside', 206, 492, 'Mountainside', 'On a ledge in the cliff wall with some green on it, near the top of the slope.', {}),
 ('mtop', 166, 80, 'Mountaintop', 'On rubble above a wall, north of an anti-air gun. It is white in the snow, so go slowly.', {}),
 ('ruins', 287, 260, 'Behind Ruins', 'On small rocks on the snowy slope below you.', {}),
 ('ruins', 304, 470, 'Mountaintop Ruins', 'In a hole in the ceiling by the exit.', {}),
 ('under', 236, 314, 'Underground Tunnel', 'On a pipe near the ladder in The Fury’s arena.', dict(lose=dict(title='Only during the fight', before='you beat The Fury'))),
 ('grad', 280, 440, 'Groznyj Grad Southwest', 'On top of a tank hangar.', {}),
 ('grad', 166, 246, 'Groznyj Grad Northwest', 'On the second tank. It is still there when you come back in the morning.', {}),
 ('grad', 440, 420, 'Groznyj Grad Southeast', 'On a speaker pole by the roof of the main building.', {}),
 ('torture', 300, 104, 'Torture Room', 'In the right-hand room, on a shelf by a poster.', dict(needs='Come back with your gear, or use the Fork.')),
 ('grad', 488, 176, 'Groznyj Grad Northeast', 'In the corner of the fence by the searchlight tower.', {}),
 ('wlab-e', 96, 292, 'Weapons Lab: East Wing', 'In the plants to the left of the entrance.', {}),
 ('wlab-w', 370, 92, 'Weapons Lab: West Wing', 'On a ledge outside. Look through the far window.', dict(lose=dict(title='Take both before the guards', before='you walk up to the two guards: a long scene starts and you lose your gear'))),
 ('tikho', 238, 98, 'Tikhogornyj', 'On a rock to the left of the waterfall. You need the gun EVA gives back to you.', {}),
 ('behind', 372, 382, 'Behind Waterfall', 'On a box in the second small room behind a grate.', dict(lose=dict(title='Before you go back up', before='you climb the ladder to Groznyj Grad'))),
 ('wlab', 280, 120, 'Weapons Lab: Main Wing', 'On a beam under the roof.', dict(lose=dict(title='Before the bombs', before='you set the last explosive: the Volgin fight starts'))),
 ('wlab', 566, 210, 'Volgin’s arena', 'On a metal box on the east wall.', dict(lose=dict(title='Only during the fight', before='you beat Volgin'))),
 ('chase', 230, 128, 'Chase: Groznyj Grad', 'On the guard tower to the left at the second stop.', {}),
 ('chase', 520, 200, 'Chase: Runway South', 'On a barrel near the stops.', {}),
 ('chase', 760, 128, 'Chase: Runway', 'By the runway marker with the number 11.', {}),
 ('chase', 905, 200, 'Chase: Runway, second part', 'On the railing between the markers 25 and 26.', {}),
 ('bridge', 430, 486, 'Rail Bridge', 'Before you shoot the bombs: on a snowy rock to the right, across the bridge.', dict(lose=dict(title='Before the bridge goes', before='you shoot the explosives'))),
 ('bridge', 310, 462, 'Rail Bridge, Shagohod fight', 'On the red metal at the broken south end of the bridge.', dict(lose=dict(title='Only during the fight', before='you destroy the Shagohod'))),
 ('chase', 1160, 200, 'Chase: Rail Bridge North', 'On the front of an army truck by a guard tower.', {}),
 ('chase', 1440, 128, 'Chase: Lazorevo South', 'On a branch to the left, about halfway.', {}),
 ('chase', 1760, 200, 'Chase: Lazorevo North', 'On a rock to the right where you cross the river.', {}),
 ('zao-w', 190, 420, 'Zaozyorje West', 'On a ledge in the ravine by the log bridge.', {}),
 ('zao-e', 430, 116, 'Zaozyorje East', 'On the ledge to the left of the exit.', {}),
 ('rok', 338, 254, 'Rokovoj Bereg', 'On a tree to the northeast of the middle.', dict(lose=dict(title='The last one', before='you beat The Boss'))),
]
for n, (plate, x, y, area, how, more) in enumerate(G, 1):
  add('gako', f'gako-{n}', plate, x, y, f'GA-KO {n}: {area}', how, 'One of the 64 ducks behind the Ghillie Suit camo.', video=clip(n), **more)

# ---- 15 films for the Secret Theater ----
def film(id, plate, x, y, name, how, **more): add('film', 'film-' + id, plate, x, y, f'Film: {name}', how, 'A short joke film for the Secret Theater.', **more)
film('beginning', 'drem-n', 175, 480, 'The Beginning is the End', 'Hold up the first guard you see, in the narrow path that leads north. The film can hangs on his chest.')
film('gotcha', 'dolin', 331, 322, 'Gotcha This Time!', 'Hold up the guard who walks the long rope bridge. Wait until the two guards split in the middle.')
film('get-down', 'bp-south', 290, 178, 'Get Down!', 'Two guards stand at the electric fence in the north. Knock out the east one, then hold up the west one from behind.')
film('payback', 'base', 280, 340, 'Payback', 'Hold up the guard at the door on the southwest side of the central building. Come out of that building to stand behind him.')
film('cat', 'pon-west', 430, 312, 'Cat-Like Behavior', 'Hold up the guard on the dock near the yellow door. Throw an empty magazine to make him turn.')
film('quick', 'warehouse', 332, 350, 'The Quick Version', 'Hold up the guard on the top floor while his back is turned.', needs='Your first time through', lose=dict(title='This guard leaves', before='you fight The Fear'))
film('joy', 'walls', 452, 330, 'The Joy', 'Knock on the locked door on the east side and hide. Hold up the guard who comes out.')
film('mgs', 'sv-east', 402, 192, 'Metal Gear S…', 'Hold up the guard who walks through the main room of the cabin.')
film('diehard', 'mbase', 300, 176, 'Diehard', 'Hold up the soldier with the rocket launcher on the ledge. A Book on the ground below lures him down.')
film('weapon', 'mtop', 120, 206, 'The Ultimate Weapon', 'Hold up the soldier with the flamethrower by an anti-air gun.', needs='After you meet EVA in the ruins')
film('usa', 'wlab-w', 500, 180, 'Made in the U.S.A.', 'Knock out the left guard as you come in, then hold up the right one from behind. Take off the Officer uniform first.', lose=dict(title='Easy to lose', before='you walk up to them as Raikov: the story moves on'))
film('basashi', 'torture', 158, 126, 'Basashi', 'Knock out the guard in the hallway, then hold up the man in the small guard room.')
film('close-call', 'grad', 420, 172, 'Close Call', 'Hold up the instructor who makes three soldiers train outside. Knock out the guard in the tower first.', needs='In daylight, when you come back from Tikhogornyj', also='northeast northwest')
film('got-it', 'wlab', 180, 84, 'He’s Still Got It', 'Hold up the guard by the trucks at the north wall. The Maintenance uniform lets you walk up to him.')
film('raiden', 'zao-e', 210, 430, 'Metal Gear Raiden: Snake Eraser', 'Two soldiers walk together near the start. Hold up the one with the film, then shoot the ground beside him so that he drops it.')

# ---- camos you pick up ----
def camo(id, plate, x, y, name, how, gets, **more): add('camo', 'camo-' + id, plate, x, y, f'Camo: {name}', how, gets, more=('How every camo works', '/metal-gear/tools/camo'), **more)
camo('start', 'drem-s', 284, 230, 'Squares and Tree Bark', 'In your backpack, up in the big tree.', 'Squares for brown ground, Tree Bark to stand against trees.', needs=VM)
camo('raindrop', 'dolin', 322, 252, 'Raindrop', 'Take the left path after the bridge and drop into the nook under its north end.', 'Hides you in the rain.')
camo('gako', 'prud', 432, 246, 'GA-KO', 'In the shallow water to the right of the northeast exit.', 'You hear when a frog or duck is near.')
camo('choco', 'bp-south', 216, 168, 'Choco Chip', 'By the tree stump in the northwest, under the cliff.', 'Desert and bare rock.')
camo('splitter', 'bp-south', 388, 300, 'Splitter', 'Climb the ledge on the east side of the muddy ground, press against the wall and move across.', 'City walls and concrete.')
camo('water', 'base', 300, 272, 'Water', 'On the roof of the central building. Use the ladder.', 'Hides you in water.')
camo('animals', 'cave-br', 236, 512, 'Animals', 'Beat Ocelot by draining his STAMINA. It lies on the rock in front of you when you land in the cave. It is dark: light a cigar to see it.', 'Steadier hands when you aim.')
camo('snow', 'cave', 333, 366, 'Snow', 'Take the right path at the start, past the M37, and crawl to the end.', 'White ground and snow.')
camo('hornet', 'cave', 318, 116, 'Hornet Stripe', 'Beat The Pain by draining his STAMINA. It lands down the path at the north end of his cave.', 'Hornets, spiders and leeches leave you alone.', lose=dict(title='Boss camo', before='you leave the cave'))
camo('spider', 'gg-south', 324, 336, 'Spider', 'Beat The Fear by draining his STAMINA.', 'Hides you very well, but eats your own STAMINA.', lose=dict(title='Boss camo', before='you leave the area'))
camo('fly', 'walls', 268, 138, 'Fly', 'Upstairs in the lab building, third toilet stall. Break the door with three punch combos.', 'A joke smell: guards who come close feel sick.')
camo('moss', 'sok-south', 312, 402, 'Moss', 'Sneak up behind The End and hold him up. Keep aiming at his head until he drops it.', 'In sunlight it gives STAMINA back.', lose=dict(title='Only during the fight', before='you beat The End'))
camo('fire', 'under', 252, 386, 'Fire', 'Beat The Fury by draining his STAMINA, then grab it on the left of the hallway that falls apart.', 'Halves damage from fire and explosions.', lose=dict(title='You can’t come back here', before='you run out of the tunnel'))
camo('scientist', 'rassvet', 340, 250, 'Scientist', 'EVA gives it to you when you meet her.', 'Lets you walk among the lab staff.')
camo('officer', 'wlab-e', 470, 86, 'Officer', 'Knock Raikov out without killing him, carry him upstairs and put him in the locker in the corner. With the Mask you look like him.', 'You walk past almost everyone in the Weapons Lab.', needs='The Mask')
camo('maintenance', 'wlab-e', 520, 110, 'Maintenance', 'Upstairs lockers: second from the left.', 'Lets you walk around the Shagohod hangar.', needs='When you return after The Sorrow')
camo('sneaking', 'wlab-e', 560, 84, 'Sneaking Suit', 'Upstairs lockers: the one with the red stripe.', 'Halves damage and saves STAMINA.', needs='When you return after The Sorrow')
camo('spirit', 'sorrow', 110, 60, 'Spirit', 'Walk the river to its very end. Don’t kill people on the way through the game and the walk is short.', 'No footstep sound, and choking an enemy refills your LIFE.', lose=dict(title='Reach the end', before='you use the Revival Pill'))
camo('cold-war', 'wlab', 490, 160, 'Cold War', 'Beat Volgin by draining his STAMINA and pick it up at once.', 'Soviet soldiers wait a moment before they shoot.', lose=dict(title='Grab it fast', before='the next scene starts'))
camo('snake', 'rok', 292, 306, 'Snake', 'Beat The Boss by draining her STAMINA and pick it up before the scene.', 'Good on almost any ground: the best all-round camo.', lose=dict(title='Grab it fast', before='the last scene starts'))

# ---- face paints you pick up ----
def face(id, plate, x, y, name, how, gets, **more): add('face', 'face-' + id, plate, x, y, f'Face paint: {name}', how, gets, more=('How every camo works', '/metal-gear/tools/camo'), **more)
face('mask', 'drem-s', 262, 214, 'Mask', 'In your backpack, up in the big tree.', 'Raikov’s face. You need it for the Weapons Lab.', needs=VM)
face('zombie', 'rassvet', 354, 176, 'Zombie', 'In the northeast corner behind the building, by the barrels.', 'Dead ground and darkness.', needs=SE)
face('snow', 'base', 244, 296, 'Snow', 'In the west trench round the central building, under a wooden board.', 'White ground and snow.')
face('water', 'pon-south', 250, 548, 'Water', 'In the shallow water at the south end, right outside the cave.', 'Hides your head in water.', needs='Come back after you talk to Granin')
face('desert', 'warehouse', 255, 366, 'Desert', 'On the ground floor, in the southwest corner by the red door.', 'Sand and bare rock.')
face('oyama', 'walls', 250, 196, 'Oyama', 'In an air vent in the west wall of the lab building.', 'Light walls and tiles.')
face('kabuki', 'tikho', 272, 72, 'Kabuki', 'At the bottom of the pool by the waterfall.', 'Red and white: bright places.', needs='After you get your gear back from EVA')

# ---- weapons ----
def gun(id, plate, x, y, name, how, gets, **more): add('weapon', 'gun-' + id, plate, x, y, name, how, gets, **more)
gun('mk22', 'drem-s', 300, 212, 'Mk22', 'In your backpack at the start. In Operation Snake Eater, EVA gives you one in Rassvet.', 'The sleeping-dart pistol. You will use it more than any other gun.')
gun('svd', 'drem-n', 382, 200, 'SVD', 'At the end of the right-hand path, in the corner of the clearing.', 'Sniper rifle.', needs=VM)
gun('xm16', 'dolin', 342, 252, 'XM16E1', 'In the nook under the north end of the bridge.', 'Assault rifle.', needs=VM)
gun('ak', 'rassvet', 206, 230, 'AK-47', 'Up the stairs of the first ruined building.', 'Assault rifle. Its empty magazines are good for luring guards.', needs=VM)
gun('m37-vm', 'rassvet', 250, 214, 'M37', 'In the ruins, among the metal crates.', 'Shotgun.', needs=VM)
gun('ak-2', 'base', 430, 158, 'AK-47, again', 'In the small concrete building in the northeast.', 'Assault rifle.', lose=dict(title='No way back to this area', before='you go on to the Crevice'))
gun('tnt', 'base', 440, 178, 'TNT', 'In the same building in the northeast.', 'Blow up a food or weapon store and the guards nearby go hungry or run out of ammo.')
gun('claymore', 'bp-south', 300, 398, 'Claymore', 'After the first fence. Crawl onto it from behind to pick it up. Thermal Goggles show it.', 'Directional mine.')
gun('mousetrap', 'base', 318, 306, 'Mousetrap', 'Under the bed in the central building. Another lies in the food store.', 'Catches small animals alive.')
gun('torch', 'cave-br', 320, 298, 'Torch', 'Behind the twin waterfalls.', 'Lights the cave and burns leeches and webs.')
gun('m37', 'cave', 328, 452, 'M37, again', 'Down the path to the right of the start, by the bats.', 'Shotgun. Handy against The Pain’s hornets.')
gun('svd-2', 'pon-west', 432, 226, 'SVD, again', 'In the store room behind the yellow door on the dock.', 'Sniper rifle. You want it for The End.')
gun('book', 'gg-south', 224, 372, 'Book', 'Go left and round the tripwire by the puddle.', 'Put it on the ground and a guard stops to read.')
gun('xm16-2', 'walls', 412, 234, 'XM16E1, again', 'In the small store building in the back right corner.', 'Assault rifle.')
gun('gas-spray', 'lab', 268, 138, 'Cigarette Gas Spray', 'In the small office to the right.', 'A gun that puts one person to sleep and passes a body search.')
gun('handkerchief', 'lab', 344, 206, 'Handkerchief', 'In the corner locker of the next room, by the blackboard.', 'Knocks people out without a sound.')
gun('m63', 'sv-east', 416, 164, 'M63', 'In the store room at the back of the cabin.', 'Machine gun.')
gun('mosin', 'sok-south', 234, 540, 'Mosin-Nagant', 'Beat The End by draining his STAMINA. It lies where you came in.', 'Sniper rifle that shoots sleeping darts. The best weapon for a run with no kills.', lose=dict(title='Boss weapon', before='you leave the area'))
gun('rpg', 'mside', 456, 262, 'RPG-7', 'In the hut near the two anti-air guns.', 'Rocket launcher. You need it for the Shagohod.')
gun('scorpion', 'wlab-e', 500, 292, 'Scorpion', 'Downstairs in the locked store room at the north end. The door opens when you carry a body, or for Raikov.', 'Small machine gun.')
gun('saa', 'torture', 210, 300, 'Fork and Single Action Army', 'You get both in and around your cell as the story goes on.', 'The Fork also feeds you: stab food with it.')

# ---- gear ----
def gear(id, plate, x, y, name, how, gets, **more): add('gear', 'gear-' + id, plate, x, y, name, how, gets, **more)
gear('thermal', 'rassvet', 284, 176, 'Thermal Goggles', 'In the locker in the corner of the room where you first met Sokolov.', 'Shows people, animals, mines and food as bright shapes.', needs=SE)
gear('mine', 'rassvet', 318, 150, 'Mine Detector', 'In the corner outside the door of Sokolov’s old room.', 'Beeps near mines. If you miss it, a second one waits at the Cave Entrance.', needs=SE)
gear('box-a', 'rassvet', 318, 206, 'Cardboard Box A', 'On top of the crates at the north end of the ruined building.', 'Trucks in Groznyj Grad take you to the East Wing in it.', needs=SE)
gear('croc', 'prud', 180, 246, 'Crocodile Cap', 'Swim west and under the floating logs, climb the tree and cross the rope to a small patch of land.', 'Guards take you for a crocodile while you swim.')
gear('nvg', 'cave-br', 356, 286, 'Night Vision Goggles', 'In a crate that floats in the lit cave. Crawl through the small gap from the waterfall room.', 'You see in the dark caves and tunnels.')
gear('mine-2', 'cave-ent', 278, 322, 'Mine Detector, second chance', 'On a small ledge to the right that you can climb.', 'Only here if you left the one in Rassvet.')
gear('nvg-2', 'wh-ext', 244, 440, 'Night Vision Goggles, second chance', 'On the square platform in the middle of the docks.', 'Only needed if you missed the cave.')
gear('battery-1', 'cave-br', 192, 460, 'Battery', 'Through the pool west of the first room, on land along the left wall.', 'Your goggles and sensors run longer.')
gear('battery-2', 'lab', 284, 206, 'Battery', 'In the control room, behind a terminal near the door.', 'Your goggles and sensors run longer.')
gear('battery-3', 'under', 344, 218, 'Battery', 'Turn right at the railing above The Fury’s arena and shoot the red barrel. It is behind it.', 'Your goggles and sensors run longer.', lose=dict(title='You can’t come back here', before='you beat The Fury'))
gear('camera', 'torture', 90, 130, 'Camera', 'On the floor of the guard room.', 'Takes pictures. Photo Mode does the same.')
gear('box-b', 'behind', 344, 330, 'Cardboard Box B', 'Follow the tunnel past the red door to its end.', 'Trucks take you straight to the Shagohod hangar in it.')
gear('box-c', 'grad', 500, 400, 'Cardboard Box C', 'In the alley behind the big building in the southeast.', 'Its label can’t be read, so it takes you somewhere else.')

# ---- food: the game's list of 48 ----
def food(id, plate, x, y, name, how, gets='', **more): add('food', 'food-' + id, plate, x, y, name, how, gets or 'Counts once you eat it.', more=('All 48 foods, best first', '/metal-gear/tools/food'), **more)
food('tree-frog', 'drem-s', 224, 392, 'Japanese Tree Frog', 'In the grass to the right of the log near the start.')
food('inkcap', 'drem-s', 276, 252, 'Siberian Inkcap', 'At the foot of the trees by the log near the backpack.')
food('oyster', 'drem-s', 226, 352, 'Russian Oyster Mushroom', 'On a stump to the left of the start.')
food('python', 'drem-s', 330, 208, 'Reticulated Python', 'In the grass by the tree with the backpack.')
food('anaconda', 'drem-s', 312, 58, 'Giant Anaconda', 'In the grass near the exit.')
food('mango', 'drem-s', 248, 250, 'Russian False Mango', 'On a green fruit tree to the left of the backpack tree.')
food('gavial', 'swamp', 282, 306, 'Indian Gavial', 'The crocodiles in the swamp.')
food('hornets', 'swamp', 322, 290, 'Hornets’ Nest', 'In a tree on the middle island. Shoot it down from a distance.', 'Counts once you eat it. Also heals cuts.')
food('golova', 'drem-n', 196, 430, 'Golova', 'On the tree to the right of the first guard.')
food('thrush', 'drem-n', 184, 446, 'Sunda Whistling-Thrush', 'In the grass under the Golova tree.')
food('yabloko', 'drem-n', 264, 96, 'Yabloko Moloko', 'On a tree in the far north.')
food('magpie', 'drem-n', 236, 158, 'Magpie', 'In the big grass by a log, below the north exit.')
food('rat', 'rassvet', 250, 138, 'Rat', 'In the crawl space behind the main building.')
food('squirrel', 'drem-e', 312, 196, 'Japanese Flying Squirrel', 'In the trees in the middle of the area.', needs=SE)
food('green-python', 'drem-n', 268, 66, 'Green Tree Python', 'Hangs in a tree just after the first ledge.', needs=SE, lose=dict(title='Take it first', before='you go further: a scene takes your gun away'))
food('cobra', 'drem-n', 226, 180, 'King Cobra', 'In the first grass after the scene with The Boss.', needs=SE)
food('markhor', 'drem-s', 220, 236, 'Markhor', 'The wild goats past the log. One gives a lot of meat.', needs=SE)
food('rabbit', 'drem-s', 240, 330, 'European Rabbit', 'In the grass near the goats. More hop around in Graniny Gorki South.', needs=SE)
food('coral', 'prud', 356, 494, 'Coral Snake', 'On the right side before you enter the water.')
food('milk', 'prud', 262, 508, 'Milk Snake', 'On the left side before you enter the water.')
food('otton', 'prud', 262, 470, 'Otton Frog', 'In the shallow water at the left shore.')
food('dart-frog', 'prud', 326, 462, 'Poison Dart Frog', 'In the shallow water in the middle of the shore. Throw it at a guard, or cure yourself after.')
food('arowana', 'prud', 316, 340, 'Arowana', 'Fish in the deeper water, in the middle.')
food('ration', 'base', 196, 322, 'Russian Ration', 'In the food store.')
food('calorie', 'base', 212, 340, 'Calorie Mate', 'In the food store, next to the rations.', 'Fills your STAMINA and never goes bad.')
food('crab', 'cave-br', 262, 484, 'Kenyan Mangrove Crab', 'On the ground near the start.')
food('tw-cobra', 'cave-br', 408, 300, 'Taiwanese Cobra', 'In the dead end to the right, by the skeleton.')
food('glowcap', 'cave-br', 398, 350, 'Russian Glowcap', 'It glows in the same dead end, by the skeleton.', 'Recharges your battery when you eat it.')
food('bat', 'cave-br', 352, 372, 'Vampire Bat', 'On the ceiling of the tunnel behind the water room.')
food('maroon', 'pon-south', 272, 524, 'Maroon Shark', 'Fish at the start of the river. Shoot into the water.')
food('trevally', 'pon-south', 226, 522, 'Bigeye Trevally', 'Fish at the start of the river. Shoot into the water.')
food('tarantula', 'wh-ext', 312, 460, 'Cobalt Blue Tarantula', 'On the wall near the big red door.')
food('noodles', 'warehouse', 370, 228, 'Instant Noodles', 'One floor up, behind the door on the left.', 'Fills almost all your STAMINA and never goes bad.')
food('fly-agaric', 'gg-south', 282, 440, 'Fly Agaric', 'On the tree straight ahead after you drop down.')
food('avadavat', 'walls', 356, 452, 'Red Avadavat', 'In the grass ahead and to the right, outside the walls.')
food('tsuchinoko', 'gg-south', 362, 262, 'Tsuchinoko', 'Set mousetraps around here and check them. You also find it at the warehouse.', 'Keep it alive to the end and you get the Infinity face paint.', lose=dict(title='Never eat it', before='you want endless ammo: it has to be alive when the story ends'))
food('spatsa', 'sv-south', 160, 292, 'Spatsa', 'At the foot of the first tree.', 'Counts once you eat it. It puts Snake to sleep, so eat it somewhere quiet.')
food('melon', 'sv-south', 186, 262, 'Vine Melon', 'On the vine before the slope, left of the GA-KO.')
food('baikal', 'sv-south', 176, 206, 'Baikal Scaly Tooth', 'At the foot of the trees.', 'Counts once you eat it. Also cures food poisoning.')
food('ural', 'sv-west', 222, 366, 'Ural Luminescent', 'On the left path, on the second tree behind the fallen log.', 'Counts once you eat it. It is poisonous, so cure yourself after.')
food('parrot', 'sok-south', 272, 424, 'Parrot', 'The End’s parrot sits on a stump at the start of the fight.', lose=dict(title='Only during the fight', before='you beat The End'))
food('thai', 'mbase', 296, 442, 'Thai Cobra', 'In the grass after the first ledge.')
food('vulture', 'mbase', 190, 352, 'White-rumped Vulture', 'At the edge of the cliff on the left.')
food('scorpion', 'mbase', 264, 300, 'Emperor Scorpion', 'On the ground between the rocks.')
food('snakes', 'rok', 250, 340, 'Snake Liquid, Solid and Solidus', 'Three snakes in the field, near the logs. Catch all three.', 'Three foods, counted once you eat them.', lose=dict(title='The last three foods', before='you beat The Boss'))
food('pain-nest', 'cave', 296, 236, 'The Pain’s Hornets’ Nest', 'Hold a normal Hornets’ Nest in your hands while The Pain attacks.', 'A food of its own on the list.', lose=dict(title='Only during the fight', before='you beat The Pain'))

# ---- where the story shuts a door behind you ----
def last(id, plate, x, y, name, how, before, gets): add('last', 'last-' + id, plate, x, y, name, how, gets, lose=dict(title='Save here in its own slot', before=before))
last('rassvet', 'rassvet', 268, 268, 'End of the Virtuous Mission', 'Once you open Sokolov’s door, the first mission runs to its end.', 'you go in to Sokolov', 'Frogs and ducks 1 to 5 are only here in the first mission.')
last('crevice', 'base', 520, 156, 'The way to the Crevice', 'The exit of the base in the northeast.', 'you leave the base', 'After this you can’t go back to the base or the jungle.')
last('fury', 'under', 300, 378, 'The Fury', 'The drop into the big room with the pillars.', 'you drop in', 'The tunnel falls apart after the fight, so take its frog, duck and battery first.')
last('raikov', 'wlab-w', 440, 156, 'The two guards', 'At the end of the corridor, dressed as Raikov.', 'you walk up to them', 'You wake up in a cell without your gear.')
last('volgin', 'wlab', 280, 300, 'The last bomb', 'Setting the fourth bomb on the fuel tanks starts Volgin, then the chase.', 'you set the last bomb', 'From here to the lake there is no way back to any area.')
