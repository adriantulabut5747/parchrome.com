// Fix my game: Mirage's problems in the shared box (../Fixer).
import { Section } from '~/sections/aaa';
import { AcPage } from '../core';
import { Fixer } from '../Fixer';
import { FIXES, pic } from './fixes';

const help = (name: string, id: string) => ['Ubisoft Help: ' + name, 'https://www.ubisoft.com/help/article/' + id] as const, steam = (name: string, id: string) => ['Ubisoft on the Steam forum: ' + name, 'https://steamcommunity.com/app/3035570/discussions/1/' + id] as const;
export const FixPage = () => (
  <AcPage game="mirage" checked="2026-12-30" title="Fix my game" art="fix" at="50% 35%" noButtons noSpoilers intro="Pick what is wrong and do one step at a time. Try the game after each one. For PC and consoles."
    sources={[help('issues on PC', '000061047'), help('what your PC needs', '000105411'), help('saved games', '000105455'), help('cloud saves', '000063189'), help('New Game Plus and Full Synchronization', '000106392'), steam('black screen', '4694531860639793467'), steam('it doesn’t start', '600775095761295751'), steam('crashes', '598520866459905007'), steam('Windows 11', '600765572565747673'),
      ['Ubisoft: update 1.1.1', 'https://www.ubisoft.com/en-us/game/assassins-creed/news/6lwuoJeJbHTyxSX5DklbjU/ac-mirage-title-update-111-release-notes'], ['DigiStatement: people who don’t talk', 'https://digistatement.com/assassins-creed-ac-mirage-unable-to-interact-with-npcs-bug-is-there-any-fix-yet/']]}>
    <Section id="problem" title="What is wrong?">
      <Fixer fixes={FIXES} pic={pic} help={['Ubisoft’s help', 'https://www.ubisoft.com/help/article/000061047']} last="Write to Ubisoft. For a PC they ask for two reports, DxDiag and MSInfo. Their page shows how to make them." />
    </Section>
  </AcPage>
);
