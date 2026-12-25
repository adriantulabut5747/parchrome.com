// Words of the smaller Hollow Knight tools: endings, songs, Path of Pain, pantheons, hard modes, items, fixes.
import type { Control, Dare, Item, Puzzle, Source, Step, Tips } from '~/sections/aaa';
import type { Which } from './data';

type Ending = { name: string; how: string; needs?: string; lose?: string };
export const ENDINGS: Record<Which, Ending[]> = {
  hk: [
    { name: 'The Hollow Knight', how: 'Beat the Hollow Knight in the Black Egg Temple without Void Heart.', needs: 'The three Dreamers', lose: 'You can’t see it any more once you have Void Heart. Do this one first.' },
    { name: 'Sealed Siblings', how: 'Go in with Void Heart. When Hornet jumps in and holds the boss, don’t use the Dream Nail. Just keep fighting.', needs: 'The three Dreamers and Void Heart' },
    { name: 'Dream No More', how: 'Go in with Void Heart. When Hornet holds the boss, hit it with the Dream Nail. Then beat the Radiance.', needs: 'The three Dreamers and Void Heart' },
    { name: 'Embrace the Void', how: 'Win the Pantheon of Hallownest and beat Absolute Radiance at its end.', needs: 'Void Heart and the first four pantheons', lose: 'Don’t bring the Godseeker a Delicate Flower before this. With it you see another version of this ending.' },
    { name: 'The flower version', how: 'Bring a Delicate Flower to the Godseeker in the Junk Pit, then win the Pantheon of Hallownest again.', needs: 'The same as above, and a flower from the Grey Mourner' },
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

export const SONGS: Puzzle[] = [
  { id: 'song-gate', title: 'The five old bells', answer: 'Ring the bellshrines of lower Pharloom, in any order, then play the Needolin at the Grand Gate.', landmark: 'Each shrine stands on your way through its area', gets: 'The way into the Citadel, past the Last Judge' },
  { id: 'song-vault', title: 'The Vaultkeeper’s Melody', answer: 'Take the Sacred Cylinder from the dead pontiff in the Whispering Vaults, bring it to Vaultkeeper Cardinius and ask to hear it.', when: 'First. It is the easiest of the three', gets: 'One of the three parts' },
  { id: 'song-core', title: 'The Architect’s Melody', answer: 'At the top of the Cogwork Core, turn the pieces of four pillars until the lines of the notes run from top to bottom without a break.', landmark: 'The room at the top left, above the spikes', needs: 'Clawline, and the Cogwork Dancers beaten',
    steps: [['Start at the left pillar', 'Hit a piece to turn it.'], ['Top piece first', 'Turn it until its lines only go down, not up.'], ['Then the ones below', 'Each piece must take over every line that comes from above it.'], ['Bottom piece last', 'Its lines have to end there. A right pillar sinks by itself.'], ['All four down?', 'Stand on the plate in the middle and play the Needolin.']], gets: 'One of the three parts' },
  { id: 'song-hall', title: 'The Conductor’s Melody', answer: 'Fight your way through the Forum in the High Halls, then play the Needolin for Conductor Ballador.', landmark: 'High Halls, past a long row of fights', when: 'Last. It is the hardest of the three', needs: 'Clawline', gets: 'One of the three parts' },
  { id: 'song-three', title: 'The Threefold Melody', answer: 'With all three parts, play before the statues at the heart of the Citadel.', gets: 'The lift up to the Cradle and the last boss of Act 2' },
];
export const SONG_SOURCES: Source[] = [
  ['Hollow Knight Wiki: Threefold Melody', 'https://hollowknight.wiki/w/Vaultkeeper%27s_Melody'], ['Nintendo Life: route', 'https://www.nintendolife.com/guides/hollow-knight-silksong-progression-guide-recommended-route'], ['Game8: Cogwork Core puzzle', 'https://game8.co/games/Hollow-Knight-Silksong/archives/550059'], ['Silksong Map: Cogwork Core puzzle', 'https://silksongmap.org/cogwork-core-puzzle/'],
  ['Insider Gaming: the old bells', 'https://insider-gaming.com/hollow-knight-silksong-old-bell/'], ['Game8: bells of Sharpshoal Reef', 'https://game8.co/games/Hollow-Knight-Silksong/archives/649346'], ['Nintendo Life: bells of Sharpshoal Reef', 'https://www.nintendolife.com/guides/hollow-knight-silksong-sea-of-sorrow-chime-puzzle-solution'],
];

export const PAIN: Puzzle[] = [
  { id: 'pain-in', title: 'The way in', answer: 'In the room with the balcony bench of the White Palace, go down below the bench and hit the wall on the left. It breaks.', landmark: 'The bench on the balcony, one room up from the atrium. The first big saws are in the same room', needs: 'Mothwing Cloak, Mantis Claw, Monarch Wings and Crystal Heart', map: '/hollow-knight/map?pin=bench-palace-balcony' },
  { id: 'pain-1', title: 'Room 1', answer: 'You come in on the right and leave at the top. There is a totem at the way in and a second one further on.', steps: ['Hit the first totem until your soul is full.', 'Go on to the second one. You need every ability: dash, claw, wings and Crystal Heart.', 'Fill up again, then climb out at the top.'] },
  { id: 'pain-2', title: 'Room 2', answer: 'You come in at the bottom. Climb to the lever: it opens the way out on the right.', landmark: 'A totem below the lever and one to its left', steps: ['Climb to the totem below the lever and fill up.', 'Reach the lever and hit it.', 'Go out on the right.'] },
  { id: 'pain-3', title: 'Room 3', answer: 'You come in on the left and leave at the top. One totem is below the thorns, and another one is hidden.', steps: ['Watch one full turn of the saws before you go.', 'Heal on a safe ledge, never on a wall.', 'You need Crystal Heart once more on the way up.'] },
  { id: 'pain-4', title: 'Room 4 and the end', answer: 'You come in at the bottom, by the last totem. At the end you fight two Kingsmoulds at the same time.', steps: ['Fill your soul at the last totem before you climb.', 'Keep both Kingsmoulds on one side of you.', 'Cast when they stand close together.'], gets: 'A short scene, and the Seal of Binding in your Hunter’s Journal. No charm and no percent',
    lose: { title: 'You can do it once', text: 'After you finish, the wall can’t be broken again on this save.' } },
];
export const PAIN_TIPS: Parameters<typeof Tips>[0]['tips'] = [
  ['A fall costs one mask', 'You start again from the last safe ledge, not from the bench. Take your time.'], ['Wear Hiveblood', 'The mask you lost last grows back while you wait on a ledge.'], ['Hit the totems', 'They never run out. Heal to full at each one before you go on.'], ['Learn to bounce', 'Swing down just above a saw or a spike. You get your jump and your dash back.'],
];
export const PAIN_SOURCES: Source[] = [
  ['Randomizer for Hollow Knight: rooms, totems and the lever', 'https://github.com/homothetyhk/RandomizerMod'], ['Hollow Knight Wiki: White Palace', 'https://hollowknight.wiki/w/White_Palace'], ['Hollow Knight Wiki: Seal of Binding', 'https://hollowknight.wiki/w/Seal_of_Binding'], ['Fextralife: Path of Pain', 'https://hollowknight.wiki.fextralife.com/Path+of+Pain'], ['Indie Game Culture: Path of Pain', 'https://indiegameculture.com/guides/hollow-knight-path-of-pain-guide'],
];

export const PANTHEONS: readonly (readonly [name: string, say: string, bosses: readonly string[]])[] = [
  ['Pantheon of the Master', 'The first ten, all from the start of the game.', ['Vengefly King', 'Gruz Mother', 'False Knight', 'Massive Moss Charger', 'Hornet, Protector', 'Gorb', 'Dung Defender', 'Soul Warrior', 'Brooding Mawlek', 'Brothers Oro and Mato']],
  ['Pantheon of the Artist', 'Faster fights, and one with two bosses at once.', ['Xero', 'Crystal Guardian', 'Soul Master', 'Oblobbles', 'Mantis Lords', 'Marmu', 'Nosk', 'Flukemarm', 'Broken Vessel', 'Paintmaster Sheo']],
  ['Pantheon of the Sage', 'Grey Prince Zote only comes if you beat him in Dirtmouth before.', ['Hive Knight', 'Elder Hu', 'The Collector', 'God Tamer', 'Troupe Master Grimm', 'Galien', 'Grey Prince Zote', 'Uumuu', 'Hornet, Sentinel', 'Great Nailsage Sly']],
  ['Pantheon of the Knight', 'Opens once the first three are done.', ['Enraged Guardian', 'Lost Kin', 'No Eyes', 'Traitor Lord', 'White Defender', 'Failed Champion', 'Markoth', 'Watcher Knights', 'Soul Tyrant', 'Pure Vessel']],
];
export const PANTHEON_SOURCES: Source[] = [
  ['Hollow Knight Wiki: Pantheons', 'https://hollowknight.wiki/w/Pantheons'], ['Fextralife: Pantheons', 'https://hollowknight.wiki.fextralife.com/Pantheons'], ['Hollow Knight Wiki: Bindings', 'https://hollowknight.wiki/w/Bindings'], ['Game Rant: all pantheons', 'https://gamerant.com/hollow-knight-how-complete-all-pantheons/'],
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
    { name: 'Pale Ore', kind: 'Upgrades', keep: 'use', use: 'Bring it to the Nailsmith for a stronger nail. The first upgrade needs none, then 1, 2 and 3.', from: 'Six in all', href: '/hollow-knight/map?kind=ore', link: 'All six' },
    { name: 'Mask Shard', kind: 'Upgrades', keep: 'keep', use: 'Four make one more mask of health.', from: '16 in all', href: '/hollow-knight/map?kind=mask', link: 'All 16' },
    { name: 'Vessel Fragment', kind: 'Upgrades', keep: 'keep', use: 'Three make one more small vessel, so you carry more soul.', from: '9 in all', href: '/hollow-knight/map?kind=vessel', link: 'All nine' },
    { name: 'Charm Notch', kind: 'Upgrades', keep: 'keep', use: 'Room for more charms. You go from 3 to 11.', from: 'Salubra sells four, and four are out in the world', href: '/hollow-knight/map?kind=notch', link: 'On the map' },
    { name: 'Rancid Egg', kind: 'Other', keep: 'keep', use: 'Give one to Confessor Jiji and she brings your shade, with your geo, to Dirtmouth. Keep two or three.', from: 'Tuk in the Royal Waterways, Sly, and lying around' },
    { name: 'Delicate Flower', kind: 'Other', keep: 'use', use: 'The Grey Mourner wants it on a grave in Queen’s Gardens, for a mask shard. It breaks when you are hit, and you can’t use the stags. She gives you a new one each time.', from: 'The Grey Mourner in Resting Grounds', also: 'grey mourner quest' },
    { name: 'Wanderer’s Journal', kind: 'Relics', keep: 'sell', use: 'Only Lemm in the City of Tears buys it, for 200 geo.' }, { name: 'Hallownest Seal', kind: 'Relics', keep: 'sell', use: 'Only Lemm buys it, for 450 geo.' },
    { name: 'King’s Idol', kind: 'Relics', keep: 'sell', use: 'Only Lemm buys it, for 800 geo.' }, { name: 'Arcane Egg', kind: 'Relics', keep: 'sell', use: 'Only Lemm buys it, for 1,200 geo.' },
  ],
  ss: [
    { name: 'Craftmetal', kind: 'Making', keep: 'use', use: 'Forge Daughter and the Twelfth Architect make new tools from it.', from: '8 in all', href: '/hollow-knight/map?game=silksong&kind=craft', link: 'All eight' },
    { name: 'Pale Oil', kind: 'Making', keep: 'use', use: 'Bring it to Pinmaster Plinney in Bellhart for a stronger needle.', from: '3 in all', href: '/hollow-knight/map?game=silksong&kind=oil', link: 'All three' },
    { name: 'Shell Shard', kind: 'Making', keep: 'keep', use: 'Tools you throw are made again from shards each time you rest. You don’t lose them when you die.', from: 'Enemies and shells' },
    { name: 'Memory Locket', kind: 'Upgrades', keep: 'use', use: 'Opens one more tool slot on a crest you choose. Spend them on the crest you play most.', from: '23 in all', href: '/hollow-knight/map?game=silksong&kind=locket', link: 'All 23' },
    { name: 'Mask Shard', kind: 'Upgrades', keep: 'keep', use: 'Four make one more mask of health.', from: '20 in all', href: '/hollow-knight/map?game=silksong&kind=mask', link: 'All 20' },
    { name: 'Spool Fragment', kind: 'Upgrades', keep: 'keep', use: 'Two make your spool longer, so you hold more silk.', from: '18 in all', href: '/hollow-knight/map?game=silksong&kind=spool', link: 'All 18' },
    { name: 'Simple Key', kind: 'Keys', keep: 'use', use: 'Opens one simple lock. The first one opens the Chapel of the Wanderer in Bonegrave, which holds the Wanderer Crest.', from: 'Five in all', href: '/hollow-knight/map?game=silksong&kind=key', link: 'On the map' },
    { name: 'Rosary String', kind: 'Money', keep: 'keep', use: 'Holds 60 rosaries. You keep it when you die, so buy strings before a hard area.', from: 'Shops and machines, for 80 rosaries', also: 'rosaries beads' },
    { name: 'Twisted Bud', kind: 'Quests', keep: 'keep', use: 'For Greyroot in Shellwood. It curses you: no healing, no tools, no new crest until Yarnaby cures you.', from: 'Bilewater', href: '/hollow-knight/tools/endings?game=silksong', link: 'The ending it leads to' },
    { name: 'Lost flea', kind: 'Quests', keep: 'keep', use: 'Bring them home to the Flea Caravan. You get a spool fragment, a Tool Pouch and, for all of them, the Egg of Flealia. Silk and Soul needs 25.', from: '30 in all', href: '/hollow-knight/map?game=silksong&kind=flea', link: 'All 30' },
    { name: 'Lava Lure', kind: 'Fishing', keep: 'keep', use: 'Fish in lava. Eight reelbugs live only there.', from: 'Saltservant Scratch, for 22 kinds', href: '/hollow-knight/tools/reelbugs', link: 'All 60 reelbugs' },
    { name: 'Lifeblood Lure', kind: 'Fishing', keep: 'keep', use: 'For the last five kinds, and for the secret boss at the bottom of the Drowned Depths.', from: 'Upstairs in Saltbreak Manor. The Bedchamber Key comes with 36 kinds' },
    { name: 'Groll Plume', kind: 'Fishing', keep: 'use', use: 'Give it to Gurly at the Salty Shell for a Pale Rosary Necklace.', from: 'Abersham the Insatiable' },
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
