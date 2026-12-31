// Can I...? The game's questions in the shared boxes (../ac/Can).
import { Can } from '../ac/Can';
import { GtaGame } from '../gta/GtaGame';
import { TOPICS } from './canList';

const W = 'https://www.grandtheftwiki.com/', SOURCES = [['Grand Theft Wiki: the statue', W + 'Statue_of_Happiness'], ['Grand Theft Wiki: safehouses', W + 'Safehouses_in_GTA_IV'], ['Grand Theft Wiki: wanted level', W + 'Wanted_Level_in_GTA_IV'], ['Grand Theft Wiki: San Andreas and GTA IV compared', W + 'Comparisons_Between_GTA_San_Andreas_and_GTA_IV'], ['Sportskeeda: no planes, and why', 'https://www.sportskeeda.com/gta/5-major-downgrades-gta-4-compared-gta-san-andreas'], ['Rockstar: the PC update of 2020', 'https://support.rockstargames.com/articles/5znA3ag8pAsKuExHi2I3aa/grand-theft-auto-iv-and-grand-theft-auto-episodes-from-liberty-city-updates-to-remove-games-for-windows-live']] as const;
const HEAD: Record<string, string> = { city: 'home/gta-4/1', niko: 'home/gta-4/t1', story: 'gta-4/can/story', game: 'gta-4/can/game' };
export const CanI = () => (
  <GtaGame game="gta-4" pic="can-i" at="50% 22%" title="Can I...?" intro="What everyone asks about the game, with a yes or a no." sources={SOURCES} noButtons>
    <Can topics={TOPICS} pic={id => `/aaa/${HEAD[id]}.webp`} />
  </GtaGame>
);
