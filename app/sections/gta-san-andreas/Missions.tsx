// The missions: a picture of each hard one that takes you to it, then all 105 in the order you play them, with the steps of the hard ones right there.
import { Fold, Section } from '~/sections/aaa';
import { withBase } from '~/shell/paths';
import { GtaGame } from '../gta/GtaGame';
import { MissionList } from '../gta/MissionList';
import { SHOTS } from './hardShots';
import { ALL, HARD, MISSIONS, PLACES } from './missionList';

const SOURCES = [['GTA Wiki: missions', 'https://www.gta.wiki/w/Missions_in_GTA_San_Andreas'], ['StrategyWiki: how to beat them', 'https://strategywiki.org/wiki/Grand_Theft_Auto:_San_Andreas/Walkthrough'], ['Grand Theft Wiki: the pictures, cropped and made brighter (CC BY-SA 3.0), of a game by Rockstar Games', 'https://www.grandtheftwiki.com/Missions_in_GTA_San_Andreas'], ['Videos: GTA Series Videos on YouTube', 'https://www.youtube.com/@GTASeriesVideos']] as const;
const HOW = new Map(HARD.map(h => [h.id, { ...h, shots: SHOTS[h.id.slice(2)] }])), NAME = new Map(ALL.map(m => [m.id, m.name]));
const PARTS = PLACES.map(([p, name]) => [name, MISSIONS[p].map(m => ({ ...m, how: HOW.get(m.id) }))] as const);

export function Missions() {
  return (
    <GtaGame game="gta-san-andreas" pic="missions" at="50% 30%" title="Missions" intro="How to get through the hard ones, and what every mission pays and opens. Nothing here tells you who dies." sources={SOURCES} noButtons noSpoilers>
      <Section id="hard" title="Stuck on one" sub="Go to the hard one you are on. Its steps and a video are there.">
        <ul className="sa-hard">{HARD.map(h => <li key={h.id}><a href={'#' + h.id}><img src={h.id === 'm-back-to-school' ? `https://i.ytimg.com/vi/${h.yt}/mq1.jpg` : withBase(`/aaa/gta-san-andreas/hard/${h.id.slice(2)}.webp`)} alt="" width="480" height="270" loading="lazy" decoding="async" /><b>{NAME.get(h.id)}</b></a></li>)}</ul>
      </Section>
      <Section id="all" title="Every mission" sub="In the order you can play them. A tick here counts on the 100% page too."><MissionList game="gta-san-andreas" parts={PARTS} /></Section>
      <Section id="ask" title="Good to know" sub="When the next mission doesn’t show up, and what you can skip.">
        <Fold title="There is no letter on the map" sub="It is the wrong time of day, or somebody has to call.">Some missions only start at night, or in the afternoon. The list above says when. If the hour is right, drive around for a few minutes until the phone rings. In San Fierro CJ also has to buy or visit something first: Zero’s shop, the garage, the airfield.</Fold>
        <Fold title="Which ones can I skip" sub={`${ALL.filter(m => m.side).length} of them, for the story.`}>Zero’s three, the Driving School, the four for Wang Cars and the whole casino robbery. You need all of them for 100%, and none of them runs away.</Fold>
        <Fold title="The last mission doesn’t open" sub="You need more streets.">After Los Desperados CJ has to hold 19 gang areas in Los Santos, about a third. Start a war by shooting three of the others while you stand in their street, and win three waves.</Fold>
        <Fold title="The videos have other numbers" sub="The channel counted them in the order it played.">Several missions are open at the same time, so more than one order is right. Go by the name.</Fold>
        <Fold title="I failed. Do I drive back every time" sub="Only in the old game.">The Definitive Edition offers to start the mission again at once. In the old game you have to go back to the letter, so save right before a hard one.</Fold>
        <Fold title="Do these first, they help everywhere" sub="Two jobs in any ambulance or fire truck.">Paramedic to level 12 gives CJ the longest health bar. Firefighter to level 12 makes him safe from fire, also in the last mission. Both work from the first hour.</Fold>
      </Section>
    </GtaGame>
  );
}
