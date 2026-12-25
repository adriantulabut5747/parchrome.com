// The Ghost of Tsushima lobby: the banner, every tool, the newest guides, where players stop, the facts, the PC needs,
// the stores and Sony's pictures.
import { Facts, Gallery, GuideCards, Hero, Section, Specs, Stops, Stores, ToolIndex } from '~/sections/aaa';
import { gameNav } from '~/shell/nav';
import { ART, GOT, GotPage, HOME, P, PHOTOS, pic, SONY, sources } from './core';
import SRC from './data/sources.json';
import { GUIDE_CARDS } from './guides/list';
/** Only pages that are built: a menu row without a link is still coming. */
const live = (group: string) => (gameNav[GOT]?.groups ?? []).find(g => g.name === group)?.pages.filter(p => p.link && !p.soon).map(p => p.link!) ?? [];
import { FACTS, PSN, RELEASES, SCORES, SPECS, STOPS, STORES } from './data/lobby';

const SOURCES = sources(SRC.lobby);

export function Lobby() {
  const tools = live('Tools'), guides = GUIDE_CARDS.filter(g => live('Guides').includes(g.href));
  return (
    <GotPage sources={SOURCES} hero={
      <Hero name="Ghost of" red="Tsushima" art={ART('duel')} phone={pic(P.duel, 1200)} at="62% 50%"
        text="One samurai against an invasion, and an island full of foxes, shrines and old legends. Find every spot, solve every Mythic Tale and win every duel."
        keys={[['Browse tools', HOME + '/tools/'], ['Open the map', HOME + '/map']]}
        strip={[['13 million+', 'copies sold'], ['89', 'on Metacritic, PC'], ['Best Art Direction', 'The Game Awards 2020'], ['July 2020', 'first released']]} />
    }>
      {tools.length > 0 && <Section id="tools" title="Every tool" sub="Free, with nothing to install." all={['All tools', HOME + '/tools/']}><ToolIndex /></Section>}
      {guides.length > 0 && <Section id="guides" title="Newest guides" sub="Written in plain words, checked against the game." all={['All guides', HOME + '/guides/']}><GuideCards guides={guides.slice(0, 6)} /></Section>}
      <Section id="stops" title="Where players stop" sub="The share of Steam players who got each one. The lower it is, the more people gave up there."><Stops stops={STOPS} /></Section>
      <Section id="facts" title="About the game" sub="Who made it, when it came out and what it scored."><Facts items={FACTS} releases={RELEASES} scores={SCORES} /></Section>
      <Section id="specs" title="System requirements" sub="The Director’s Cut on PC, with Iki Island and Legends.">
        <Specs versions={SPECS} />
        <ul className="got-psn" aria-label="What needs a PlayStation account on PC">
          {PSN.map(([what, say, need]) => <li key={what} className={'aa-box is-' + need}><b>{what}</b><small>{need === 'yes' ? 'Account needed' : need === 'no' ? 'No account' : 'Your choice'}</small><p>{say}</p></li>)}
        </ul>
      </Section>
      <Section id="get" title="Get the game" sub="The official stores only. Every one sells the Director’s Cut with Iki Island."><Stores stores={STORES} /></Section>
      <Section id="photos" title="Photos" sub="Sony’s own pictures, captured on PS5."><Gallery pics={PHOTOS.filter(x => !x.src.includes(P.duel))} credit={SONY} /></Section>
    </GotPage>
  );
}
