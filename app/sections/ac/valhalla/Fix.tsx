// Fix my game: Valhalla's problems in the shared box (../Fixer).
import { Section } from '~/sections/aaa';
import { AcPage } from '../core';
import { Fixer } from '../Fixer';
import { FIXES, pic } from './fixes';

const help = (name: string, id: string) => ['Ubisoft Help: ' + name, 'https://www.ubisoft.com/help/article/' + id] as const;
export const FixPage = () => (
  <AcPage game="valhalla" checked="2026-12-29" title="Fix my game" art="fix" at="50% 40%" noButtons noSpoilers intro="Pick what is wrong and do one step at a time. Try the game after each one. For PC and consoles."
    sources={[help('issues on PC', '000061047'), help('low frame rate and graphics', '000102576'), help('PlayStation 5', '000095486'), help('Xbox Series X|S', '000080996'), help('check the game files', '000060529'), help('turn off the overlay', '000064954'), help('the benchmark', '000080312'), help('saved games', '000079345'), help('cross-progression', '000079360'), help('what your PC needs', '000080274'), help('error 0x7000015f', '000079166'),
      ['Yahoo Tech: Windows 11 24H2 and Assassin’s Creed', 'https://tech.yahoo.com/computing/articles/microsoft-warns-latest-windows-11-182133074.html'], ['Steam forum: players on the cache folder', 'https://steamcommunity.com/app/2208920/discussions/0/594034489924118096/'], ['PowerPyx: save by hand in each region', 'https://www.powerpyx.com/assassins-creed-valhalla-collectibles-guide-100-completion/']]}>
    <Section id="problem" title="What is wrong?">
      <Fixer fixes={FIXES} pic={pic} help={['Ubisoft’s help', 'https://www.ubisoft.com/help/article/000061047']} last="Write to Ubisoft. For a PC they ask for two reports, DxDiag and MSInfo. Their page shows how to make them." />
    </Section>
  </AcPage>
);
