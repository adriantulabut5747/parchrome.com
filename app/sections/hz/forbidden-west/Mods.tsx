// Mods for Forbidden West: what to do before the first one, three ready sets, and every mod with its real page.
import { Fold, ModList, Paste, Section, Steps } from '~/sections/aaa';
import { HzPage } from '../core';
import { MODS, PACKS } from './modList';

export function Mods() {
  return (
    <HzPage game="forbidden-west" checked="2026-12-29" title="Mods" art={3} at="50% 30%" noButtons noSpoilers intro="The best mods for Forbidden West on PC, picked by hand: five to start with, three ready sets, and the rest by what they change."
      sources={[['Nexus Mods: the page of each mod', 'https://www.nexusmods.com/horizonforbiddenwest'], ['HFW Mod Manager', 'https://www.nexusmods.com/horizonforbiddenwest/mods/137'], ['Nixxes: the game crashes after an update', 'https://support.nixxes.com/hc/en-us/articles/48432101578003']]}>
      <ModList game="hfw" mods={MODS} packs={PACKS} />
      <Section id="first" title="Before the first mod" sub="Five minutes now can save you your game.">
        <div className="aa-box hz-pad"><Steps steps={[
          ['Copy your saves', <>Copy this folder to the desktop. <Paste text="%USERPROFILE%\Documents\Horizon Forbidden West Complete Edition" /></>],
          ['Find the folder of the game', 'On Steam, right-click the game, Manage, Browse local files. The right folder has HorizonForbiddenWest.exe in it.'],
          ['Start the game once without mods', 'Let it update and load a save. Then you know that it works.'],
          ['Put in one mod at a time', 'Start the game after each one. When it crashes, you know which one did it.'],
        ]} /></div>
      </Section>
      <Section id="trouble" title="When something breaks">
        <Fold title="The game crashes after an update" sub="Mods are made for one version of the game.">Take all of them out and start the game. If it runs, look on the page of each mod for a newer file before you put it back.</Fold>
        <Fold title="I want the game clean again">Take out the files you copied in yourself: winhttp.dll, winmm.dll, version.dll, and the .ini files that came with them. Then let Steam check the rest: right-click the game, Properties, Installed Files, Verify. Your saves are in Documents and stay.</Fold>
        <Fold title="A mod from the manager does nothing">Look if it is ticked, then press Pack Mods again. Some changes to an outfit only show when you wear that outfit.</Fold>
      </Section>
    </HzPage>
  );
}
