// Words of the smaller Hollow Knight tools: endings, songs, hard modes, items, fixes.
import type { Clip, Control, Dare, Item, Puzzle, Source, Step } from '~/sections/aaa';
import type { Which } from './data';

type Ending = { name: string; /** The achievement whose picture it borrows. */ cup?: string; how: string; needs?: string; lose?: string };
export const ENDINGS: Record<Which, Ending[]> = {
  hk: [
    { name: 'The Hollow Knight', how: 'Beat the Hollow Knight in the Black Egg Temple without Void Heart.', needs: 'The three Dreamers', lose: 'You can’t see it any more once you have Void Heart. Do this one first.' },
    { name: 'Sealed Siblings', how: 'Go in with Void Heart. When Hornet jumps in and holds the boss, don’t use the Dream Nail. Just keep fighting.', needs: 'The three Dreamers and Void Heart' },
    { name: 'Dream No More', how: 'Go in with Void Heart. When Hornet holds the boss, hit it with the Dream Nail. Then beat the Radiance.', needs: 'The three Dreamers and Void Heart' },
    { name: 'Embrace the Void', how: 'Win the Pantheon of Hallownest and beat Absolute Radiance at its end.', needs: 'Void Heart and the first four pantheons', lose: 'Don’t bring the Godseeker a Delicate Flower before this. With it you see another version of this ending.' },
    { name: 'The flower version', cup: 'Embrace the Void', how: 'Bring a Delicate Flower to the Godseeker in the Junk Pit, then win the Pantheon of Hallownest again.', needs: 'The same as above, and a flower from the Grey Mourner' },
    { name: 'Passing of the Age', how: 'Find Mister Mushroom everywhere he stands, wearing Spore Shroom to talk to him. A short scene plays after your ending.', needs: 'Spore Shroom, and the three Dreamers' },
  ],
  ss: [
    { name: 'Weaver Queen', how: 'Beat Grand Mother Silk at the top of the Cradle, without the trap from Silk and Soul.', needs: 'The Threefold Melody' },
    { name: 'Snared Silk', how: 'Finish the wish Silk and Soul, then beat Grand Mother Silk. This is not the end: Act 3 begins.', needs: 'Lace beaten, 25 fleas, the caravan in Fleatopia, your Bellhome, and the other wishes done' },
    { name: 'Twisted Child', how: 'Bring the Twisted Bud from Bilewater to Greyroot in Shellwood and finish the Rite of Rebirth. Then beat Grand Mother Silk while you are cursed.', needs: 'The way to the last boss, already open', lose: 'Do it in Act 2, before Snared Silk. Cursed, you can’t heal, use tools or change your crest. Don’t let Yarnaby cure you first.' },
    { name: 'Sister of the Void', how: 'Beat Lost Lace at the bottom of the Abyss.', needs: 'Act 3 and the Everbloom, which takes three old hearts' },
    { name: 'Passing of the Age', how: 'Read the riddle by the pale lake, then find the herald seven times and play the Needolin for him. A hidden scene plays after the ending.', needs: 'Act 3 and Silk Soar' },
  ],
};
export const ENDING_SOURCES: Source[] = [
  ['Hollow Knight Wiki: endings', 'https://hollowknight.wiki/w/Endings_(Hollow_Knight)'], ['Hollow Knight Wiki: Silksong endings', 'https://hollowknight.wiki/w/Endings_(Silksong)'], ['Steam: Silksong achievements', 'https://steamcommunity.com/stats/1030300/achievements/'], ['PC Gamer: Twisted Bud', 'https://www.pcgamer.com/games/action/silksong-twisted-bud-infestation-operation'],
];

