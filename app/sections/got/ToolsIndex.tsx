// Every tool, straight from the menu (game-nav.json), with the ones still being written named underneath.
import { Section, ToolIndex } from '~/sections/aaa';
import { gameNav } from '~/shell/nav';
import { ART, GOT, GotPage } from './core';

export function ToolsIndex() {
  const soon = (gameNav[GOT]?.groups ?? []).find(g => g.name === 'Tools')?.pages.filter(p => p.soon) ?? [];
  return (
    <GotPage title="Every tool" art={ART('ride')} intro="Legends solved, shrine climbs, duels, armor, upgrade costs and more. Free, with nothing to install." noSpoilers>
      <Section id="tools" title="Ready to use" sub="Each one checked against at least two guides."><ToolIndex /></Section>
      {soon.length > 0 && <Section id="soon" title="Coming next" sub="Being written now."><ul className="got-soon">{soon.map(p => <li key={p.name} className="aa-box"><b>{p.name}</b><span>{p.sub}</span></li>)}</ul></Section>}
    </GotPage>
  );
}
