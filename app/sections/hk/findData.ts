// The 46 grubs and the 30 lost fleas, area by area. `id` is the pin on the map, `at` the second its part of the video starts.
// Our own words, checked on Dec 30, 2026 against the guides in FIND_SOURCES and what the two videos show. `needs` stands where it says more than the pin does.
import type { Source } from '~/sections/aaa';
import type { Which } from './data';

export const WAYS = { easy: 'Easy', jump: 'Parkour', fight: 'Fight', boss: 'Boss fight', hide: 'Hidden', fake: 'Fake grub', puzzle: 'Puzzle' } as const;
/** What you can pick above the list, and the ways it covers. */
export const PICKS = { easy: ['easy'], jump: ['jump'], fight: ['fight', 'boss'], hide: ['hide', 'fake', 'puzzle'] } as const;
export interface Find { id: string; area: string; name: string; ways: readonly (keyof typeof WAYS)[]; at: number; how: string; needs?: string; easier?: string; /** Its number in the video, and the second its part ends. */ n: number; end: number }
type Row = readonly [id: string, name: string, ways: string, at: number, how: string, needs?: string, easier?: string];
/** "Mantis Claw; Crystal Heart or Monarch Wings." as [[Mantis Claw], [Crystal Heart, Monarch Wings]]: one of each group is enough. */
export const groupsOf = (needs = '') => needs.replace(/\.$/, '').split(/; |, (?:and )?| and /).filter(Boolean).map(x => x.split(' or '));
const area = (pre: string, name: string, rows: readonly Row[]): Omit<Find, 'n' | 'end'>[] => rows.map(([id, n, ways, at, how, needs, easier]) => ({ id: pre + id, area: name, name: n, ways: ways.split(' ') as Find['ways'], at, how, needs, easier }));
const g = (name: string, ...rows: Row[]) => area('grub-', name, rows), f = (name: string, ...rows: Row[]) => area('ss-flea-', name, rows);

/** Stills with the jar or the flea near one side, so a narrower crop keeps it. */
export const SIDE: Record<string, string> = Object.fromEntries([...['crossroads-acid', 'crossroads-stag', 'collector-3'].map(x => ['grub-' + x, '0%']), ...['city-of-tears-guarded', 'crystallized-mound', 'basin-requires-dive', 'greenpath-mmc', 'greenpath-stag'].map(x => ['grub-' + x, '100%']), ['ss-flea-28', '0%'], ['ss-flea-18', '0%']]);

/** In the order of the video, with the number it shows ("GRUB 1/46"). The last ones share one part, up to `end`. */
const count = (list: Omit<Find, 'n' | 'end'>[], end: number): Find[] => list.sort((a, b) => a.at - b.at).map((x, i) => ({ ...x, n: i + 1, end: list.find(y => y.at > x.at)?.at ?? end }));

