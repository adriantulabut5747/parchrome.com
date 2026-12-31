// Mods for San Andreas: which game you have, what to do before the first one, four ready sets, and every mod with its real page.
import { Fold, Missable, ModList, Paste, Section, Steps, VideoAt } from '~/sections/aaa';
import { Ico } from '../gta-5/bits';
import { GtaGame } from '../gta/GtaGame';
import { MODS, PACKS } from './modList';

const SOURCES = [
  ['Silent’s Blog: SilentPatch and what it fixes', 'https://silentsblog.com/mods/gta-sa/'], ['PCGamingWiki: going back to version 1.0', 'https://www.pcgamingwiki.com/wiki/Grand_Theft_Auto:_San_Andreas'], ['FusionFix', 'https://fusionfix.io/games/gtasa/'], ['Nexus Mods: the old game', 'https://www.nexusmods.com/gtasanandreas'], ['Nexus Mods: the Definitive Edition', 'https://www.nexusmods.com/grandtheftautothetrilogy'],
] as const;
const SEE = [
  [{ id: 'ua9VkWJG1LE', title: 'SA-TrafficEnhanced: a traffic overhaul', by: 'Sweeper' }, 'SA-TrafficEnhanced', 'Cars and lights all the way to the horizon.'],
  [{ id: 'GPYx9y8rXQs', title: 'Hide from Cops: Real Cop System', by: 'Mohit Robinson' }, 'Real Cop System', 'Slip into a yard, and the police lose you.'],
  [{ id: '1W92zTILkak', title: 'Unflip your cars like in GTA V', by: 'Ulukkar' }, 'Unflip your cars', 'On the roof, and back on the road.'],
  [{ id: 'H4rYVsJ4v9Y', title: 'Old and new side by side', by: 'Rockstar Games' }, 'Old game or new one', 'What the Definitive Edition changed.'],
] as const;

export function Mods() {
  return (
    <GtaGame game="gta-san-andreas" pic="mods" at="50% 6%" title="Mods" intro="The best mods for the old game and for the Definitive Edition, picked by hand: five to start with, four ready sets, and the rest by what they change." sources={SOURCES} noButtons noSpoilers>
      <ModList game="sa" mods={MODS} packs={PACKS} rules="The old game and the Definitive Edition don’t share any mods. Look at the mark on each one." how="which" />
      <Section id="see" title="See them move" sub="What they do, in short videos.">
        <ul className="g5-films">{SEE.map(([clip, name, line]) => <li key={clip.id} className="aa-box"><VideoAt {...clip} wide /><div><div><h3>{name}</h3><p>{line}</p></div></div></li>)}</ul>
      </Section>
      <Section id="which" title="Which one do you have" sub="They are two different games inside. A mod for one never works in the other.">
        <div className="sa-warn"><Missable title="Stay away from “all in one” downloads">Copies of the whole game with mods inside, and phone files that promise San Andreas for free, are where people get viruses. You need your own copy of the game for everything here.</Missable></div>
        <div className="g5-two">
          <div className="aa-box g5-pad"><h3><Ico n="film" />The original, from 2005</h3><p>The file you start is gta_sa.exe or gta-sa.exe. It has twenty years of mods, but nearly all of them want version 1.0, so you start by going back to it.</p></div>
          <div className="aa-box g5-pad"><h3><Ico n="screen" />The Definitive Edition</h3><p>The one with SanAndreas.exe in Gameface\Binaries\Win64. There is less for it, but nothing to go back to: copy the files in and play.</p></div>
        </div>
        <div className="aa-box g5-pad g5-gap"><Steps steps={[
          ['Copy your saves to the desktop', <>The first folder is the old game, the second one the new. <Paste text="%USERPROFILE%\Documents\GTA San Andreas User Files" /><Paste text="%USERPROFILE%\Documents\Rockstar Games\GTA San Andreas Definitive Edition" /></>],
          ['Copy the game', 'The old one is under 5 GB. Copy the whole folder somewhere else and put the mods in that copy.'],
          ['Keep it out of Program Files', 'Windows guards that folder, and mods can’t write there. C:\\Games is fine.'],
          ['Put them in one at a time', 'Start the game after each one. When it crashes, you know who did it.'],
        ]} /></div>
      </Section>
      <Section id="trouble" title="When something breaks" sub="It is nearly always one of these.">
        <Fold title="The mouse doesn’t move the camera" sub="An old bug on new PCs.">Install SilentPatch. That is one of the things it repairs.</Fold>
        <Fold title="The game doesn’t start after going back to 1.0" sub="Wrong file, or an old settings file.">Start gta_sa.exe from the copy, not from Steam or the launcher. If it still doesn’t start, delete gta_sa.set in Documents\GTA San Andreas User Files.</Fold>
        <Fold title="A mod does nothing" sub="The loader isn’t there.">.asi files need the ASI loader, .cs files need CLEO, and everything else goes into a folder of its own in “modloader”.</Fold>
        <Fold title="It crashes in busy streets" sub="The game ran out of room.">Install Open Limit Adjuster, and take out the mod that adds the most cars or people.</Fold>
        <Fold title="My save crashes" sub="A script mod changed it.">Saves remember some script mods. Put the mod back, or load a save from before it. That is what the copy on your desktop is for.</Fold>
      </Section>
    </GtaGame>
  );
}
