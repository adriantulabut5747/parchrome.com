// What goes wrong in Elden Ring and what to do, one step at a time, for the shared box (~/sections/ac/Fixer).
import type { Fix, FixStep } from '~/sections/ac/Fixer';

const VERIFY: FixStep = { do: 'Let Steam check the files', how: 'Right-click the game, Properties, Installed Files, Verify. Steam downloads what is broken.' };
const DRIVER: FixStep = { do: 'Update your graphics driver', how: 'Get the newest one from NVIDIA, AMD or Intel, not from Windows Update.' };
const REPAIR: FixStep = { do: 'Repair the anti-cheat', how: 'Right-click the game, Manage, Browse local files. Open the folder EasyAntiCheat, run the setup file as administrator, pick Elden Ring and press Repair.' };
const OVERLAY: FixStep = { do: 'Turn off overlays', how: 'Steam, Discord, GeForce Experience and anything that records the screen.' };
const MODS: FixStep = { do: 'Take your mods out', how: 'After an update of the game they are the first thing that breaks. Start it once without them.' };

export const FIXES: readonly Fix[] = [
  { id: 'start', name: 'It doesn’t start', when: 'You press Play, and nothing or only a white screen comes.', steps: [VERIFY, REPAIR, DRIVER,
    { do: 'Start it as administrator', how: 'Right-click the game in Steam, Manage, Browse local files. In the folder Game, right-click eldenring.exe, Properties, Compatibility.' },
    { do: 'Let it past your antivirus', how: 'Add the whole game folder as an exception.' }, MODS] },
  { id: 'eac', name: 'Anti-cheat launch error', when: '“Failed to initialize the game launcher” and errors like it.', steps: [VERIFY, REPAIR,
    { do: 'Switch off the Steam overlay', how: 'Right-click the game, Properties, General.' },
    { do: 'Restart the PC', how: 'Then start only Steam and the game.' },
    { do: 'Let it past your firewall', how: 'Allow Easy Anti-Cheat and Elden Ring.' }] },
  { id: 'activity', name: '“Inappropriate activity”', when: 'You can’t go online, and the main menu says why.', steps: [
    { do: 'Did you use a mod?', how: 'Then this is normal. Take the mod out and switch the anti-cheat back on before you go online.' }, VERIFY, REPAIR,
    { do: 'Turn off your VPN', how: 'And restart Steam.' },
    { do: 'Install the game again', how: 'Copy your save folder first. This opens it.', paste: '%APPDATA%\\EldenRing' }] },
  { id: 'stutter', name: 'It stutters', when: 'The picture stops for a moment, even on a fast PC. A little of it stays: in tests every graphics card had some.', steps: [
    { do: 'Close programs that control your mouse', how: 'FromSoftware itself names them as a cause of an unsteady frame rate on PC.' },
    { do: 'Turn ray tracing off', how: 'System, Graphics Settings, Raytracing Quality. It can be on without you knowing.' },
    { do: 'Give the shader cache more room', how: 'NVIDIA Control Panel, Manage 3D settings, Shader Cache Size, Unlimited.' },
    { do: 'Pick the right graphics card', how: 'Windows Settings, Display, Graphics. Add eldenring.exe and set it to High performance.' }, OVERLAY,
    { do: 'Put the game on an SSD', how: 'It loads the world while you ride.' }] },
  { id: 'slow', name: 'It is slow', when: 'It runs, but it never feels smooth.', steps: [
    { do: 'Use our list of settings', how: 'It is on the Best Settings page. Shadows and grass cost the most, so lower those two first.' },
    { do: 'Under 4 GB on the card?', how: 'Set Texture Quality to Medium or Low. A full memory is what slows it down, and it can crash the game.' },
    { do: 'Close your browser', how: 'The game wants 12 GB of memory for itself and Windows.' },
    { do: 'Laptop: plug it in', how: 'On the battery the graphics card runs a lot slower.' },
    { do: 'Lower the resolution', how: 'One step down helps a graphics card that is too weak. The menus stay sharp enough to read.' }] },
  { id: 'crash', name: 'It crashes', when: 'The game closes without a word.', steps: [
    { do: 'Texture Quality one step down', how: 'The most common cause is a graphics card with a full memory.' }, VERIFY, DRIVER,
    { do: 'Undo any overclock', how: 'Of the graphics card, the processor and the memory.' }, OVERLAY, MODS] },
  { id: 'deck', name: 'Steam Deck', when: 'It runs well there. Go for 30 steady frames.', steps: [
    { do: 'Set 1280 × 800 and a limit of 30', how: 'The limit is in the quick menu, under Performance.' },
    { do: 'Copy our Steam Deck list', how: 'It is at the end of the Best Settings page.' },
    { do: 'Turn ray tracing off', how: 'Always. The Deck is far too small for it.' },
    { do: 'You want 40?', how: 'Then Effects, Volumetric and Grass go down too. Expect dips, and more of them in the expansion.' }] },
  { id: 'pad', name: 'My controller doesn’t work', when: 'Or the camera turns by itself.', steps: [
    { do: 'Open Steam’s controller settings', how: 'Steam, Settings, Controller. Turn on Steam Input for your kind of controller.' },
    { do: 'Unplug everything else', how: 'Other controllers, wheels and joysticks, then the mouse too. The game seems to listen to the first one it finds.' },
    { do: 'Remove vJoy', how: 'If you ever installed it. It pretends to be a joystick.' },
    { do: 'Start the game last', how: 'With the controller already connected.' }] },
  { id: 'save', name: 'My save won’t load', when: '“Failed to load save data.”', steps: [
    { do: 'Try it again', how: 'Press OK and load it once more. Then close the game fully and start it again.' },
    { do: 'Copy the save folder', how: 'This opens it. Copy the whole folder somewhere safe before you change anything.', paste: '%APPDATA%\\EldenRing' }, VERIFY,
    { do: 'Use the copy the game made', how: 'In the save folder, move ER0000.sl2 away. Then take “.bak” off the name of ER0000.sl2.bak.' },
    { do: 'The broken one comes back?', how: 'Switch off Steam Cloud for the game and do the last step again.' }] },
  { id: 'console', name: 'On a console', when: 'It isn’t smooth, or it won’t go on.', steps: [
    { do: 'Pick Prioritize Frame Rate', how: 'Game Options, Performance Settings.' },
    { do: 'PS5: try the PS4 version', how: 'It is the one that holds 60 frames best. The picture is less sharp, and a save from the PS5 version doesn’t go back to it.' },
    { do: 'Xbox Series: turn on VRR', how: 'In the console’s video modes, if your TV can do it. It hides the dips.' },
    { do: 'PS5: rebuild the database', how: 'In the console’s safe mode. FromSoftware gives this advice itself.' },
    { do: 'Xbox: take the game out of Quick Resume', how: 'Then start it fresh.' }] },
];
export const pic = (id: string) => `/aaa/elden-ring/fix/${id}.webp`;
