// Words of the smaller Hollow Knight tools: songs, hard modes, items, fixes.
import type { Clip, Item, Puzzle, Source } from '~/sections/aaa';
import type { Which } from './data';

/** The five shrines: name, its pin on the map, the way there. */
export const BELLS = [
  ['The Marrow', 'ss-bench-marrow-shrine', 'Beat the Bell Beast and leave its cave on the right.'],
  ['Deep Docks', 'ss-bench-docks-shrine', 'Beat Lace and leave her room on the right.'],
  ['Greymoor', 'ss-bench-greymoor-shrine', 'On the right side, at the top of the house with the birds on its roof. Beat them, then bounce up the balloons.'],
  ['Shellwood', 'ss-bench-shellwood-shrine', 'On the left side. Climb the tall shaft and go right at its top.'],
  ['Bellhart', 'ss-bench-widow', 'Beat Widow. The bell is in the same room.'],
] as const;
/** `pin` = the cut of the map: under its `step` (from 0), or above the video when it only shows the closest bench. `more` = a second video, and the words on its key. */
export type Song = Puzzle & { pin?: string; step?: number; more?: readonly [label: string, clip: Clip] };
export const SONGS: Song[] = [
  { id: 'song-gate', title: 'The five old bells', answer: 'Ring the bell in five shrines, in any order. Then talk to the bugs at the Grand Gate and play the Needolin.', needs: 'Needolin, Cling Grip and Swift Step', gets: 'The way into the Citadel. The Last Judge stands behind the gate',
    video: { id: 'aTFJamCkQ6U', len: 102, by: 'Gaming Infection', title: 'All five bells, one after the other' } },
  { id: 'song-vault', title: 'The Vaultkeeper’s Melody', answer: 'Fetch the Sacred Cylinder from under the Whispering Vaults, bring it to Vaultkeeper Cardinius and play along on the Needolin.', when: 'First. It is the easiest of the three', needs: 'Needolin', gets: 'Melody 1 of 3',
    steps: [['Meet Cardinius', 'He sits by the gramophone in the upper Vaults, right under a bench. Take the Psalm Cylinder at the top right of his room too. Guides disagree on whether he wants that one first.'], ['Beat Trobbio', 'He holds a show on the stage in the lower Vaults. The way on is behind him.'], ['Take the lift on the right', 'Ride it down, call it back up without you, and drop into the hole it leaves.'], ['Find the altar', 'The tunnel leads down into the Underworks and to a door you open with a switch. The Sacred Cylinder lies behind it.'], ['Go back up', 'Give it to Cardinius, let it play and answer with the Needolin.']],
    video: { id: 'mJG2auXkNKg', len: 455, by: 'a22orn3y', title: 'The way to the Vaultkeeper’s Melody' }, pin: 'ss-boss-trobbio', step: 1 },
  { id: 'song-core', title: 'The Architect’s Melody', answer: 'At the top of the Cogwork Core, turn the pieces of four pillars until the lines of the notes run on from piece to piece.', landmark: 'The room at the top left, above the spikes', needs: 'Clawline, and the Cogwork Dancers beaten', gets: 'Melody 2 of 3',
    steps: [['Hit the wheel beside a piece', 'Each hit turns that piece to its next side.'], ['Work from top to bottom', 'Each piece must take over every line that comes down from the one above.'], ['Wait for it to sink', 'A finished pillar goes down by itself and its wheels are gone.'], ['All four down?', 'Stand on the plate in the middle and play the Needolin.']],
    video: { id: '2XmbUMWfWho', len: 99, by: 'ConCon', title: 'All four pillars solved' }, pin: 'ss-bench-core', more: ['The climb to the room', { id: 'MUIVy8Pt98U', by: 'Gamerpillar', title: 'The climb to the pillars', end: 233 }] },
  { id: 'song-hall', title: 'The Conductor’s Melody', answer: 'Win eleven waves of enemies in the Forum of the High Halls, then play the Needolin for Conductor Ballador.', landmark: 'Go down and left inside the High Halls', when: 'Last. It is the hardest of the three', needs: 'Clawline', gets: 'Melody 3 of 3',
    steps: [['Bring a friend', 'Shakra joins the fight if you bought all her maps and finished the wish Trail’s End. If not, Garmond and Zaza can come, once you won the friendly duel with them.'], ['Get rid of the ghosts', 'The Clawmaidens steal your silk. Break the web in the ceiling of the room above the Forum and they stop coming. The double jump helps to get up there.'], ['Flyers first', 'Keep everyone on one side of the room. If you are cornered, climb the wall and glide over them.'], ['A Choir Clapper, halfway', 'It comes alone. Wait for its charge, then hit back.'], ['Two of them at the end', 'Save your tools for this wave, and never stand between the two.']],
    video: { id: 'J3zOVMgBDeg', len: 541, by: 'itzTizzle', title: 'How to get through the Forum' }, pin: 'ss-bench-halls-ventrica', more: ['The fight with Shakra', { id: 'CFrVmKMrTps', len: 319, by: 'Mr. Creasy', title: 'The Forum with Shakra at your side' }] },
  { id: 'song-three', title: 'The Threefold Melody', answer: 'With all three melodies, play the Needolin before the three statues at the great lift.', landmark: 'The heart of the Cogwork Core, by the room of the Cogwork Dancers', needs: 'All three melodies', gets: 'The lift up to the Cradle and the last boss of Act 2', pin: 'ss-bench-core' },
];
/** The words of the riddle, how often to hit, and where the bell is. */
export const REEF_BELLS = [
  ['Two strikes above the landward isle', 2, 'The bell on the far left, up a mast, near where you arrive.'],
  ['Three peals beside the highest shell', 3, 'The highest bell, straight above the cove where you take the wish.'],
  ['One sharp within the spikecrust nest', 1, 'Inside the ball of spikes, between the first two. Bounce on the nets to get there.'],
  ['Last call at edge where salt beats shore', 1, 'By the water, on the far right.'],
] as const;
export const REEF_CLIP: Clip = { id: 'S3eNGFP3k4U', len: 128, by: 'Perfect Score', title: 'All four bells of the reef' };
export const SONG_SOURCES: Source[] = [
  ['The Game Slayer: the solved pillars', 'https://thegameslayer.com/guides/cogwork-core-musical-puzzle-solution-in-silksong/'], ['Silksong Map guides: the Vaultkeeper’s Melody', 'https://silksongmap.pages.dev/guides/quests/vaultkeepers-melody'], ['XboxPlay: the Vaultkeeper’s Melody', 'https://xboxplay.games/silksong/how-to-learn-the-vaultkeeper-aposs-melody-in-silksong-67054'], ['Into Indie Games: Whispering Vaults and High Halls', 'https://intoindiegames.com/walkthroughs/hollow-knight-silksong-walkthrough-whispering-vaults-and-high-hall/'], ['AllThings.how: the cylinders', 'https://allthings.how/silksong-psalm-cylinders-where-to-find-all-six-and-what-they-do/'],
  ['XboxPlay: the Forum', 'https://xboxplay.games/silksong/how-to-beat-high-halls-gauntlet-in-silksong-67241'], ['ScalaCube: High Halls', 'https://scalacube.com/blog/hollow-knight/hollow-knight-silksong-high-halls-full-guide'], ['Silksong Map guides: the Conductor’s Melody', 'https://silksongmap.pages.dev/guides/tutorial/high-halls-conductors-melody'], ['GamerBlurb: Garmond and Zaza', 'https://gamerblurb.com/articles/hollow-knight-silksong-garmond-and-zaza-fight-guide'],
  ['XboxPlay: the Grand Gate', 'https://xboxplay.games/hollow-knight-silksong/how-to-open-the-grand-gate-in-hollow-knight-silksong-67106'], ['Guides4Gamers: main tasks', 'https://guides4gamers.com/hollow-knight-silksong/pois/main-tasks/'], ['Game8: bells of Sharpshoal Reef', 'https://game8.co/games/Hollow-Knight-Silksong/archives/649346'], ['Postmode: the riddle of the reef', 'https://www.youtube.com/watch?v=d0gv4j4jbqA'],
];
export const RUN_SOURCES: Source[] = [
  ['Hollow Knight Wiki: Steel Soul', 'https://hollowknight.wiki/w/Steel_Soul_Mode'], ['PC Gamer: Steel Soul in Silksong', 'https://www.pcgamer.com/games/action/silksong-steel-soul-mode-unlock'], ['Escapist: Steel Soul in Silksong', 'https://www.escapistmagazine.com/steel-soul-silksong/'], ['Open randomizer data: what each place needs', 'https://github.com/homothetyhk/RandomizerMod'], ['Hollow Knight Wiki: achievements', 'https://hollowknight.wiki/w/Achievements_%28Hollow_Knight%29'], ['Steam: Silksong achievements', 'https://steamcommunity.com/stats/1030300/achievements/'], ['PC Gamer: the 30 hour achievement', 'https://www.pcgamer.com/games/action/silksong-achievement-suggests-itll-take-at-least-10-hours-longer-to-100-percent-complete-compared-to-hollow-knight-even-for-the-fastest-players/'],
];

