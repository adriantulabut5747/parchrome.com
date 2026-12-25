import { Btn, Missable, type GuidePart } from '~/sections/aaa';
import { GtaGuide } from '../GtaPage';
import { L, P, Pts } from './bits';

const PARTS: GuidePart[] = [
  { id: 'who', title: 'When you get whom', body: <>
    <p>You start with Franklin. The city opens to you step by step, so don’t fight it.</p>
    <Pts><P who="Franklin"><b>Franklin</b>, after the prologue. Cars are his thing.</P><P who="Michael"><b>Michael</b>, after Complications. He is the best shot.</P><P who="Trevor"><b>Trevor</b>, after The Jewel Store Job. He starts in the desert and comes to the city with Friends Reunited.</P></Pts>
    <p>From then on hold <Btn ps="down" pc="Alt" /> to change between them whenever you are not in a mission.</p>
  </> },
  { id: 'first-money', title: 'Your first money', body: <>
    <p>You have little until the first heist, so spend it on what keeps you alive.</p>
    <Pts><P i="shield"><b>Armor</b> before each long mission. Ammu-Nation sells it, and the police stations and some roofs have it for free.</P><P i="guns"><b>One gun for each job:</b> a pistol, a shotgun, a rifle. More of the same is wasted.</P><P i="garage"><b>Brakes and engine</b> for Franklin’s own car. It always comes back to him, even when you wreck it.</P></Pts>
    <p>Clothes, houses and fast cars can wait. After the story each of the three can have more money than he can spend. <L at="guides/money">The money guide</L> shows how.</p>
  </> },
  { id: 'do-early', title: 'Worth doing early', body: <>
    <Pts>
      <P i="gunman"><b>Stop for Packie.</b> He is the best cheap gunman for the heists. Two men rob the Dollar Pills store in the south of the city. Drive them away and he joins your crew. <a href="/gta-5/map?pin=sf-packie">Show him on the map</a></P>
      <P i="driver"><b>Stop for Taliana.</b> She is the best driver and takes the smallest cut. She lies next to her crashed car on the freeway east of Paleto Bay, and she dies if you drive on. Save first. <a href="/gta-5/map?pin=sf-taliana">Show her on the map</a></P>
      <P i="power"><b>Use the special ability all the time.</b> Press <Btn ps="L3+R3" pc="Caps_Lock" />. It fills up again by itself when you drive fast or hit well.</P>
      <P i="save-files"><b>Turn on autosave</b> and use the phone’s Quicksave before you try anything.</P>
    </Pts>
  </> },
  { id: 'wait', title: 'Better to wait', body: <>
    <Missable title="Lester’s last four targets">You have to do the first one, the hotel. Leave the other four until the story is over: each of them moves a stock, and the more money you put in, the more comes out. After The Big Score everyone has millions to put in.</Missable>
    <p>The spaceship parts, letter scraps and stunt jumps never go away. They are quicker with a helicopter and better skills.</p>
  </> },
  { id: 'jewel', title: 'The first heist', body: <>
    <p>The jewel store is the only early choice that matters for your money. The quiet plan pays more and is easier: pick the smart one, and take the hacker Rickie Lukens or Paige Harris.</p><p><L at="tools/heists">The heist planner</L> shows what each crew brings home.</p>
  </> },
];
export const FirstHours = () => (
  <GtaGuide pic="first-hours" by="Franklin" at="50% 40%" title="The first hours" intro="What to do first, what to skip, and what you will be glad you did later." parts={PARTS}
    lead={<p>Follow the story until you have all three characters. Nearly everything else is easier after that, and nothing runs away.</p>}
    sources={[['GTABase: story missions', 'https://www.gtabase.com/grand-theft-auto-v/missions/'], ['ConsolePulse: beginner tips', 'https://consolepulse.com/multiplatform/gta/guides/gta-5-beginner-tips-2026'], ['G2A: a guide for new players', 'https://www.g2a.com/news/features/guide/gta-5-beginners-guide-story-mode-tips-for-new-players/'], ['Gamepressure: general hints', 'https://www.gamepressure.com/gtav/general-hints/zd54bb'], ['GTA Wiki: random events', 'https://gta.wiki/w/Random_Events_in_GTA_V']]} />
);
