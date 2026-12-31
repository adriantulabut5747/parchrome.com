// What goes wrong and what to do, step by step. PC and console steps are Ubisoft's own (its help pages and its answers on Steam).
// Steps that only players or modders report say so.
import type { Fix, FixStep } from '../Fixer';
const OVERLAY: FixStep = { do: 'Turn off the Ubisoft Connect overlay', how: 'In Ubisoft Connect open your profile, Settings, Interface, and untick “Enable in-game overlay for supported games”. Then close the game and start it again.' };
const VERIFY: FixStep = { do: 'Check the game files', how: 'Ubisoft Connect: Library, the game, the cog next to Play, Verify files. Steam: right-click the game, Properties, Installed Files. Epic: the three dots, Manage.' };
const DRIVER: FixStep = { do: 'Update your graphics driver', how: 'Get the newest one from the website of NVIDIA, AMD or Intel.' };
const ADMIN: FixStep = { do: 'Run it as administrator', how: 'Right-click Ubisoft Connect and pick Run as administrator. On Steam, do the same with Steam. Then start the game from there.' };
const OTHERS: FixStep = { do: 'Close what runs over the game', how: 'Programs that record the screen or draw on it, like Discord’s overlay or MSI Afterburner. They get in the way even when you don’t use them.' };
const MODS: FixStep = { do: 'Take your mods out', how: 'Untick them all in Forger, and take out files you copied in by hand, like dxgi.dll. Then check the game files.' };

export const FIXES: readonly Fix[] = [
  { id: 'start', name: 'It won’t open', when: 'You press Play and nothing happens.', steps: [
    { do: 'Check what your PC needs', how: 'At least a GTX 660 or R9 285, 8 GB of memory, and an i5-2400 or FX-6300. Older processors miss something the game needs (AVX), so it can’t start on them.' },
    ADMIN, VERIFY, DRIVER, OTHERS, MODS] },
  { id: 'logo', name: 'Stuck on the logo', when: 'It opens, but never gets to the menu.', steps: [
    OVERLAY, OTHERS, VERIFY, MODS, DRIVER] },
  { id: 'loading', name: 'Loading never ends', when: 'You pick a save and Greece doesn’t come.', steps: [
    { do: 'Close the game and load again', how: 'Close it fully, not only to the menu.' },
    { do: 'Load an older save', how: 'If an older one opens, the newest is broken.' },
    { do: 'Update Windows', how: 'Settings, Windows Update. Install everything, then restart.' }, VERIFY, DRIVER] },
  { id: 'crash', name: 'It crashes while I play', when: 'In a fight, at sea, or for no reason at all.', steps: [
    VERIFY, DRIVER, MODS, ADMIN, OTHERS, OVERLAY] },
  { id: 'slow', name: 'It runs slowly', when: 'It works, but it isn’t smooth.', steps: [
    { do: 'Measure it first', how: 'The game has a benchmark in its menu. Run it and remember the number, so you can see if a step helped.' },
    { do: 'Lower Volumetric Clouds', how: 'Options, Graphics. Take Medium. This one setting costs more than all the others: 20 to 25% of your frames in PC Gamer’s test.' },
    { do: 'Does it stutter? Set a limit', how: 'Turn on FPS Limit and pick a number you always reach, like 45. An even picture feels better than a fast one that jumps.' },
    { do: 'Lower the textures', how: 'Only if your graphics card has 4 GB or less.' },
    { do: 'Turn on Adaptive Quality', how: 'The game then makes the picture a bit softer by itself to hold 30, 45 or 60 frames.' }, OTHERS] },
  { id: 'quest', name: 'A quest is broken', when: 'Nobody talks, or the mark is under the ground.', steps: [
    { do: 'Travel far away and come back', how: 'Use a fast travel point in another region. People and marks are placed again.' },
    { do: 'Save by hand, then close the game', how: 'Close it fully and load that save.' },
    VERIFY,
    { do: 'Load a save from before the quest', how: 'This always works if you have one. Save by hand each time you start a long quest.' },
    { do: 'Go on without it', how: 'Most side quests don’t block the story. Do something else first and look again later.' }] },
  { id: 'save', name: 'My save is gone', when: 'Or it isn’t there on your new PC or console.', steps: [
    { do: 'Look through all your saves', how: 'Open Load Game. Your own saves stand apart from the automatic ones.' },
    { do: 'Look in the folder on your PC', how: 'Open this, then the folder with the long name. The game is number 5059, and 5092 on Steam. Copy it somewhere safe before you change anything.', paste: 'C:\\Program Files (x86)\\Ubisoft\\Ubisoft Game Launcher\\savegames' },
    { do: 'Did you change from Steam to Ubisoft, or back?', how: 'They use two different numbers, so each one looks in its own folder.' },
    { do: 'From PC to console, or back?', how: 'That doesn’t work in Odyssey. Ubisoft brought it in with later games.' }] },
  { id: 'console', name: 'Trouble on a console', when: 'It crashes or stutters on PlayStation or Xbox.', steps: [
    { do: 'Update the console and the game', how: 'The newest version of the game is 1.6.0. It also made it smoother on PS5 and Xbox Series X|S.' },
    { do: 'Turn it off all the way', how: 'Not rest mode. Shut it down, wait a moment, then start it again.' },
    { do: 'Start the game without internet', how: 'Turn off Wi-Fi or pull the cable, open the game, then go online again.' },
    { do: 'Wait until all of it is installed', how: 'Look for a download that isn’t finished. Each chapter of the expansions is a download of its own.' },
    { do: 'Install it again', how: 'Check first that your saves are in the cloud of your PlayStation or Xbox account.' }] },
];
export const pic = (id: string) => `/aaa/assassins-creed/odyssey/fix/${id}.webp`;
