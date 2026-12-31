// Mods for Mirage: what to do before the first one, three ready sets, and every mod with its real page.
import { Fold, ModList, Paste, Section, Steps } from '~/sections/aaa';
import { AcPage } from '../core';
import { MODS, PACKS } from './modList';
import '../valhalla/resources.css';

export const ModsPage = () => (
  <AcPage game="mirage" checked="2026-12-30" title="Mods" art="mods" at="50% 35%" noButtons noSpoilers intro="The best mods for Mirage on PC, picked by hand: five to start with, three ready sets, and the rest by what they change."
    sources={[['Nexus Mods: the page of each mod', 'https://www.nexusmods.com/assassinscreedmirage'], ['Ubisoft: update 1.1.1', 'https://www.ubisoft.com/en-us/game/assassins-creed/news/6lwuoJeJbHTyxSX5DklbjU/ac-mirage-title-update-111-release-notes']]}>
    <ModList game="acm" mods={MODS} packs={PACKS} />
    <Section id="first" title="Before the first mod" sub="Updates 1.1.0 and 1.1.1 came at the end of 2025. Mods from before that often don’t work any more.">
      <div className="aa-box va-pad"><Steps steps={[
        ['Copy your saves', <>Copy this folder to the desktop. <Paste text="C:\Program Files (x86)\Ubisoft\Ubisoft Game Launcher\savegames" /></>],
        ['Find the folder of the game', 'In Ubisoft Connect, open the game, then Properties and Local files. The right folder has ACMirage.exe in it.'],
        ['Look which patch files are there', 'Most mods here are .forge files with a number at the end, like patch_02. The game reads them one after the other, so every file needs its own number.'],
        ['Put in one mod at a time', 'Start the game after each one. When it crashes, you know which one did it.'],
      ]} /></div>
    </Section>
    <Section id="trouble" title="When something breaks">
      <Fold title="The game crashes or doesn’t load">Take out the last mod you put in. If it still happens, take them all out and let Ubisoft Connect or Steam verify the game.</Fold>
      <Fold title="A mod does nothing">Look at its number. If there is a gap, like patch_02 and then patch_05, close it: the numbers must follow each other. If two mods change the same thing, only one of them wins.</Fold>
      <Fold title="I want the game clean again">Take out every .forge file you copied in, and the ReShade files: dxgi.dll, the .addon64 files and the .ini files that came with them. Then verify the game. Your saves are in another folder and stay.</Fold>
    </Section>
  </AcPage>
);
