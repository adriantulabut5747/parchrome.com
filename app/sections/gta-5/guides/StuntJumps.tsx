import { Btn, VideoAt, type GuidePart } from '~/sections/aaa';
import { GtaGuide } from '../GtaPage';
import { Done, L, P, PinList, Pts } from './bits';

const PARTS: GuidePart[] = [
  { id: 'rules', title: 'When a jump counts', body: <><p>Two things: you fly over the ramp into the landing zone, and you land on your wheels. A crash right after the landing doesn’t matter.</p><p>25 are enough for 100%. All 50 give you the achievement Show Off. Only 14.6% of the players on Steam have it.</p></> },
  { id: 'ready', title: 'Get ready once', body: <ol>
    <li><b>Take Franklin.</b> His special ability <Btn ps="L3+R3" pc="Caps_Lock" /> slows the time, so you can hit a narrow ramp and turn in the air.</li><li><b>Take a fast motorbike.</b> It fits everywhere and speeds up fast. A few jumps are easier in a car, because a bike flies too far.</li><li><b>Quicksave before each ramp.</b> Failed? Load it, and you stand there again with your bike in one piece.</li><li><b>Hold the nose level.</b> In the air, lean until the wheels point down. Land flat.</li>
  </ol> },
  { id: 'far', title: 'Too short or too far', body: <Pts><P i="jump"><b>Too short:</b> start further back, and use the special ability only for the last meters.</P><P i="slow"><b>Too far:</b> let go of the gas just before the ramp. Slower also gives you more time to straighten.</P><P i="night"><b>Traffic in the way:</b> come back at night. The roads are empty between 2 and 5 in the morning.</P></Pts> },
  { id: 'video', title: 'All 50 in one video', body: <VideoAt id="YWzBHdXeIq0" title="All stunt jumps" by="PowerPyx" wide /> },
  { id: 'list', title: 'The 50 jumps', body: <><Done kind="jump" need={25} /><p>The ticks are the same as on <L at="map">the map</L>. Tap a pin to see the place, with the video at the right second.</p><PinList kind="jump" by={10} noun="Jump" /></> },
];
export const StuntJumps = () => (
  <GtaGuide pic="stunt-jumps" by="Franklin" at="50% 55%" title="All 50 stunt jumps" intro="How to land them, with every ramp on a list you can tick." parts={PARTS}
    lead={<p>Franklin, a fast bike and a quicksave before each ramp. That is nearly the whole trick.</p>}
    sources={[['GTABase: stunt jumps', 'https://www.gtabase.com/grand-theft-auto-v/guides/gta-5-stunt-jumps-locations-all-50-stunt-jumps-map-guide'], ['Gamer Guides: stunt jumps', 'https://www.gamerguides.com/grand-theft-auto-v/guide/side-activities/stunt-jumps/introduction'], ['PowerPyx: all stunt jumps, video', 'https://www.youtube.com/watch?v=YWzBHdXeIq0'], ['Steam: achievement numbers', 'https://steamcommunity.com/stats/271590/achievements']]} />
);
