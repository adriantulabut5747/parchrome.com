// The guides hub: the hard spots first, then the rest.
import { GuideCards, Section } from '~/sections/aaa';
import { GtaPage } from '../GtaPage';
import { card, GUIDES, HARD } from './list';

export const Hub = () => (
  <GtaPage pic="guides" at="50% 45%" title="Guides" intro="In plain words, without spoilers unless you open them. Each one has its sources at the bottom." noButtons noSpoilers>
    <Section id="start" title="New here" sub="Read these first."><GuideCards guides={GUIDES.slice(0, 3).map(card)} /></Section>
    <Section id="hard" title="Where players stop" sub="Fewer than one in four Steam players have finished these."><GuideCards guides={HARD.map(h => card(GUIDES.find(g => g[0] === h)!))} /></Section>
    <Section id="more" title="All the others" sub="From the first controls to the last secret."><GuideCards guides={GUIDES.slice(3).filter(g => !HARD.includes(g[0])).map(card)} /></Section>
  </GtaPage>
);
