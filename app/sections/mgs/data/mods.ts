// Mods for both games, read on their own pages on December 25, 2026: what each one does, needs and clashes with.
import type { Mod, ModPack } from '~/sections/aaa';
import { at } from '../signs';

const VX = 'https://www.nexusmods.com/metalgearsolidvtpp/mods/', DX = 'https://www.nexusmods.com/metalgearsoliddeltasnakeeater/mods/', SITE = 'Nexus Mods';
const sb = (file: string, last: string, first = 'Download it from its Nexus page and unpack it if it is a .zip.'): string[] => [first, `Open SnakeBite, press Mods, then Install .MGSV File(s), and pick ${file}.`, 'Press Continue Installation and wait until it is done.', last];

export const V_MODS: Mod[] = [
  { id: 'snakebite', name: 'SnakeBite Mod Manager', icon: at('snake'), by: 'Topher', href: VX + '106', site: SITE, kind: 'Start here', does: 'Puts mods in and takes them out again. Almost every other mod here goes through it.',
    needs: ['The PC version, updated to 1.15'], rated: '34,200 endorsements when we checked',
    install: ['Run SnakeBiteInstaller.exe.', 'Say yes when its setup wizard offers a backup of your game files. It needs a few minutes and a few gigabytes.', 'To get the clean game back later: Settings, then Restore Backup Game Files.'],
    warn: 'Don’t skip the backup. Without it, Steam may have to download about 2 GB again to undo your mods.' },
  { id: 'ih', name: 'Infinite Heaven', icon: at('mods'), by: 'tin man tex', href: VX + '45', site: SITE, kind: 'New ways to play', does: 'Hundreds of switches for the whole game: patrols in free roam, attacks on Mother Base, a free camera, Side Ops you can repeat, and harder rules for any mission.',
    needs: ['snakebite', 'ihhook'], rated: '18,700 endorsements when we checked', version: 'r267, Sept 2026',
    install: sb('Infinite Heaven.mgsv', 'Install IHHook the same way. In the game, hold Space or press F3 for the menu. Everything starts switched off.', 'Leave your mission first and go back to the helicopter. Then download the file and unpack it.'),
    warn: 'To take it out: go back to the helicopter, uninstall it in SnakeBite, then delete the folder MGS_TPP\\mod.' },
  { id: 'ihhook', name: 'IHHook', icon: at('screen'), by: 'tin man tex', href: VX + '1226', site: SITE, kind: 'New ways to play', does: 'A proper menu for Infinite Heaven that you click through with the mouse.',
    needs: ['snakebite', 'ih', 'Microsoft Visual C++ (x64)'], rated: '7,100 endorsements when we checked', version: 'r25, Sept 2026',
    install: sb('the IHHook file', 'Start the game and press F3 to open the menu.') },
  { id: 'zeta', name: 'Zeta', icon: at('tools'), by: 'ZIP', href: VX + '1309', site: SITE, kind: 'New ways to play', does: 'A mod manager inside the game: switch mods on and off, change their order, and customize weapons that are normally locked.',
    needs: ['snakebite', 'ih', 'ihhook'], rated: '1,800 endorsements when we checked',
    install: sb('ZetaIHAddon.MGSV', 'Press F3 or hold Space in the game to open it.', 'Take out any older Zeta, then download and unpack ZetaIHAddon.zip.'),
    warn: 'Leave “Zeta in FOB” switched off. It clashes with Deploy Without Primary Weapon and with Infinite Ammo and Suppressors.' },
  { id: 'sideops', name: 'Morbid’s Side Op Expansion Pack', icon: at('side-ops'), by: 'Morbidslinky', href: VX + '464', site: SITE, kind: 'New ways to play', does: '50 new Side Ops, more than eight hours of them.',
    needs: ['snakebite', 'ih'], rated: '4,400 endorsements when we checked', install: sb('its .mgsv file', 'The new Side Ops show up in your list on the iDroid.') },
  { id: 'yawm', name: 'YAWM weather', icon: at('rain'), by: 'Morbidslinky', href: VX + '328', site: SITE, kind: 'Looks', does: 'Rare weather in the wrong place: rain in Afghanistan about once in ten times, fog in Africa about once in seven.',
    needs: ['snakebite'], rated: '1,065 endorsements when we checked', version: '1.0, Aug 2017', install: sb('its .mgsv file', 'No change in the sky? Fly back to the helicopter and land again.') },
  { id: 'beyond', name: 'Beyond Ultra Settings', icon: at('eye'), by: 'Ev3rgr33n', href: VX + '1011', site: SITE, kind: 'Looks', does: 'You see grass, rocks and shadows from much further away than the highest setting of the game allows.',
    needs: ['snakebite', 'A PC with room to spare'], rated: '3,452 endorsements when we checked', version: '1.3, July 2022', install: sb('one version: Recommended, Alternative or Extreme', 'Set the graphics in the game to Extra High. The maker’s advice for Extreme is an RTX 3060 Ti or better.'),
    warn: 'Only one version at a time. Don’t add FXAA Disabler or Distant Sunlight Shadows: both are already in it. With Zeta, switch off its Advanced Graphics options.' },
  { id: 'notimers', name: 'No More Timers', icon: at('stopwatch'), by: 'Jarhad', href: VX + '300', site: SITE, kind: 'Less waiting', does: 'Research, platforms and dispatch missions finish at once. You still pay for them.',
    needs: ['snakebite'], rated: '10,385 endorsements when we checked', version: '1.15v3, Nov 2019', install: sb('its .mgsv file', 'Start anything in R&D: it is ready right away.') },
  { id: 'spp', name: 'S++ Soldier Mod', icon: at('staff'), by: 'Jarhad', href: VX + '236', site: SITE, kind: 'Less waiting', does: 'The soldiers you meet are S+ and S++, so your units level up fast. A gradual version makes them better step by step.',
    needs: ['snakebite'], rated: '12,500 endorsements when we checked', version: '1.15v2, Nov 2018', install: sb('S++ 100% or the gradual version', 'Start a new mission from the helicopter. Your Int-Scope shows the new ranks.'),
    warn: 'Two players wrote that they were banned from FOBs with it. Stay offline.' },
  { id: 'nodev', name: 'No Development Requirements', icon: at('unlocks'), by: 'BobDoleOwndU', href: VX + '316', site: SITE, kind: 'Less waiting', does: 'Opens all offline gear, and takes away the price of taking it along. Platforms cost nothing and need no time.',
    needs: ['snakebite', 'Mission 2, Diamond Dogs, finished'], rated: '9,372 endorsements when we checked', version: '1.0.15.3r4, Feb 2022', install: sb('its .mgsv file', 'Start the game without connecting to Konami’s servers.'),
    warn: 'The maker says: don’t install it before you have finished Mission 2, “Diamond Dogs”.' },
  { id: 'fix', name: 'MGSVFix', icon: at('fix'), by: 'Lyall', href: 'https://codeberg.org/Afevis/MGSVFix', site: 'Codeberg', kind: 'Fixes', does: 'Fills ultrawide screens, adds more resolutions and lets the game run above 60 frames a second.',
    version: '0.0.2', install: ['Unpack it into the game’s folder, beside mgsvtpp.exe.', 'On a Steam Deck or Linux, add this to the launch options: WINEDLLOVERRIDES="winmm=n,b" %command%', 'To undo it, delete the files you added.'] },
];
export const V_PACKS: ModPack[] = [
  { id: 'roam', name: 'Endless free roam', line: 'Patrols, 50 new Side Ops, and weather you have never seen there. For when the story is done.', mods: ['snakebite', 'ih', 'ihhook', 'sideops', 'yawm'], clashes: 'Infinite Heaven changes many of the game’s own scripts. Other big script mods can break it, so add Zeta last if you want it, and nothing else of that size.' },
  { id: 'looks', name: 'Better looks', line: 'A longer view, and rain or fog where nobody expects it.', mods: ['snakebite', 'beyond', 'yawm'], clashes: 'Leave out FXAA Disabler and Distant Sunlight Shadows: Beyond Ultra Settings already has both.' },
  { id: 'wait', name: 'Less waiting', line: 'No timers, good soldiers everywhere, all gear open. You play, and Mother Base keeps up.', mods: ['snakebite', 'notimers', 'spp', 'nodev'], clashes: 'No More Timers and No Development Requirements both speed up platforms. If SnakeBite says that they change the same file, keep only the second.' },
];

