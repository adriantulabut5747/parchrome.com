// Mods for the story: what to do before the first one, three ready packs, and every mod with its real page.
import { Fold, Missable, ModList, Paste, Steps, VideoAt } from '~/sections/aaa';
import { Ico, Sec } from './bits';
import { CLIPS } from './clips';
import { GtaPage } from './GtaPage';
import { MODS, PACKS } from './modList';

const SOURCES = [
  ['GTA5-Mods.com: the page of each mod', 'https://www.gta5-mods.com'], ['OpenIV', 'https://openiv.com'], ['Razed Mods: NaturalVision', 'https://www.razedmods.com/gta-v'], ['DSOGaming: NaturalVision Enhanced', 'https://www.dsogaming.com/mods/next-gen-update-released-for-gta-5-enhanced-naturalvision-mod/'],
  ['PC Gamer: Rockstar on mods in single player', 'https://www.pcgamer.com/uk/rockstar-says-you-wont-be-banned-for-using-gta-5-single-player-mods'],
] as const;
const SEE = [
  ['nve', 'sun', 'NaturalVision', 'New light, sky and water. It needs a strong graphics card.'], ['forests', 'mountain', 'Forests of San Andreas', 'Close to 14,000 new trees and bushes.'],
  ['zombiez', 'rampages', 'ZombieZ V', 'One key and everybody around you turns.'], ['fleeca', 'bag', 'Fleeca Bank Heists', 'Rob every Fleeca bank on the map.'],
] as const;

export function Mods() {
  return (
    <GtaPage pic="mods" at="50% 55%" title="Mods" intro="The best mods for the story, for Legacy and Enhanced on PC. What each one does, what it needs, and three packs that work together." sources={SOURCES} noButtons noSpoilers>
      <Sec id="first" title="Before the first mod" by="Michael" say="Ten minutes now save you a new download later.">
        <Missable title="Never go into GTA Online with a mod">Rockstar said that it doesn’t ban people for mods in the story. In GTA Online it does. Take every mod out before you go online, or keep two copies of the game.</Missable>
        <div className="aa-box g5-pad g5-gap"><Steps steps={[
          ['Copy your saves', <>Copy this folder to the desktop. On Enhanced the folder is called GTAV Enhanced. <Paste text="%USERPROFILE%\Documents\Rockstar Games\GTA V\Profiles" /></>],
          ['Copy the game', 'Copy the whole folder of the game, if you have the space. Then you can go back with one drag.'],
          ['Switch off BattlEye', <>Rockstar’s launcher: open the settings of the game and take out the tick at BattlEye. Steam: add this to the launch options. <Paste text="-nobattleye" /></>],
          ['Know your version', 'Legacy is the old one, with GTA5.exe. Enhanced came in March 2025, with GTA5_Enhanced.exe. A mod for one can crash the other, so look at the mark on each mod here.'],
          ['Put them in one at a time', 'Start the game after each one. When it crashes, you know who did it.'],
        ]} /></div>
      </Sec>
      <Sec id="see" title="See them first" by="Franklin" say="Four of the best, before you put anything in.">
        <ul className="g5-films">{SEE.map(([id, icon, name, line]) => <li key={id} className="aa-box"><VideoAt {...CLIPS[id]} wide /><div><Ico n={icon} /><div><h3>{name}</h3><p>{line}</p></div></div></li>)}</ul>
      </Sec>
      <Sec id="mods" title="Packs and mods" ico="mods" say="Every link goes to the maker’s own page. Nothing is hosted here."><ModList mods={MODS} packs={PACKS} /></Sec>
      <Sec id="trouble" title="When something breaks" ico="fix" say="It is nearly always one of these.">
        <Fold title="“Critical error” or the game closes right after an update" sub="Script Hook V is too old for the game.">Every update of the game stops Script Hook V until its maker releases a new one, which can take some days. Take ScriptHookV.dll and dinput8.dll out of the folder until then, or start the game offline before it updates.</Fold>
        <Fold title="A menu doesn’t open" sub="The key is taken, or a file is missing.">Look for the file ScriptHookVDotNet.log in the folder of the game. The last lines name the script that failed and what it was looking for.</Fold>
        <Fold title="Crash with many mods" sub="The game runs out of room.">Put in a bigger gameconfig.xml for your exact version and the HeapAdjuster. Both are on GTA5-Mods.com, and the forest mod links to them.</Fold>
        <Fold title="I want everything back to normal" sub="Two clean ways.">Rename the folders “mods” and “scripts”, and take dinput8.dll or dsound.dll out. Or let Steam, Epic or Rockstar check the game files. That puts every original file back, and your saves stay.</Fold>
      </Sec>
    </GtaPage>
  );
}
