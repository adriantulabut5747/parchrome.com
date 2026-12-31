// Fix my game: GTA IV's problems in the shared box (../ac/Fixer).
import { Fold, Key, Missable, Section } from '~/sections/aaa';
import { Fixer } from '../ac/Fixer';
import { GtaGame } from '../gta/GtaGame';
import { FIXES, pic } from './fixes';

const G = 'https://gillian-guide.github.io/';
const SOURCES = [
  ['Gillian’s GTA IV Modding Guide: troubleshooting', G + 'resources/troubleshooting/'], ['Gillian’s guide: best settings', G + 'additional-setup/'], ['Gillian’s guide: faster with Vulkan', G + 'optimization/'], ['PCGamingWiki: Grand Theft Auto IV', 'https://www.pcgamingwiki.com/wiki/Grand_Theft_Auto_IV'], ['FusionFix', 'https://fusionfix.io/games/gtaiv/'],
] as const;
export const FixPage = () => (
  <GtaGame game="gta-4" pic="fix" at="50% 40%" title="Fix my game" intro="Pick what is wrong and do one step at a time. Try the game after each one, and stop when it works." sources={SOURCES} noButtons noSpoilers>
    <Section id="problem" title="What is wrong?" sub="For the Complete Edition, the version that Steam and Rockstar sell now.">
      <Fixer fixes={FIXES} pic={pic} help={['Gillian’s help page', G + 'resources/troubleshooting/']} last="The players who made the fixes have a longer list. Look there for your exact error." />
      <div className="g5-keys g5-gap"><Key href="/gta-4/mods" end="go">FusionFix and SISCO</Key><Key href="/gta-4/best-settings" end="go">Best settings</Key></div>
    </Section>
    <Section id="also" title="Good to know">
      <Missable title="Don’t pay for a fix, and don’t download a ready game">Everything here is free. Sites that offer the whole game “already fixed” are not Rockstar’s, and you don’t know what is in it.</Missable>
      <Fold title="Where do I put a launch option" sub="Steam and Rockstar.">In Steam, right-click the game and open Properties. The box is at the bottom of General. In Rockstar’s launcher, open the settings of the game: it is called Launcher arguments.</Fold>
      <Fold title="A song I remember is gone" sub="Nothing is wrong with your game.">In 2018 some music licences ended. Rockstar took those songs out of the radio with an update and added new ones to Vladivostok FM.</Fold>
      <Fold title="On an Xbox" sub="It is the smoothest way to play it without mods.">The Xbox 360 version runs on Xbox One and Series X and S. The mods and steps here are for the PC only.</Fold>
    </Section>
  </GtaGame>
);
