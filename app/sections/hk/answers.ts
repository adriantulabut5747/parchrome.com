// Fix my game and Can I...? for both games. The steps marked as Team Cherry's own come from its help page (Dec 2026);
// the others are what players report, and say so.
import type { Fix, FixStep } from '~/sections/ac/Fixer';
import type { Source } from '~/sections/aaa';
import type { Topic } from '~/sections/ac/Can';
import type { Which } from './data';

const VERIFY: FixStep = { do: 'Check the game files', how: 'Steam: right-click the game, Properties, Installed Files, Verify. GOG: the settings button beside Play, Manage installation, Verify.' };
const DRIVER: FixStep = { do: 'Update your graphics driver', how: 'Get the newest one from NVIDIA, AMD or Intel, then restart your PC.' };
const MODS: FixStep = { do: 'Take your mods out', how: 'After an update of the game they break first. Silksong: move the BepInEx folder out of the game’s folder. Hollow Knight: turn them off in Lumafly.' };
const OVER: FixStep = { do: 'Close what draws over the game', how: 'Overlays and recorders, like the ones of Steam, Discord and your graphics card.' };
export const FIXES: readonly Fix[] = [
  { id: 'pad', name: 'The controller does nothing', when: 'Or it presses things twice.', steps: [
    { do: 'Change Steam Input for this game', how: 'In Steam, right-click the game, Properties, Controller. Turn Steam Input off. If it was off, turn it on. Then start the game again.' },
    { do: 'Unplug everything else', how: 'A second controller, a wheel or a flight stick can take its place.' },
    { do: 'Close DS4Windows and reWASD', how: 'Two programs that read the same controller get in each other’s way.' },
    { do: 'Go back to the old input system', how: 'Team Cherry changed how Silksong reads controllers. On PC its options have an Advanced Settings menu, and there you can switch back.' }, VERIFY] },
  { id: 'start', name: 'It doesn’t start', when: 'Or it crashes on the first screen. The “Unity” version in that window only names the engine, not the cause.', steps: [MODS, VERIFY, DRIVER, OVER,
    { do: 'Move your save away once', how: 'Copy the save folder to your desktop, then empty it. If the game starts now, a broken save was the cause. Put the files back one by one.' }] },
  { id: 'black', name: 'A scene stays black', when: 'You hear it, but the film doesn’t show.', steps: [
    { do: 'Add the Media Feature Pack', how: 'Team Cherry’s own fix. In Windows, open Settings, System, Optional features, View features. Add the Media Feature Pack and restart.' },
    { do: 'NVIDIA: change Vertical sync', how: 'Team Cherry’s own fix too. In the NVIDIA Control Panel, “Fast” can break the films. Set it to On, Off or Adaptive.' }, VERIFY,
    { do: 'Hollow Knight, at an ending', how: 'Players saw this after the update of February 2026. Copy your save first. Then open Properties, Betas in Steam and pick the older version for that one scene.' }] },
  { id: 'stutter', name: 'It stutters', when: 'Both games are light, so it is seldom your PC.', steps: [
    { do: 'Play in full screen', how: 'Not in a window. Then close your browser and every overlay.' },
    { do: 'Turn VSync the other way', how: 'In the game’s video options. If it was on, turn it off.' },
    { do: 'Cap the frame rate', how: 'At the number your screen can show, or just under it. In the game or in your graphics driver.' },
    { do: 'Unplug the controller once', how: 'If the stutter is gone without it, turn Steam Input off for this game.' }, DRIVER] },
  { id: 'save', name: 'My save is gone or broken', when: 'Close the game first, and don’t start a new one in that slot.', steps: [
    { do: 'Silksong: bring back an auto save', how: 'On the screen where you pick a save, press the button for auto saves. You see a list. The one you pick takes the place of your save.' },
    { do: 'Copy your save folder', how: 'Do this before you change anything in it. Silksong puts the saves in a folder with your Steam number.', paste: '%USERPROFILE%\\AppData\\LocalLow\\Team Cherry' },
    { do: 'Look for an older copy', how: 'Beside user1.dat, the first slot, lie files with .bak or a version number in the name. Move the broken file away and name the newest of these user1.dat.' },
    { do: 'Turn off the cloud', how: 'If the old save comes back, the cloud put it there. Turn off cloud saves for this game and do the last step again.' }] },
  { id: 'write', name: '“Save could not be written”', when: 'Something stops the game from saving.', steps: [
    { do: 'Let the game past your virus scanner', how: 'Team Cherry’s own fix. In Windows Security or your own scanner, allow this folder.', paste: '%USERPROFILE%\\AppData\\LocalLow\\Team Cherry' },
    { do: 'Free up some space', how: 'A full drive gives you the same message.' },
    { do: 'Does it say “Version Incompatible”?', how: 'That save was opened in a newer version of the game. Update the game and it opens again. An older version can’t read it.' }] },
  { id: 'mods', name: 'Mods don’t load', when: 'The game starts as if they weren’t there.', steps: [
    { do: 'Check the version of the game', how: 'The tools for Hollow Knight mods are made for version 1.5.78. A newer one needs that older version: Properties, Betas in Steam.' },
    { do: 'Hollow Knight: install with Lumafly', how: 'It puts the parts every mod needs in the right place.' },
    { do: 'Silksong: start once after BepInEx', how: 'Its folders only appear after the first start. Then put your mods in BepInEx\\plugins.' },
    { do: 'Try one mod alone', how: 'If it loads, add the others one at a time. The last one you added is the problem.' }] },
  { id: 'console', name: 'Trouble on a console', when: 'It freezes, crashes or won’t open.', steps: [
    { do: 'Restart the console', how: 'Turn it off fully, not to rest mode.' }, { do: 'Update the game', how: 'And the console itself.' }, { do: 'Free up some space', how: 'The game needs room to save and to update.' },
    { do: 'Install it again', how: 'Your save stays on most consoles, but copy it to the cloud first.' }] },
];
const PICS: Record<string, string> = {
  pad: 'hk-colosseum-of-fools', start: 'ss-in-start', black: 'hk-just-before-the-last-fight', stutter: 'ss-speedrunner', save: 'hk-in-all', write: 'hk-steel-soul-played-by-hand', mods: 'hk-in-start', console: 'ss-fights-you-can-miss',
  hollow: 'hk-112', knight: 'hk-new-game-with-charms-and-spells', miss: 'hk-one-save-for-each-achievement', end: 'hk-in-ach', silk: 'ss-choose-what-you-start-with', hornet: 'ss-in-ach', sea: 'ss-bosses-of-sea-of-sorrow', tale: 'ss-in-all',
};
export const pic = (id: string) => `/aaa/saves/${PICS[id]}.webp`;
export const HELP = 'https://hollowknightsilksong.com/help';
export const FIX_SOURCES: Source[] = [
  ['Team Cherry: help for Silksong', HELP], ['Steam: solutions to the most common problems', 'https://steamcommunity.com/sharedfiles/filedetails/?id=2609671089'], ['PC Guide: Silksong controller', 'https://www.pcguide.com/software/how-to/fix-hollow-knight-silksong-controller-not-working/'], ['Gamepressure: Silksong controller', 'https://www.gamepressure.com/newsroom/how-to-fix-now-working-controller-in-silksong-xbbox-dualsense-and/z7855e'],
  ['Steam: black screen at the endings', 'https://steamcommunity.com/app/367520/discussions/0/789954579030730820/'], ['Hollow Knight Modding API', 'https://github.com/hk-modding/api'],
];

