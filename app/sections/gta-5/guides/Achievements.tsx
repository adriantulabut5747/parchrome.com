import type { ReactNode } from 'react';
import { Missable, type GuidePart } from '~/sections/aaa';
import { withBase } from '~/shell/paths';
import { Ico } from '../bits';
import { GtaGuide } from '../GtaPage';
import { L } from './bits';

/** `pic`: "!name" is the achievement's own picture from Steam, anything else a painted icon. */
type A = readonly [pic: string, name: string, how: ReactNode, pct?: number];
const EASY: A[] = [
  ['!sidearm', 'Pimp My Sidearm', 'Buy every part for one gun at Ammu-Nation, the color too. The pistol is the cheapest, about $3,400.', 42.8], ['!customs', 'Los Santos Customs', 'Buy every kind of change for one car in one garage, down to the plate and the windows. A cheap Weeny Issi will do.', 23.0], ['!alpha', 'Trading Pure Alpha', <>Sell one stock for more than you paid. <L at="tools/stocks">The safest way</L></>, 20.8], ['!director', 'First Time Director', 'Open the Rockstar Editor from the pause menu, start Director Mode and step into it with an actor you unlocked.', 13.6],
  ['swim', 'Out of Your Depth', 'Swim or drift far out to sea and wait for the shark.'], ['stungun', 'Wanted: Alive or Alive', 'Take Trevor to Maude. Stun one of her targets, or hurt him a little, and bring him to her alive.'], ['people', 'Three Man Army', 'After Friends Reunited, bring all three together and hold out for three minutes with three stars.'],
];
const MONEY: A[] = [
  ['!cheddar', 'A Lot of Cheddar', 'Spend $200 million in all. Stocks count: buy a lot, sell at once, buy again.', 15.6], ['!fare', 'All’s Fare in Love and War', 'Buy Downtown Cab Co. with Franklin for $200,000, wait for the call and do the private fare.', 12.5], ['stunt', 'TP Industries Arms Race', 'Buy McKenzie Field Hangar with Trevor and do all of the smuggling jobs. Save and load to bring back the next one.'], ['barrel', 'Waste Management', <>Buy the Sonar dock and fish up all 30 barrels. <L at="map?kind=waste">Where they lie</L></>],
];
const LONG: A[] = [
  ['!redmist', 'Red Mist', <>All five rampages. <L at="guides/rampages">How to do them</L></>, 14.9], ['!showoff', 'Show Off', <>All 50 stunt jumps. <L at="guides/stunt-jumps">The list</L></>, 14.6], ['!multi', 'Multi-Disciplined', <>One gold medal in each of six hobbies. <L at="guides/gold-medals">The easiest ones</L></>, 11.1], ['!altruist', 'Altruist Acolyte', <>Drive a hitchhiker to the cult near Mount Chiliad with Trevor, not to the place they ask for. <L at="map?kind=event">Who you can meet</L></>, 11.1], ['bridge', 'Close Shave', <>All 50 bridges and all 15 knife flights. <L at="map?kind=bridge">On the map</L></>],
  ['part', 'From Beyond the Stars', <>All 50 spaceship parts. <L at="map?kind=part">On the map</L></>], ['scrap', 'A Mystery, Solved', <>All 50 letter scraps and the mission after them. <L at="map?kind=scrap">On the map</L></>], ['epsilon', 'Kifflom!', <>The whole Epsilon Program with Michael. <L at="guides/epsilon">Step by step</L></>], ['plane', 'San Andreas Sightseer', 'Uncover nearly the whole map, the sea too. A jet does it fastest.'], ['!perspective', 'A New Perspective', 'Play 15 hours in first person.'], ['gold-medals', 'Solid Gold, Baby!', '70 gold medals in missions. Replays count.'], ['100-percent', 'Career Criminal', <>100% of the game. <L at="guides/100-percent">The road there</L></>],
];
const List = ({ a }: { a: A[] }) => <ul className="g5-pts g5-ach">{a.map(([pic, n, how, p]) => <li key={n}>{pic[0] === '!' ? <img className="g5-ic" src={withBase(`/aaa/gta-5/ach/${pic.slice(1)}.webp`)} alt="" width="64" height="64" loading="lazy" decoding="async" /> : <Ico n={pic} />}<div><b>{n}</b><small>{how}</small></div>{p && <strong>{p}%</strong>}</li>)}</ul>;
const PARTS: GuidePart[] = [
  { id: 'gone', title: 'Do these before the last mission', body: <><Missable title="Four need Trevor, one needs Michael">Red Mist, TP Industries Arms Race, Wanted: Alive or Alive and Altruist Acolyte need Trevor. Kifflom! needs Michael. Pick <L at="guides/endings">option C</L> at the end and none of them runs away.</Missable></> },
  { id: 'story', title: 'From the story', body: <p>Ten come by themselves when you play: for getting to know the three, for the heists and for the end. Look out for the others along the way.</p> },
  { id: 'easy', title: 'Quick ones', body: <><p>Most of them take less than half an hour. The number is the share of players on Steam who have it.</p><List a={EASY} /></> }, { id: 'money', title: 'With money', body: <List a={MONEY} /> }, { id: 'long', title: 'The long ones', body: <List a={LONG} /> },
  { id: 'cheats', title: 'Nothing pops up?', body: <p>Cheats switch achievements off until you load a save made without them.</p> },
];
export const Achievements = () => (
  <GtaGuide pic="achievements" by="Michael" at="50% 45%" title="Story achievements" intro="Every one you don’t get by simply playing, the quick ones first." parts={PARTS}
    lead={<p>You can get all of them on one save if all three stay alive. Take option C at the end.</p>}
    sources={[['GamesRadar: every achievement', 'https://www.gamesradar.com/gta5-achievement-trophy-guide'], ['PowerPyx: trophy guide', 'https://www.powerpyx.com/gta-v-trophy-guide-roadmap/'], ['Gamer Guides: roadmap', 'https://www.gamerguides.com/grand-theft-auto-v/guide/trophies-achievements/Guide/roadmap'], ['Steam: achievement numbers', 'https://steamcommunity.com/stats/271590/achievements']]} />
);
