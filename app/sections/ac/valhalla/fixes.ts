// What goes wrong and what to do, step by step. PC and console steps are Ubisoft's own, in Ubisoft's order (its help pages, late 2026).
// Steps that only players report say so.
import type { Fix, FixStep } from '../Fixer';
const OVERLAY: FixStep = { do: 'Turn off the Ubisoft Connect overlay', how: 'In Ubisoft Connect open your profile, Settings, Interface, and untick “Enable in-game overlay for supported games”. Then close the game and start it again.' };
const VERIFY: FixStep = { do: 'Check the game files', how: 'Ubisoft Connect: Library, the game, the cog next to Play, Verify files. Steam: right-click the game, Properties, Installed Files. Epic: the three dots, Manage.' };
const DRIVER: FixStep = { do: 'Update your graphics driver', how: 'Get the newest one from the website of NVIDIA, AMD or Intel.' };
const ADMIN: FixStep = { do: 'Run it as administrator', how: 'Right-click Ubisoft Connect and pick Run as administrator. Then start the game from there.' };
const OTHERS: FixStep = { do: 'Close what runs over the game', how: 'Programs that record the screen or draw on it, like Discord’s overlay or MSI Afterburner. They get in the way even when you don’t use them.' };

export const FIXES: readonly Fix[] = [
  { id: 'start', name: 'It won’t open', when: 'You press Play and nothing happens.', steps: [
    { do: 'Check what your PC needs', how: 'At least a GTX 960 or R9 380 and 8 GB of memory. The processor must know AVX2, so very old ones can’t run the game at all.' },
    { do: 'Update Windows', how: 'Settings, Windows Update. Install everything, then restart.' }, ADMIN, VERIFY, DRIVER, OTHERS] },
  { id: 'logo', name: 'Stuck on the logo', when: 'It opens, but never gets to the menu.', steps: [
    OVERLAY, OTHERS, VERIFY, DRIVER,
    { do: 'Does it show 0x7000015f?', how: 'The game lost Ubisoft’s server. Close it and open it again. On a console, unlink your account from Ubisoft and link it again.' }] },
  { id: 'loading', name: 'Loading never ends', when: 'You pick a save and the world doesn’t come.', steps: [
    { do: 'Close the game and load again', how: 'Close it fully, not only to the menu.' },
    { do: 'Load an older save', how: 'Load Game shows up to five automatic saves and twenty of your own. If an older one opens, the newest is broken.' },
    { do: 'Update Windows', how: 'Windows 11 24H2 made this game freeze while loading. Microsoft has repaired most of it since.' }, VERIFY, DRIVER] },
  { id: 'crash', name: 'It crashes while I play', when: 'In a raid, or for no reason at all.', steps: [
    VERIFY, DRIVER, ADMIN, OTHERS, OVERLAY,
    { do: 'Delete the cache folder', how: 'Players say this helps. It is in Documents, Assassin’s Creed Valhalla. Delete only the folder called cache: the game makes a new one.' }] },
  { id: 'slow', name: 'It runs slowly', when: 'It works, but it isn’t smooth.', steps: [
    { do: 'Measure it first', how: 'Pick Benchmark in the main menu. Remember the number, so you can see if a step helped.' },
    { do: 'Lower the graphics by one step', how: 'Options, Graphics. Then run the Benchmark again.' },
    { do: 'Switch VSync', how: 'Turn it off if it is on, or on if it is off.' },
    { do: 'Try another display mode', how: 'Full screen, borderless and window don’t run the same on every PC.' }, OTHERS,
    { do: 'Lower the refresh rate of your screen', how: 'A 144 Hz screen asks for more than most PCs can give this game. Try 60 Hz in the Windows display settings.' }] },
  { id: 'quest', name: 'A quest is broken', when: 'Nobody talks, or the mark is gone.', steps: [
    { do: 'Update the game', how: 'Many broken quests were repaired over the years. The newest version is 1.8.0.' },
    { do: 'Save by hand, then close the game', how: 'Close it fully and load that save.' },
    { do: 'Travel to another map and back', how: 'Open the Atlas and go to Norway, then come back.' },
    { do: 'Switch to the other Eivor', how: 'You can switch in the Animus menu. Try the quest, then switch back.' },
    { do: 'Load a save from before the quest', how: 'This always works if you have one. Save by hand each time you start a new region.' }] },
  { id: 'save', name: 'My save is gone', when: 'Or it isn’t there on your new PC or console.', steps: [
    { do: 'Use the same Ubisoft account', how: 'Your saves are in Ubisoft’s cloud. Link your PlayStation, Xbox or Steam account to the one you played with, and be online.' },
    { do: 'Look through all your saves', how: 'Open Load Game. A small cloud on a save means that it is online. Starting a new game writes over the automatic ones, not over your own.' },
    { do: 'Look in the folder on your PC', how: 'Open this, then the folder that starts with “savegame”. Copy it somewhere safe before you change anything.', paste: 'C:\\Program Files (x86)\\Ubisoft\\Ubisoft Game Launcher' }] },
  { id: 'console', name: 'Trouble on a console', when: 'It crashes or stutters on PlayStation or Xbox.', steps: [
    { do: 'Update the console', how: 'Install every system update that is waiting.' },
    { do: 'Turn it off all the way', how: 'Not rest mode. Shut it down, wait a moment, then start it again.' },
    { do: 'Start the game without internet', how: 'Turn off Wi-Fi or pull the cable, open the game, then go online again.' },
    { do: 'Wait until all of it is installed', how: 'Look for a download that isn’t finished, expansions too.' },
    { do: 'Install it again', how: 'On PlayStation 5, put it on the console’s own drive, not on an external one. Check first that your saves show the small cloud.' }] },
];
export const pic = (id: string) => `/aaa/assassins-creed/valhalla/fix/${id}.webp`;
