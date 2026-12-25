// Every tool of the game picked in the tabs, straight from the menu (game-nav.json).
import { ToolIndex } from '~/sections/aaa';
import { MgPage, Tabs, useWhich } from './core';
import { notFor } from './pages';
import { Sec } from './signs';

export function Tools() {
  const [which, pick] = useWhich();
  return (
    <MgPage title="Every tool" art={which === 'v' ? 'v3' : 'd1'} at="50% 30%" tabs={<Tabs which={which} pick={pick} />} noSpoilers
      intro={which === 'v' ? 'S rank routes, key items, gear, mods, save help and more for The Phantom Pain. Free, with nothing to install.' : 'No-alert route, bosses, radio numbers, camo, food and more for Snake Eater Delta. Free, with nothing to install.'}>
      <Sec id="tools" title="Ready to use" ico="tools" say="Each one checked against at least two guides."><ToolIndex key={which} skip={notFor(which)} /></Sec>
    </MgPage>
  );
}