/** The five shrines: name, its pin on the map, the way there. */
export const BELLS = [
  ['The Marrow', 'ss-bench-marrow-shrine', 'Beat the Bell Beast and leave its cave on the right.'],
  ['Deep Docks', 'ss-bench-docks-shrine', 'Beat Lace and leave her room on the right.'],
  ['Greymoor', 'ss-bench-greymoor-shrine', 'On the right side, at the top of the house with the birds on its roof. Beat them, then bounce up the balloons.'],
  ['Shellwood', 'ss-bench-shellwood-shrine', 'On the left side. Climb the tall shaft and go right at its top.'],
  ['Bellhart', 'ss-bench-widow', 'Beat Widow. The bell is in the same room.'],
] as const;
/** `pin` = the key that opens the map: its pin and its words. `more` = a second video, and the words on its key. */
export type Song = Puzzle & { pin?: readonly [id: string, label: string]; more?: readonly [label: string, clip: Clip] };
export const SONGS: Song[] = [
  { id: 'song-gate', title: 'The five old bells', answer: 'Ring the bell in five shrines, in any order. Then talk to the bugs at the Grand Gate and play the Needolin.', gets: 'The way into the Citadel, past the Last Judge',
    video: { id: 'aTFJamCkQ6U', by: 'Gaming Infection', title: 'All five bells, one after the other' } },
  { id: 'song-vault', title: 'The Vaultkeeper’s Melody', answer: 'Fetch the Sacred Cylinder from under the Whispering Vaults, bring it to Vaultkeeper Cardinius and play along on the Needolin.', when: 'First. It is the easiest of the three', gets: 'One of the three parts',
    steps: [['Meet Cardinius', 'He sits by the gramophone in the upper Vaults, right under a bench. Take the Psalm Cylinder at the top right of his room too. Guides disagree on whether he wants that one first.'], ['Beat Trobbio', 'He holds a show on the stage in the lower Vaults. The way on is behind him.'], ['Take the lift on the right', 'Ride it down, call it back up without you, and drop into the hole it leaves.'], ['Find the altar', 'The tunnel leads down into the Underworks and to a door you open with a switch. The Sacred Cylinder lies behind it.'], ['Go back up', 'Give it to Cardinius, let it play and answer with the Needolin.']],
    video: { id: 'mJG2auXkNKg', by: 'a22orn3y', title: 'The way to the Vaultkeeper’s Melody' }, pin: ['ss-boss-trobbio', 'Trobbio on the map'] },
  { id: 'song-core', title: 'The Architect’s Melody', answer: 'At the top of the Cogwork Core, turn the pieces of four pillars until the lines of the notes run on from piece to piece.', landmark: 'The room at the top left, above the spikes', needs: 'Clawline, and the Cogwork Dancers beaten', gets: 'One of the three parts',
    steps: [['Hit the wheel beside a piece', 'Each hit turns that piece to its next side.'], ['Work from top to bottom', 'Each piece must take over every line that comes down from the one above.'], ['Wait for it to sink', 'A finished pillar goes down by itself and its wheels are gone.'], ['All four down?', 'Stand on the plate in the middle and play the Needolin.']],
    video: { id: '2XmbUMWfWho', by: 'ConCon', title: 'All four pillars solved' }, pin: ['ss-bench-core', 'Closest bench'], more: ['The climb to the room', { id: 'MUIVy8Pt98U', by: 'Gamerpillar', title: 'The climb to the pillars', end: 233 }] },
  { id: 'song-hall', title: 'The Conductor’s Melody', answer: 'Win eleven waves of enemies in the Forum of the High Halls, then play the Needolin for Conductor Ballador.', landmark: 'Go down and left inside the High Halls', when: 'Last. It is the hardest of the three', needs: 'Clawline', gets: 'One of the three parts',
    steps: [['Bring a friend', 'Shakra joins the fight if you bought all her maps and finished the wish Trail’s End. If not, Garmond and Zaza can come, once you won the friendly duel with them.'], ['Get rid of the ghosts', 'The Clawmaidens steal your silk. Break the web in the ceiling of the room above the Forum and they stop coming. The double jump helps to get up there.'], ['Flyers first', 'Keep everyone on one side of the room. If you are cornered, climb the wall and glide over them.'], ['A Choir Clapper, halfway', 'It comes alone. Wait for its charge, then hit back.'], ['Two of them at the end', 'Save your tools for this wave, and never stand between the two.']],
    video: { id: 'J3zOVMgBDeg', by: 'itzTizzle', title: 'How to get through the Forum' }, pin: ['ss-bench-halls-ventrica', 'Closest bench'], more: ['The fight with Shakra', { id: 'CFrVmKMrTps', by: 'Mr. Creasy', title: 'The Forum with Shakra at your side' }] },
  { id: 'song-three', title: 'The Threefold Melody', answer: 'With all three parts, play the Needolin before the three statues at the great lift.', landmark: 'The heart of the Cogwork Core, by the room of the Cogwork Dancers', gets: 'The lift up to the Cradle and the last boss of Act 2', pin: ['ss-bench-core', 'Closest bench'] },
];
/** The words of the riddle, how often to hit, and where the bell is. */
export const REEF_BELLS = [
  ['Two strikes above the landward isle', 2, 'The bell on the far left, up a mast, near where you arrive.'],
  ['Three peals beside the highest shell', 3, 'The highest bell, straight above the cove where you take the wish.'],
  ['One sharp within the spikecrust nest', 1, 'Inside the ball of spikes, between the first two. Bounce on the nets to get there.'],
  ['Last call at edge where salt beats shore', 1, 'By the water, on the far right.'],
] as const;
export const REEF_CLIP: Clip = { id: 'S3eNGFP3k4U', by: 'Perfect Score', title: 'All four bells of the reef' };
export const SONG_SOURCES: Source[] = [
  ['The Game Slayer: the solved pillars', 'https://thegameslayer.com/guides/cogwork-core-musical-puzzle-solution-in-silksong/'], ['Silksong Map guides: the Vaultkeeper’s Melody', 'https://silksongmap.pages.dev/guides/quests/vaultkeepers-melody'], ['XboxPlay: the Vaultkeeper’s Melody', 'https://xboxplay.games/silksong/how-to-learn-the-vaultkeeper-aposs-melody-in-silksong-67054'], ['Into Indie Games: Whispering Vaults and High Halls', 'https://intoindiegames.com/walkthroughs/hollow-knight-silksong-walkthrough-whispering-vaults-and-high-hall/'], ['AllThings.how: the cylinders', 'https://allthings.how/silksong-psalm-cylinders-where-to-find-all-six-and-what-they-do/'],
  ['XboxPlay: the Forum', 'https://xboxplay.games/silksong/how-to-beat-high-halls-gauntlet-in-silksong-67241'], ['ScalaCube: High Halls', 'https://scalacube.com/blog/hollow-knight/hollow-knight-silksong-high-halls-full-guide'], ['Silksong Map guides: the Conductor’s Melody', 'https://silksongmap.pages.dev/guides/tutorial/high-halls-conductors-melody'], ['GamerBlurb: Garmond and Zaza', 'https://gamerblurb.com/articles/hollow-knight-silksong-garmond-and-zaza-fight-guide'],
  ['XboxPlay: the Grand Gate', 'https://xboxplay.games/hollow-knight-silksong/how-to-open-the-grand-gate-in-hollow-knight-silksong-67106'], ['Guides4Gamers: main tasks', 'https://guides4gamers.com/hollow-knight-silksong/pois/main-tasks/'], ['Game8: bells of Sharpshoal Reef', 'https://game8.co/games/Hollow-Knight-Silksong/archives/649346'], ['Postmode: the riddle of the reef', 'https://www.youtube.com/watch?v=d0gv4j4jbqA'],
];
export const RUN_SOURCES: Source[] = [
  ['Hollow Knight Wiki: Steel Soul', 'https://hollowknight.wiki/w/Steel_Soul_Mode'], ['PC Gamer: Steel Soul in Silksong', 'https://www.pcgamer.com/games/action/silksong-steel-soul-mode-unlock'], ['Game8: Steel Soul in Silksong', 'https://game8.co/games/Hollow-Knight-Silksong/archives/546597'], ['Hollow Knight Wiki: achievements', 'https://hollowknight.wiki/w/Achievements_%28Hollow_Knight%29'], ['Steam: Silksong achievements', 'https://steamcommunity.com/stats/1030300/achievements/'], ['PC Gamer: the 30 hour achievement', 'https://www.pcgamer.com/games/action/silksong-achievement-suggests-itll-take-at-least-10-hours-longer-to-100-percent-complete-compared-to-hollow-knight-even-for-the-fastest-players/'],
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
    { name: 'Tool Pouch', kind: 'Upgrades', keep: 'keep', use: 'You carry more of each red tool, and 100 more shell shards.', from: 'From four: Mort, Loddie, the wish Bugs of Pharloom, and the fleas' },
    { name: 'Crafting Kit', kind: 'Upgrades', keep: 'keep', use: 'Your tools hit harder.', from: 'From four: Forge Daughter, the Twelfth Architect, Grindle, and the wish Crawbug Clearing' },
    { name: 'White Key', kind: 'Keys', keep: 'use', use: 'Opens the lift down to Whiteward.', from: 'Choral Chambers, east of Songclave', href: '/hollow-knight/map?pin=ss-key-white', link: 'On the map' },
    { name: 'Bedchamber Key', kind: 'Keys', keep: 'use', use: 'Opens the room upstairs in Saltbreak Manor, where the Lifeblood Lure lies.', from: 'Saltservant Scratch, for 36 kinds of reelbug', href: '/hollow-knight/map?pin=ss-key-bedchamber', link: 'On the map' },
    { name: 'Rosary String', kind: 'Other', keep: 'keep', use: 'Holds 60 rosaries. You keep it when you die, so buy strings before a hard area.', from: 'Shops and machines, for 80 rosaries', also: 'rosaries beads' },
    { name: 'Silkeater', kind: 'Other', keep: 'keep', use: 'Eat it after you die and it brings back your cocoon, with your rosaries. Save it for a place you can’t get back to.', from: 'Hidden cocoons, and Styx grows them' },
    { name: 'Twisted Bud', kind: 'Other', keep: 'keep', use: 'For Greyroot in Shellwood. It curses you: no healing, no tools, no new crest until Yarnaby cures you.', from: 'Bilewater', href: '/hollow-knight/tools/endings?game=silksong', link: 'The ending it leads to' },
    { name: 'Lost flea', kind: 'Other', keep: 'keep', use: 'Bring them home to the Flea Caravan. You get a spool fragment, a Tool Pouch and, for all of them, the Egg of Flealia. Silk and Soul needs 25.', from: 'In 30 places, one in each', href: '/hollow-knight/map?game=silksong&kind=flea', link: 'All 30' },
    { name: 'Lava and Lifeblood Lure', kind: 'Other', keep: 'keep', use: 'With the first you fish in lava, where eight reelbugs live. The second is for the last five kinds, and for the secret boss at the bottom of the Drowned Depths.', from: 'Lava: Saltservant Scratch, for 22 kinds. Lifeblood: upstairs in Saltbreak Manor, behind the Bedchamber Key', href: '/hollow-knight/tools/reelbugs', link: 'All 60 reelbugs' },
  ],
};
export const ITEM_SOURCES: Source[] = [
  ['Hollow Knight Wiki: Lemm', 'https://hollowknight.wiki/w/Lemm'], ['Fextralife: Relic Seeker Lemm', 'https://hollowknight.wiki.fextralife.com/Relic_Seeker_Lemm'], ['Silksong Completionist (MIT)', 'https://github.com/br3zzly/silksong-completionist'], ['Game8: Silksong walkthrough', 'https://game8.co/games/Hollow-Knight-Silksong'], ['GamesRadar: rosaries', 'https://www.gamesradar.com/games/action/hollow-knight-silksong-rosaries-farming'],
];