export const ITEMS: Record<Which, Item[]> = {
  hk: [
    { name: 'Simple Key', kind: 'Keys', keep: 'use', use: 'Opens one of four locks: the Royal Waterways in the City of Tears, the Pleasure House, Confessor Jiji’s cave in Dirtmouth, or the coffin in the Junk Pit. There are four keys, so none of them is ever wasted.', from: 'Sly, the City of Tears, Ancient Basin and the Pale Lurker', href: '/hollow-knight/map?kind=key', link: 'See them on the map', also: 'waterways jiji godhome' },
    { name: 'Shopkeeper’s Key', kind: 'Keys', keep: 'use', use: 'Give it to Sly. He puts more on sale: Heavy Blow, Sprintmaster, the Elegant Key and more.', from: 'Crystal Peak', href: '/hollow-knight/map?pin=shop-key', link: 'On the map' },
    { name: 'Elegant Key', kind: 'Keys', keep: 'use', use: 'Opens the way to the spell Shade Soul in the City of Tears.', from: 'Sly, once he has the Shopkeeper’s Key' },
    { name: 'Love Key', kind: 'Keys', keep: 'use', use: 'Opens the Tower of Love, with The Collector and three grubs.', from: 'Queen’s Gardens', href: '/hollow-knight/map?pin=love', link: 'On the map' },
    { name: 'City Crest', kind: 'Keys', keep: 'use', use: 'Opens the big gate from the Fungal Wastes to the City of Tears. It works once, and the gate closes behind you.', from: 'The False Knight' },
    { name: 'Tram Pass', kind: 'Keys', keep: 'keep', use: 'You can ride both trams. One of them leads to the Hive.', from: 'Deepnest, at the Failed Tramway' },
    { name: 'Pale Ore', kind: 'Upgrades', keep: 'use', use: 'Bring it to the Nailsmith for a stronger nail. The first upgrade needs none, then 1, 2 and 3.', from: 'In six places, one in each', href: '/hollow-knight/map?kind=ore', link: 'All six' },
    { name: 'Mask Shard', kind: 'Upgrades', keep: 'keep', use: 'Four make one more mask of health. For one of them you carry the Delicate Flower of the Grey Mourner to a grave in Queen’s Gardens: it breaks when you are hit, and you can’t use the stags. She gives you a new one each time.', from: 'In 16 places, one in each', href: '/hollow-knight/map?kind=mask', link: 'All 16', also: 'delicate flower grey mourner' },
    { name: 'Vessel Fragment', kind: 'Upgrades', keep: 'keep', use: 'Three make one more small vessel, so you carry more soul.', from: 'In 9 places, one in each', href: '/hollow-knight/map?kind=vessel', link: 'All nine' },
    { name: 'Charm Notch', kind: 'Upgrades', keep: 'keep', use: 'Room for more charms. You go from 3 to 11.', from: 'Salubra sells four, and four are out in the world', href: '/hollow-knight/map?kind=notch', link: 'On the map' },
    { name: 'Lumafly Lantern', kind: 'Other', keep: 'keep', use: 'Lights up dark rooms. You need it for Crystallized Mound and the road past it.', from: 'Sly', href: '/hollow-knight/map?pin=lantern', link: 'On the map' },
    { name: 'King’s Brand', kind: 'Other', keep: 'keep', use: 'Opens the door to the Abyss, where Shade Cloak lies.', from: 'Kingdom’s Edge, after Hornet', href: '/hollow-knight/map?pin=brand', link: 'On the map' },
    { name: 'Quill', kind: 'Other', keep: 'keep', use: 'With it the Knight draws what you found into your maps each time you rest. A bought map stays as it is without one.', from: 'Iselda in Dirtmouth', href: '/hollow-knight/map?pin=shop-iselda', link: 'On the map' },
    { name: 'Grub', kind: 'Other', keep: 'keep', use: 'Break the jar and the grub digs its way home. The Grubfather thanks you with geo, and with a mask shard, a pale ore and two charms along the way.', from: 'In 46 jars', href: '/hollow-knight/tools/grubs?game=hollow-knight', link: 'All 46', also: 'grubsong elegy' },
    { name: 'Collector’s Map', kind: 'Other', keep: 'keep', use: 'Shows every grub you have not saved yet on your own map.', from: 'The Tower of Love, behind The Collector', href: '/hollow-knight/map?pin=collector-map', link: 'On the map' },
    { name: 'Grimm Flame', kind: 'Other', keep: 'use', use: 'Food for Grimmchild. Wear the charm, go to the flames it shows on your map and beat the one who guards them. Three flames and it grows.', from: 'The Grimmkin, in three rounds of three', also: 'troupe charm' },
    { name: 'Godtuner', kind: 'Other', keep: 'keep', use: 'Opens Godhome, where you fight the bosses again. It also shows how many are left to find.', from: 'The Godseeker in the Junk Pit. You need a Simple Key', href: '/hollow-knight/map?pin=godtuner', link: 'On the map' },
    { name: 'Rancid Egg', kind: 'Other', keep: 'keep', use: 'Give one to Confessor Jiji and she brings your shade, with your geo, to Dirtmouth. Keep two or three.', from: 'Tuk in the Royal Waterways, Sly, and lying around' },
    { name: 'Wanderer’s Journal', kind: 'Relics', keep: 'sell', use: 'Only Lemm in the City of Tears buys it, for 200 geo.' }, { name: 'Hallownest Seal', kind: 'Relics', keep: 'sell', use: 'Only Lemm buys it, for 450 geo.' },
    { name: 'King’s Idol', kind: 'Relics', keep: 'sell', use: 'Only Lemm buys it, for 800 geo.' }, { name: 'Arcane Egg', kind: 'Relics', keep: 'sell', use: 'Only Lemm buys it, for 1,200 geo.' },
  ],
  ss: [
    { name: 'Craftmetal', kind: 'Making', keep: 'use', use: 'Forge Daughter and the Twelfth Architect make new tools from it.', from: 'In 8 places, one in each', href: '/hollow-knight/map?game=silksong&kind=craft', link: 'All eight' },
    { name: 'Pale Oil', kind: 'Making', keep: 'use', use: 'Bring it to Pinmaster Plinney in Bellhart for a stronger needle.', from: 'In 3 places, one in each', href: '/hollow-knight/map?game=silksong&kind=oil', link: 'All three' },
    { name: 'Shell Shard', kind: 'Making', keep: 'keep', use: 'Tools you throw are made again from shards each time you rest. You don’t lose them when you die.', from: 'Enemies and shells' },
    { name: 'Memory Locket', kind: 'Upgrades', keep: 'use', use: 'Opens one more tool slot on a crest you choose. Spend them on the crest you play most.', from: 'In 23 places, one in each', href: '/hollow-knight/map?game=silksong&kind=locket', link: 'All 23' },
    { name: 'Mask Shard', kind: 'Upgrades', keep: 'keep', use: 'Four make one more mask of health.', from: 'In 20 places, one in each', href: '/hollow-knight/map?game=silksong&kind=mask', link: 'All 20' },
    { name: 'Spool Fragment', kind: 'Upgrades', keep: 'keep', use: 'Two make your spool longer, so you hold more silk.', from: 'In 18 places, one in each', href: '/hollow-knight/map?game=silksong&kind=spool', link: 'All 18' },
    { name: 'Simple Key', kind: 'Keys', keep: 'use', use: 'Opens one simple lock. The first one opens the Chapel of the Wanderer in Bonegrave, which holds the Wanderer Crest.', from: 'In five places, one in each', href: '/hollow-knight/map?game=silksong&kind=key', link: 'On the map' },
    { name: 'Tool Pouch', kind: 'Upgrades', keep: 'keep', use: 'You carry more of each red tool, and 100 more shell shards.', from: 'Four in all: Mort, Loddie, the wish Bugs of Pharloom, and the fleas' },
    { name: 'Crafting Kit', kind: 'Upgrades', keep: 'keep', use: 'Your tools hit harder.', from: 'Four in all: Forge Daughter, the Twelfth Architect, Grindle, and the wish Crawbug Clearing' },
    { name: 'White Key', kind: 'Keys', keep: 'use', use: 'Opens the lift down to Whiteward.', from: 'Choral Chambers, east of Songclave', href: '/hollow-knight/map?pin=ss-key-white', link: 'On the map' },
    { name: 'Bedchamber Key', kind: 'Keys', keep: 'use', use: 'Opens the room upstairs in Saltbreak Manor, where the Lifeblood Lure lies.', from: 'Saltservant Scratch, for 36 kinds of reelbug', href: '/hollow-knight/map?pin=ss-key-bedchamber', link: 'On the map' },
    { name: 'Key Slab', kind: 'Keys', keep: 'use', use: 'The Slab is a prison and wants three keys of its own: Indolent, Heretic and Apostate. Each opens more of its doors. You need the last two for the First Sinner.', from: 'Two lie in the Slab, the third in a cage in the Putrified Ducts', href: '/hollow-knight/map?game=silksong&kind=key', link: 'All three', also: 'key of indolent heretic apostate' },
    { name: 'Architect’s Key', kind: 'Keys', keep: 'use', use: 'Opens the Chapel of the Architect, which holds the Architect Crest.', from: 'The Twelfth Architect, for 110 rosaries once you own 25 tools', href: '/hollow-knight/map?pin=ss-key-architect', link: 'On the map' },
    { name: 'Surgeon’s Key', kind: 'Keys', keep: 'use', use: 'Opens the trapdoor in Whiteward, down to The Unravelled.', from: 'Whiteward. Hang from the metal ring until a body falls down', href: '/hollow-knight/map?pin=ss-key-surgeon', link: 'On the map' },
    { name: 'Researcher’s Key', kind: 'Keys', keep: 'use', use: 'Opens the lower laboratory on Gamorga.', from: 'The laboratory at the top. Turn the three valves first', href: '/hollow-knight/map?pin=ss-key-researcher', link: 'On the map' },
    { name: 'Brig Key', kind: 'Keys', keep: 'use', use: 'Frees Boatbug from her cell in the Scourer’s Fort.', from: 'The east side of Sharpshoal Reef, after the last fight at Hatchery Rock', href: '/hollow-knight/map?pin=ss-key-brig', link: 'On the map' },
    { name: 'Arcane Egg', kind: 'Relics', keep: 'sell', use: 'Scrounge in Bellhart buys it, like every relic: Bone Scrolls, Weaver Effigies, Choral Commandments and Rune Harps. You must sell one of them before the town asks for its restoration.', from: 'Deep in the Abyss. The other relics lie all over Pharloom', href: '/hollow-knight/map?pin=ss-shop-relics', link: 'Scrounge on the map', also: 'bone scroll weaver effigy choral commandment rune harp relic' },
    { name: 'Cylinder', kind: 'Relics', keep: 'use', use: 'Old songs of the Citadel. Bring them to Vaultkeeper Cardinius and he plays them. One of them is part of the melody that opens the Cradle.', from: 'The Citadel, Grindle and the Drowned Depths', href: '/hollow-knight/tools/songs#songs', link: 'The melody', also: 'psalm sacred' },
    { name: 'Shard Bundle', kind: 'Making', keep: 'keep', use: 'Break it for 80 shell shards. Your purse has a limit, so do it when you run low, not before.', from: 'Shops and bodies' },
    { name: 'Beast Shard', kind: 'Making', keep: 'keep', use: 'Break it for 140 shell shards. Keep it for the same moment.', from: 'Big enemies and some wishes' },
    { name: 'Silver Bell', kind: 'Other', keep: 'use', use: 'The wish Silver Bells in Bellhart asks for eight.', from: 'In the shell of bells around Bellhart', href: '/hollow-knight/tools/wishes#ss-wish-silver-bells', link: 'The wish' },
    { name: 'Rosary String', kind: 'Other', keep: 'keep', use: 'Holds 60 rosaries. You keep it when you die, so buy strings before a hard area.', from: 'Shops and machines, for 80 rosaries', also: 'rosaries beads' },
    { name: 'Silkeater', kind: 'Other', keep: 'keep', use: 'Eat it after you die and it brings back your cocoon, with your rosaries. Save it for a place you can’t get back to.', from: 'Hidden cocoons, and Styx grows them' },
    { name: 'Twisted Bud', kind: 'Other', keep: 'keep', use: 'For Greyroot in Shellwood. It curses you: no healing, no tools, no new crest until Yarnaby cures you.', from: 'Bilewater', href: '/hollow-knight/tools/endings?game=silksong', link: 'The ending it leads to' },
    { name: 'Lost flea', kind: 'Other', keep: 'keep', use: 'Bring them home to the Flea Caravan. You get a spool fragment, a Tool Pouch and, for all of them, the Egg of Flealia. Silk and Soul needs 25.', from: 'In 30 places, one in each', href: '/hollow-knight/tools/grubs?game=silksong', link: 'All 30' },
    { name: 'Lava and Lifeblood Lure', kind: 'Other', keep: 'keep', use: 'With the first you fish in lava, where eight reelbugs live. The second is for the last five kinds, and for the secret boss at the bottom of the Drowned Depths.', from: 'Lava: Saltservant Scratch, for 22 kinds. Lifeblood: upstairs in Saltbreak Manor, behind the Bedchamber Key', href: '/hollow-knight/tools/reelbugs', link: 'All 60 reelbugs' },
  ],
};
export const ITEM_SOURCES: Source[] = [
  ['Hollow Knight Wiki: Lemm', 'https://hollowknight.wiki/w/Lemm'], ['Fextralife: Relic Seeker Lemm', 'https://hollowknight.wiki.fextralife.com/Relic_Seeker_Lemm'], ['Silksong Completionist (MIT)', 'https://github.com/br3zzly/silksong-completionist'], ['Game8: Silksong walkthrough', 'https://game8.co/games/Hollow-Knight-Silksong'], ['GamesRadar: rosaries', 'https://www.gamesradar.com/games/action/hollow-knight-silksong-rosaries-farming'], ['Hollow Knight Wiki: shell shards', 'https://hollowknight.wiki/w/Shell_Shards'], ['Guides4Gamers: relics', 'https://guides4gamers.com/hollow-knight-silksong/pois/relics/'],
];

