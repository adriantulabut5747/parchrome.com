// Can I...? GTA V's questions in the shared boxes (../ac/Can).
import { Can } from '../ac/Can';
import { picOf, TOPICS } from './can';
import { GtaPage } from './GtaPage';

export const CanI = () => (
  <GtaPage pic="tips" at="50% 40%" checked="2026-12-30" title="Can I...?" noButtons intro="What everyone asks about the story mode, with a yes or a no. Answers about the story stay covered until you want them."
    sources={[['Rockstar: move your story save to Enhanced', 'https://support.rockstargames.com/articles/mmRgMVfuQC3xNzXK4Cq9b'], ['Rockstar: no more missions show up', 'https://support.rockstargames.com/en-US/articles/2anfBi4NMr3QqtUMeum51b/what-to-do-if-no-further-missions-are-showing-up-in-gtav-story-mode'], ['GuruGamer: skip a mission', 'https://gurugamer.com/pc-console/how-to-skip-missions-in-gta-5-15362'], ['GameRevolution: a new game, no New Game Plus', 'https://www.gamerevolution.com/?p=672550'], ['GTA Wiki: properties', 'https://gta.wiki/w/Properties_in_GTA_V'], ['GTA BOOM: the army base', 'https://www.gtaboom.com/how-to-enter-fort-zancudo-in-gta-5-and-gta-online'], ['Destructoid: selling cars', 'https://www.destructoid.com/how-to-sell-cars-in-gta-5/'], ['Sportskeeda: the police impound', 'https://sportskeeda.com/gta/where-find-impound-gta-5-story-mode'], ['Gamer Guides: the dinghy and scuba gear', 'https://www.gamerguides.com/grand-theft-auto-v/guide/strangers-and-freaks/contact-abigail/death-at-sea'], ['GamesRadar: Easter eggs', 'https://www.gamesradar.com/gta-5-easter-eggs']]}>
    <Can topics={TOPICS} pic={picOf} />
  </GtaPage>
);
