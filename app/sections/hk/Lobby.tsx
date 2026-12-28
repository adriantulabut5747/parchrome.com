// The lobby of both games: the switch in the banner changes the whole page. Its words and numbers are in home.json, its
// layout in aaa/GameHome.tsx.
import { GameHome, type HomeGame } from '~/sections/aaa/GameHome';
import { CHECKED, LOBBY, type Which } from './data';
import HOME from './home.json';
import { useWhich } from './HkPage';

export function Lobby() {
  const [which, pick] = useWhich();
  return <GameHome games={HOME as unknown as HomeGame[]} at={which} pick={k => pick(k as Which)} home="/hollow-knight" skip={k => LOBBY[k as Which].skip} checked={CHECKED} sources={k => LOBBY[k as Which].sources} />;
}
