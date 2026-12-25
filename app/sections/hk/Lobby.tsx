// The lobby of both games. One switch changes the whole page, so their facts never mix.
import { Facts, PuzzleCard, Section, Specs, Stores, ToolIndex } from '~/sections/aaa';
import { LOBBY } from './data';
import { GameSwitch, HkPage, useWhich } from './HkPage';
import { SEA_PUZZLES } from './tools';

export function Lobby() {
  const [which, pick] = useWhich(), d = LOBBY[which], sea = which === 'ss';
  return (
    <HkPage title={d.title} intro={d.intro} sources={d.sources} noButtons noSpoilers>
      <GameSwitch which={which} pick={pick} />
      {sea && <Section id="sea" title="Sea of Sorrow" sub="The free expansion, out since December 11, 2026." all={['Everything about it', '/hollow-knight/tools/sea-of-sorrow']}><PuzzleCard {...SEA_PUZZLES[0]} /></Section>}
      {sea && <Section id="tools" title="Every tool" sub="Free, with nothing to install."><ToolIndex /></Section>}
      <Section id="facts" title="About the game" sub={d.about}><Facts {...d.facts} /></Section>
      <Section id="specs" title="System requirements" sub={d.specsSay}><Specs key={which} versions={d.specs} /></Section>
      <Section id="get" title="Get the game" sub="The stores’ own pages."><Stores stores={d.stores} /></Section>
    </HkPage>
  );
}