export const FINDS: Record<Which, readonly Find[]> = {
  hk: count([
    ...g('Forgotten Crossroads',
      ['crossroads-guarded', 'Behind the Husk Guard', 'fight', 0, 'Drop down the well in Dirtmouth and keep going right, to the last room at the top. A Husk Guard stands there, the big round one with the club. Beat it and break the jar behind it.'],
      ['crossroads-acid', 'Over the acid', 'jump', 50, 'From where Cornifer sits, go down along the left side and leave by the low opening. Jump from stone to stone over the acid. The jar stands on the high ledge at the far left.'],
      ['crossroads-spike', 'Past the spiky balls', 'jump', 106, 'Come in from the right and jump to the left, over the platforms and the hanging balls of spikes. If a jump falls short, hit a ball from above and you bounce.', '', 'Mothwing Cloak'],
      ['crossroads-stag', 'Behind the wall', 'hide', 160, 'Climb the tall room next to the stag station. Across from the exit on the right, a little higher, is a ledge with a wall that breaks. A few bugs fly around behind it.'],
      ['crossroads-center', 'On the high ledge', 'jump', 186, 'In the tall room with the hanging platforms, take the opening in the middle of the right wall. Then jump up from platform to platform to the ledge on the right. Without the Mothwing Cloak you have to bounce on a bug with your nail.', 'Mothwing Cloak.']),
    ...g('Greenpath',
      ['greenpath-journal', 'Over the acid pool', 'jump', 240, 'Close to the Stone Sanctuary. A block of moss gives way under you and falls into the acid. Ride it down, then jump from it to the ledge with the jar.'],
      ['greenpath-stag', 'Behind the Moss Knight', 'fight', 311, 'Up and to the left of the stag station, on the way to Hornet. A Moss Knight guards the room. Beat it, then break the jar on the right.'],
      ['greenpath-cornifer', 'Above the Hunter', 'jump', 346, 'High up near Cornifer. Jump up over the small platforms. The jar stands under the leaves at the top.'],
      ['greenpath-mmc', 'On the long road over the acid', 'jump', 398, 'On the way to the Queen’s Gardens. The big bugs in the acid, the Durandoos, carry you: hit them from above to bounce along. The jar stands on a ledge that hangs over the acid.', '', 'Mothwing Cloak']),
    ...g('Howling Cliffs',
      ['howling-cliffs', 'In the dark cave', 'jump', 1327, 'Climb up from Greenpath and stay low. The jar is in a small cave at the bottom of the cliffs.', 'Mantis Claw or Monarch Wings.']),
    ...g('Fungal Wastes',
      ['fungal-bouncy', 'Above the mushrooms', 'jump', 486, 'The purple mushrooms throw you up when you hit them from above. Bounce all the way up, then go right along the top. The bugs there blow up when they die, so step back.', '', 'Mothwing Cloak'],
      ['fungal-spore-shroom', 'Below Queen’s Station', 'jump', 589, 'Leave the station on the right and drop down until you can go left. Bounce on the mushrooms and climb to the ledge at the top left.', 'Mantis Claw.']),
    ...g('Fog Canyon',
      ['fog-canyon', 'Behind the false wall', 'hide jump', 1524, 'In front of the Teacher’s Archives. Climb the ledge on the right, charge the Crystal Heart and fly left. You go straight through the plants into the hidden room.', 'Crystal Heart, Isma’s Tear or Shade Cloak.']),
    ...g('City of Tears',
      ['city-of-tears-left', 'On the shelf', 'easy', 638, 'One floor below the bench with the toll, in the small room under the lamps. Climb the right side and jump back to the shelf above your head.'],
      ['soul-sanctum', 'Under the Soul Sanctum’s floor', 'hide', 664, 'Come back once you have Desolate Dive. Break the cracked floor next to the soul totem and drop down the shaft. The jar is on the left.'],
      ['watchers-spire', 'In the Watcher’s Spire', 'jump', 775, 'Leave the first room through the ceiling and ride the lift up. The jar stands at the end of a dark hall, halfway up the tower.'],
      ['city-of-tears-guarded', 'Behind the Great Husk Sentry', 'fight', 723, 'Two rooms left of King’s Station, go in at the door above the street. The Great Husk Sentry takes many hits, so stay behind it. The jar is at the far right.'],
      ['kings-station', 'Under the spikes', 'easy', 816, 'Drop down in King’s Station and go right, through the water. Cross the ledge with the spikes and drop off its right end. The jar stands right below.']),
    ...g('Tower of Love',
      ['collector-1', 'First jar', 'boss', 2210, 'The Collector keeps three grubs in the hall above his room. Beat him, then climb the shaft on the right. His map is up there too: it marks every grub you still miss on your own map.'],
      ['collector-2', 'Second jar', 'boss', 2210, 'In the same hall, the next one on the left. The jars without a grub are only decoration.'],
      ['collector-3', 'Third jar', 'boss', 2210, 'In the same hall, all the way to the left, past the big board.']),
    ...g('Crystal Peak',
      ['crystal-peak-spike', 'Behind the gate', 'jump', 850, 'You see this jar behind a gate long before you can reach it. Take the belt below and climb the shaft full of spikes: jump from one bare piece of wall to the next.'],
      ['crystal-heart', 'Across from the hanging bug', 'jump', 895, 'In the room right before the Crystal Heart, where a huge bug hangs in chains. Climb the wall on the left and fly to the right, past the bug.'],
      ['crystal-peak-crushers', 'Past the crushers', 'jump', 922, 'Below the bench of the Crystal Guardian. The crushers slam down in turn. Wait for one to go up, dash under it, and stop where the ceiling is flat.'],
      ['crystal-peak-below-chest', 'Under the second crushers', 'jump', 958, 'Go right from the first crushers and drop through the floor. A second row of them waits below. Get past, drop through the next opening, and the jar is on your left.'],
      ['crystallized-mound', 'In the Crystallised Mound', 'jump', 998, 'Where the way splits, go right, not left to the spell. Jump from platform to platform and don’t touch the pink crystals: they hurt like spikes. Mothwing Cloak and Monarch Wings together do the job of the Crystal Heart.', 'Desolate Dive, Lumafly Lantern and Crystal Heart.'],
      ['crystal-peak-mimic', 'Behind the Grub Mimic', 'fake hide', 1100, 'Close to the way in from Dirtmouth. The first grub you find here is a mimic: it jumps at you when the jar breaks. Beat it, break the wall behind it and climb on to the real one.'],
      ['hallownest-crown', 'Below Hallownest’s Crown', 'jump', 1165, 'On the way up to the Crown, take the lower path to the right. Crystals cover the floor and the ceiling. Stand on the free spot in between and fly right, or jump twice and dash.']),
    ...g('Resting Grounds',
      ['resting-grounds', 'In the crypts', 'hide jump', 2165, 'Dive through the floor near the Grey Mourner and walk through the dark crypts. Climb up at the end. The bugs here explode when they get close.']),
    ...g('Royal Waterways',
      ['waterways-main', 'Behind the wall at the water', 'hide', 1224, 'Go up from the bench, then left, and drop into the water. Hit the wall on the right, just above the water: it breaks.'],
      ['ismas-grove', 'At the top of Isma’s Grove', 'jump', 1252, 'Drop down from where you found Isma’s Tear and swim right through the acid. At the end, climb to the very top.'],
      ['waterways-requires-tram', 'High above the water', 'jump', 1275, 'You can’t get here from the rest of the Waterways. Come in from Kingdom’s Edge, fly over the water and stop below the opening in the ceiling. Climb up and go left.', 'Tram Pass, Mantis Claw, Crystal Heart and Monarch Wings.']),
    ...g('Deepnest',
      ['deepnest-mimic', 'Among three mimics', 'fake hide', 1916, 'Break the wall on the right side of the room at the top. Four jars stand behind it and three of them are mimics. The real grub is the third from the left.'],
      ['deepnest-nosk', 'On the way to Nosk', 'jump', 1774, 'Go left from the hot spring, toward Nosk. The jar stands on a ledge near the start of that way: jump across the gap, then drop down on the left.'],
      ['deepnest-spike', 'Over the spikes', 'jump', 1875, 'Go left from the hot spring, but climb instead of going on to Nosk. Fly over the long row of spikes with the Crystal Heart, then climb the wall on the left to the jar.'],
      ['dark-deepnest', 'By the whispering root', 'jump', 1796, 'Take the stag to Distant Village and walk back to the right through the dark rooms. Past the whispering root, drop down the shaft and go left.'],
      ['beasts-den', 'In the Beast’s Den', 'easy', 1852, 'You pass this one when you break out of the webs. Follow the path through the den and drop down the narrow shaft. The jar stands in the small room at the bottom.']),
    ...g('Ancient Basin',
      ['basin-requires-dive', 'Under the floor', 'hide', 1983, 'Leave the tram to the left and drop down twice. You land on a floor that breaks when you dive. The jar is in the room below.'],
      ['basin-requires-wings', 'Past the Broken Vessel', 'jump', 2016, 'Climb through the opening in the ceiling, in the room next to the bench with the toll. From there it is one long climb with double jumps to the end.']),
    ...g('Kingdom’s Edge',
      ['kingdoms-edge-camp', 'Below the camp', 'jump', 1385, 'One room below the bench of the camp. Climb through the thorns at the end, then jump back to the left over the small platforms.', 'Mantis Claw.'],
      ['kingdoms-edge-oro', 'Below Oro’s hut', 'hide jump', 1471, 'Go right from the hut and dive through the weak floor at the end. In the room below, jump over the spikes and climb up on the right.', 'Mothwing Cloak, Desolate Dive and Mantis Claw.']),
    ...g('The Hive',
      ['hive-external', 'In the wall of the Hive', 'hide', 2062, 'This one isn’t reached from inside the Hive. Go right from the tram into Kingdom’s Edge, swim through the acid and dive through the weak floor before the big drop.'],
      ['hive-internal', 'Above the Hive Knight', 'jump', 2083, 'In the last room before the Hive Knight, climb to the top right. Fly left with the Crystal Heart, stop below the opening in the ceiling and climb up.']),
    ...g('Queen’s Gardens',
      ['queens-gardens-stag', 'Below the stag station', 'easy', 1630, 'Leave the station on the right, take the way down and walk back to the left. The jar is right under the station.'],
      ['queens-gardens-marmu', 'Above Marmu', 'jump', 1646, 'From Marmu’s place go left and up through the opening in the ceiling, twice. Climb past the plants that snap shut.'],
      ['queens-gardens-top', 'Up at the thorns', 'jump', 1695, 'At the very top of the Gardens. Fly from the left wall to the right and don’t touch the thorns, then climb and turn back. Flying bugs guard the ledge with the jar.']),
  ], 2350),
  ss: count([
    ...f('The Marrow',
      ['1', 'Above the shortcut', 'jump', 0, 'After the Bell Beast, go right past the bench into the tall room. Climb to the top over the platforms that crumble and go up into the next room. The flea hangs in the vines at the top right.']),
    ...f('Hunter’s March',
      ['5', 'Above the red pods', 'jump', 33, 'Come in from The Marrow and stay on the left. Bounce up on the red pods, one after the other. The cage hangs at the top right.']),
    ...f('Deep Docks',
      ['2', 'Between the lavafalls', 'hide jump', 54, 'Break the wall to the left of the bellway. In the room behind it lava falls in front of the platforms, so wait for a gap and dash. The flea sleeps at the top, right above the way in.'],
      ['3', 'Next to the Swift Step', 'jump', 99, 'In the room where you get the Swift Step, jump to the left end and hit the lever. A bell comes down. Climb it and dash to the ledge above before it goes back up.'],
      ['17', 'Past the arena', 'fight', 122, 'Enemies come in waves in the room before it. Win that fight and go on: the flea waits on a ledge right after it.']),
    ...f('Far Fields',
      ['4', 'In the ant’s trap', 'fight', 181, 'Go left from the bellway and up. A passage on the right is blocked with bones: break them. A cage drops on you inside, so hit your way out, beat the ant and open the flea’s cage.'],
      ['9', 'Up the hidden shaft', 'hide jump', 226, 'Hit the rock that explodes, to the right of the bellway. It opens a way up. Ride the warm air and climb to the top.']),
    ...f('Greymoor',
      ['29', 'Kratt, the big one', 'hide', 385, 'Above and to the right of Halfway Home. Break the wall and hit him free. Kratt goes to the caravan and opens a bath there.'],
      ['7', 'In the west tower', 'jump', 419, 'The door at the bottom doesn’t help you. Climb over the roofs of Greymoor to the tower, drop in through the top and go down to the flea.'],
      ['6', 'Above Craw Lake', 'jump', 336, 'Go all the way to the east of Greymoor and climb the tall room at the lake. From the top, float down to the right.']),
    ...f('Shellwood',
      ['8', 'Among the flowers', 'jump', 508, 'Go right from the bench between Shellwood and the Moss Grotto, into the tall shaft. Bounce up on the flowers along the left side, then come down on the right. Mind the plants that spit.']),
    ...f('Bellhart',
      ['13', 'In the tunnels above town', 'hide', 476, 'Above Bellhart, on the side of Shellwood. Break the wall that hides the path and go up.']),
    ...f('Wormways',
      ['14', 'Carried by a bug', 'hide', 1104, 'Go down the right side of the big shaft and hit the wall until it breaks. A flying bug carries this flea around behind it. Hit the bug and the flea drops.']),
    ...f('Blasted Steps',
      ['10', 'High in the wind', 'jump', 533, 'Above the bellway, close to the Sands of Karak. There is a bench on the left of the crossing, so rest first. Then climb through the wind to the top.']),
    ...f('Sinner’s Road',
      ['11', 'In the second cage', 'jump', 977, 'Jump over the first cage. Then break the right side of the cage with the flea in it.']),
    ...f('Bilewater',
      ['12', 'Exhaust Organ', 'hide', 1065, 'In the room with the spool of silk, up on the left side of the Exhaust Organ. Keep going left from there.'],
      ['16', 'With the thieves', 'hide fight', 1006, 'Break the wall and go in. Two thieves are waiting, and every hit from them costs you rosaries. Beat both, then open the cage.'],
      ['19', 'Behind the trap hall', 'hide jump', 1036, 'Near the hidden bench. The whole hall is full of traps, so go slowly and let each one go off before you pass. The flea is at the very end.']),
    ...f('The Slab',
      ['15', 'In a cell', 'hide', 591, 'From the room with the two brass doors in the floor, go left past the guard. One door at the back of the hall opens. The flea is in the cage behind it.'],
      ['27', 'Above the bench', 'jump', 613, 'Right above the lowest bench, the one at the bellway. Jump twice up into the opening in the ceiling.']),
    ...f('Choral Chambers',
      ['20', 'After the jumps', 'jump', 566, 'You get here once the Cogwork Dancers are beaten. In the tall shaft furthest to the left, take the room next to it and follow the platforms to the cage.'],
      ['24', 'Up on the wind', 'puzzle hide', 636, 'Break the wall at the bottom of the tall shaft and turn on the fan. Then go back out and up: about halfway is a second wall that breaks. Behind it the wind carries you up to the flea.']),
    ...f('Underworks',
      ['26', 'In the lowest room', 'jump', 950, 'Open the way to the east side first. Go down to the bottom of the shaft, under the Ventrica station, and turn left.'],
      ['18', 'Past the saws', 'jump', 1203, 'You can only come in from the Wisp Thicket: from its bench go left, then up. Then wait for the turning saws and pass them one by one.']),
    ...f('Whispering Vaults',
      ['25', 'At the end of the rail', 'puzzle', 700, 'Push the big box along the rail, all the way to its end. Then use it as a step to get up to the flea.'],
      ['23', 'Over the steam', 'jump', 750, 'The flea is at the top right of Songclave, but the way starts in the Whispering Vaults. Leave them at the top right and climb. Steam shoots out of the pipes, so wait before each jump.']),
    ...f('Memorium',
      ['28', 'The giant flea', 'boss', 891, 'In the dome at the very top. Open the cage and the giant jumps at you out of joy. It fights like a boss: hit it until it calms down.']),
    ...f('Mount Fay',
      ['22', 'Frozen in the ice', 'hide jump', 1131, 'In the ceiling of a room halfway up. Break the ice on your way up the shaft, then break the flea out of it. With the Faydown Cloak the cold no longer hurts you, so come back for this one.']),
    ...f('Sands of Karak',
      ['21', 'Behind the coral', 'hide jump', 1153, 'Cross the room over the platforms and watch the walls on the way. One of them breaks, and the flea is behind it.']),
    ...f('Putrified Ducts',
      ['30', 'Vog, the warrior', 'hide', 1316, 'To the right of the bellway. For once, let a trap plant swallow you: it throws you out in the hidden passage where Vog stands.']),
  ], 1412),
};

