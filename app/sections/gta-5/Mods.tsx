// Mods for the story: what to do before the first one, three ready sets, and every mod with its real page.
import { Missable, ModList, Paste, Steps, VideoAt, Section } from '~/sections/aaa';
import { Ico } from './bits';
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
    <GtaPage pic="mods" at="50% 55%" checked="2026-12-30" title="Mods" intro="The best mods for the story of GTA V, on Legacy and Enhanced. Picked by hand: five to start with, three ready sets, and the rest by what they change." sources={SOURCES} noButtons noSpoilers>
      <ModList game="gta" mods={MODS} packs={PACKS} rules="Rockstar doesn’t ban for mods in the story, but it does in GTA Online. Take every mod out before you go there." />
      <Section id="see" title="See them move" sub="Four of the best, in short videos.">
        <ul className="g5-films">{SEE.map(([id, icon, name, line]) => <li key={id} className="aa-box"><VideoAt {...CLIPS[id]} wide /><div><Ico n={icon} /><div><h3>{name}</h3><p>{line}</p></div></div></li>)}</ul>
      </Section>
      <Section id="first" title="Before the first mod" sub="Ten minutes now save you a new download later.">
        <Missable title="Never go into GTA Online with a mod">Rockstar said that it doesn’t ban people for mods in the story. In GTA Online it does. Take every mod out before you go online, or keep two copies of the game.</Missable>
        <div className="aa-box g5-pad g5-gap"><Steps steps={[
          ['Copy your saves', <>Copy this folder to the desktop. On Enhanced the folder is called GTAV Enhanced. <Paste text="%USERPROFILE%\Documents\Rockstar Games\GTA V\Profiles" /></>],
          ['Copy the game', 'Copy the whole folder of the game, if you have the space. Then you can go back with one drag.'],
          ['Switch off BattlEye', <>Rockstar’s launcher: open the settings of the game and take out the tick at BattlEye. Steam: add this to the launch options. <Paste text="-nobattleye" /></>],
          ['Know your version', 'Legacy is the old one, with GTA5.exe. Enhanced came in March 2025, with GTA5_Enhanced.exe. A mod for one can crash the other, so look at the mark on each mod here.'],
          ['Put them in one at a time', 'Start the game after each one. When it crashes, you know who did it.'],
        ]} /></div>
      </Section>
      <Section id="trouble" title="When something breaks" sub="It is nearly always one of these.">
        <div className="g5-two">
        <div className="aa-box g5-pad"><h3>“Critical error” or the game closes right after an update</h3><p>Script Hook V is too old for the game. Every update stops Script Hook V until its maker releases a new one, which can take some days. Take ScriptHookV.dll and dinput8.dll out of the folder until then, or start the game offline before it updates.</p></div>
        <div className="aa-box g5-pad"><h3>A menu doesn’t open</h3><p>Look for the file ScriptHookVDotNet.log in the folder of the game. The last lines name the script that failed and what it was looking for.</p></div>
        <div className="aa-box g5-pad"><h3>Crash with many mods</h3><p>Put in a bigger gameconfig.xml for your exact version and the HeapAdjuster. Both are on GTA5-Mods.com, and the forest mod links to them.</p></div>
        <div className="aa-box g5-pad"><h3>I want everything back to normal</h3><p>Rename the folders “mods” and “scripts”, and take dinput8.dll or dsound.dll out. Or let Steam, Epic or Rockstar check the game files. That puts every original file back, and your saves stay.</p></div>
        </div>
      </Section>
    </GtaPage>
  );
}
