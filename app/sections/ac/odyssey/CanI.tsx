// Can I...? Odyssey's questions in the shared boxes (../Can).
import { Can } from '../Can';
import { AcPage } from '../core';
import { pic, TOPICS } from './can';

const GP = 'https://www.gamepressure.com/assassins-creed-odyssey/', wiki = (name: string) => ['Assassin’s Creed Wiki, ' + name, 'https://assassinscreed.fandom.com/wiki/' + name.replace(/ /g, '_')] as const;
export const CanI = () => (
  <AcPage game="odyssey" checked="2026-12-30" title="Can I...?" art="can-i" at="50% 34%" noButtons intro="What everyone asks about Odyssey, with a yes or a no. Answers about the story stay covered until you want them."
    sources={[['Ubisoft: starter tips', 'https://news.ubisoft.com/en-us/article/1miYEegFcfTCZk8jmWY4m9/assassins-creed-odyssey-starter-tips-and-guide'], ['Ubisoft: how The Fate of Atlantis starts', 'https://news.ubisoft.com/en-us/article/4p2g7TJVKp0XwZnYsw3oBJ/assassins-creed-odyssey-first-episode-of-the-fate-of-atlantis-story-arc-launches-april-23'], ['Ubisoft: how gear can look', 'https://www.ubisoft.com/en-gb/game/assassins-creed/news/2KhjZqBDOCMuZJtMRzeX8O/introducing-the-visual-customization-system'], ['Push Square, New Game Plus', 'https://www.pushsquare.com/news/2019/02/guide_assassins_creed_odyssey_new_game_plus_-_how_to_start_what_carries_over'], ['PC Gamer, New Game Plus', 'https://www.pcgamer.com/assassins-creed-odyssey-update-adds-new-game-plus-and-dlc-changes'], ['gamepressure, basic questions', GP + 'basic-questions/z210746'], ['gamepressure, quests you can fail', GP + 'can-i-fail-a-quest-in-game/zdb6a4'], ['Steam forum, from console to PC', 'https://steamcommunity.com/app/812140/discussions/0/3823038052313122130'], wiki('Phoibe'), wiki('Perikles'), wiki('Brasidas')]}>
    <Can topics={TOPICS} pic={pic} />
  </AcPage>
);
