// The guides page: new players first, then the hard spots, then the rest.
import { GuideCards, Section } from '~/sections/aaa';
import { ART, GotPage } from '../core';
import { GUIDE_CARDS } from './list';

const pick = (...slugs: string[]) => GUIDE_CARDS.filter(g => slugs.some(s => g.href.endsWith('/' + s)));
const NEW = ['before-you-start', 'first-hours', 'hidden-tips', 'common-mistakes'], HARD = ['where-players-stop', 'lethal', 'fastest-100'];

export const GuidesIndex = () => (
  <GotPage title="Guides" art={ART('bridge')} intro="In our own words, without story spoilers unless you open them. Each guide lists its sources at the bottom." noButtons noSpoilers>
    <Section id="start" title="New here" sub="Read these first."><div className="got-cards4"><GuideCards guides={pick(...NEW)} /></div></Section>
    <Section id="hard" title="The hard parts" sub="Where most players stop, and how to finish."><GuideCards guides={pick(...HARD)} /></Section>
    <Section id="more" title="All the others"><GuideCards guides={GUIDE_CARDS.filter(g => !pick(...NEW, ...HARD).includes(g))} /></Section>
  </GotPage>
);
