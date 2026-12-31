// Can I...? Mirage's questions in the shared boxes (../Can).
import { Can } from '../Can';
import { AcPage } from '../core';
import { pic, TOPICS } from './can';

const help = (name: string, id: string) => ['Ubisoft Help: ' + name, 'https://www.ubisoft.com/help/article/' + id] as const, news = (name: string, id: string) => ['Ubisoft: ' + name, 'https://www.ubisoft.com/en-us/game/assassins-creed/news/' + id] as const;
export const CanI = () => (
  <AcPage game="mirage" checked="2026-12-30" title="Can I...?" art="can-i" at="50% 45%" noButtons intro="What everyone asks about Mirage, with a yes or a no. The one answer about the story stays covered until you want it."
    sources={[help('New Game Plus and Full Synchronization', '000106392'), help('saved games', '000105455'), news('update 1.1.0', '1MJugDnnhNpzaXZBkAQbXt/ac-mirage-title-update-110-release-notes'), news('New Game Plus and permadeath, update 1.0.6', '4UzQJUuGCKPnC3CIUwgi5G/ac-mirage-title-update-106-release-notes'), news('the new features', '62bserGVoUbHQPrsGCasOU/assassins-creed-mirage-new-gameplay-features-and-valley-of-memory-expansion'),
      ['VideoGamer, skill points', 'https://www.videogamer.com/guides/assassins-creed-mirage-reset-skill-points'], ['Siliconera, skill points', 'https://www.siliconera.com/how-to-get-more-assassins-creed-mirage-skill-points/'], ['Destructoid, looks', 'https://www.destructoid.com/does-assassins-creed-mirage-have-a-transmog-system/'], ['VideoGamer, costumes', 'https://www.videogamer.com/guides/assassins-creed-mirage-costumes-change-appearance'], ['Gamepressure', 'https://www.gamepressure.com/assassins-creed-mirage/'], ['Assassin’s Creed Wiki', 'https://assassinscreed.fandom.com/wiki/Assassin%27s_Creed:_Mirage']]}>
    <Can topics={TOPICS} pic={pic} />
  </AcPage>
);
