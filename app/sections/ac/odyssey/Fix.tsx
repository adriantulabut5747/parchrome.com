// Fix my game: Odyssey's problems in the shared box (../Fixer).
import { Section } from '~/sections/aaa';
import { AcPage } from '../core';
import { Fixer } from '../Fixer';
import { FIXES, pic } from './fixes';

const help = (name: string, id: string) => ['Ubisoft Help: ' + name, 'https://www.ubisoft.com/help/article/' + id] as const, steam = (name: string, id: string) => ['Steam forum: ' + name, 'https://steamcommunity.com/app/812140/discussions/' + id] as const;
export const FixPage = () => (
  <AcPage game="odyssey" checked="2026-12-30" title="Fix my game" art="fix" at="50% 60%" noButtons noSpoilers intro="Pick what is wrong and do one step at a time. Try the game after each one. For PC and consoles."
    sources={[help('issues on PC', '000061047'), help('check the game files', '000060529'), help('turn off the overlay', '000064954'), help('PlayStation 5', '000095486'), help('Xbox Series X|S', '000080996'), steam('Ubisoft on crashes', '1/1728711392741160982'), steam('marks under the ground', '1/3397295779075950384'), ['PC Gamer: every setting measured', 'https://www.pcgamer.com/performance-guide-what-you-need-for-60fps-in-assassins-creed-odyssey'], ['GameRevolution: old processors', 'https://www.gamerevolution.com/?p=441027'], ['Nexus Mods: the save folders', 'https://www.nexusmods.com/assassinscreedodyssey/mods/222'], ['GamesRadar: update 1.6.0', 'https://www.gamesradar.com/assassins-creed-odyssey-gets-60fps-support-on-ps5-and-xbox-series-xs']]}>
    <Section id="problem" title="What is wrong?">
      <Fixer fixes={FIXES} pic={pic} help={['Ubisoft’s help', 'https://www.ubisoft.com/help/article/000061047']} last="Write to Ubisoft. For a PC they ask for two reports, DxDiag and MSInfo. Their page shows how to make them." />
    </Section>
  </AcPage>
);
