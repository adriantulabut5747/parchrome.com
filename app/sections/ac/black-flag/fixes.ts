// What goes wrong in Resynced and what to do, step by step. From Ubisoft's update notes 1.0.4 to 1.0.9 and what players and guides report.
import type { Fix, FixStep } from '../Fixer';
const VERIFY: FixStep = { do: 'Check the game files', how: 'Steam: right-click the game, Properties, Installed Files. Ubisoft Connect: the game, Properties, Verify files. It downloads only what is broken.' };
const DRIVER: FixStep = { do: 'Update your graphics driver', how: 'Get the newest one from the website of NVIDIA, AMD or Intel. Then restart the PC.' };
const ADMIN: FixStep = { do: 'Run both as administrator', how: 'Right-click the game’s file, Properties, Compatibility, and tick Run this program as an administrator. Do the same for Steam or Ubisoft Connect.' };
const OVERLAY: FixStep = { do: 'Turn off everything that draws over the game', how: 'The overlays of Steam, Ubisoft Connect, Discord and NVIDIA, and MSI Afterburner. If that helps, turn them on again one by one.' };
const CACHE: FixStep = { do: 'Delete the cache folder', how: 'Open this folder, then Assassin’s Creed Black Flag Resynced, and delete only the folder called cache. The next start takes longer, because the game makes a new one.', paste: '%USERPROFILE%\\Documents' };

export const FIXES: readonly Fix[] = [
  { id: 'start', name: 'It won’t open', when: 'You press Play and nothing happens.', steps: [
    { do: 'Open Ubisoft Connect first', how: 'The game starts through it, also when you bought it on Steam or Epic. Sign in there. When its servers are down, the game can’t start, as in the first weekend. Then you can only wait.' },
    { do: 'Check what your PC needs', how: 'At least a GTX 1660, an RX 5500 XT or an Arc A580, 16 GB of memory, a Core i7-8700K or a Ryzen 5 3600, and an SSD.' }, VERIFY, ADMIN, DRIVER, OVERLAY] },
  { id: 'crash', name: 'It crashes', when: 'At the start, after the first chapter, or with a DirectX 12 error.', steps: [
    CACHE, DRIVER, VERIFY, OVERLAY, ADMIN,
    { do: 'Turn off ray tracing', how: 'Raytracing Mode, under Scalability. Players who crashed when the open world loaded for the first time got past it this way. You can turn it on again later.' }] },
  { id: 'slow', name: 'It stutters or runs slowly', when: 'It works, but it isn’t smooth.', steps: [
    { do: 'Update the game', how: 'Update 1.0.5 was made only for stutters on PC.' },
    { do: 'Run the benchmark', how: 'It is in the game. Remember the number, so you can see if a step helped.' },
    { do: 'Turn off ray tracing', how: 'Nothing else gives back as many frames.' },
    { do: 'Set the upscaler to Quality', how: 'Take DLSS on an NVIDIA RTX card, FSR on AMD and XeSS on Intel.' }, CACHE, OVERLAY] },
  { id: 'blurry', name: 'The picture is blurry', when: 'Everything looks soft, most of all far away.', steps: [
    { do: 'Set the upscaler to Quality', how: 'When the game came out, Balanced and Performance drew a smaller picture than they should. The update notes don’t say that this was repaired.' },
    { do: 'Turn off Dynamic Resolution', how: 'It makes the picture smaller by itself when there is a lot to draw.' },
    { do: 'Turn off Motion Blur and Camera Effects', how: 'They soften the picture whenever you turn.' },
    { do: 'Raise the textures', how: 'Texture Resolution Quality. Watch the memory bar in the same menu and stop before it is full.' }] },
  { id: 'quest', name: 'A quest is stuck', when: 'Nobody talks, the mark is gone, or a key is missing.', steps: [
    { do: 'Update the game', how: 'The newest version is 1.0.9, from December 2026. It repairs missing warehouse keys, a target that disappears in “A Botched Escape”, and houses on Great Inagua that lost their level.' },
    { do: 'Save by hand, then close the game', how: 'Close it all the way and load that save.' },
    { do: 'Come back later', how: 'The guards of a warehouse return after two hours. You can pass the time by holding right on the pad, or X on a keyboard.' },
    { do: 'Load an older save', how: 'The game keeps several automatic saves, and you can make 20 of your own.' }] },
  { id: 'save', name: 'My save is gone', when: 'Or it isn’t there on your new PC or console.', steps: [
    { do: 'Use the same Ubisoft account', how: 'Your save is in Ubisoft’s cloud, whatever you play on. Link your PlayStation, Xbox or Steam account to the one you played with, and be online.' },
    { do: 'Turn the cloud on', how: 'Ubisoft Connect, Settings, General: tick “Enable cloud save synchronization for supported games”.' },
    { do: 'On Xbox, close the game first', how: 'Quick Resume wakes up the old game, not the newer save from your other machine. Quit it from the guide, then open it.' },
    { do: 'Look in the folder on your PC', how: 'Open it, then the folder with your long account number, then 66088 for Steam or 65043 for Ubisoft and Epic. Copy it somewhere safe before you change anything.', paste: 'C:\\Program Files (x86)\\Ubisoft\\Ubisoft Game Launcher\\savegames' }] },
  { id: 'console', name: 'Trouble on a console', when: 'It crashes or stutters on PlayStation or Xbox.', steps: [
    { do: 'Update the game and the console', how: 'Install everything that is waiting. The last updates also stopped some crashes in the store and in Kenway’s Fleet.' },
    { do: 'Turn the console off all the way', how: 'Not rest mode. Wait a moment, then start it again.' },
    { do: 'Switch to Performance', how: 'It aims for 60 frames. An Xbox Series S has only one mode, with 30.' },
    { do: 'Install it again', how: 'Check first that you are online and signed in to Ubisoft, so that your save is in the cloud.' }] },
  { id: 'deck', name: 'Steam Deck or Linux', when: 'Steam says it runs, but no window opens.', steps: [
    { do: 'Reset the launcher’s cache', how: 'Close Steam. In the game’s folder under steamapps/compatdata/3751950, find “Ubisoft Game Launcher/cache” and rename the folder http2. Players say this brings the window back. Your saves stay.' },
    { do: 'Try another Proton version', how: 'Steam, the game, Properties, Compatibility. For some players switching back and forth was enough.' },
    { do: 'Black screen? Turn off HDR', how: 'That was a real fault on Steam Deck. Update 1.0.7 repaired it.' },
    { do: 'Too slow? Take the handheld preset', how: 'It has its own graphics settings for a Steam Deck. Expect about 30 frames, with drops in towns.' }] },
];
export const pic = (id: string) => `/aaa/assassins-creed/black-flag/fix/${id}.webp`;
