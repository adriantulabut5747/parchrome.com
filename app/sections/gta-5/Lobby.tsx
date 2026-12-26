// The GTA 5 lobby. Its words and numbers are in home.json, its layout in aaa/GameHome.tsx.
import { GameHome, type HomeGame } from '~/sections/aaa/GameHome';
import { CHECKED } from './data';
import { card, GUIDES } from './guides/list';
import HOME from './home.json';

const SOURCES = [
  ['Rockstar Games: Grand Theft Auto V', 'https://www.rockstargames.com/gta-v'], ['Wikipedia: Grand Theft Auto V', 'https://en.wikipedia.org/wiki/GTA_V'], ['PC Gamer: GTA V Enhanced', 'https://pcgamer.com/games/grand-theft-auto/gta-5-enhanced-release-date-features-upgrades'], ['Steam: what Enhanced needs', 'https://store.steampowered.com/app/3240220/'],
  ['Steam: achievement numbers', 'https://steamcommunity.com/stats/271590/achievements'], ['Metacritic: PS4', 'https://www.metacritic.com/game/grand-theft-auto-v/'],
] as const;

export const Lobby = () => <GameHome games={HOME as unknown as HomeGame[]} home="/gta-5" guides={() => GUIDES.map(card)} checked={CHECKED} sources={() => SOURCES} />;