/** What a power does, where the map says nothing about it. */
export const DOES: Record<string, string> = {
  spirit: 'A ghost flies straight ahead and hits everything on its way.', soul: 'The same shot, bigger and stronger.',
  dive: 'You slam into the ground. It breaks weak floors.', dark: 'A stronger slam that reaches wider.',
  wraiths: 'A scream that hits everything above you.', shriek: 'A louder, much stronger scream.',
  cyclone: 'You spin with your nail and hit on both sides.', 'dash-slash': 'One long cut straight out of a dash.', 'great-slash': 'One wide, heavy cut in front of you.',
  'ss-everbloom': 'It takes you to the last fight of the story, at the bottom of the Abyss.',
};
/** The sign each wish carries in the game. A wish that is not here has the traveller's one. */
export const WISH_KIND: Record<string, string> = Object.fromEntries((Object.entries({
  gather: 'berries silver-bells pollip alchemist taste groll jigs alchemy', hunt: 'pilgrims spines flintbeetles crawbugs roach fine-pins cloaks broodfeast', donate: 'repairs bridge icon bellhart glory build strengthen mercy',
  'grand-hunt': 'tyrant beastfly mother dark-hearts hidden-hunter abersham', learn: 'bugs', delivery: 'egg lacquer', sprint: 'fastest', steel: 'vassal', catch: 'reeler', witness: 'passing',
})).flatMap(([k, list]) => list.split(' ').map(id => [id, k])));

