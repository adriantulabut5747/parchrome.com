// Fix my game: Shadows' problems in the shared box (../Fixer).
import { Section } from '~/sections/aaa';
import { AcPage } from '../core';
import { Fixer } from '../Fixer';
import { FIXES, pic } from './fixes';

const steam = (name: string, id: string) => [name, `https://steamcommunity.com/app/3159330/discussions/${id}/`] as const, ubi = (name: string, id: string) => ['Ubisoft: ' + name, 'https://www.ubisoft.com/en-us/game/assassins-creed/news/' + id] as const;
export const FixPage = () => (
  <AcPage game="shadows" checked="2026-12-30" title="Fix my game" art="fix" at="50% 45%" noButtons noSpoilers intro="Pick what is wrong and do one step at a time. Try the game after each one. For PC and consoles."
    sources={[steam('Ubisoft staff on Steam: the game doesn’t start', '1/591766834833817342'), steam('Ubisoft staff on Steam: crashes', '1/591766704612214746'), steam('Ubisoft staff on Steam: after an update', '1/800059664762974978'), ['Gamepressure: crashes, and Intel processors', 'https://www.gamepressure.com/newsroom/ac-shadows-crashing-lets-look-for-a-fix/zc7ba2'], ubi('questions about the PC version', '4XbPPtFyQEtIMWrA9xVDmZ'), ubi('update 1.1.8', 'QjNpr1eaoM8NtmzqGt4Gb/ac-shadows-title-update-118-release-notes')]}>
    <Section id="problem" title="What is wrong?">
      <Fixer fixes={FIXES} pic={pic} help={['Ubisoft’s help', 'https://www.ubisoft.com/help']} last="Write to Ubisoft. For a PC they ask for two reports, DxDiag and MsInfo. Type each name in the Start menu, open it and save the report." />
    </Section>
  </AcPage>
);
