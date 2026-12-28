// The Horizon lobby: the switch in the banner turns the whole page from Forbidden West to Zero Dawn, newest first. Its words
// and numbers are in home.json, its layout in aaa/GameHome.tsx. A game's key is its picture folder and its ?game= in a link.
import { GameHome, type HomeGame } from '~/sections/aaa/GameHome';
import { useGameTab, type Source } from '~/sections/aaa';
import HOME from './home.json';

const GAMES = HOME as unknown as HomeGame[], KEYS = GAMES.map(g => g.key);
const SOLD: Source = ['VGC: copies sold', 'https://www.videogameschronicle.com/news/sony-says-horizon-forbidden-west-has-sold-8-4m-copies-taking-the-series-to-32-7m/'];
/** Where the numbers that are not Steam's come from: the score, the copies, the hours. */
const SOURCES: Record<string, Source[]> = {
  'forbidden-west': [['Metacritic, PC', 'https://www.metacritic.com/game/horizon-forbidden-west-complete-edition/critic-reviews/?platform=pc'], ['Wikipedia: Horizon Forbidden West', 'https://en.wikipedia.org/wiki/Horizon_Forbidden_West'], SOLD,
    ['Sportskeeda: how long it is', 'https://www.sportskeeda.com/esports/how-long-is-horizon-forbidden-west'], ['Pictures: PlayStation', 'https://www.playstation.com/en-us/games/horizon-forbidden-west/']],
  'zero-dawn': [['Metacritic, PS5', 'https://www.metacritic.com/game/horizon-zero-dawn-remastered/critic-reviews/?platform=playstation-5'], ['Wikipedia: Horizon Zero Dawn', 'https://en.wikipedia.org/wiki/Horizon_Zero_Dawn'], SOLD,
    ['HowLongToBeat: how long it is', 'https://howlongtobeat.com/game/26784'], ['Pictures: PlayStation', 'https://www.playstation.com/en-us/games/horizon-zero-dawn/']],
};

export function Lobby() {
  const [at, pick] = useGameTab('horizon', KEYS);
  return <GameHome games={GAMES} at={at} pick={pick} home="/horizon" checked="2026-12-28" sources={k => SOURCES[k]} />;
}
