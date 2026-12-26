// The Elden Ring lobby. Its words and numbers are in home.json, its layout in aaa/GameHome.tsx.
import { GameHome, type HomeGame } from '~/sections/aaa/GameHome';
import { CHECKED, LOBBY_SOURCES } from './data';
import { card, HARD, MORE, START } from './guides/list';
import HOME from './home.json';

export const Lobby = () => <GameHome games={HOME as unknown as HomeGame[]} home="/elden-ring" guides={() => [...START, ...HARD, ...MORE].map(card)} checked={CHECKED} sources={() => LOBBY_SOURCES} />;