const VERIFY: Step = ['Check the game files', 'Steam: right-click the game, Properties, Installed Files, Verify. GOG: the settings button beside Play, Manage installation, Verify.'];
const MODS: Step = ['Take your mods out', 'After an update of the game they are the first thing that breaks.'];
export const FIXES: readonly { id: string; name: string; short: string; steps: Step[] }[] = [
  { id: 'pad', name: 'The controller does nothing', short: 'Or it presses things twice.', steps: [['Change Steam Input for this game', 'Right-click the game, Properties, Controller. Turn Steam Input off. If it was off, turn it on.'], ['Turn on Native Controller Input', 'It is in the game’s own controller options. In Hollow Knight, try it both ways.'], ['Unplug the others', 'A second controller, a wheel or a racing seat can take its place.'], ['Close DS4Windows and the like', 'Two programs that read the same controller get in each other’s way.']] },
  { id: 'start', name: 'It doesn’t start', short: 'Or it crashes on the first screen.', steps: [MODS, VERIFY, ['Update your graphics driver', 'From NVIDIA, AMD or Intel.'], ['Close what draws over the game', 'Overlays and recorders.']] },
  { id: 'black', name: 'Black screen in a scene', short: 'You hear it, but the film doesn’t show.', steps: [['Let Windows play the film', 'Some editions of Windows miss the parts for video. In Windows settings, open Optional features and add the Media Feature Pack.'], VERIFY, ['Hollow Knight, at an ending', 'Players saw this after the update of February 2026. In Steam, open Properties, Betas, and pick the older version for that one scene. Copy your save first.']] },
  { id: 'stutter', name: 'It stutters', short: 'The game is light, so it is seldom your PC.', steps: [['Try VSync the other way', 'In the game’s video options.'], ['Cap the frame rate at your screen’s rate', 'In the game or in your graphics driver.'], ['Turn off Steam Input', 'It helped some players. Right-click the game, Properties, Controller.'], ['Unplug the controller once', 'If the stutter is gone without it, the controller’s driver is the cause.']] },
  { id: 'save', name: 'My save is gone', short: 'Or an old one came back.', steps: [['Don’t start a new game in that slot', 'Close the game first.'], ['Look in the save folder', 'Beside user1.dat there are older copies with a version number in the name.'], ['Copy the newest old one', 'Name it user1.dat, after you moved the broken one somewhere else.'], ['An old one comes back?', 'Turn off cloud saves for the game while you put the right one in.']] },
  { id: 'mods', name: 'Mods don’t load', short: 'The game starts as if they weren’t there.', steps: [['Check the version of the game', 'The tools for Hollow Knight mods are made for version 1.5.78. A newer one from 2026 needs an older version, under Betas in Steam.'], ['Install with Lumafly', 'It puts the parts every mod needs in the right place.'], ['Silksong: start once after BepInEx', 'Its folders only appear after the first start.']] },
];
export const FIX_SOURCES: Source[] = [
  ['Steam: solutions to the most common problems', 'https://steamcommunity.com/sharedfiles/filedetails/?id=2609671089'], ['PC Guide: Silksong controller', 'https://www.pcguide.com/software/how-to/fix-hollow-knight-silksong-controller-not-working/'], ['Gamepressure: Silksong controller', 'https://www.gamepressure.com/newsroom/how-to-fix-now-working-controller-in-silksong-xbbox-dualsense-and/z7855e'], ['Steam: black screen at the endings', 'https://steamcommunity.com/app/367520/discussions/0/789954579030730820/'], ['Hollow Knight Modding API', 'https://github.com/hk-modding/api'], ['Steam: how to mod Hollow Knight', 'https://steamcommunity.com/sharedfiles/filedetails/?id=3699370250'],
];

