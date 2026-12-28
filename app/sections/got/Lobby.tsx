// The Ghost of Tsushima lobby. Its words and numbers are in home.json, its layout in aaa/GameHome.tsx.
import { GameHome, type HomeGame } from '~/sections/aaa/GameHome';
import { CHECKED, HOME, sources } from './core';
import SRC from './data/sources.json';
import GAME from './home.json';

const SOURCES = sources(SRC.lobby);
export const Lobby = () => <GameHome games={GAME as unknown as HomeGame[]} home={HOME} checked={CHECKED} sources={() => SOURCES} />;
