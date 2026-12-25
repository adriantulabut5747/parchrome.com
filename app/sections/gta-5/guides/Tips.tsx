import { Btn, type GuidePart } from '~/sections/aaa';
import { GtaGuide } from '../GtaPage';
import { L, P, Pts } from './bits';

const PARTS: GuidePart[] = [
  { id: 'police', title: 'Losing the police', body: <Pts>
    <P i="eye"><b>Get out of sight, then stay out.</b> The small map shows what each officer sees as a cone. Keep out of the cones until the stars stop blinking.</P>
    <P i="train"><b>Go under the ground.</b> A helicopter can’t follow you into a tunnel or a storm drain. The map shows no route down there, so look at it first.</P>
    <P i="sports"><b>Change the car.</b> They look for the one you did it with. A new one that nobody saw you take helps at once.</P>
    <P i="phone"><b>Call Lester</b> or use a cheat if you just want it gone. <L at="tools/cheats">Two codes lower or raise your stars.</L></P>
  </Pts> },
  { id: 'fights', title: 'Fights', body: <Pts>
    <P i="heart"><b>Health only fills to the half.</b> The rest needs a snack, a health pack, a night’s sleep or fast food.</P>
    <P i="sticky"><b>Throw without changing guns.</b> While you aim, press <Btn ps="L2+left" pc="G" /> to throw a grenade or a sticky bomb. Press <Btn ps="left" pc="G" /> again to set the sticky bombs off.</P>
    <P i="shield"><b>Roll between covers:</b> <Btn ps="L2+square" pc="Right_Mouse+Space" />.</P>
    <P i="aim"><b>Earn cheaper guns.</b> Medals at the shooting range take 10%, 15% or 25% off everything at Ammu-Nation, for the one who won them.</P>
    <P who="Trevor"><b>Trevor is a tank.</b> While he rages he hits twice as hard and takes much less damage. Turn it on in the middle of the fight, not at the end.</P>
  </Pts> },
  { id: 'cars', title: 'Cars', body: <Pts>
    <P i="sound"><b>Pause to stop the alarm.</b> Open the pause menu and close it again, and a stolen car goes quiet. So does a press on the horn.</P>
    <P i="drunk"><b>Duck.</b> <Btn ps="cross" pc="X" /> gets your head down when they shoot into the car.</P>
    <P i="garage"><b>Buy the garage on Route 68.</b> It costs Franklin $349,000, and after that every change to every car there is free.</P>
    <P i="house"><b>Get room for more cars.</b> Each of the three can buy a garage for four more at $30,000.</P>
    <P i="speed"><b>Taxi instead of a long drive.</b> Wave with <Btn ps="right" pc="E" />, then skip the ride. If Franklin owns Downtown Cab Co. he pays nothing.</P>
  </Pts> },
  { id: 'skills', title: 'Quick ways to better skills', body: <>
    <Pts><P i="run"><b>Stamina</b><small>One point for every 175 meters you run, or a minute of swimming</small></P><P i="aim"><b>Shooting</b><small>The shooting range: three points for a gold medal, two for silver, one for bronze</small></P><P i="fist"><b>Strength</b><small>One point for 20 punches that land</small></P><P i="night"><b>Stealth</b><small>One point for every 40 yards in stealth, <Btn ps="L3" pc="Ctrl" /></small></P><P i="plane"><b>Flying</b><small>Three to five points for each gold medal at the flight school</small></P><P i="wheel"><b>Driving</b><small>Two to three points for each stunt jump</small></P><P i="swim"><b>Lungs</b><small>Two points for each minute under water</small></P></Pts>
    <p>Each of the three has his own skills, so do it with the one who needs it.</p>
  </> },
  { id: 'time', title: 'Time and saving', body: <Pts>
    <P i="night"><b>Sleep moves the clock:</b> 12 hours for Trevor, 8 for Franklin, 6 for Michael. Use Trevor to get to the night, Michael for a small step.</P>
    <P i="save-files"><b>Quicksave is on your phone.</b> Do it before a stunt jump, a purchase or a stock deal, and load it if it goes wrong.</P>
    <P i="cheats"><b>Cheats turn off achievements</b> until you load a save. So save first, play around, then load.</P>
  </Pts> },
];
export const Tips = () => (
  <GtaGuide pic="tips" at="50% 45%" title="Tips the game never tells you" intro="Short ones that save you time, money and a few deaths." parts={PARTS}
    sources={[['SVG: expert tips', 'https://svg.com/150769/expert-tips-gta-5-doesnt-tell-you'], ['TheGamer: tricks', 'https://www.thegamer.com/grand-theft-auto-5-tricks-no-idea-about/'], ['GTA Wiki: skills', 'https://gta.wiki/w/Skills_in_GTA_V'], ['GTABase: skills and abilities', 'https://www.gtabase.com/articles/grand-theft-auto-v/gta-5-player-stats-special-abilities-guide'], ['GTA Wiki: properties', 'https://gta.wiki/w/Properties_in_GTA_V'], ['Gamepressure: general hints', 'https://www.gamepressure.com/gtav/general-hints/zd54bb'], ['StrategyWiki: controls', 'https://strategywiki.org/wiki/Grand_Theft_Auto_V/Controls']]} />
);
