// Mods for Shadows: what to do before the first one, three ready sets, and every mod with its real page.
import { Fold, ModList, Paste, Section, Steps } from '~/sections/aaa';
import { AcPage } from '../core';
import { MODS, PACKS } from './modList';
import '../valhalla/resources.css';

export const ModsPage = () => (
  <AcPage game="shadows" checked="2026-12-30" title="Mods" art="mods" at="50% 55%" noButtons noSpoilers intro="The best mods for Shadows on PC, picked by hand: five to start with, three ready sets, and the rest by what they change."
    sources={[['Nexus Mods: the page of each mod', 'https://www.nexusmods.com/assassinscreedshadows'], ['Ultimate ASI Loader, by ThirteenAG', 'https://github.com/ThirteenAG/Ultimate-ASI-Loader'], ['Ubisoft, updates of the game', 'https://store.steampowered.com/news/app/3159330']]}>
    <ModList game="acs" mods={MODS} packs={PACKS} />
    <Section id="first" title="Before the first mod" sub="Update 1.1.13 came in August 2026, and many mods are older than that.">
      <div className="aa-box va-pad"><Steps steps={[
        ['Copy your saves', <>Copy this folder to the desktop. <Paste text="C:\Program Files (x86)\Ubisoft\Ubisoft Game Launcher\savegames" /></>],
        ['Find the folder of the game', 'Steam: right-click the game, Manage, Browse local files. Ubisoft Connect: open the game, Properties, Local files. The right folder has ACShadows.exe in it.'],
        ['Start the game once without mods', 'Let it update and load a save. Then you know that it works.'],
        ['Put in one mod at a time', 'Start the game after each one. When it crashes, you know which one did it.'],
      ]} /></div>
    </Section>
    <Section id="trouble" title="When something breaks">
      <Fold title="The game doesn’t start after an update" sub="The update changed the files that the mod had changed.">Take out what you copied in, then let Ubisoft Connect or Steam verify the game. Start it once. After that, put back only the mods with a newer file on their page.</Fold>
      <Fold title="I want the game clean again">Delete winmm.dll, the .asi and .ini files of the mods, the ReShade files and the .forge files you copied in. Verify the game at the end. Your saves are in another folder and stay.</Fold>
      <Fold title="A mod to take the fog off the map?">You don’t need one. Since update 1.1.1 the game does it: climb every viewpoint of a province and all of it is open.</Fold>
    </Section>
  </AcPage>
);
