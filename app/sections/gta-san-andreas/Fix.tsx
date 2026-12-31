// Fix my game: which San Andreas, what is wrong, then the steps from the top.
import { Fold, Key, Missable, Section } from '~/sections/aaa';
import { Fixer } from '../ac/Fixer';
import { GtaGame } from '../gta/GtaGame';
import { FIXES, pic } from './fixes';
import { useVersion, VersionSeg } from './version';

const SOURCES = [
  ['PCGamingWiki: the original game', 'https://www.pcgamingwiki.com/wiki/Grand_Theft_Auto:_San_Andreas'], ['PCGamingWiki: the Definitive Edition', 'https://www.pcgamingwiki.com/wiki/Grand_Theft_Auto:_The_Trilogy_%E2%80%93_The_Definitive_Edition'], ['Silent’s Blog: what SilentPatch repairs', 'https://silentsblog.com/mods/gta-sa/'],
] as const;
export function FixPage() {
  const [v] = useVersion();
  return (
    <GtaGame game="gta-san-andreas" pic="fix" at="50% 45%" title="Fix my game" intro="Pick your game and what is wrong, then do one step at a time. Stop when it works." sources={SOURCES} noButtons noSpoilers>
      <Section id="problem" title="What is wrong?" sub={v === 'de' ? 'The Definitive Edition, on Steam, Epic or Rockstar.' : 'The original from 2005, on a PC of today.'}>
        <div className="aa-tools"><VersionSeg /></div>
        <Fixer key={v} fixes={FIXES[v]} pic={pic(v)} help={['Rockstar’s help', 'https://support.rockstargames.com/']} last={v === 'de' ? 'Write to Rockstar and tell them your PC and what you tried.' : 'Rockstar’s help page can sort out an account or a purchase. For the old game itself, look in the comments of SilentPatch.'} />
        <div className="g5-keys g5-gap"><Key href="/gta-san-andreas/mods" end="go">SilentPatch and other mods</Key></div>
      </Section>
      <Section id="also" title="Good to know" sub="Where to buy the old game, and what the new one can’t do.">
        <Missable title="Don’t pay for a fix, and don’t download a ready game">Everything here is free. A site that gives you the whole game is not Rockstar’s, and neither is a phone file that isn’t from Google Play or the App Store.</Missable>
        <Fold title="Can I still buy the original" sub="Not on Steam.">Steam stopped selling it in October 2021. If you had it before, it is still in your library. Rockstar’s own store has sold it since then, with GTA III and Vice City.</Fold>
        <Fold title="Which one should I play" sub="Both are the same story.">The Definitive Edition runs at once on a new PC, starts a failed mission again for you and has a map with a route. The original has more mods, two players on one console and the full radio on the old discs.</Fold>
        <Fold title="Settings that keep the picture good" sub="The Definitive Edition on a weak PC.">Turn down shadows and reflections first, then how far you see. With an NVIDIA RTX card, switch DLSS on. Lock the frames at 60. Classic Lighting only changes the colours.</Fold>
        <Fold title="Where do I put a launch option" sub="For -dx12.">In Steam, right-click the game and open Properties. The box is at the bottom of General. In Rockstar’s launcher, open the settings of the game: there is a box for launch arguments.</Fold>
        <Fold title="Which languages does it speak" sub="CJ always speaks English.">The voices are English in every version. The text comes in many languages, and you change it in the options.</Fold>
      </Section>
    </GtaGame>
  );
}
