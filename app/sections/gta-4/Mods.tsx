// Mods for GTA IV: what to do before the first one, four ready sets, and every mod with its real page.
import { Fold, Missable, ModList, Paste, Section, Steps, VideoAt } from '~/sections/aaa';
import { GtaGame } from '../gta/GtaGame';
import { MODS, PACKS } from './modList';

const SOURCES = [
  ['Gillian’s GTA IV Modding Guide', 'https://gillian-guide.github.io/'], ['FusionFix', 'https://fusionfix.io/games/gtaiv/'], ['Nexus Mods: the page of each mod', 'https://www.nexusmods.com/gta4'], ['Various Fixes on GitHub', 'https://github.com/valentyn-l/GTAIV.EFLC.Various.Fixes'], ['Console Visuals on GitHub', 'https://github.com/Tomasak/Console-Visuals'], ['HappinessMP', 'https://happinessmp.net/'],
] as const;
const SEE = [
  [{ id: 'XTuOortPoY4', title: 'How Modders Fixed GTA IV', by: 'TJGM' }, 'What is wrong with the PC version', 'And how players repaired it. Half an hour, and worth it.'],
  [{ id: '3I3ow80RaEA', title: 'Fusion Fix for Grand Theft Auto IV', by: 'Fusion Fix' }, 'FusionFix', 'Before and after, in under two minutes.'],
  [{ id: '2iYmwQQR-Cs', title: 'Liberty Loadout: weapon and radio wheels', by: 'Marius Bjercke' }, 'Liberty Loadout', 'The weapon wheel of GTA V, in Liberty City.'],
  [{ id: 'TqHGBc86Mm0', title: 'Proper Cover and Drive-By', by: 'PestyWizard' }, 'Proper Cover and Drive-By', 'Aim first, then shoot.'],
] as const;

export function Mods() {
  return (
    <GtaGame game="gta-4" pic="mods" at="50% 60%" title="Mods" intro="The PC version is broken in many small ways, and players fixed it. Five mods to start with, four ready sets, and the rest by what they change." sources={SOURCES} noButtons noSpoilers>
      <ModList game="iv" mods={MODS} packs={PACKS} rules="You don’t have to go back to an old version. These work on the Complete Edition, the one Steam sells now." />
      <Section id="see" title="See them move" sub="What they do, in short videos.">
        <ul className="g5-films">{SEE.map(([clip, name, line]) => <li key={clip.id} className="aa-box"><VideoAt {...clip} wide /><div><div><h3>{name}</h3><p>{line}</p></div></div></li>)}</ul>
      </Section>
      <Section id="first" title="Before the first mod" sub="Ten minutes now save you a new download later.">
        <Missable title="You don’t have to go back to an old version">Many older guides tell you to. The mods here work on the Complete Edition, the one that Steam and Rockstar sell now. An old version even loses some of the fixes.</Missable>
        <div className="aa-box g5-pad g5-gap"><Steps steps={[
          ['Find the right folder', 'It is the one with GTAIV.exe in it. On Steam, right-click the game, Manage, Browse local files, and open the folder GTAIV.'],
          ['Know your version', 'Right-click GTAIV.exe, Properties, Details. The Complete Edition says 1.2.0.59.'],
          ['Copy your saves', <>Copy this folder to the desktop. Steam doesn’t keep GTA IV saves in its cloud. <Paste text="%USERPROFILE%\Documents\Rockstar Games\GTA IV\Profiles" /></>],
          ['Copy the game', 'It is 22 GB. If you have the space, copy the whole folder. Then you can go back with one drag.'],
          ['Put them in one at a time', 'Start the game after each one. When it crashes, you know who did it.'],
        ]} /></div>
      </Section>
      <Section id="trouble" title="When something breaks" sub="It is nearly always one of these.">
        <Fold title="The street is full of taxis" sub="The game has no room left for other cars.">Open GTAIV.EFLC.FusionFix.ini in the folder “plugins”, find VehicleBudget and set it to 78000000. If cars lose their engine sound, go a little lower.</Fold>
        <Fold title="The game doesn’t start at all" sub="Two copies of one mod.">Look for FusionFix in the folder of the game and in “plugins”. It must be in one of them only. Then take out the .asi files one by one.</Fold>
        <Fold title="Roads and houses vanish while you drive" sub="The memory is full.">Install SISCO. If it still happens, take out the biggest packs first.</Fold>
        <Fold title="A mod did nothing" sub="Wrong folder.">Most of them need the whole folder “update” next to GTAIV.exe, not what is in it. If GTAIV.exe isn’t there, you are one folder too high.</Fold>
        <Fold title="I want everything back to normal" sub="Two clean ways.">Take out the folders “update” and “plugins” and the files dinput8.dll and d3d9.dll. Or remove the game in Steam, delete what is left in the folder and install it again. Your saves are in Documents and stay.</Fold>
      </Section>
    </GtaGame>
  );
}
