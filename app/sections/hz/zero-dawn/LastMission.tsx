// Before the End: who already stands with you, worked out from the quests ticked off below it.
import { Icon, Missable, Section, useTicks } from '~/sections/aaa';
import { HzPage } from '../core';
import { Rows } from '../Rows';
import pics from './pics.json';
import { ALWAYS, QUESTS, standing } from './allies';

const PS5 = { id: '91SPjaCSpss', by: 'PS5Trophies' };
/** Everyone in one look: the ones who come, and the next quest for each of the others. */
function Allies() {
  const t = useTicks(), all = standing(t.has), main = all.filter(a => !a.extra), here = ALWAYS.length + main.filter(a => !a.left.length).length, of = ALWAYS.length + main.length;
  return (
    <div className="hz-allies">
      <div className="ac-count"><b>{here}</b><span>of {of} allies stand with you</span><i aria-hidden="true"><u style={{ transform: `scaleX(${here / of})` }} /></i></div>
      <ul>{[...ALWAYS.map(ally => ({ ally, extra: false, left: [], always: true })), ...all.map(a => ({ ...a, always: false }))].map(a => (
        <li key={a.ally} className="aa-box" data-here={!a.left.length || undefined}><b>{!a.left.length && <Icon n="check" />}{a.ally}</b><small>{a.always ? 'Always comes' : !a.left.length ? 'Comes to help' : a.left[0].name}{a.left.length > 1 && `, then ${a.left.length - 1} more`}{a.extra && a.left.length > 0 && ' (extra)'}</small></li>))}</ul>
    </div>
  );
}
export function LastMission() {
  return (
    <HzPage game="zero-dawn" checked="2026-12-30" title="Before the End" art="last-mission" noButtons noSpoilers intro="Who stands with you in the last battle depends on 11 quests. Do them before you go to bed in The Looming Shadow."
      sources={[['GamesRadar, every robot (the machine pictures)', 'https://www.gamesradar.com/how-to-destroy-every-single-robot-in-horizon-zero-dawn/'], ['GamesRadar and PC Gamer (the maps; the rings are ours)', 'https://www.pcgamer.com/uk/all-horizon-zero-dawn-power-cells-armor-ancient-armory'], ['PowerPyx, all optional allies', 'https://www.powerpyx.com/horizon-zero-dawn-how-to-get-all-optional-allies/'], ['Nerdburglars, all allies in the Remaster', 'https://nerdburglars.net/gameguides/all-allies-joined-in-horizon-zero-dawn-remastered/'], ['Gameranx, how to recruit all allies', 'https://gameranx.com/features/id/94786/article/horizon-zero-dawn-how-to-recruit-all-optional-allies-defense-guide/'], ['Horizon Wiki, The Looming Shadow', 'https://horizon.fandom.com/wiki/The_Looming_Shadow']]}>
      <Section id="allies" title="Who comes to help" sub="It follows the quests you tick off below.">
        <Allies />
        <Missable title="The bed is the last stop" before="you rest in Olin’s house, in the quest The Looming Shadow">The trophy comes in the scene when Aloy sleeps, and the last battle starts after it. Slept too early? Nothing is lost: after the credits you are back before the last mission. Do the open quests, then go to bed again.</Missable>
      </Section>
      <Section id="quests" title="The quests that bring them" sub="Tick what you have done. The video shows each start on the map."><Rows game="zero-dawn" pics={pics} list={QUESTS} what="quests" video={PS5} watch="See where it starts" tick="Done" /></Section>
      <Section id="know" title="Good to know">
        <ul className="ac-ways">{[['What you say doesn’t matter', 'Heart, fist or brain: none of your answers changes who comes.'], ['A quest is done when it says so', 'Someone is missing? Look for a last talk that is still open, at the Lodge, the temple or the prison.'], ['Can’t find a quest?', 'All of them are open once you reach The Looming Shadow. Look under errands too, not only side quests.'], ['Say hello before you sleep', 'Your allies wait at the ridge and at the Spire. Both visits are optional goals.']].map(([a, b]) => <li key={a} className="aa-box"><b>{a}</b><p>{b}</p></li>)}</ul>
      </Section>
    </HzPage>
  );
}
