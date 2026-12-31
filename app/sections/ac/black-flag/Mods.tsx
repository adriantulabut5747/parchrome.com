// Mods for Resynced: what to do before the first one, three ready sets, and every mod with its real page.
import { Fold, ModList, Paste, Section, Steps } from '~/sections/aaa';
import { AcPage } from '../core';
import { MODS, PACKS } from './modList';
import '../valhalla/resources.css';

export const ModsPage = () => (
  <AcPage game="black-flag" checked="2026-12-30" title="Mods" art="mods" at="50% 40%" noButtons noSpoilers intro="The best mods for Black Flag Resynced on PC, picked by hand: five to start with, three ready sets, and the rest by what they change."
    sources={[['Nexus Mods: the page of each mod', 'https://www.nexusmods.com/games/assassinscreedblackflagresynced'], ['Yelzkizi: best mods and how to install them', 'https://yelzkizi.org/assassins-creed-black-flag-resynced-mods-2026/'], ['Power Up Gaming: best mods', 'https://powerupgaming.co.uk/2026/07/22/best-assassins-creed-black-flag-resynced-mods/'], ['Notebookcheck: the fist fighting mod', 'https://www.notebookcheck.net/Assassin-s-Creed-Black-Flag-Resynced-New-mod-brings-back-missing-feature.1365635.0.html'], ['Pictures: Ubisoft, and the makers of the mods', 'https://store.steampowered.com/app/3751950']]}>
    <ModList game="acb" mods={MODS} packs={PACKS} />
    <Section id="first" title="Before the first mod" sub="Update 1.0.9 of December 8, 2026 is the last one with fixes. Take files that were made for it.">
      <div className="aa-box va-pad"><Steps steps={[
        ['Copy your saves', <>Copy this folder to the desktop. <Paste text="C:\Program Files (x86)\Ubisoft\Ubisoft Game Launcher\savegames" /></>],
        ['Find the folder of the game', 'On Steam, right click the game, then Manage and Browse local files. In Ubisoft Connect it is under Properties and Local files. The right folder has ACBlackFlag.exe in it.'],
        ['Start the game once without mods', 'Let it update and load a save. Then you know that it works.'],
        ['Put in one mod at a time', 'Start the game after each one. When it crashes, you know which one did it.'],
      ]} /></div>
    </Section>
    <Section id="trouble" title="When something breaks">
      <Fold title="Two mods want the same file" sub="DataPC_boot_patch_02.forge: other ships, Anne Bonny, the fists and Heroes of the Jackdaw.">Pick one of them. The second one you copy takes the place of the first. Giving it another number doesn’t work either, say their makers.</Fold>
      <Fold title="The game doesn’t start after an update" sub="Most .asi files work with one version of the game only.">Take out version.dll and winmm.dll first. That turns every .asi mod off. Start the game, then put back only the mods with a newer file on their page.</Fold>
      <Fold title="I want the game clean again">Take out what you copied in by hand: .asi files, version.dll, winmm.dll, dxgi.dll, the ReShade files and any .forge file that came with a mod. In Workshop, put your own files back first. Then let Steam or Ubisoft Connect verify the game. Your saves are in another folder and stay.</Fold>
    </Section>
  </AcPage>
);
