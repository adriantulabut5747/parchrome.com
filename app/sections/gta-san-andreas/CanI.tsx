// Can I...? The game's questions in the shared boxes (../ac/Can).
import { Can } from '../ac/Can';
import { GtaGame } from '../gta/GtaGame';
import { TOPICS } from './canList';

const W = 'https://www.grandtheftwiki.com/', SOURCES = [['Grand Theft Wiki: closed bridges', W + 'Closed_Bridges'], ['Grand Theft Wiki: swimming', W + 'Swimming'], ['Grand Theft Wiki: Bigfoot', W + 'Bigfoot'], ['Sportskeeda: girlfriends', 'https://sportskeeda.com/gta/gta-san-andreas-girlfriends-guide'], ['Game Rant: no two players in the Definitive Edition', 'https://gamerant.com/gta-san-andreas-definitive-edition-multiplayer-co-op/']] as const;
const HEAD: Record<string, string> = { state: 'home/gta-san-andreas/5', cj: 'gta-san-andreas/can/cj', story: 'home/gta-san-andreas/2', game: 'home/gta-san-andreas/6' };
export const CanI = () => (
  <GtaGame game="gta-san-andreas" pic="can-i" at="50% 40%" title="Can I...?" intro="What everyone asks about the game, with a yes or a no. For the original and the Definitive Edition." sources={SOURCES} noButtons noSpoilers>
    <Can topics={TOPICS} pic={id => `/aaa/${HEAD[id]}.webp`} />
  </GtaGame>
);
