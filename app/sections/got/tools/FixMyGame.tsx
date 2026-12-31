// Fix my game: pick what is wrong and do one step at a time (the shared box, ../../ac/Fixer).
import { Section } from '~/sections/aaa';
import { Fixer } from '~/sections/ac/Fixer';
import { ART, GotPage, sources } from '../core';
import { FIXES, picOf } from '../data/fixes';
import SRC from '../data/sources.json';

export const FixMyGame = () => (
  <GotPage title="Fix my game" art={ART('fix')} checked="2026-12-30" noButtons noSpoilers intro="Pick what is wrong and do one step at a time. Try the game after each one. For the PC version." sources={sources(SRC.fixes)}>
    <Section id="problem" title="What is wrong?">
      <Fixer fixes={FIXES} pic={picOf} help={['Write to Nixxes', 'https://support.nixxes.com/hc/en-us']} last="Nixxes made the PC version and answers players. Tell them what you tried, and add the crash report if the game showed one." />
    </Section>
  </GotPage>
);
