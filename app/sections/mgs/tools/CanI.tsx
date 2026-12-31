// Can I...? Yes or no to what everyone asks about each game, in the shared boxes (../../ac/Can).
import { Can } from '../../ac/Can';
import { MgPage, src, useWhich } from '../core';
import { CAN_PIC, TOPICS } from '../data/can';

const SRC = {
  v: src(['Gamepressure: the difficulty', 'https://gamepressure.com/mgs5thephantompain/is-it-possible-to-change-difficulty-level-in-mgs-v/z27b27'], ['PCGamesN: the Chicken Hat', 'https://www.pcgamesn.com/metal-gear-solid-5-the-phantom-pain/skip-metal-gear-solid-5-the-phantom-pain-s-tougher-sections-by-wearing-a-chicken-hat'], ['PowerPyx: trophy guide', 'https://www.powerpyx.com/guides/metal-gear-solid-v-the-phantom-pain-trophy-guide.html'], ['Gamer Guides: the missions of Chapter 2', 'https://gamerguides.com/metal-gear-solid-v-the-phantom-pain/guide/missions/chapter-2-main-missions'],
    ['Metal Gear Informer: online services that ended', 'https://www.metalgearinformer.com/online-services-for-mgsv-xbox-360-and-ps3-versions-to-be-terminated-on-may-31st-2022/'], ['PSNProfiles: the Ground Zeroes save in 2024', 'https://forum.psnprofiles.com/topic/126127-psa-servers-closing-310522/'], ['Game Informer: Mission 51', 'https://gameinformer.com/b/news/archive/2015/09/02/collectors-edition-blu-ray-shows-mission-apparently-cut-from-mgs-v'], ['Game Informer: how to get a missing buddy back', 'https://www.gameinformer.com/b/features/archive/2015/11/10/how-to-get-your-missing-buddy-back-in-metal-gear-solid-v.aspx'], ['Pictures: Konami on Steam', 'https://store.steampowered.com/app/287700/']),
  delta: src(['Game8: difficulties', 'https://game8.co/games/Metal-Gear-Solid-Delta-Snake-Eater/archives/544488'], ['Game8: New Game Plus', 'https://game8.co/games/Metal-Gear-Solid-Delta-Snake-Eater/archives/546152'], ['Game8: what you can miss', 'https://game8.co/games/Metal-Gear-Solid-Delta-Snake-Eater/archives/546113'], ['GamesHub: no crossplay', 'https://www.gameshub.com/news/article/metal-gear-solid-delta-snake-eater-cross-play-2794567/'], ['PowerPyx: trophy guide', 'https://www.powerpyx.com/metal-gear-solid-3-delta-snake-eater-ps5-remake-trophy-guide-roadmap/'], ['ComicBook: the new features', 'https://comicbook.com/gaming/news/metal-gear-solid-delta-best-new-features'], ['Pictures: Konami on Steam', 'https://store.steampowered.com/app/2417610/']),
};
export function CanI() {
  const [which] = useWhich(), v = which === 'v';
  return (
    <MgPage title="Can I...?" art={v ? 'v2' : 'd7'} at="50% 30%" checked="2026-12-30" noButtons sources={SRC[which]}
      intro={`What everyone asks about ${v ? 'The Phantom Pain' : 'Snake Eater Delta'}, with a yes or a no. Answers about the story stay covered until you want them.`}>
      <Can key={which} topics={TOPICS[which]} pic={id => `/aaa/metal-gear/g/${CAN_PIC[id]}.webp`} />
    </MgPage>
  );
}
