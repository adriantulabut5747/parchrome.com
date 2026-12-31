// Hunting Trials: the time to beat on every row, what counts and what works beside it.
import { Key, Section } from '~/sections/aaa';
import { HzPage } from '../core';
import { Rows, type Row } from '../Rows';
import pics from './pics.json';
import { HALF, LEVEL, time, TRIALS } from './trials';

const PYX = { id: 'sUatPm1tckY', by: 'PowerPyx' }, SNOW = { id: 'akOfKmcz9VA', by: 'AM8RTY' };
const LIST: Row[] = TRIALS.map(({ sun: [best, next], ground, at, ...t }) => {
  const snow = ground === 'Snowchants';
  return { ...t, group: ground, tag: `${snow ? '1st place' : 'Blazing Sun'} ${time(best)}`, at: snow ? { ...SNOW, at, title: t.name } : at,
    facts: [[snow ? '2nd place' : 'Full Sun', time(next)], [snow ? '3rd place' : 'Half Sun', time(HALF)], ['Level', `${LEVEL[ground]} or more`]] };
});
export function HuntingTrials() {
  return (
    <HzPage game="zero-dawn" checked="2026-12-30" title="Hunting Trials" art="hunting-trials" noButtons noSpoilers intro="The time to beat in all 18 trials, and the trick that gets you under it."
      sources={[['GamesRadar, every robot (the machine pictures)', 'https://www.gamesradar.com/how-to-destroy-every-single-robot-in-horizon-zero-dawn/'], ['GamesRadar and PC Gamer (the maps; the rings are ours)', 'https://www.pcgamer.com/uk/all-horizon-zero-dawn-power-cells-armor-ancient-armory'], ['PC Gamer, a Blazing Sun in every trial', 'https://www.pcgamer.com/uk/how-to-get-blazing-suns-in-every-hunter-trial-in-horizon-zero-dawn/'], ['Gamepressure, hunting grounds', 'https://www.gamepressure.com/horizon-zero-dawn/hunting-grounds/zd9a0c'], ['GoSuNoob, Frozen Wilds trials', 'https://www.gosunoob.com/horizon-zero-dawn/frozen-wilds-hunting-grounds-trials-control-onslaught-chieftains/'], ['PowerPyx, all trials', 'https://www.powerpyx.com/horizon-zero-dawn-blazing-sun-marks-guide-all-trials-at-hunting-grounds/'], ['Horizon Wiki, hunting grounds', 'https://horizon.fandom.com/wiki/Hunting_Grounds']]}>
      <Section id="trials" title="All 18 trials" sub="Try them as often as you like, only your best time counts. Tick a trial when you beat the time on it."><Rows game="zero-dawn" pics={pics} list={LIST} what="trials" video={PYX} tick="Beaten" /></Section>
      <Section id="ready" title="Before you start">
        <ul className="ac-ways">{[['Bring the Tearblaster', 'It makes about half of the trials easy. You get it for the quest Hunter’s Blind, and three Half Suns at one ground are enough to open that quest line.'], ['Mark them from the top', 'You have time up there before the clock starts. Scan the machines and show their paths, then pick the rope nearest to them.'], ['Save first', 'You can’t save during a trial. Save at the campfire, and load it if you wasted too much ammo.'], ['Wear the Shield-Weaver', 'Its shield takes the hits, so you can run straight in.']].map(([a, b]) => <li key={a} className="aa-box"><b>{a}</b><p>{b}</p></li>)}</ul>
        <div className="ac-gap"><Key href="/horizon/zero-dawn/shield-weaver" end="go">Get the Shield-Weaver</Key></div>
      </Section>
      <Section id="rewards" title="What you get" sub="From Aidaba in the Hunters Lodge in Meridian. The three Snowchants trials don’t count for these.">
        <ul className="ac-ways">{[['15 Half Suns or better', 'The Lodge Blast Sling.'], ['15 Full Suns or better', 'The Lodge Ropecaster.'], ['15 Blazing Suns', 'The Lodge War Bow.'], ['3 Blazing Suns at one ground', 'A skill point, at each ground. First place in all three Snowchants trials gives one too.']].map(([a, b]) => <li key={a} className="aa-box"><b>{a}</b><p>{b}</p></li>)}</ul>
      </Section>
    </HzPage>
  );
}
