import { Btn, mapLink, Missable, type GuidePart, type Puzzle } from '~/sections/aaa';
import { Find } from '../bits';
import { CLIPS } from '../clips';
import { GTA } from '../data';
import { GtaGuide } from '../GtaPage';
import { Spot } from '../Spot';
import { iconAt } from '../looks';
import { L } from './bits';

const G = (kills: number, heads: number, cars: string) => `Gold: ${kills} kills, ${heads} headshots, ${cars}.`;
const FIVE: Puzzle[] = [
  { id: 'rampage-1', video: CLIPS.rednecks, title: 'The rednecks', answer: 'Stay at the left side of the liquor store and let them come. Take the headshots and the two trucks first, then just shoot.', landmark: 'The Liquor Market on Marina Drive, at the edge of Sandy Shores.', needs: 'The mission Trevor Philips Industries.', gets: G(45, 3, 'two vehicles'), when: 'Two minutes, 25 kills to pass' },
  { id: 'rampage-2', video: CLIPS.vagos, title: 'The Vagos', answer: 'Stay on the sidewalk where you start, so no car runs you over. Throw grenades at the cars they come in, and watch the roof of the store.', landmark: 'Rancho in East Los Santos, on Jamestown Street.', needs: 'The first rampage, and the mission Friends Reunited.', gets: G(45, 6, 'two vehicles'), when: 'Two minutes, 30 kills to pass' },
  { id: 'rampage-3', video: CLIPS.ballas, title: 'The Ballas', answer: 'Stay in the alley with a wall at your side. A few carry rocket launchers: shoot those the moment you see them.', landmark: 'The alley in Chamberlain Hills, near Grove Street.', needs: 'The second rampage.', gets: G(50, 6, 'two vehicles'), when: 'Two minutes, 30 kills to pass' },
  { id: 'rampage-4', video: CLIPS.rampages, title: 'The army', answer: 'Use the grenade launcher on the trucks, they are full of soldiers. A tank needs about seven hits. Then change to the rifle for the headshots.', landmark: 'By the broken army truck in front of Fort Zancudo.', needs: 'The third rampage.', gets: G(45, 6, 'two tanks'), when: 'Three minutes, 35 kills to pass' },
  { id: 'rampage-5', video: CLIPS.hipsters, title: 'The hipsters', answer: 'Aim the shotgun just above their heads and one shot hits several. Two open cars with two people each give you four easy headshots. Blow the cars up after that.', landmark: 'By Cool Beans on Mirror Park Boulevard.', needs: 'The fourth rampage.', gets: G(30, 10, 'two vehicles'), when: 'Two minutes, 20 kills to pass' },
];
const SIGNS = { look: iconAt('pin'), when: iconAt('clock'), need: iconAt('key'), get: iconAt('gold-medals') };
const PARTS: GuidePart[] = [
  { id: 'how', title: 'How a rampage works', body: <>
    <p>A skull on the map, and only Trevor can start it. You get one gun with endless bullets and 25 grenades, and you have to kill enough people before the time is up. The next one opens when you finish the one before.</p>
    <Missable title="They need Trevor alive">Finish all five before the last mission, or choose <L at="guides/endings">option C</L> there.</Missable>
  </> },
  { id: 'gold', title: 'Three things for gold', body: <ol><li><b>Armor first.</b> Buy the best one, and come with full health.</li><li><b>Turn on Trevor’s rage yourself:</b> <Btn ps="L3+R3" pc="Caps_Lock" />. He takes much less damage and hits twice as hard, and headshots fill it up again.</li><li><b>Kill fast.</b> The next wave comes sooner when this one is dead, so the kills come by themselves. Look after the headshots and the vehicles in the first minute.</li></ol> },
  { id: 'five', title: 'The five rampages', body: <div className="g5-stack">{FIVE.map((e, i) => <Find key={e.id} {...e} signs={SIGNS} n={i + 1} tick shot={e.id} pic={<Spot id={e.id} name={e.title} />} map={mapLink(GTA, e.id)} />)}</div> },
  { id: 'missed', title: 'Missed the gold?', body: <p>Replay it from the pause menu under Game, Strangers and Freaks. For the achievement Red Mist you only need to pass all five. Medals don’t matter for it, and rampages don’t count for 100%.</p> },
];
export const Rampages = () => (
  <GtaGuide pic="rampages" by="Trevor" at="50% 40%" title="All five rampages" intro="Where they are, what they want, and how to get gold in each." parts={PARTS}
    lead={<p>Go in with full armor and turn on Trevor’s rage at the start. Only 14.9% of the players on Steam have finished all five.</p>}
    sources={[['GTA Wiki: rampages', 'https://gta.wiki/w/Rampages_in_GTA_V'], ['Prima Games: rampages', 'https://primagames.com/news/grand-theft-auto-5-rampage-missions-guide'], ['PowerPyx: gold medals', 'https://www.powerpyx.com/gta-v-rampage-hipsters-gold-medal-walkthrough/'], ['GTABase: rampages', 'https://gtabase.com//grand-theft-auto-v/side-missions/rampages'], ['Steam: achievement numbers', 'https://steamcommunity.com/stats/271590/achievements']]} />
);
