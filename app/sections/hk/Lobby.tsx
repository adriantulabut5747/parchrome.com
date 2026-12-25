// The lobby of both games. One switch changes the whole page, so their facts never mix.
import { Facts, GuideCards, Hero, PuzzleCard, Section, Specs, Stops, Stores, Tips, ToolIndex } from '~/sections/aaa';
import { LOBBY } from './data';
import { Dares } from './Extra';
import { cards } from './Guides';
import { STOPS } from './guide-texts';
import { GameSwitch, HkPage, useWhich } from './HkPage';
import { SEA_PUZZLES } from './toolData';

export function Lobby() {
  const tabs = useWhich(), [which] = tabs, d = LOBBY[which], sea = which === 'ss';
  return (
    <HkPage title={d.title} sources={d.sources} noButtons noSpoilers hero={
      <Hero key={which} top={<GameSwitch tabs={tabs} />} name={d.name} red={d.red} text={d.intro} art={`/aaa/hollow-knight/hero-${which}.webp`} phone={`/aaa/hollow-knight/hero-${which}-phone.webp`} at="100% 50%" keys={d.keys} strip={d.strip} />
    }>
      {sea && <Section id="sea" title="Sea of Sorrow" sub="The free expansion, out since December 11, 2026." all={['Everything about it', '/hollow-knight/tools/sea-of-sorrow']}><PuzzleCard {...SEA_PUZZLES[0]} shot={SEA_PUZZLES[0].id} /></Section>}
      <Section id="tools" title="Every tool" sub="Free, with nothing to install." all={['All tools', '/hollow-knight/tools/']}><ToolIndex skip={d.skip} /></Section>
      <Section id="guides" title="Newest guides" sub="In plain words, without spoilers unless you open them." all={['All guides', '/hollow-knight/guides/']}><GuideCards guides={cards(which).slice(0, 6)} /></Section>
      <Section id="before" title="Before you start" sub="Six things you will be glad you knew."><Tips tips={d.tips} /></Section>
      {sea && <Section id="stops" title="Where players stop" sub="The share of Steam players who got past each point, read on December 24, 2026."><Stops stops={STOPS} /></Section>}
      <Section id="dare" title="Bored? Try this" sub="A small challenge for tonight."><Dares which={which} /></Section>
      <Section id="facts" title="About the game" sub={d.about}><Facts key={which} {...d.facts} /></Section>
      <Section id="specs" title="System requirements" sub={d.specsSay}><Specs key={which} versions={d.specs} /></Section>
      <Section id="get" title="Get the game" sub="The stores’ own pages."><Stores stores={d.stores} /></Section>
    </HkPage>
  );
}