export const CONTROLS: Record<Which, Control[]> = {
  hk: [['Jump', 'cross', 'Z'], ['Attack', 'square', 'X'], ['Dash', 'R2', 'C'], ['Heal: hold. Spell: tap', 'circle', 'A'], ['Quick spell', 'R1', 'F'], ['Crystal Heart: hold', 'L2', 'S'], ['Dream Nail: hold', 'triangle', 'D'], ['Map: hold', 'L1', 'Tab'], ['Inventory and charms', 'touchpad', 'I']],
  ss: [['Jump', 'cross', 'Z'], ['Attack', 'square', 'X'], ['Dash. Hold to sprint', 'R2', 'C'], ['Bind, to heal', 'circle', 'A'], ['Silk skill. Tool: with up or down', 'R1', 'F'], ['Clawline', 'L2', 'S'], ['Needolin: hold', 'triangle', 'D'], ['Map: hold', 'L1', 'Tab']],
};
export const DARES: Record<Which, Dare[]> = {
  hk: [
    { name: 'No spells', rules: 'Your nail and your charms, nothing else. Vengeful Spirit only where the way needs it.', hard: 'Medium' }, { name: 'Spells only', rules: 'Hit enemies with the nail to get soul, but never to finish a boss.', hard: 'Hard' }, { name: 'The old nail', rules: 'Never visit the Nailsmith.', hard: 'Hard' }, { name: 'Five masks', rules: 'Leave every mask shard where it is.', hard: 'Medium' },
    { name: 'Helpers', rules: 'Glowing Womb, Weaversong, Grimmchild and Defender’s Crest. Let them do the work.', hard: 'Fun' }, { name: 'No map', rules: 'Buy nothing from Cornifer or Iselda and find your own way.', hard: 'Fun' }, { name: 'One bench', rules: 'Pick one bench for each area and rest nowhere else.', hard: 'Medium' }, { name: 'Changing charms', rules: 'After every boss, take off all your charms and wear only ones you didn’t use before.', hard: 'Fun' },
  ],
  ss: [
    { name: 'One crest', rules: 'The first crest you find after the Hunter Crest is the only one you wear.', hard: 'Medium' }, { name: 'No red tools', rules: 'Leave everything you throw at home.', hard: 'Medium' }, { name: 'Tools first', rules: 'Architect Crest. The needle is only there to get silk.', hard: 'Fun' }, { name: 'No strings', rules: 'Never buy a rosary string. What you drop is gone.', hard: 'Medium' },
    { name: 'No map', rules: 'Buy nothing from Shakra but the sound of her song.', hard: 'Fun' }, { name: 'Five masks', rules: 'Leave every mask shard where it is.', hard: 'Hard' }, { name: 'Fisher', rules: 'After every boss, catch one new reelbug before you go on. Sea of Sorrow needed.', hard: 'Fun' }, { name: 'Musician', rules: 'Play the Needolin for everyone you meet, enemies too, before you hit them.', hard: 'Fun' },
  ],
};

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
  gather: 'berries pollip alchemist taste groll jigs alchemy', hunt: 'pilgrims spines flintbeetles crawbugs roach fine-pins', donate: 'repairs bridge icon bellhart glory build strengthen mercy',
  'grand-hunt': 'tyrant beastfly mother hidden-hunter abersham', learn: 'bugs', delivery: 'egg lacquer', sprint: 'fastest', steel: 'vassal', catch: 'reeler', witness: 'passing',
})).flatMap(([k, list]) => list.split(' ').map(id => [id, k])));

