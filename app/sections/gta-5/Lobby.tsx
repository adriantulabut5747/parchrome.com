// The GTA 5 lobby.
import { Facts, Gallery, Hero, Page, Section, Specs, Stores, ToolIndex } from '~/sections/aaa';
import { CHECKED, FACTS, GTA, PHOTOS, RELEASES, ROCKSTAR, SCORES, SPECS, STORES } from './data';

export function Lobby() {
  return (
    <Page game={GTA} checked={CHECKED} hero={
      <Hero name="Grand Theft" red="Auto V" art="/aaa/gta-5/hero.webp" phone="/aaa/gta-5/hero-phone.webp" at="100% 100%"
        text="Three criminals, one city and a map full of secrets. Find every collectible, plan the best heists and finish the story your way."
        keys={[['Browse tools', '/gta-5/tools/'], ['Open the map', '/gta-5/map']]}
        strip={[['230 million+', 'copies sold'], ['97', 'on Metacritic, PS4'], ['69', 'story missions'], ['Sept 2013', 'first released']]} />
    }>
      <Section id="tools" title="Every tool" sub="Free, with nothing to install."><ToolIndex /></Section>
      <Section id="facts" title="About the game" sub="Who made it, when it came out and what it scored."><Facts items={FACTS} releases={RELEASES} scores={SCORES} /></Section>
      <Section id="specs" title="System requirements" sub="Two versions are on PC. Buying one gives you both."><Specs versions={SPECS} /></Section>
      <Section id="get" title="Get the game" sub="The official stores only."><Stores stores={STORES} /></Section>
      <Section id="photos" title="Photos" sub="Rockstar’s own pictures from GTA V Enhanced."><Gallery pics={PHOTOS} credit={ROCKSTAR} /></Section>
    </Page>
  );
}
