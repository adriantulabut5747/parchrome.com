import { Missable, type GuidePart } from '~/sections/aaa';
import { GtaGuide } from '../GtaPage';
import { L, P, Pts } from './bits';

const PARTS: GuidePart[] = [
  { id: 'cant-undo', title: 'You can’t undo these', body: <>
    <Missable title="Doing all of Lester’s targets during the story">Each of the last four moves a stock, and you earn a share of what you put in. With $20,000 that is small change. After the last heist it is a fortune. <L at="tools/stocks">Which stock, and when</L></Missable>
    <Missable title="Choosing A or B at the end without a save">One of the three is gone, and with him his side missions and up to four achievements. <L at="guides/endings">What each ending costs</L></Missable>
    <Missable title="Driving past Taliana">She lies next to her crashed car on the freeway near Paleto Bay. If you don’t stop in time she dies, and you lose the best and cheapest driver for the last heist.</Missable>
    <Missable title="Bringing Trevor’s hitchhikers home too fast">For the achievement Altruist Acolyte one of them has to go to the cult near Mount Chiliad. Only a few people count, and each comes by once.</Missable>
  </> },
  { id: 'money', title: 'Money you throw away', body: <Pts>
    <P i="gunman"><b>The cheapest crew for a big heist.</b> A bad gunman drops his bag, and a bad driver brings the wrong car. <L at="tools/heists">See what each one costs you</L></P><P i="sports"><b>A supercar in the first hours.</b> Franklin’s own car and his special ability are enough for a long time.</P><P i="golf"><b>The golf club.</b> It costs $150 million and earns $264,500 a week. That is eleven years in the game.</P><P i="garage"><b>Paying for every change to a car.</b> Buy the garage on Route 68 with Franklin first, then it is free.</P><P i="people"><b>Forgetting that each of the three has his own money.</b> Put in the stock with all three, not just the one you play.</P>
  </Pts> },
  { id: 'time', title: 'Time you lose', body: <Pts>
    <P i="heli"><b>Collecting too early.</b> With a helicopter it takes half the time. The parts don’t even show up before you meet Omega.</P><P i="limo"><b>Driving everywhere.</b> Hold <b>change character</b>: often one of the others is already near, or call a taxi and skip.</P><P i="crash"><b>Trying a hard mission again with the same plan.</b> Fail the same part three times and the game lets you skip it. The mission still counts.</P><P i="save-files"><b>Not saving before you try something.</b> Quicksave is on the phone.</P>
  </Pts> },
  { id: 'cheats', title: 'Cheats and mods', body: <Pts><P i="cheats"><b>Cheats switch off achievements</b> until you load a save. Use them, laugh, then load.</P><P i="net"><b>Mods in GTA Online get you banned.</b> Take them out before you go online, or use a second copy of the game.</P></Pts> },
];
export const Mistakes = () => (
  <GtaGuide pic="mistakes" at="50% 40%" title="Mistakes nearly everyone makes" intro="Read this before your first big heist. Four of them can’t be undone." parts={PARTS}
    sources={[['ConsolePulse: common mistakes', 'https://consolepulse.com/multiplatform/gta/guides/gta-5-beginner-tips-2026'], ['G2A: a guide for new players', 'https://www.g2a.com/news/features/guide/gta-5-beginners-guide-story-mode-tips-for-new-players/'], ['PowerPyx: what you can miss', 'https://www.powerpyx.com/gta-v-trophy-guide-roadmap/'], ['GTA Wiki: properties', 'https://gta.wiki/w/Properties_in_GTA_V'], ['SegmentNext: properties', 'https://segmentnext.com/gta-5/mechanics/properties'], ['GTA Wiki: skipping a part of a mission', 'https://gta.wiki/w/Missions'], ['GTA Wiki: the Altruist cult', 'https://gta.wiki/w/Lord_Zapho']]} />
);