const PAKS = 'steamapps\\common\\MGSDelta\\MGSDelta\\Content\\Paks';
const pak = (more?: string): string[] => ['Download it from its Nexus page and unpack it.', `Open ${PAKS} in your Steam folder and make a new folder there called ~mods.`, 'Put the mod’s .pak, .ucas and .utoc files in it. They belong together, so take all three.', more ?? 'Start the game. Delete the three files to undo it.'];
export const DELTA_MODS: Mod[] = [
  { id: 'deltafix', name: 'MGSDeltaFix', icon: at('fix'), by: 'Lyall', href: 'https://codeberg.org/Lyall/MGSDeltaFix', site: 'Codeberg', kind: 'Fixes', does: 'Skips the logos, fills ultrawide screens, takes the bars out of cutscenes, and repairs the upscaling levels. It can also lift the 60 frame limit, as a test.',
    version: '0.0.6, Nov 2025', install: ['Unpack it into steamapps\\common\\MGSDelta\\MGSDelta\\Binaries\\Win64, beside the game’s .exe.', 'Open its .ini file in Notepad to switch parts on and off.', 'On a Steam Deck or Linux, add this to the launch options: WINEDLLOVERRIDES="dsound=n,b" %command%'],
    warn: 'Version 0.0.6 repaired a crash with game patch 1.2.1. We found no word on patch 1.2.4, so take it out first if the game won’t start. The part that lifts the frame limit can cause problems.' },
  { id: 'tranq', name: 'Tranq Gun Tweaks', icon: at('mk22'), by: 'Caites', href: DX + '8', site: SITE, kind: 'Easier aiming', does: 'Sleeping darts fly straight, so you aim at the head and not above it. In return they don’t reach as far.',
    rated: '140 endorsements when we checked', version: '1.1, Aug 2025', install: pak(), warn: 'Its extra aiming dot clashes with the Guns FoV file of Camera Tweaks. Take one of the two. Trophies still work.' },
  { id: 'camera', name: 'Camera Tweaks', icon: at('camera'), by: 'Caites', href: DX + '17', site: SITE, kind: 'Easier aiming', does: 'Moves the camera further away from Snake, or widens the view. You see guards at the edge of the screen sooner.',
    rated: '309 endorsements when we checked', version: '1.3.3, Aug 2025', install: pak('Use one main version only. Trophies still work.') },
  { id: 'laser', name: 'Laser Sights', icon: at('aim'), by: 'SilverEzredes', href: DX + '21', site: SITE, kind: 'Easier aiming', does: 'Puts a laser on your guns.', rated: '142 endorsements when we checked', version: '1.1.2, Aug 2025', install: pak(), warn: 'It probably clashes with mods that change how guns behave, Tranq Gun Tweaks too.' },
  { id: 'kojima', name: 'Play as Hideo Kojima', icon: at('people'), by: 'Fiend', href: DX + '33', site: SITE, kind: 'Looks', does: 'Snake with the face of Hideo Kojima, who directed the original game.',
    rated: '18 endorsements when we checked', version: 'Sept 2025', install: pak(), warn: 'It is not finished: you can see a seam at the neck.' },
  { id: 'mullet', name: 'Snake’s Classic Mullet Hair', icon: at('bandana'), by: 'Swiz19', href: DX + '44', site: SITE, kind: 'Looks', does: 'The longer hair Snake had in 2004.', rated: '57 endorsements when we checked', version: 'Aug 2025', install: pak(), warn: 'Not together with other hair or head mods.' },
  { id: 'klmk', name: 'Classic KLMK GRU', icon: at('soldier'), by: 'Massimo', href: DX + '119', site: SITE, kind: 'Looks', does: 'The guards wear the pattern from the original game again.', rated: '34 endorsements when we checked', version: 'Sept 2025', install: pak() },
  { id: 'nointro', name: 'No Intro', icon: at('film'), by: 'Caites', href: DX + '2', site: SITE, kind: 'Fixes', does: 'Straight to the menu, with no logos first.', rated: '179 endorsements when we checked', version: 'Aug 2025', install: pak() },
  { id: 'lowhealth', name: 'No Low Health Effect', icon: at('heart'), by: 'yakuzadeso', href: DX + '66', site: SITE, kind: 'Fixes', does: 'Keeps the picture clear when your LIFE is low.', rated: '46 endorsements when we checked', version: 'Aug 2025', install: pak() },
];
export const DELTA_PACKS: ModPack[] = [
  { id: 'aim', name: 'Easier aiming', line: 'Darts that go where you point, and a camera that shows more.', mods: ['tranq', 'camera'], clashes: 'Take the plain version of both. The aiming dot of the first and the Guns FoV file of the second don’t work together.' },
  { id: 'old', name: 'Like 2004', line: 'The hair and the uniforms of the original. Play it in Legacy Style.', mods: ['mullet', 'klmk'], clashes: 'Not with Play as Hideo Kojima or another hair mod: they change the same head.' },
  { id: 'smooth', name: 'Quick start', line: 'No logos, no cutscene bars and a clear screen in every fight.', mods: ['deltafix', 'lowhealth'], clashes: 'MGSDeltaFix already skips the logos, so you don’t need No Intro beside it.' },
];
