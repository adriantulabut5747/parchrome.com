import { Btn, type GuidePart } from '~/sections/aaa';
import { GtaGuide } from '../GtaPage';
import { Done, L, P, PinList, Pts } from './bits';

const PARTS: GuidePart[] = [
  { id: 'steps', title: 'One robbery, step by step', body: <ol>
    <li><b>Park close,</b> with the front to the street and the doors free.</li><li><b>Walk to the counter and aim</b> <Btn ps="L2" pc="Right_Mouse" /> at the clerk. He empties the register into a bag and throws it to you.</li><li><b>Keep aiming until the bag is yours.</b> Some clerks pull a gun when you look away. If he only stares at you, shoot a shelf.</li>
    <li><b>Is there a second register?</b> Shoot it open and take the small money too.</li><li><b>Leave.</b> You have one star when the bag is full and a second one when you walk out. Two stars are easy: turn off the main road and keep out of their sight.</li>
  </ol> },
  { id: 'again', title: 'Doing it again', body: <Pts><P i="face"><b>They remember you.</b> Come back with another character or in other clothes, or the clerk reaches for his gun.</P><P i="clock"><b>Closed?</b> A store that was just robbed shuts for a while. Drive to the next one.</P><P i="gunman"><b>Don’t shoot the clerk.</b> You get less money and more police.</P></Pts> },
  { id: 'why', title: 'How many you need', body: <><p>In the story one store is enough for 100%. There are 19 you can rob.</p><p>The achievement <b>Stick Up Kid</b> wants 20 stores, and it only counts in GTA Online. The 20th is there, in Sandy Shores. Just 11.6% of the players on Steam have it: most of them stop because nothing tells you which ones are left. So write them down, or use the ticks below while you play.</p></> },
  { id: 'list', title: 'All 19 stores', body: <><Done kind="store" /><PinList kind="store" /><p><L at="map?kind=store">See them all on the map</L></p></> },
];
export const Stores = () => (
  <GtaGuide pic="stores" by="Trevor" at="50% 45%" title="Robbing the stores" intro="How to do it clean, and a list of every store so you don’t lose count." parts={PARTS}
    lead={<p>Aim, wait for the bag, walk out, turn off the main road. It takes a minute and brings a few hundred dollars.</p>}
    sources={[['The game’s own scripts: the 19 stores', 'https://github.com/calamity-inc/GTA-V-Decompiled-Scripts'], ['GTA Wiki: robberies', 'https://gta.wiki/w/Robberies'], ['Grand Theft Wiki: armed robbery', 'https://www.grandtheftwiki.com/Armed_Robbery_in_GTA_V'], ['SegmentNext: store robberies', 'https://segmentnext.com/gta-5/quests/store-robberies'], ['GTA Wiki: Stick Up Kid', 'https://gta.wiki/w/Stick_Up_Kid'], ['Steam: achievement numbers', 'https://steamcommunity.com/stats/271590/achievements']]} />
);
