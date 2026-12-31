// Can I...? Shadows' questions in the shared boxes (../Can).
import { Can } from '../Can';
import { AcPage } from '../core';
import { pic, TOPICS } from './can';

export const CanI = () => (
  <AcPage game="shadows" checked="2026-12-30" title="Can I...?" art="can-i" at="50% 30%" noButtons intro="What everyone asks about Shadows, with a yes or a no. Answers about the story stay covered until you want them."
    sources={[['Ubisoft, updates 1.0.2 to 1.1.11 on Steam', 'https://store.steampowered.com/news/app/3159330'], ['Ubisoft, the road to Awaji', 'https://www.ubisoft.com/en-sg/game/assassins-creed/news/19UTeuAiBlU7JLsGv8xN3t/quickguide-the-road-to-awaji'], ['Xbox Wire, before Claws of Awaji', 'https://news.xbox.com/en-us/2025/09/10/assassins-creed-shadows-claws-of-awaji-expansion/'], ['Shacknews, cross-save', 'https://shacknews.com/article/143382/assassins-creed-shadows-cross-save-cross-progression'], ['Gamepressure, playing only one of them', 'https://www.gamepressure.com/newsroom/can-you-play-only-one-character-naoe-or-yasuke-in-ac-shadows/z27b6c'], ['PC Gamer, unlocking Yasuke', 'https://www.pcgamer.com/games/assassins-creed/ac-shadows-unlock-yasuke-swap-characters'], ['TechRadar, one ending', 'https://techradar.com/gaming/consoles-pc/embargoed-assassins-creed-shadows-main-story-wont-feature-multiple-endings-depending-on-dialogue-choices-but-side-content-will-have-different-outcomes'], ['The Escapist, one ending', 'https://www.escapistmagazine.com/are-there-multiple-endings-in-assassins-creed-shadows/'], ['JorRaptor, all six allies', 'https://www.youtube.com/watch?v=8JmsQUbcfOg']]}>
    <Can topics={TOPICS} pic={pic} />
  </AcPage>
);
