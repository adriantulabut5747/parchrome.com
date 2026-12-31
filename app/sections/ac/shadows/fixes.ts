// What goes wrong in Shadows and what to do, step by step: what Ubisoft's staff answer on Steam, in their order, then Gamepressure's.
import type { Fix, FixStep } from '../Fixer';
const VERIFY: FixStep = { do: 'Check the game files', how: 'Ubisoft Connect: Library, the game, the cog next to Play, Verify files. Steam: right-click the game, Properties, Installed Files. If you play with mods, take them out first.' };
const DRIVER: FixStep = { do: 'Update your graphics driver', how: 'Get the newest one from the website of NVIDIA, AMD or Intel. If it began right after a driver update, go back to the one before.' };
const OTHERS: FixStep = { do: 'Close what runs over the game', how: 'Overlays like Discord’s, programs that record the screen, and MSI Afterburner. Also turn off the overlays of Steam and Ubisoft Connect.' };
const INI: FixStep = { do: 'Let the game make its settings again', how: 'Open this folder and delete ACShadows.ini and the folder called cache. The game makes new ones. You set your graphics again, and your saves are somewhere else.', paste: '%USERPROFILE%\\Documents\\Assassin\'s Creed Shadows' };
const VIRUS: FixStep = { do: 'Tell your antivirus it is fine', how: 'Add the folder of the game to the list of things it leaves alone. Then check the game files, in case it took one away.' };

export const FIXES: readonly Fix[] = [
  { id: 'start', name: 'It won’t open', when: 'You press Play and nothing happens.', steps: [
    { do: 'Check what your PC needs', how: 'At least an i7-8700K or Ryzen 5 3600, 16 GB of memory, and a GTX 1650 or RX 5500 XT. It must be on an SSD.' },
    { do: 'Update Ubisoft Connect and Steam', how: 'Close both fully and open them again. They update by themselves.' }, OTHERS,
    { do: 'Start it from Ubisoft Connect', how: 'Also when you bought it on Steam. Then you see if Steam is the problem.' }, INI, VIRUS,
    { do: 'Put everything on one drive', how: 'Ubisoft’s staff say it helps when the game, Steam and Ubisoft Connect are on the same SSD.' }] },
  { id: 'logo', name: 'Black screen or stuck on the logo', when: 'It opens, but never gets to the menu.', steps: [
    OTHERS, INI, DRIVER, VERIFY] },
  { id: 'loading', name: 'Loading never ends', when: 'You pick a save and the world doesn’t come.', steps: [
    { do: 'Close the game and load again', how: 'Close it fully, not only to the menu.' },
    { do: 'Load an older save', how: 'If an older one opens, the newest is broken.' },
    { do: 'Is it on an SSD?', how: 'This game doesn’t work well from a hard disk or a slow drive on USB.' }, VERIFY, DRIVER] },
  { id: 'crash', name: 'It crashes while I play', when: 'In a castle, in the hideout, or for no reason at all.', steps: [
    OTHERS, VERIFY, DRIVER, INI,
    { do: 'Turn off frame generation', how: 'It is in the graphics settings. Turn off G-Sync too, in the NVIDIA settings.' },
    { do: 'An Intel processor of the 13th or 14th generation?', how: 'Update the BIOS of your PC. These processors have a known fault, and the update is on the website of whoever made your mainboard.' },
    { do: 'Take back any overclock', how: 'Set the graphics card, the processor and the memory to normal and try again.' }] },
  { id: 'slow', name: 'It runs slowly', when: 'It works, but it isn’t smooth.', steps: [
    { do: 'Run the benchmark first', how: 'It is in the game. Remember the number, so you can see if a step helped.' },
    { do: 'Turn on DLSS, FSR or XeSS', how: 'Take Quality first, then Balanced. This helps the most.' },
    { do: 'Ray tracing only in the hideout', how: 'Set Raytraced GI to Diffuse Hideout Only.' },
    { do: 'Lower the lights and the shadows', how: 'Light Source Quality and Shadow Quality cost the most. Our page Best settings has the whole list.' }, OTHERS] },
  { id: 'quest', name: 'A quest is broken', when: 'Nobody talks, or the mark is gone.', steps: [
    { do: 'Update the game', how: 'Nearly every update repaired quests. The newest one is 1.1.13.' },
    { do: 'Look at the time and the season', how: 'Some people only come at night, or in one season. Our Season Planner says who.' },
    { do: 'Save by hand, then close the game', how: 'Close it fully and load that save.' },
    { do: 'Fast travel far away and come back', how: 'Go to a kakurega in another region, then ride back.' },
    { do: 'Load a save from before the quest', how: 'This always works if you have one. Save by hand before you start a long quest.' }] },
  { id: 'save', name: 'My save is gone', when: 'Or it isn’t there on your new PC or console.', steps: [
    { do: 'Use the same Ubisoft account', how: 'Your saves are in Ubisoft’s cloud, also when you play on Steam. Link your console or Steam account to the one you played with, and be online.' },
    { do: 'Load an older one', how: 'If a save won’t open, try the one before. The game keeps several of its own next to yours.' },
    { do: 'Look in the folder on your PC', how: 'Open this, then the folder with the long name. 1081 is Steam and 8006 is Ubisoft Connect. Copy it somewhere safe before you change anything.', paste: 'C:\\Program Files (x86)\\Ubisoft\\Ubisoft Game Launcher\\savegames' }] },
  { id: 'console', name: 'Trouble on a console', when: 'It crashes or stutters on PlayStation, Xbox or Switch 2.', steps: [
    { do: 'Update the game and the console', how: 'A crash on PS5 and a black screen on Switch 2 were both repaired by updates.' },
    { do: 'Turn it off all the way', how: 'Not rest mode. Shut it down, wait a moment, then start it again.' },
    { do: 'Pick Performance', how: 'In the options of the game. It asks for the least. An Xbox Series S has no choice here.' },
    { do: 'Install it again', how: 'Put it on the console’s own drive. Play online once before, so your saves are in the cloud.' }] },
];
export const pic = (id: string) => `/aaa/assassins-creed/shadows/fix/${id}.webp`;
