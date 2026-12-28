// The Assassin's Creed lobby: the switch in the banner turns the whole page from one game to the next, newest first. Its words
// and numbers are in home.json, its layout in aaa/GameHome.tsx. A game's key is its picture folder and its ?game= in a link.
import { GameHome, type HomeGame } from '~/sections/aaa/GameHome';
import { useGameTab, type Source } from '~/sections/aaa';
import HOME from './home.json';

const GAMES = HOME as unknown as HomeGame[], KEYS = GAMES.map(g => g.key);
const wiki = (page: string): Source => ['Wikipedia: ' + page.replaceAll('_', ' '), 'https://en.wikipedia.org/wiki/' + page.replaceAll("'", '%27')];
const score = (slug: string): Source => ['Metacritic, PC', `https://www.metacritic.com/game/${slug}/critic-reviews/?platform=pc`];
/** Where the numbers that are not Steam's come from: the score, the copies or players, the hours. */
const SOURCES: Record<string, Source[]> = {
  'black-flag': [score('assassins-creed-black-flag-resynced'), wiki("Assassin's_Creed_Black_Flag_Resynced"), ['Insider Gaming: how long it is', 'https://insider-gaming.com/assassins-creed-black-flag-resynced-game-length-hours/']],
  shadows: [score('assassins-creed-shadows'), wiki("Assassin's_Creed_Shadows"), ['PowerPyx: how long it is', 'https://www.powerpyx.com/assassins-creed-shadows-game-length/']],
  mirage: [score('assassins-creed-mirage'), wiki("Assassin's_Creed_Mirage"), ['GameSpot: how long it is', 'https://www.gamespot.com/articles/how-long-is-assassins-creed-mirage/1100-6518117/']],
  valhalla: [score('assassins-creed-valhalla'), wiki("Assassin's_Creed_Valhalla"), ['Gamereactor: 40 million players', 'https://www.gamereactor.eu/ubisoft-black-flag-resynced-outperformed-layoffs/'], ['Game Rant: how long each game is', 'https://gamerant.com/assassins-creed-games-how-long-beat-hltb-list/']],
  odyssey: [score('assassins-creed-odyssey'), wiki("Assassin's_Creed_Odyssey"), ['Game Rant: how long each game is', 'https://gamerant.com/assassins-creed-games-how-long-beat-hltb-list/']],
};

export function Lobby() {
  const [at, pick] = useGameTab('assassins-creed', KEYS);
  return <GameHome games={GAMES} at={at} pick={pick} home="/assassins-creed" checked="2026-12-28" sources={k => SOURCES[k]} />;
}
