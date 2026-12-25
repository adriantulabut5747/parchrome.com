import { Btn, type GuidePart } from '~/sections/aaa';
import { GtaGuide } from '../GtaPage';
import { L } from './bits';

const PARTS: GuidePart[] = [
  { id: 'police', title: 'Losing the police', body: <ul>
    <li><b>Get out of sight, then stay out.</b> The small map shows what each officer sees as a cone. Keep out of the cones until the stars stop blinking.</li>
    <li><b>Go under the ground.</b> A helicopter can’t follow you into a tunnel or a storm drain. The map shows no route down there, so look at it first.</li>
    <li><b>Change the car.</b> They look for the one you did it with. A new one that nobody saw you take helps at once.</li>
    <li><b>Call Lester</b> or use a cheat if you just want it gone. <L at="tools/cheats">Two codes lower or raise your stars.</L></li>
  </ul> },
  { id: 'fights', title: 'Fights', body: <ul>
    <li><b>Health only fills to the half.</b> The rest needs a snack, a health pack, a night’s sleep or fast food.</li>
    <li><b>Throw without changing guns.</b> While you aim, press <Btn ps="L2+left" pc="G" /> to throw a grenade or a sticky bomb. Press <Btn ps="left" pc="G" /> again to set the sticky bombs off.</li>
    <li><b>Roll between covers:</b> <Btn ps="L2+square" pc="Right_Mouse+Space" />.</li>
    <li><b>Earn cheaper guns.</b> Medals at the shooting range take 10%, 15% or 25% off everything at Ammu-Nation, for the one who won them.</li>
    <li><b>Trevor is a tank.</b> While he rages he hits twice as hard and takes much less damage. Turn it on in the middle of the fight, not at the end.</li>
  </ul> },
  { id: 'cars', title: 'Cars', body: <ul>
    <li><b>Pause to stop the alarm.</b> Open the pause menu and close it again, and a stolen car goes quiet. So does a press on the horn.</li>
    <li><b>Duck.</b> <Btn ps="cross" pc="X" /> gets your head down when they shoot into the car.</li>
    <li><b>Buy the garage on Route 68.</b> It costs Franklin $349,000, and after that every change to every car there is free.</li>
    <li><b>Get room for more cars.</b> Each of the three can buy a garage for four more at $30,000.</li>
    <li><b>Taxi instead of a long drive.</b> Wave with <Btn ps="right" pc="E" />, then skip the ride. If Franklin owns Downtown Cab Co. he pays nothing.</li>
  </ul> },
  { id: 'skills', title: 'Quick ways to better skills', body: <>
    <table><thead><tr><th scope="col">Skill</th><th scope="col">The quickest way</th></tr></thead><tbody>
      <tr><td>Stamina</td><td>One point for every 175 meters you run, or a minute of swimming</td></tr><tr><td>Shooting</td><td>The shooting range: three points for a gold medal, two for silver, one for bronze</td></tr><tr><td>Strength</td><td>One point for 20 punches that land</td></tr><tr><td>Stealth</td><td>One point for every 40 yards in stealth, <Btn ps="L3" pc="Ctrl" /></td></tr>
      <tr><td>Flying</td><td>Three to five points for each gold medal at the flight school</td></tr><tr><td>Driving</td><td>Two to three points for each stunt jump</td></tr><tr><td>Lungs</td><td>Two points for each minute under water</td></tr>
    </tbody></table>
    <p>Each of the three has his own skills, so do it with the one who needs it.</p>
  </> },
  { id: 'time', title: 'Time and saving', body: <ul>
    <li><b>Sleep moves the clock:</b> 12 hours for Trevor, 8 for Franklin, 6 for Michael. Use Trevor to get to the night, Michael for a small step.</li>
    <li><b>Quicksave is on your phone.</b> Do it before a stunt jump, a purchase or a stock deal, and load it if it goes wrong.</li>
    <li><b>Cheats turn off achievements</b> until you load a save. So save first, play around, then load.</li>
  </ul> },
];
export const Tips = () => (
  <GtaGuide pic="tips" at="50% 45%" title="Tips the game never tells you" intro="Short ones that save you time, money and a few deaths." parts={PARTS}
    sources={[['SVG: expert tips', 'https://svg.com/150769/expert-tips-gta-5-doesnt-tell-you'], ['TheGamer: tricks', 'https://www.thegamer.com/grand-theft-auto-5-tricks-no-idea-about/'], ['GTA Wiki: skills', 'https://gta.wiki/w/Skills_in_GTA_V'], ['GTABase: skills and abilities', 'https://www.gtabase.com/articles/grand-theft-auto-v/gta-5-player-stats-special-abilities-guide'], ['GTA Wiki: properties', 'https://gta.wiki/w/Properties_in_GTA_V'], ['Gamepressure: general hints', 'https://www.gamepressure.com/gtav/general-hints/zd54bb'], ['StrategyWiki: controls', 'https://strategywiki.org/wiki/Grand_Theft_Auto_V/Controls']]} />
);
