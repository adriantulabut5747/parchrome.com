// What goes wrong in each game and what to do, step by step (../tools/FixMyGame). Sources stand on the page.
import type { Fix, FixStep } from '../../ac/Fixer';
import type { Which } from '../core';
const VERIFY: FixStep = { do: 'Check the game files', how: 'In Steam: right-click the game, Properties, Installed Files, Verify integrity of game files.' };
const DRIVER: FixStep = { do: 'Update your graphics driver', how: 'Get the newest one from NVIDIA, AMD or Intel, then restart the PC.' };

export const FIXES: Record<Which, readonly Fix[]> = {
  v: [
    { id: 'v-crash', name: 'It crashes', when: 'It closes by itself, or freezes after a while.', steps: [
      DRIVER, { do: 'Close every overlay', how: 'Switch off the overlays of Steam and NVIDIA. With them the game can freeze after about 20 minutes.' }, { do: 'Undo overclocking', how: 'Put the processor and the graphics card back to their normal speed.' },
      { do: 'Install Visual C++ 2012 again', how: 'It lies in the game’s folder, under this path. Remove the old one in Windows first, then install both files.', paste: '_CommonRedist\\vcredist\\2012' }, { do: 'Start it as administrator', how: 'Right-click mgsvtpp.exe in the game’s folder and pick Run as administrator.' }, VERIFY,
      { do: 'On a laptop: pick the strong graphics card', how: 'In Windows: Settings, System, Display, Graphics. Add the game and pick High performance. Keep the charger in.' }, { do: 'On an AMD card', how: 'Switch off Motion Blur and Camera Shake in the options.' }] },
    { id: 'v-slow', name: 'Low frame rate', when: 'It runs, but not smoothly. One setting is almost always to blame.', steps: [
      { do: 'Effects from Extra High to High', how: 'Start here. PC Gamer and NVIDIA both found it to be the most expensive one.' }, { do: 'Ambient Occlusion from Extra High to High', how: 'You lose a little shadow in the corners.' }, { do: 'Switch off Volumetric Clouds', how: 'NVIDIA got about eight frames a second back. You only see it when you look up.' }, { do: 'Switch off Depth of Field', how: 'It gives back about five frames a second.' },
      { do: 'Leave Post Processing on High', how: 'Lower also removes the smoothing of edges, and the game looks jagged.' }, { do: 'Move it to an inside drive', how: 'From a USB drive, the world loads in with small stops.' }] },
    { id: 'v-picture', name: 'Black or shaky picture', when: 'White squares on black, or a camera that turns by itself.', steps: [
      { do: 'Raise the resolution', how: 'This takes away the black screen with white squares. Do it in the options, then restart the game.' }, { do: 'Unplug what you don’t use', how: 'A second controller, a wheel or a flight stick can turn the camera.' }, { do: 'Bars on an ultrawide screen', how: 'The free MGSVFix fills the screen. It is on our Mods page.' }] },
    { id: 'v-save', name: 'It can’t save', when: 'It says “Failed to create save data”.', steps: [
      { do: 'Make room', how: 'Free a few gigabytes on the drive with your Steam folder.' }, VERIFY, { do: 'Look for the folder 311340', how: 'It looks like another game, but your save is in it. Never delete it. Our Save Files page explains both folders.' }] },
    { id: 'v-mods', name: 'A mod broke it', when: 'It loads forever, or crashes since the last mod.', steps: [
      { do: 'Bring back the clean game', how: 'SnakeBite, Settings, Restore Backup Game Files. This takes every mod out.' }, VERIFY, { do: 'Make a new backup', how: 'Run SnakeBite’s setup wizard once more.' }, { do: 'Put the mods back one by one', how: 'Newest versions first. Leave out the old ones made for an earlier version of the game.' }] },
  ],
  delta: [
    { id: 'd-stutter', name: 'It stutters', when: 'Short stops, most of all in a new area.', steps: [
      { do: 'Let the first start finish', how: 'The game prepares its graphics for about three minutes. Don’t skip or close it. After a new driver it does this once more.' }, { do: 'Install it on an SSD', how: 'From a hard drive, each new area loads in with stops.' }, { do: 'Set a limit you can hold', how: 'The game knows 30 and 60. If your PC jumps between 45 and 60, a steady 30 feels better.' }, { do: 'Switch off Motion Blur', how: 'The picture gets clearer when you turn.' }] },
    { id: 'd-slow', name: 'Low frame rate', when: 'It runs, but not smoothly. This game is heavy on every PC.', steps: [
      { do: 'Switch on an upscaler', how: 'DLSS on NVIDIA, FSR on AMD, or TSR on any card. It gives back more than anything else: about a third more frames on Quality.' }, { do: 'Graphics Quality from Ultra to High', how: 'Tests got about 13 to 15% more frames from this alone, and you hardly see it.' }, { do: 'Shadows to Medium', how: 'About 11% more frames. Don’t take Low: it removes the shadows.' },
      { do: 'Global Illumination to Medium', how: 'About 9% more frames. It is the light in the jungle, and below Medium it looks flat.' }, { do: 'Close your browser', how: 'The game wants 8 to 11 GB of memory on the graphics card, and a browser takes some of it.' }] },
    { id: 'd-crash', name: 'It crashes', when: 'It closes by itself, or shows a fatal error.', steps: [
      { do: 'Update the game', how: 'Patch 1.1.3 repaired most crashes. The newest version we know of is 1.2.4, from January 2026.' }, { do: 'Close every overlay', how: 'Discord, MSI Afterburner and Steam.' }, DRIVER, { do: 'Unplug a controller or second screen', how: 'Several players could start the game after that.' }, { do: 'It says “Out of video memory”?', how: 'On a 13th or 14th gen Intel it is the processor, not the memory. Install the newest BIOS from the maker of your mainboard.' },
      { do: 'Tell your antivirus', how: 'Allow MGSDelta.exe and MGSDelta-Win64-Shipping.exe.' }, VERIFY, { do: 'It crashes after the first fight with Volgin?', how: 'If you added ray tracing lines to Engine.ini yourself, take them out.' }] },
    { id: 'd-picture', name: 'Bars and 60 frames', when: 'Black bars at the sides, or no more than 60 frames.', steps: [
      { do: 'Update the game', how: 'It fills 21:9 screens since patch 1.2.1, from October 30, 2025. Cutscenes and menus keep their bars.' }, { do: 'Take the bars out of cutscenes', how: 'The free MGSDeltaFix does it. It is on our Mods page.' }, { do: 'More than 60 frames', how: 'The game stops at 60. A mod can lift that, but its maker calls it a test, and some scenes can break.' }] },
    { id: 'd-console', name: 'Slow on a console', when: 'The frames drop on PS5 or Xbox.', steps: [
      { do: 'Update the game', how: 'Patch 1.2.1 made the PS5 Pro much steadier and gave it both modes.' }, { do: 'Pick Performance', how: 'It aims for 60 frames. The switch is in the Graphics settings. The Xbox Series S doesn’t have it and always runs at 30.' }, { do: 'Use VRR', how: 'If your TV has it, switch it on in the settings of your console. It hides most of the drops.' }, { do: 'Pick Quality if the swings bother you', how: 'It aims for 30, which it holds better, and it is sharper.' }] },
  ],
};
/** The picture behind a problem. */
export const FIX_PIC: Record<string, string> = { 'v-crash': 'mgv-st04', 'v-slow': 'mgv-st06', 'v-picture': 'mgv-st03', 'v-save': 'mgv-st11', 'v-mods': 'mgv-st17', 'd-stutter': 'mgs-st04', 'd-slow': 'mgs-st06', 'd-crash': 'mgs-st09', 'd-picture': 'mgs-st05', 'd-console': 'mgs-st13' };
