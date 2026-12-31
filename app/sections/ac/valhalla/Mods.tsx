// Mods for Valhalla: what to do before the first one, three ready sets, and every mod with its real page.
import { Fold, ModList, Paste, Section, Steps } from '~/sections/aaa';
import { AcPage } from '../core';
import { MODS, PACKS } from './modList';
import './resources.css';

export const ModsPage = () => (
  <AcPage game="valhalla" checked="2026-12-29" title="Mods" art="mods" at="50% 40%" noButtons noSpoilers intro="The best mods for Valhalla on PC, picked by hand: five to start with, three ready sets, and the rest by what they change."
    sources={[['Nexus Mods: the page of each mod', 'https://www.nexusmods.com/assassinscreedvalhalla'], ['How to use Forger', 'https://www.nexusmods.com/assassinscreedodyssey/articles/5'], ['Ubisoft: update 1.8.0', 'https://www.ubisoft.com/en-gb/game/assassins-creed/news/74wt4upd0nKmJsZDHo933S']]}>
    <ModList game="acv" mods={MODS} packs={PACKS} />
    <Section id="first" title="Before the first mod" sub="Update 1.8.0 came in November 2026, and many mods are older than that.">
      <div className="aa-box va-pad"><Steps steps={[
        ['Copy your saves', <>Copy this folder to the desktop. <Paste text="C:\Program Files (x86)\Ubisoft\Ubisoft Game Launcher\savegames" /></>],
        ['Find the folder of the game', 'In Ubisoft Connect, open the game, then Properties and Local files. The right folder has ACValhalla.exe in it.'],
        ['Start the game once without mods', 'Let it update and load a save. Then you know that it works.'],
        ['Put in one mod at a time', 'Start the game after each one. When it crashes, you know which one did it.'],
      ]} /></div>
    </Section>
    <Section id="trouble" title="When something breaks">
      <Fold title="The game doesn’t start after an update" sub="The update changed the files that Forger had changed.">Untick every mod in Forger, then let Ubisoft Connect or Steam verify the game. Start it once. After that, put back only the mods with a newer file on their page.</Fold>
      <Fold title="I want the game clean again">Untick everything in Forger. Then take out what you copied in by hand: version.dll, winmm.dll, the ReShade files and the .ini files that came with them. Verify the game at the end. Your saves are in another folder and stay.</Fold>
      <Fold title="A mod in Forger does nothing">Look at three things: the file ends in .forger2 and is unpacked, it is in ForgerPatches, and you pressed Rescan and ticked it. A swap for one outfit shows only while you wear that outfit.</Fold>
    </Section>
  </AcPage>
);
