// Every story achievement you don't get by simply playing, with a tick, and the ones you can lose.
import type { ReactNode } from 'react';
import { Icon, Missable, Section, useTicks } from '~/sections/aaa';
import { withBase } from '~/shell/paths';
import { Ico } from '../bits';
import { GtaPage } from '../GtaPage';
import '../pages.css';
import { L } from './bits';

/** `pic`: "!name" is the achievement's own picture from Steam, anything else a painted icon. */
type A = readonly [pic: string, name: string, how: ReactNode, pct?: number, who?: 'Trevor' | 'Michael'];
const EASY: A[] = [
  ['!sidearm', 'Pimp My Sidearm', 'Buy every part for one gun at Ammu-Nation, the color too. The pistol is the cheapest, about $3,400.', 42.8], ['!customs', 'Los Santos Customs', 'Buy every kind of change for one car in one garage, down to the plate and the windows. A cheap Weeny Issi will do.', 23.0], ['!alpha', 'Trading Pure Alpha', <>Sell one stock for more than you paid. <L at="tools/stocks">The safest way</L></>, 20.8], ['!director', 'First Time Director', 'Open the Rockstar Editor from the pause menu, start Director Mode and step into it with an actor you unlocked.', 13.6],
  ['swim', 'Out of Your Depth', 'Swim or drift far out to sea and wait for the shark.'], ['stungun', 'Wanted: Alive or Alive', 'Take Trevor to Maude. Stun one of her targets, or hurt him a little, and bring him to her alive.', undefined, 'Trevor'], ['people', 'Three Man Army', 'After Friends Reunited, bring all three together and hold out for three minutes with three stars.'],
];
const MONEY: A[] = [
  ['!cheddar', 'A Lot of Cheddar', 'Spend $200 million in all. Stocks count: buy a lot, sell at once, buy again.', 15.6], ['!fare', 'All’s Fare in Love and War', 'Buy Downtown Cab Co. with Franklin for $200,000, wait for the call and do the private fare.', 12.5], ['stunt', 'TP Industries Arms Race', 'Buy McKenzie Field Hangar with Trevor and do all of the smuggling jobs. Save and load to bring back the next one.', undefined, 'Trevor'], ['barrel', 'Waste Management', <>Buy the Sonar dock and fish up all 30 barrels. <L at="guides/collectibles?kind=waste">Where they lie</L></>],
];
const LONG: A[] = [
  ['!redmist', 'Red Mist', <>All five rampages. <L at="tools/missions#gold-ram1">How to win them</L></>, 14.9, 'Trevor'], ['!showoff', 'Show Off', <>All 50 stunt jumps. <L at="guides/stunt-jumps">The list</L></>, 14.6], ['!multi', 'Multi-Disciplined', <>One gold medal in each of six hobbies. <L at="tools/missions#hobbies">What gold takes</L></>, 11.1], ['!altruist', 'Altruist Acolyte', <>Drive a hitchhiker to the cult near Mount Chiliad with Trevor, not to the place they ask for. <L at="map?kind=event">Who you can meet</L></>, 11.1, 'Trevor'], ['bridge', 'Close Shave', <>All 50 bridges and all 15 knife flights. <L at="guides/collectibles?kind=bridge">All of them</L></>],
  ['part', 'From Beyond the Stars', <>All 50 spaceship parts. <L at="guides/collectibles?kind=part">All of them</L></>], ['scrap', 'A Mystery, Solved', <>All 50 letter scraps and the mission after them. <L at="guides/collectibles?kind=scrap">All of them</L></>], ['epsilon', 'Kifflom!', <>The whole Epsilon Program with Michael. <L at="guides/epsilon">Step by step</L></>, undefined, 'Michael'], ['plane', 'San Andreas Sightseer', 'Uncover nearly the whole map, the sea too. A jet does it fastest.'], ['!perspective', 'A New Perspective', 'Play 15 hours in first person.'], ['gold-medals', 'Solid Gold, Baby!', <>70 gold medals in missions. Replays count. <L at="tools/missions">Every goal</L></>], ['100-percent', 'Career Criminal', <>100% of the game. <L at="tools/save-check">The road there</L></>],
];
const GROUPS = [['easy', 'Quick ones', 'Most of them take less than half an hour.', EASY], ['money', 'With money', '', MONEY], ['long', 'The long ones', '', LONG]] as const;
const tickOf = (name: string) => 'ach-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/, ''), ALL = [...EASY, ...MONEY, ...LONG];

export function Achievements() {
  const t = useTicks(), got = t.count(ALL.map(a => tickOf(a[1])));
  return (
    <GtaPage pic="achievements" at="50% 45%" checked="2026-12-30" title="Story achievements" intro="Every one you don’t get by simply playing. You can get all of them on one save." noButtons noSpoilers
      sources={[['GamesRadar: every achievement', 'https://www.gamesradar.com/gta5-achievement-trophy-guide'], ['PowerPyx: trophy guide', 'https://www.powerpyx.com/gta-v-trophy-guide-roadmap/'], ['Gamer Guides: roadmap', 'https://www.gamerguides.com/grand-theft-auto-v/guide/trophies-achievements/Guide/roadmap'], ['Steam: achievement numbers', 'https://steamcommunity.com/stats/271590/achievements']]}>
      <Section id="gone" title="Before the last mission">
        <Missable title="Four need Trevor, one needs Michael">They are marked below. Choose <L at="guides/endings">option C</L> at the end and none of them runs away.</Missable>
        <div className="g5-two g5-gap"><div className="aa-box g5-pad"><h3>Ten come by themselves</h3><p>For getting to know the three, for the heists and for the end of the story.</p></div><div className="aa-box g5-pad"><h3>Nothing pops up?</h3><p>Cheats switch achievements off until you load a save made without them.</p></div></div>
      </Section>
      <Section id="list" title="The ones you have to work for" sub="The number is the share of players on Steam who have it.">
        <div className="ac-count" aria-live="polite"><b>{got}</b><span>of {ALL.length} done</span><i aria-hidden="true"><u style={{ transform: `scaleX(${got / ALL.length})` }} /></i></div>
        {GROUPS.map(([id, title, line, list]) => <section key={id} id={id} aria-label={title}><h3 className="g5p-h">{title}</h3>{line && <p className="aa-note">{line}</p>}<ul className="g5p-ach">{list.map(([pic, name, how, pct, who]) => { const k = tickOf(name); return (
          <li key={name} id={k} className="aa-box">{pic[0] === '!' ? <img src={withBase(`/aaa/gta-5/ach/${pic.slice(1)}.webp`)} alt="" width="64" height="64" loading="lazy" decoding="async" /> : <Ico n={pic} />}
            <div><h4>{name}</h4><p>{how}</p>{(pct || who) && <small>{[pct && `${pct}% on Steam`, who && `Needs ${who}`].filter(Boolean).join(' · ')}</small>}</div>
            <button type="button" className="aa-tick" aria-pressed={t.has(k)} aria-label={'Done: ' + name} onClick={() => t.toggle(k)}><Icon n="check" /></button></li>); })}</ul></section>)}
      </Section>
    </GtaPage>
  );
}
