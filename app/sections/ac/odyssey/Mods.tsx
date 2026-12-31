// Mods for Odyssey: what to do before the first one, three ready sets, and every mod with its real page.
import { Fold, ModList, Paste, Section, Steps } from '~/sections/aaa';
import { AcPage } from '../core';
import { MODS, PACKS } from './modList';
import '../valhalla/resources.css';

export const ModsPage = () => (
  <AcPage game="odyssey" checked="2026-12-30" title="Mods" art="mods" at="50% 60%" noButtons noSpoilers intro="The best mods for Odyssey on PC, picked by hand: five to start with, three ready sets, and the rest by what they change."
    sources={[['Nexus Mods: the page of each mod', 'https://www.nexusmods.com/assassinscreedodyssey'], ['How to use Forger', 'https://www.nexusmods.com/assassinscreedodyssey/articles/5']]}>
    <ModList game="aco" mods={MODS} packs={PACKS} />
    <Section id="first" title="Before the first mod" sub="The game is finished: version 1.5.6 is the last one on PC, so an old mod still fits when its page says 1.5.6.">
      <div className="aa-box va-pad"><Steps steps={[
        ['Copy your saves', <>Copy this folder to the desktop. <Paste text="C:\Program Files (x86)\Ubisoft\Ubisoft Game Launcher\savegames" /></>],
        ['Find the folder of the game', 'Steam: right-click the game, Manage, Browse local files. Ubisoft Connect: Properties, Local files. The right folder has ACOdyssey.exe in it.'],
        ['Start the game once without mods', 'Load a save. Then you know that it works.'],
        ['Put in one mod at a time', 'Start the game after each one. When it crashes, you know which one did it.'],
      ]} /></div>
    </Section>
    <Section id="trouble" title="When something breaks">
      <Fold title="The game doesn’t start any more">Take out the last mod you put in. Still nothing? Press Reset All Forges in Forger, then let Ubisoft Connect or Steam verify the game.</Fold>
      <Fold title="I want the game clean again">Untick everything in Forger. Then take out what you copied in by hand: dxgi.dll, d3d11.dll, winmm.dll, the ReShade files and any extra DataPC_patch file. Verify the game at the end. Your saves are in another folder and stay.</Fold>
      <Fold title="A mod in Forger does nothing">Look at three things: the file ends in .forger2 and is unpacked, it is in ForgerPatches, and you pressed Rescan and ticked it.</Fold>
    </Section>
  </AcPage>
);