/** Opens Steel Soul in Silksong before you finished it. */
export const CODE = ['up', 'down', 'up', 'down', 'left', 'right', 'left', 'right'] as const;
/** [achievement, what it asks, how]. */
export const TIMES: Record<Which, readonly (readonly [cup: string, title: string, text: string])[]> = {
  hk: [['Steel Soul', 'Finish it in one life', 'With any ending.'], ['Steel Heart', '100% in one life', 'You don’t need the last 12%.'], ['Speedrun 1', 'Under 10 hours', 'Finish the game with any ending.'], ['Speedrun 2', 'Under 5 hours', 'The same, faster. You get the first one with it.'], ['Speed Completion', '100% in 20 hours', 'You don’t need the last 12%.']],
  ss: [['Steel Soul', 'Finish it in one life', 'You also find Shell Satchel in Wormways, a tool that only exists in this mode.'], ['Steel Heart', '100% in one life', 'Sea of Sorrow is not needed.'], ['Speedrunner', 'Under 5 hours', 'Finish the game with any ending. Grand Mother Silk is enough.'], ['Speed Completion', '100% in 30 hours', 'Sea of Sorrow is not needed.']],
};
/** The picture of one place: the boss, charm or key itself. Without one, the map shows its kind's. */
/** Shops with a pin of their own on the game's map, and the people whose picture we cut out of the game. */
const SHOP_PINS = ['sly', 'iselda', 'salubra', 'leg-eater', 'lemm', 'nailsmith', 'grubfather', 'seer', 'jiji'];
const PEOPLE = 'elderbug zote quirrel cloth tiso mato oro sheo mister-mushroom mask-maker grey-mourner emilitia hunter willoh tuk myla midwife marissa'.split(' ');
export function pinArt({ id, kind, name }: { id: string; kind: string; name: string }) {
  const item = () => name.split(',')[0].toLowerCase().replace(/’/g, '').replace(/[^a-z0-9]+/g, '-');
  return kind === 'boss' || kind === 'ability' || kind === 'tool' || /^charm-\d+$/.test(id) ? id
    : kind === 'crest' ? id.slice(3).replace('eva', 'hunter') : kind === 'dreamer' ? id.slice(8) : kind === 'wish' ? 'quest-' + (WISH_KIND[id.slice(8)] ?? 'wayfarer')
    : kind === 'relic' ? 'item-' + item() : kind === 'person' ? (k => (k ? 'person-' + k : /fountain/.test(id) ? 'item-vessel-fragment' : 'pin-ghost'))(PEOPLE.find(k => id.includes(k))) : kind === 'shop' && SHOP_PINS.includes(id.slice(5)) ? 'pin-' + id.slice(5)
    : kind === 'key' ? `item-${id.startsWith('ss-') ? 'ss-' : ''}${item()}` : undefined;
}
