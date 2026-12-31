// Fix my game: each problem with its steps in the order to try them. From Nixxes' own help pages, who made the PC version.
import type { Fix } from '~/sections/ac/Fixer';
import { pic, type PicKey } from '../core';

const VERIFY = 'In Steam: right-click the game, Properties, Installed Files, Verify integrity of game files. On Epic: the three dots next to the game, Manage, Verify.';
export const FIXES: readonly Fix[] = [
  { id: 'crash', name: 'It crashes while I play', when: 'The game closes by itself or shows an error about the graphics card or video memory.', steps: [
    { do: 'Turn off frame generation', how: 'In the graphics settings, turn off DLSS or FSR frame generation. It is behind many of the crashes players reported.' },
    { do: 'Close programs that draw over the game', how: 'Close MSI Afterburner, RivaTuner, OBS, Overwolf, ReShade, NVIDIA filters and sound tools like SteelSeries Sonar. Nixxes names them as a cause of crashes and stutter.' },
    { do: 'Install your graphics driver fresh', how: 'Download the newest driver from NVIDIA, AMD or Intel and pick the clean installation while you install it.' },
    { do: 'Go down one preset', how: 'Pick a lower preset and a lower resolution. Too little video memory closes the game, and then the error says so.' },
    { do: 'Let Windows manage its memory', how: 'Press the Windows key and paste this. Then Advanced, Performance Settings, Advanced, Change, and tick “Automatically manage paging file size”. Restart your PC.', paste: 'sysdm.cpl' },
    { do: 'Check the game files', how: VERIFY },
    { do: 'Intel Core 13th or 14th generation?', how: 'Processors like the i9-13900K can crash games because of a fault of their own. Get the newest BIOS from the maker of your motherboard.' },
  ] },
  { id: 'start', name: 'It won’t start, or the screen stays black', when: 'You press Play and nothing comes, or only a black screen.', steps: [
    { do: 'Update the game', how: 'Older versions stayed black with HDR on, and crashed on Epic with some Bluetooth headsets. Both are fixed. The newest version is Patch 9, from December 2026.' },
    { do: 'Bring the launcher back', how: 'In Steam: right-click the game, Properties, and paste this under Launch Options. Now pick a lower preset or a window before the game starts. On Epic it goes under Settings, Additional Command Line Arguments.', paste: '-launcher' },
    { do: 'Does it say “F16C instructions”?', how: 'Then your processor is too old for the game. It needs AVX and F16C, which nearly every processor since 2012 has.' },
    { do: 'Close programs that draw over the game', how: 'Close overlays, recorders and filters like RivaTuner, OBS and ReShade, then start it again.' },
    { do: 'Check the game files', how: VERIFY },
  ] },
  { id: 'psn', name: '“Failed to initialize PlayStation PC SDK”', when: 'The game shows this message at the start or when you open Legends.', steps: [
    { do: 'Look at your antivirus', how: 'It may block a small program from Sony that Legends needs. Allow it, then start the game again.' },
    { do: 'Take that program off', how: 'In Windows, open “Add or remove programs”, search for this name and uninstall it.', paste: 'PlayStation PC SDK Runtime' },
    { do: 'Put it back', how: 'In Steam: right-click the game, Properties, Installed Files, Browse. In that folder, run this file.', paste: 'PsPcSdkRuntimeInstaller.msi' },
    { do: 'Only want the story?', how: 'Then you can ignore it. The story and the achievements work without a PlayStation account.' },
  ] },
  { id: 'slow', name: 'It runs badly or stutters', when: 'Few frames, or short stops while you ride.', steps: [
    { do: 'Turn on DLSS or FSR', how: 'Set it to Quality first, then Balanced. It gives you more frames than any other setting. Leave XeSS off: in PC Gamer’s test it hardly helped.' },
    { do: 'Lower Level of Detail to Medium', how: 'In OC3D’s test this one setting gave 10% more frames, the most of all.' },
    { do: 'Lower the reflections', how: 'Set Screen Space Reflections to Low. That gave 8% more.' },
    { do: 'Close recorders and overlays', how: 'RivaTuner, OBS, ReShade and NVIDIA filters can make the game stutter.' },
    { do: 'Is it on a slow drive?', how: 'Move the game to an SSD. Sony asks for one from Medium settings up.' },
    { do: 'Copy a whole set of settings', how: 'Our Best Settings page has a list for a slow, a middle and a strong PC.' },
  ] },
  { id: 'update', name: 'It broke after an update', when: 'It ran yesterday, and since the update it doesn’t.', steps: [
    { do: 'Take your mods out', how: 'A mod made for the old version can crash the new one. Remove all of them, not only the last.' },
    { do: 'Check the game files', how: VERIFY },
    { do: 'Go back one version', how: 'In Steam: right-click the game, Properties, Betas, and pick this one from the list. Epic has no such list.', paste: 'previous_version' },
  ] },
  { id: 'legends', name: 'Legends won’t open', when: 'The menu asks you to sign in, or the mode is missing.', steps: [
    { do: 'Sign in to PlayStation', how: 'On PC, Legends is the one part of the game that needs a PlayStation account. You can make one from the same window.' },
    { do: 'Add the free download', how: 'Since Patch 8 Legends is an add-on of its own on PC. It costs nothing: add it from the game’s store page.' },
    { do: 'On a Steam Deck?', how: 'Legends doesn’t work there. Sony says so itself.' },
    { do: 'On a PlayStation?', how: 'You need PlayStation Plus to play it with others.' },
  ] },
  { id: 'stuck', name: 'Jin is stuck', when: 'You can’t get out of a crawl space or a gap.', steps: [
    { do: 'Crawl backward', how: 'Go back the way you came in. Nixxes says that mostly works.' },
    { do: 'Close the game and start it again', how: 'You come back a little earlier, outside of the gap.' },
    { do: 'Load an older save', how: 'From the pause menu, load the save before it. The game keeps several by itself.' },
  ] },
];
const ART: Record<string, PicKey> = { crash: 'roof', start: 'rope', psn: 'temple', slow: 'ride', update: 'katana', legends: 'legends', stuck: 'traveler' };
export const picOf = (id: string) => pic(ART[id]);
