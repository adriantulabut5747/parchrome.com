// What goes wrong in Mirage and what to do, step by step. The PC and console steps are Ubisoft's own, from its help pages and its staff on the Steam forum.
// Steps that only players report say so.
import type { Fix, FixStep } from '../Fixer';
const OTHERS: FixStep = { do: 'Close what runs over the game', how: 'Discord’s overlay, MSI Afterburner, RivaTuner, Overwolf and the NVIDIA overlay. They get in the way even when you don’t use them.' };
const VERIFY: FixStep = { do: 'Check the game files', how: 'Ubisoft Connect: Library, the game, the cog next to Play, Verify files. Steam: right-click the game, Properties, Installed Files. Epic: the three dots, Manage.' };
const DRIVER: FixStep = { do: 'Update your graphics driver', how: 'Get the newest one from the website of NVIDIA, AMD or Intel.' };
const ADMIN: FixStep = { do: 'Run it as administrator', how: 'Right-click Ubisoft Connect and pick Run as administrator. Then start the game from there.' };
const WINDOWS: FixStep = { do: 'Update Windows', how: 'Settings, Windows Update. Install everything, then restart.' };
const HDR: FixStep = { do: 'On Windows 11, turn off Auto HDR and Game Mode', how: 'Windows, Alt and B together switch HDR. Game Mode is in Settings, Gaming. Ubisoft gives this tip for version 24H2.' };
const TUNED: FixStep = { do: 'Undo overclocking', how: 'Put the graphics card, processor and memory back to normal. In the NVIDIA app, set this game back to its default settings too.' };

export const FIXES: readonly Fix[] = [
  { id: 'start', name: 'It won’t open', when: 'You press Play and nothing happens.', steps: [
    { do: 'Check what your PC needs', how: 'At least a GTX 1060 with 6 GB, an RX 570 or an Arc A380, 8 GB of memory and an SSD. A normal hard disk is too slow for this game.' },
    WINDOWS, ADMIN, VERIFY, DRIVER, OTHERS,
    { do: 'Let your antivirus allow it', how: 'Add Ubisoft Connect and the game’s folder to the list it leaves alone.' },
    { do: 'Install Visual C++ again', how: 'Get the 2015 to 2022 package from Microsoft, both x86 and x64. Then restart.' }] },
  { id: 'logo', name: 'Black screen', when: 'Or it stays on the logo and never gets to the menu.', steps: [
    OTHERS,
    { do: 'Use one screen', how: 'Unplug the others and set the size of text and apps in Windows to 100%. Ubisoft’s own staff give this tip.' },
    HDR, DRIVER, VERIFY,
    { do: 'Move it to drive C', how: 'As a test, install Ubisoft Connect and the game on the drive where Windows is.' }] },
  { id: 'loading', name: 'Loading never ends', when: 'You pick a save and the city doesn’t come.', steps: [
    { do: 'Close the game and load again', how: 'Close it fully, not only to the menu.' },
    { do: 'Load an older save', how: 'The game keeps five automatic saves and twenty of your own. If an older one opens, the newest is broken.' },
    { do: 'Look at the drive', how: 'The game needs an SSD. If it is on a hard disk, move it.' }, WINDOWS, VERIFY] },
  { id: 'crash', name: 'It crashes while I play', when: 'In a fight, on a roof, or for no reason at all.', steps: [
    { do: 'Update the game', how: 'The newest is 1.1.1. It repaired crashes, mostly in missions you play again.' },
    VERIFY, DRIVER, OTHERS, HDR, TUNED,
    { do: 'Take your mods out', how: 'Mods made for an older version can crash the game. Remove them, check the files, and try again.' }] },
  { id: 'slow', name: 'It runs slowly', when: 'It works, but it isn’t smooth.', steps: [
    { do: 'Measure it first', how: 'Run the Benchmark in the main menu and remember the number. While you play, F1 shows your frames.' },
    { do: 'Turn on upscaling', how: 'Options, Graphics, Upsample Type. Take DLSS with an NVIDIA RTX card, FSR with AMD, XeSS with Intel, and set it to Quality.' },
    { do: 'Lower four settings', how: 'World Details, Shadows, Water and Depth of Field cost the most. Go one step down, then run the Benchmark again.' },
    { do: 'Close other programs', how: 'This game works the processor hard, so a browser with many tabs costs frames.' }, TUNED] },
  { id: 'quest', name: 'A quest is broken', when: 'Nobody talks, or the mark is gone.', steps: [
    { do: 'Update the game', how: 'Broken quests were repaired in many updates. The newest is 1.1.1.' },
    { do: 'Save by hand and load that save', how: 'Close the game fully in between.' },
    { do: 'Do something else first', how: 'Go to another part of the city, finish a contract, then come back.' },
    { do: 'Bump into the person', how: 'Players say one punch wakes up someone who stands still and doesn’t talk. Do it away from guards.' },
    { do: 'Load a save from before the quest', how: 'This works if you have one. Save by hand before every main mission.' }] },
  { id: 'cup', name: 'An achievement doesn’t come', when: 'You did it, and nothing pops up.', steps: [
    { do: 'Update the game', how: 'Update 1.1.1 repaired six: Playback, Taste Your Own Medicine, Self-Improvement, Unstoppable, Cutting Edge and Thick Skin.' },
    { do: 'Go online and start the game again', how: 'Ubisoft Connect and your store must both be online. Then load your save.' },
    { do: 'Do the last bit once more', how: 'For a kill or a trick, do it again in the open city. For something you collect, the 100% checklist shows what is left.' }] },
  { id: 'save', name: 'My save is gone', when: 'Or it isn’t there on your new PC or console.', steps: [
    { do: 'Use the same Ubisoft account', how: 'Your saves are in Ubisoft’s cloud. Link your PlayStation, Xbox or Steam account to the one you played with, and be online.' },
    { do: 'Check the cloud switch', how: 'In Ubisoft Connect: your profile, Settings, General, the switch for cloud saves. It must be on, on both computers.' },
    { do: 'Look through all your saves', how: 'Open the list of saves. There are twenty places for your own and five for the automatic ones.' },
    { do: 'Playing Full Synchronization?', how: 'That mode has no saves by hand and none in the cloud. If you die, it is over.' },
    { do: 'Look in the folder on your PC', how: 'Open this, then the folder with the long name, then 6100. On Steam it is 6101. Copy it somewhere safe before you change anything.', paste: 'C:\\Program Files (x86)\\Ubisoft\\Ubisoft Game Launcher\\savegames' }] },
  { id: 'console', name: 'Trouble on a console', when: 'It crashes or stutters on PlayStation or Xbox.', steps: [
    { do: 'Update the console and the game', how: 'Install every update that is waiting. The newest one of the game is 1.1.1.' },
    { do: 'Turn it off all the way', how: 'Not rest mode. Shut it down, wait a moment, then start it again.' },
    { do: 'Pick Performance', how: 'It is in the options of the game, on PS5 and Xbox Series X|S. It runs at 60 frames.' },
    { do: 'Wait until all of it is installed', how: 'Look for a download that isn’t finished, Valley of Memory too.' },
    { do: 'Install it again', how: 'On PlayStation 5, put it on the console’s own drive. Be online once first, so that your saves are in the cloud.' }] },
];
export const pic = (id: string) => `/aaa/assassins-creed/mirage/fix/${id}.webp`;