/** Opens Steel Soul in Silksong before you finished it. */
export const CODE = ['up', 'down', 'up', 'down', 'left', 'right', 'left', 'right'] as const;
/** [achievement, what it asks, how]. */
export const TIMES: Record<Which, readonly (readonly [cup: string, title: string, text: string])[]> = {
  hk: [['Steel Soul', 'Finish it in one life', 'With any ending.'], ['Steel Heart', '100% in one life', 'You don’t need the last 12%.'], ['Speedrun 1', 'Under 10 hours', 'Finish the game with any ending.'], ['Speedrun 2', 'Under 5 hours', 'The same, faster. You get the first one with it.'], ['Speed Completion', '100% in 20 hours', 'You don’t need the last 12%.']],
  ss: [['Steel Soul', 'Finish it in one life', 'You also find Shell Satchel in Wormways, a tool that only exists in this mode.'], ['Steel Heart', '100% in one life', 'Sea of Sorrow is not needed.'], ['Speedrunner', 'Under 5 hours', 'Finish the game with any ending. Grand Mother Silk is enough.'], ['Speed Completion', '100% in 30 hours', 'Sea of Sorrow is not needed.']],
};
export const PLAN: Record<Which, readonly (readonly [pics: readonly string[], title: string, text: string])[]> = {
  hk: [[['boss-false-knight', 'dash'], 'False Knight, then Mothwing Cloak', 'Straight through the Crossroads, then Greenpath.'], [['claw'], 'Mantis Claw', 'Through the Fungal Wastes. Skip the Mantis Lords for now.'], [['boss-soul-master', 'dive'], 'Soul Master', 'In the City of Tears. He gives you Desolate Dive.'], [['heart', 'dream-nail'], 'Crystal Heart and the Dream Nail', 'They are close to each other.'], [['herrah', 'lurien', 'monomon'], 'The three Dreamers', 'Herrah in Deepnest, Lurien in the City, Monomon behind Isma’s Tear.'], [['the-hollow-knight'], 'The Black Egg Temple', 'One fight and you are done.']],
  ss: [[['ss-boss-bell-beast'], 'Bell Beast', 'Now you can travel by bellway.'], [['ss-dash', 'ss-drift', 'ss-cling'], 'Swift Step, Drifter’s Cloak, Cling Grip', 'Deep Docks, Far Fields, Shellwood.'], [['ss-boss-widow', 'ss-needolin'], 'Widow', 'She guards the Needolin. Ring every bellshrine you pass.'], [['ss-boss-last-judge', 'ss-clawline'], 'The Citadel', 'Past the Last Judge, then Clawline in the Underworks.'], [['song-vault', 'song-core', 'song-hall'], 'Three melodies', 'Vaultkeeper, Architect, Conductor.'], [['ss-boss-lace-2', 'ss-boss-silk'], 'The Cradle', 'Lace, then Grand Mother Silk.']],
};

/** The picture of one place: the boss, charm or key itself. Without one, the map shows its kind's. */
export function pinArt({ id, kind, name }: { id: string; kind: string; name: string }) {
  const item = () => name.split(',')[0].toLowerCase().replace(/’/g, '').replace(/[^a-z0-9]+/g, '-');
  return kind === 'boss' || kind === 'ability' || kind === 'tool' || /^charm-\d+$/.test(id) ? id
    : kind === 'crest' ? id.slice(3).replace('eva', 'hunter') : kind === 'dreamer' ? id.slice(8) : kind === 'wish' ? 'quest-' + (WISH_KIND[id.slice(8)] ?? 'wayfarer')
    : kind === 'key' ? `item-${id.startsWith('ss-') ? 'ss-' : ''}${item()}` : undefined;
}
