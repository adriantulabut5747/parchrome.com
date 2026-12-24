// The Elden Ring lobby.
import { Facts, Gallery, GuideCards, Hero, Page, Section, Specs, Stores, ToolIndex } from '~/sections/aaa';
import { CHECKED, ELD, FACTS, FROM, GUIDES, LOBBY_SOURCES, PHOTOS, RELEASES, SCORES, SPECS, STORES } from './data';

export function Lobby() {
  return (
    <Page game={ELD} checked={CHECKED} sources={LOBBY_SOURCES} noButtons noSpoilers hero={
      <Hero name="Elden" red="Ring" art="/aaa/elden-ring/hero.webp" phone="/aaa/elden-ring/hero-phone.webp"
        text="Every grace, boss, seed and quest of the Lands Between and the Land of Shadow. Find your way, beat what stops you, and miss nothing."
        keys={[['Browse tools', '/elden-ring/tools/'], ['Open the map', '/elden-ring/map']]}
        strip={[['30 million+', 'copies sold'], ['96', 'on Metacritic, PS5'], ['207', 'bosses, with the expansion'], ['Feb 2022', 'first released']]} />
    }>
      <Section id="tools" title="Every tool" sub="Free, with nothing to install."><ToolIndex /></Section>
      {GUIDES.length > 0 && <Section id="guides" title="Newest guides" all={['All guides', '/elden-ring/guides/']}><GuideCards guides={GUIDES.slice(0, 6)} /></Section>}
      <Section id="facts" title="About the game" sub="The Elden Ring is broken and its pieces have gone to warring demigods. You are a Tarnished, called back to put it together and take the throne."><Facts items={FACTS} releases={RELEASES} scores={SCORES} /></Section>
      <Section id="specs" title="System requirements" sub="What Bandai Namco asks for on PC. The expansion needs nothing stronger, only more room."><Specs versions={SPECS} /></Section>
      <Section id="get" title="Get the game" sub="The official stores only."><Stores stores={STORES} /></Section>
      <Section id="photos" title="Photos" sub="Official pictures from the game and the expansion."><Gallery pics={PHOTOS} credit={FROM} /></Section>
    </Page>
  );
}