const T = '/hollow-knight/tools/';
/** What players ask, each with a yes or a no. `tells` = the answer gives the story away. */
export const TOPICS: Record<Which, readonly Topic[]> = {
  hk: [
    { id: 'hollow', name: 'Before you start', asks: [
      { q: 'Can I play with a friend?', a: 'No', why: 'It is made for one player. On PC a free mod puts you in the same world.', more: ['The pack for friends', T + 'mods?game=hollow-knight'] },
      { q: 'Can I change the difficulty?', a: 'No', why: 'There is only one. A mod makes it easier. Steel Soul makes it harder, with one life.', more: ['Steel Soul', T + 'steel-soul?game=hollow-knight'] },
      { q: 'Can I get the Switch 2, PS5 or Series X version for free?', a: 'Yes', why: 'If you own it on the older console of the same family.' },
      { q: 'Can I move my save from a console to PC?', a: 'No', why: 'The makers offer no way to do it, and none back.' }] },
    { id: 'knight', name: 'Your knight', asks: [
      { q: 'Can I get my geo back after I die?', a: 'Yes', why: 'Hit your shade where you died. Die again before that and the geo is gone.' },
      { q: 'Can I change charms anywhere?', a: 'No', why: 'Only while you sit on a bench.' },
      { q: 'Can I wear more charms than I have room for?', a: 'Yes', why: 'One. While you wear it, every hit takes two masks.' },
      { q: 'Can I run out of Simple Keys?', a: 'No', why: 'There are four keys for four locks. Use each one where you like.' }] },
    { id: 'miss', name: 'What you can miss', asks: [
      { q: 'Can I get every charm in one save?', a: 'No', why: 'Grimmchild and Carefree Melody share one place. You get the one you choose, and it still counts as all 40.' },
      { q: 'Can I lose a charm for good?', a: 'No', why: 'Fragile charms break when you die, but Leg Eater mends them.' },
      { q: 'Can I still make charms unbreakable without the Grimm Troupe?', a: 'No', why: 'Divine does it, and she leaves with them. Go to her before you send them away.' },
      { q: 'Can I leave Zote where he is?', a: 'Yes', why: 'But then he dies, and you miss his fight. Save him from the Vengefly King in Greenpath.' }] },
    { id: 'end', name: 'The story', asks: [
      { q: 'Can I play on after the ending?', a: 'Yes', why: 'Load your save. You stand before the last fight again.' },
      { q: 'Can I save Myla?', a: 'No', why: 'She changes after you take the Crystal Heart. You can only put it off.', tells: true },
      { q: 'Can I see every ending in one save?', a: 'Yes', why: 'See the first one before you have Void Heart. It is gone after that.', tells: true, more: ['All endings', T + 'endings?game=hollow-knight'] },
      { q: 'Can I get 112% without the pantheons?', a: 'No', why: 'The first four give 1% each. The fifth gives nothing.', more: ['What counts', T + 'save-check?game=hollow-knight#percent'] }] },
  ],
  ss: [
    { id: 'silk', name: 'Before you start', asks: [
      { q: 'Can I play this one first?', a: 'Yes', why: 'It has its own hero and its own kingdom. A few old faces mean more if you know the first game.' },
      { q: 'Can I play with a friend?', a: 'No', why: 'It is made for one player. On PC a free mod shows you your friends.', more: ['See the mod', T + 'mods?game=silksong'] },
      { q: 'Can I change the difficulty?', a: 'No', why: 'There is only one, and Steel Soul with one life. A code opens it without finishing the game.', more: ['The code', T + 'steel-soul?game=silksong'] },
      { q: 'Can I move my save from a console to PC?', a: 'No', why: 'The makers offer no way to do it, and none back.' }] },
    { id: 'hornet', name: 'Your Hornet', asks: [
      { q: 'Can I get my rosaries back after I die?', a: 'Yes', why: 'Break your cocoon where you died. Die again before that and they are gone.' },
      { q: 'Can I keep them safe?', a: 'Yes', why: 'Buy rosary strings. You keep those when you die.' },
      { q: 'Can I change my crest anywhere?', a: 'No', why: 'Only at a bench, like your tools.' },
      { q: 'Can I jump twice?', a: 'Yes', why: 'With the Faydown Cloak, on top of Mount Fay.', more: ['How to get it', T + 'abilities?game=silksong#ss-fay'] }] },
    { id: 'sea', name: 'Sea of Sorrow', asks: [
      { q: 'Can I play it for free?', a: 'Yes', why: 'It came as a free update in December 2026.' },
      { q: 'Can I use my old save?', a: 'Yes', why: 'You need no new one. The way there opens in the middle of Act 2.' },
      { q: 'Can I start it after the story?', a: 'Yes', why: 'In Act 3 a wish on the board in Bellhart takes you there.', tells: true, more: ['The wish', T + 'wishes#ss-wish-forgotten'] },
      { q: 'Can I get 107% without it?', a: 'No', why: 'It gives the last 7%. The achievement only asks for 100%.', more: ['What counts', T + 'save-check?game=silksong#percent'] }] },
    { id: 'tale', name: 'The story', asks: [
      { q: 'Can I play on after the credits?', a: 'Yes', why: 'Pick your save again. If you finished Silk and Soul first, Act 3 begins.', more: ['How to get there', T + 'wishes#act-3'] },
      { q: 'Can I get past the Last Judge without a fight?', a: 'Yes', why: 'Take the way through Sinner’s Road and the Mist instead. Phantom waits at its end.', tells: true },
      { q: 'Can I see every ending in one save?', a: 'Yes', why: 'But the cursed one only before Act 3. Copy your save first.', tells: true, more: ['All endings', T + 'endings?game=silksong'] },
      { q: 'Can I miss something for good?', a: 'Yes', why: 'Very little. Look at the list before you start Act 3.', more: ['The list', T + 'endings?game=silksong#lose'] }] },
  ],
};
export const CAN_SOURCES: Source[] = [
  ['Steam: Hollow Knight', 'https://store.steampowered.com/app/367520/Hollow_Knight/'], ['Steam: Hollow Knight: Silksong', 'https://store.steampowered.com/app/1030300/Hollow_Knight_Silksong/'], ['Team Cherry: help for Silksong', HELP], ['PC Gamer: every Silksong ending', 'https://www.pcgamer.com/games/action/silksong-endings'], ['Nintendo Life: how to unlock Act 3', 'https://www.nintendolife.com/guides/hollow-knight-silksong-how-to-unlock-act-3-silk-and-soul-quest'],
  ['Nerd’s Chalk: what to do before Act 3', 'https://nerdschalk.com/silksong-what-to-do-before-act-3/'], ['Rogue Ranker: the Grimm Troupe', 'https://rogueranker.com/hollow-knight-grimm-troupe-endings/'], ['Rogue Ranker: Myla', 'https://rogueranker.com/myla-hollow-knight/'], ['PCGamesN: difficulty in Silksong', 'https://www.pcgamesn.com/hollow-knight-silksong/change-difficulty'],
];
