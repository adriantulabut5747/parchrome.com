// The guides hub, the cards the lobby shows, and the page of one guide.
import { useLocation } from 'react-router';
import { GuideCards, Section } from '~/sections/aaa';
import type { Which } from './data';
import { GUIDES, type GuideData } from './guide-texts';
import { HkGuide, HkPage, useWhich } from './HkPage';

const card = (g: GuideData) => ({ href: '/hollow-knight/guides/' + g.id, title: g.title, sub: g.sub, img: `/aaa/hollow-knight/cards/${g.id}.webp` });
/** For one game: its own guides and the ones for both. */
export const cards = (which: Which) => GUIDES.filter(g => !g.only || g.only === which).map(card);
export function Hub() {
  const tabs = useWhich(), [which] = tabs, own = GUIDES.filter(g => g.only === which), both = GUIDES.filter(g => !g.only);
  return (
    <HkPage tabs={tabs} title="Guides" intro="In plain words. The story stays hidden until you open it, and the sources are at the bottom of each one." noButtons noSpoilers>
      <Section id="own" title={which === 'hk' ? 'Hollow Knight' : 'Silksong'} sub="Where to go, what to collect."><GuideCards guides={own.map(card)} /></Section>
      <Section id="both" title="For both games" sub="Good to know in either one."><GuideCards guides={both.map(card)} /></Section>
    </HkPage>
  );
}
/** The three after this one, for the same game. */
const next = (g: GuideData) => { const l = GUIDES.filter(x => x === g || !g.only || !x.only || x.only === g.only), i = l.indexOf(g); return [1, 2, 3].map(n => l[(i + n) % l.length]); };
export function OneGuide() {
  const id = useLocation().pathname.replace(/\/$/, '').split('/').pop(), g = GUIDES.find(x => x.id === id) ?? GUIDES[0];
  return <HkGuide key={g.id} title={g.title} intro={g.intro} only={g.only} lead={g.lead} parts={g.parts} sources={g.sources} after={<Section id="next" title="Read next"><GuideCards guides={next(g).map(card)} /></Section>} />;
}
