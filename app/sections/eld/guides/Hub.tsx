// The guides hub: new players first, then the hard spots, then what makes you stronger, then the rest.
import { GuideCards, Page, Section } from '~/sections/aaa';
import { ELD } from '../data';
import { READ_ON } from './bits';
import { card, GROW, HARD, MORE, START } from './list';

export const Hub = () => (
  <Page game={ELD} className="eld-page" checked={READ_ON} title="Guides" art="/aaa/elden-ring/photos/melina.webp" intro="In plain words, without spoilers unless you open them. Each one has its sources at the bottom." noButtons noSpoilers>
    <Section id="start" title="New here" sub="Read these first."><GuideCards guides={START.map(card)} /></Section>
    <Section id="hard" title="Where players stop" sub="The spots most people get stuck on, in the order you meet them."><GuideCards guides={HARD.map(card)} /></Section>
    <Section id="grow" title="Get stronger" sub="Runes, flasks and help in a fight."><GuideCards guides={GROW.map(card)} /></Section>
    <Section id="more" title="All the others" sub="From a friend at your side to the last achievement."><GuideCards guides={MORE.map(card)} /></Section>
  </Page>
);
