// The tools hub: every tool, and where to start when you only know what you want.
import { Key, ToolIndex } from '~/sections/aaa';
import { Ico, Sec } from './bits';
import { GtaPage } from './GtaPage';

const WANTS = [
  ['stocks', 'I want to be rich', 'Buy the right stock before each Lester mission.', 'See the stocks', '/gta-5/tools/stocks'],
  ['heists', 'I have a heist coming up', 'Pick a crew and see what everyone takes home.', 'Plan the heist', '/gta-5/tools/heists'],
  ['save-check', 'I am missing something for 100%', 'Tick off what you have and see the rest.', 'Check my save', '/gta-5/tools/save-check'],
  ['fix', 'My game crashes', 'The fixes that work, for PC and Steam Deck.', 'Fix my game', '/gta-5/tools/fix'],
] as const;
export function Tools() {
  return (
    <GtaPage pic="tools" at="50% 60%" title="Tools" intro="Everything here is for the story of GTA 5. Free, and nothing to install." noButtons noSpoilers>
      <Sec id="all" title="Every tool" by="Michael" say="The map has its own page."><ToolIndex /></Sec>
      <Sec id="want" title="What do you need" by="Franklin" say="Four quick ways in.">
        <ul className="g5-wants">{WANTS.map(([icon, b, text, key, href]) => <li key={href} className="aa-box g5-pad"><Ico n={icon} /><h3>{b}</h3><p>{text}</p><Key href={href} end="go">{key}</Key></li>)}</ul>
      </Sec>
    </GtaPage>
  );
}
