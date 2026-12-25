// The guides page: new players first, then the hard spots, then the rest, for the game picked in the tabs.
import { GuideCards } from '~/sections/aaa';
import { MgPage, Tabs, useWhich } from './core';
import { guidesOf, pickGuides } from './guides/list';
import { Sec } from './signs';

const NEW = { v: ['before-you-start', 'v-stealth', 'common-mistakes', 'play-order'], delta: ['before-you-start', 'delta-stealth', 'common-mistakes', 'play-order'] };
const HARD = { v: ['where-players-stop', 'v-true-ending', 'v-quiet'], delta: ['where-players-stop', 'delta-last-chances', 'delta-foxhound'] };

export function Guides() {
  const [which, pick] = useWhich(), start = pickGuides(...NEW[which]), hard = pickGuides(...HARD[which]);
  return (
    <MgPage key={which} title="Guides" art={which === 'v' ? 'v8' : 'd6'} at={which === 'v' ? '50% 25%' : '50% 40%'} tabs={<Tabs which={which} pick={pick} />} noButtons noSpoilers
      intro="In our own words, without story spoilers unless you open them. Each guide lists its sources at the bottom.">
      <Sec id="start" title="New here" ico="first-hours" say="Read these first."><div className="mg-cards4"><GuideCards guides={start} /></div></Sec>
      <Sec id="hard" title="The hard parts" ico="mountain" say="Where most players stop, and how to finish."><GuideCards guides={hard} /></Sec>
      <Sec id="more" title="All the others"><div className="mg-cards4"><GuideCards guides={guidesOf(which).filter(g => !start.includes(g) && !hard.includes(g))} /></div></Sec>
    </MgPage>
  );
}