/** What you get at how many, with its picture. */
export const REWARDS: Record<Which, readonly (readonly [at: number, what: string, art: string])[]> = {
  hk: [[5, 'A mask shard', 'item-mask-shard'], [10, 'Grubsong, a charm', 'charm-3'], [16, 'A rancid egg', 'item-rancid-egg'], [23, 'A Hallownest seal', 'item-hallownest-seal'], [31, 'A pale ore', 'item-pale-ore'], [38, 'A king’s idol', 'item-kings-idol'], [46, 'Grubberfly’s Elegy, a charm', 'charm-35']],
  ss: [[5, 'Flea Brew, and a ride to Greymoor', 'ss-tool-flea-brew'], [15, 'The caravan goes on to the Blasted Steps', 'item-ss-lost-flea'], [25, 'It moves to Fleatopia, in the Putrified Ducts', 'item-ss-lost-flea'], [30, 'The Egg of Flealia, a tool', 'ss-tool-egg-of-flealia']],
};

export const FIND_SOURCES: Record<Which, Source[]> = {
  hk: [['Pargoat: all grubs, on YouTube', 'https://www.youtube.com/watch?v=x_Gj8pYRRbA'], ['VGKAMI: where to find all the grubs', 'https://vgkami.com/where-to-find-all-the-grubs-in-hollow-knight/'], ['Game Checklists: grubs', 'https://game-checklists.com/hollow-knight/grubs-checklist/'], ['Hollow Knight Wiki: Grub (CC BY-SA)', 'https://hollowknight.fandom.com/wiki/Grub'], ['Hollow Knight Interactive Map: grubs', 'https://hollowknightinteractivemap.com/collectibles/grubs']],
  ss: [['HarryNinetyFour: all 30 lost fleas, on YouTube', 'https://www.youtube.com/watch?v=_2_5HuGc0TM'], ['PCGamesN: flea locations', 'https://www.pcgamesn.com/hollow-knight-silksong/flea-locations'], ['Game8: lost fleas', 'https://game8.co/games/Hollow-Knight-Silksong/archives/549001'], ['Nerds Chalk: how many fleas you need', 'https://nerdschalk.com/how-many-fleas-in-silksong-and-how-many-you-need-to-free-when/']],
};
