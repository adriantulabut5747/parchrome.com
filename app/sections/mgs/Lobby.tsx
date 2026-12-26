// The Metal Gear lobby: the switch in the banner turns the whole page from Metal Gear Solid V to Snake Eater Delta or to
// Metal Gear Solid 4. The last one has no tools or guides here yet, so only the lobby knows it and no other page opens on it.
// Its words and numbers are in home.json, its layout in aaa/GameHome.tsx.
import { useEffect, useState } from 'react';
import { GameHome, type HomeGame } from '~/sections/aaa/GameHome';
import { CHECKED, HOME, src, useWhich, type Which } from './core';
import { guidesOf } from './guides/list';
import GAMES from './home.json';
import { LOBBY } from './lobby.data';
import { notFor } from './pages';

const OF: Record<string, Which | undefined> = { mgv: 'v', mgd: 'delta' };
const FOUR = src(['Steam: Master Collection Vol. 2', 'https://store.steampowered.com/app/2492670/'], ['Metacritic: Metal Gear Solid 4', 'https://www.metacritic.com/game/metal-gear-solid-4-guns-of-the-patriots/']);

export function Lobby() {
  const [which, pick] = useWhich(), [four, setFour] = useState(false);
  useEffect(() => { if (new URLSearchParams(location.search).get('game') === 'mgs4') setFour(true); }, []);
  const turn = (k: string) => {
    const of = OF[k]; setFour(!of); if (of) { pick(of); return; }
    const u = new URL(location.href); u.searchParams.set('game', 'mgs4'); history.replaceState(history.state, '', u);
  };
  return <GameHome games={GAMES as unknown as HomeGame[]} at={four ? 'mg4' : which === 'v' ? 'mgv' : 'mgd'} pick={turn} home={HOME} guides={k => (OF[k] ? guidesOf(OF[k]) : [])} skip={k => notFor(OF[k] ?? 'v')} checked={CHECKED} sources={k => (OF[k] ? LOBBY[OF[k]].sources : FOUR)} />;
}
