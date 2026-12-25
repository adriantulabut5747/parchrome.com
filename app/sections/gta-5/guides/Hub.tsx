// The guides hub: the hard spots first, then the rest.
import { GuideCards } from '~/sections/aaa';
import { Sec } from '../bits';
import { GtaPage } from '../GtaPage';
import { card, GUIDES, HARD } from './list';

export const Hub = () => (
  <GtaPage pic="guides" at="50% 45%" title="Guides" intro="In plain words, without spoilers unless you open them. Each one has its sources at the bottom." noButtons noSpoilers>
    <Sec id="start" title="New here" by="Franklin" say="Read these first."><GuideCards guides={GUIDES.slice(0, 3).map(card)} /></Sec>
    <Sec id="hard" title="Where players stop" by="Trevor" say="Fewer than one in four Steam players have finished these."><GuideCards guides={HARD.map(h => card(GUIDES.find(g => g[0] === h)!))} /></Sec>
    <Sec id="more" title="All the others" by="Michael" say="From the first controls to the last secret."><GuideCards guides={GUIDES.slice(3).filter(g => !HARD.includes(g[0])).map(card)} /></Sec>
  </GtaPage>
);
