// The lobbies of GTA V, GTA IV and San Andreas, newest first. Each has an address of its own, and the switch in the banner turns
// the page from one to the other. Their words and numbers are in home.json, their layout in aaa/GameHome.tsx.
import { useLocation } from 'react-router';
import type { Source } from '~/sections/aaa';
import { GameHome, type HomeGame } from '~/sections/aaa/GameHome';
import { CHECKED } from './data';
import HOME from './home.json';

const GAMES = HOME as unknown as HomeGame[], home = (key: string) => (key === 'gta' ? '/gta-5' : '/' + key);
const SOURCES: Record<string, Source[]> = {
  gta: [
    ['Rockstar Games: Grand Theft Auto V', 'https://www.rockstargames.com/gta-v'], ['Wikipedia: Grand Theft Auto V', 'https://en.wikipedia.org/wiki/GTA_V'], ['PC Gamer: GTA V Enhanced', 'https://pcgamer.com/games/grand-theft-auto/gta-5-enhanced-release-date-features-upgrades'], ['Steam: what Enhanced needs', 'https://store.steampowered.com/app/3240220/'],
    ['Steam: achievement numbers', 'https://steamcommunity.com/stats/271590/achievements'], ['Metacritic: PS4', 'https://www.metacritic.com/game/grand-theft-auto-v/'],
  ],
  'gta-4': [
    ['Rockstar Games: what your PC needs', 'https://support.rockstargames.com/articles/7BOteXZsOSvgaEsyzz743i/grand-theft-auto-iv-pc-system-requirements'], ['Wikipedia: Grand Theft Auto IV', 'https://en.wikipedia.org/wiki/Grand_Theft_Auto_IV'], ['Metacritic', 'https://www.metacritic.com/game/grand-theft-auto-iv/'],
    ['Steam: achievement numbers', 'https://steamcommunity.com/stats/12210/achievements'], ['Orbispatches: how long it is', 'https://orbispatches.com/gaming-faq/how-long-to-beat-gta-iv'],
  ],
  'gta-san-andreas': [
    ['Wikipedia: San Andreas', 'https://en.wikipedia.org/wiki/Grand_Theft_Auto:_San_Andreas'], ['Wikipedia: The Definitive Edition', 'https://en.wikipedia.org/wiki/Grand_Theft_Auto:_The_Trilogy_–_The_Definitive_Edition'], ['Metacritic', 'https://www.metacritic.com/game/grand-theft-auto-san-andreas/'],
    ['Steam: achievement numbers', 'https://steamcommunity.com/stats/1547000/achievements'], ['Dexerto: how long it is', 'https://www.dexerto.com/wikis/gta-6/time-to-beat/'],
  ],
};

export function Lobby() {
  const { pathname } = useLocation(), g = GAMES.find(x => pathname.startsWith(home(x.key))) ?? GAMES[0];
  return <GameHome games={GAMES} at={g.key} home={home} checked={g.key === 'gta' ? CHECKED : '2026-12-28'} sources={k => SOURCES[k]} />;
}
