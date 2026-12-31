// The mods, as their own pages on Nexus Mods showed them.
import type { Mod, ModPack } from '~/sections/aaa';

const NX = 'https://www.nexusmods.com/ghostoftsushima/mods/';
const GAME = 'the game folder, where GhostOfTsushima.exe is';
export const MODS: Mod[] = [
  { id: 'fast', name: 'Fast Launch', by: 'instanity', href: NX + '2', site: 'Nexus Mods', kind: 'Quality of life', does: 'Skips the logo videos at start-up, so the game reaches the menu faster.',
    needs: ['Nothing else'], install: [`Download it and open the archive.`, `Copy its movies folder into ${GAME}, and let it replace the files there.`], rated: '1,939 endorsements when we checked', version: '1.0, May 2024' },
  { id: 'hud', name: 'Toggle HUD', by: 'Zach Fett', href: NX + '9', site: 'Nexus Mods', kind: 'Photos', does: 'Hides the screen clutter with one key: Caps Lock hides everything, F1 keeps text and prompts, F2 hides only the main parts.',
    needs: ['ReShade with the ShaderToggler add-on, both inside the download'], install: [`Unzip everything into ${GAME}.`, 'Start the game and press the key.', 'To change the keys, press Home for the ReShade menu, then Add-ons, ShaderToggler.'], version: '1.0.5, June 2024' },
  { id: 'natural', name: 'Natural Color Visuals', by: 'instanity', href: NX + '3', site: 'Nexus Mods', kind: 'Looks', does: 'Softer, more natural colors with a little extra sharpness. The maker says it costs no frame rate.',
    needs: ['ReShade, from reshade.me'], install: [`Put NaturalPresetTsushima.ini in ${GAME}.`, 'Run the ReShade installer, pick GhostOfTsushima.exe, and choose that preset.', 'In the game, press Home and pick the preset if it is not on.'], rated: '176 endorsements when we checked', version: '1.0, May 2024' },
  { id: 'crisp', name: 'BetterFX Crisp', by: 'shrvyn', href: NX + '14', site: 'Nexus Mods', kind: 'Looks', does: 'A sharper, more colorful picture for a small cost in frame rate.',
    needs: ['ReShade, from reshade.me'], install: ['Run the ReShade installer, pick GhostOfTsushima.exe, and choose the preset file from the download.'], rated: '65 endorsements when we checked', version: '1.1.0b, May 2024',
    warn: 'Some players reported crashes at start-up with ReShade. If that happens, take the preset out first.' },
  { id: 'cutscenes', name: '4K upscaled cutscenes', by: 'Sarrawi', href: NX + '28', site: 'Nexus Mods', kind: 'Looks', does: 'Sharper copies of the pre-made cutscene videos, in 2K and 1080p versions too.',
    needs: ['Nothing else'], install: ['Download the size that matches your screen.', `Copy the videos into ${GAME}, as the page shows, and let them replace the old ones.`], rated: '599 endorsements when we checked' },
  { id: 'gotfix', name: 'GoTFix', by: 'Lyall', href: NX + '215', site: 'Nexus Mods', kind: 'Quality of life', does: 'Removes the black bars from cutscenes on ultrawide screens, lets you raise the field of view, and skips the intro.',
    needs: ['Nothing else on Windows'], install: [`Unzip it into ${GAME}.`, 'On a Steam Deck or Linux, add this to the launch options: WINEDLLOVERRIDES="d3d12=n,b" %command%'] },
  { id: 'menu', name: 'Simple Mod Menu', by: 'GENETICZZ2K', href: NX + '355', site: 'Nexus Mods', kind: 'Cheats', does: 'An in-game cheat menu: press Insert to open it.',
    needs: ['DirectX 12'], install: [`Put its version.dll next to GhostOfTsushima.exe, in ${GAME}.`, 'Press Insert in the game.'], rated: '1,243 endorsements when we checked', version: 'Updated Nov 2026',
    warn: 'Story only. Never take it into Legends.' },
  { id: 'sarugami', name: 'White, black or gold Sarugami Armor', by: 'CNR47', href: NX + '427', site: 'Nexus Mods', kind: 'Armor colors', does: 'Repaints all three levels of the Sarugami Armor in white, black or white and gold. Recolors like this are the biggest group of mods for this game.',
    needs: ['The matching dye on the armor in the game, like Snowy Macaque'], install: ['Pick one color.', `Copy its file into the cache_pc\\psarc folder inside ${GAME}.`, 'Wear the dye the page names. Delete the file to undo it.'], rated: '174 endorsements when we checked', version: 'V2, June 2024' },
];

export const PACKS: ModPack[] = [
  { id: 'looks', name: 'Better looks', line: 'Natural colors, sharper cutscenes and no wait at start-up.', mods: ['fast', 'natural', 'cutscenes'],
    clashes: 'Use one ReShade preset at a time: Natural Color Visuals or BetterFX Crisp, not both.' },
  { id: 'photos', name: 'Clean screen for photos', line: 'Hide everything with one key and widen the view.', mods: ['fast', 'gotfix', 'hud'],
    clashes: 'GoTFix skips the intro too, so Fast Launch is only a backup here. Toggle HUD brings its own ReShade; add a color preset to that same ReShade instead of installing a second one.' },
];
