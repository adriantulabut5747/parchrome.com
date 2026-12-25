// The lobby of both games. One switch changes the whole page, so their facts never mix.
import { Facts, PuzzleCard, Section, Specs, Stores } from '~/sections/aaa';
import { LOBBY } from './data';
import { GameSwitch, HkPage, useWhich } from './HkPage';

export function Lobby() {
  const [which, pick] = useWhich(), d = LOBBY[which], sea = which === 'ss';
  return (
    <HkPage title={d.title} intro={d.intro} sources={d.sources} noButtons noSpoilers>
      <GameSwitch which={which} pick={pick} />
      {sea && <Section id="sea" title="Sea of Sorrow" sub="The free expansion, out since December 11, 2026.">
        <PuzzleCard id="sea-start" title="How to start it" answer="Go to the far east of Putrified Ducts, by Fleatopia, and break the wall there. The path behind it leads to the Chapel of the Seafarer."
          landmark="Fleatopia, the fleas’ camp" when="From the second half of Act 2, or in Act 3" />
        <PuzzleCard id="sharpshoal-bells" title="The four bells of Sharpshoal Reef" answer="Hit the Landward Isle bell 2 times, the Highest Shell bell 3 times, the Spikecrust Nest bell once, and the bell at the eastern edge once."
          landmark="The first bell is up a mast, near where you arrive" gets="It shows you the way to Scourer’s Fort" />
      </Section>}
      <Section id="facts" title="About the game" sub={d.about}><Facts {...d.facts} /></Section>
      <Section id="specs" title="System requirements" sub={d.specsSay}><Specs key={which} versions={d.specs} /></Section>
      <Section id="get" title="Get the game" sub="The stores’ own pages."><Stores stores={d.stores} /></Section>
    </HkPage>
  );
}
