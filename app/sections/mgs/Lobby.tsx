// The Metal Gear lobby: the switch in the banner turns the whole page from Metal Gear Solid V to Snake Eater Delta or to
// Metal Gear Solid 4. The last one has no tools or guides here yet: the other pages don't know it and open on Solid V.
// Its words and numbers are in home.json, its layout in aaa/GameHome.tsx.
import { GameHome, type HomeGame } from '~/sections/aaa/GameHome';
import { useGameTab } from '~/sections/aaa';
import { CHECKED, HOME, MG, src } from './core';
import GAMES from './home.json';
import { LOBBY } from './lobby.data';
import { notFor } from './pages';

const KEY = { v: 'mgv', delta: 'mgd', mgs4: 'mg4' } as const, IDS = ['v', 'delta', 'mgs4'] as const;
const of = (key: string) => IDS.find(x => KEY[x] === key)!;
const FOUR = src(['Steam: Master Collection Vol. 2', 'https://store.steampowered.com/app/2492670/'], ['Metacritic: Metal Gear Solid 4', 'https://www.metacritic.com/game/metal-gear-solid-4-guns-of-the-patriots/']);

export function Lobby() {
  const [which, pick] = useGameTab(MG, IDS);
  return <GameHome games={GAMES as unknown as HomeGame[]} at={KEY[which]} pick={k => pick(of(k))} home={HOME} skip={k => notFor(of(k))} checked={CHECKED} sources={k => { const id = of(k); return id === 'mgs4' ? FOUR : LOBBY[id].sources; }} />;
}
