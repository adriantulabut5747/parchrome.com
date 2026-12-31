// Mods for Zero Dawn: which of the two versions you have, what to do first, four ready sets, and every mod with its real page.
import { Fold, Missable, ModList, Paste, Section, Steps } from '~/sections/aaa';
import { HzPage } from '../core';
import { MODS, PACKS } from './modList';

export function Mods() {
  return (
    <HzPage game="zero-dawn" checked="2026-12-29" title="Mods" art={4} noButtons noSpoilers intro="The best mods for Zero Dawn on PC, picked by hand: five to start with, four ready sets, and the rest by what they change."
      sources={[['Nexus Mods: Zero Dawn Remastered', 'https://www.nexusmods.com/horizonzerodawnremastered'], ['Nexus Mods: Zero Dawn Complete Edition', 'https://www.nexusmods.com/horizonzerodawn'], ['Nixxes: the game crashes after an update', 'https://support.nixxes.com/hc/en-us/articles/48432101578003']]}>
      <ModList game="hzd" mods={MODS} packs={PACKS} rules="The Remastered and the Complete Edition don’t share any mods. Look at the mark on each one, and copy your save first." />
      <Section id="first" title="Before the first mod" sub="Five minutes now can save you your game.">
        <Missable title="A mod for one version does nothing in the other">Look at the file that starts the game. HorizonZeroDawnRemastered.exe is the Remastered from 2024. HorizonZeroDawn.exe is the Complete Edition from 2020.</Missable>
        <div className="aa-box hz-pad"><Steps steps={[
          ['Copy your saves', <>Copy the folder of your version to the desktop. <Paste text="%USERPROFILE%\Documents\Horizon Zero Dawn Remastered" tag="Remastered" /><Paste text="%USERPROFILE%\Documents\Horizon Zero Dawn\Saved Game" tag="Complete Edition" /></>],
          ['Find the folder of the game', 'On Steam, right-click the game, Manage, Browse local files. The file that starts the game is in it.'],
          ['Start the game once without mods', 'Let it update and load a save. Then you know that it works.'],
          ['Put in one mod at a time', 'Start the game after each one. When it crashes, you know which one did it.'],
        ]} /></div>
      </Section>
      <Section id="trouble" title="When something breaks">
        <Fold title="It loads forever" sub="Complete Edition.">Look in Packed_DX12 for Patch_zzzzPrefetch.bin and delete it. Two mods can each bring one, and only one can be right. Then run PrefetchTool, linked on the page of Enhanced Focus, and press Rebuild.</Fold>
        <Fold title="Two mods want the same file" sub="Remastered. winmm.dll, version.dll or dxgi.dll.">Only one of them can have the name. Some can be renamed, and then their steps here say so. If not, you have to choose.</Fold>
        <Fold title="The game crashes after an update">Take all mods out and start the game. If it runs, look on the page of each mod for a newer file before you put it back.</Fold>
        <Fold title="I want the game clean again">Delete the files you copied in: the .dll and .ini files next to the game, the folders nativemods and datamods, or your .bin files in Packed_DX12. Then let Steam check the rest: right-click the game, Properties, Installed Files, Verify. Your saves are in Documents and stay.</Fold>
      </Section>
    </HzPage>
  );
}
