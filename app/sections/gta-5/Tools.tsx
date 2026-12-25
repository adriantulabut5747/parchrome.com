// The tools hub: every tool, and where to start when you only know what you want.
import { Key, Section, ToolIndex } from '~/sections/aaa';
import { GtaPage } from './GtaPage';

const WANTS = [
  ['I want to be rich', 'Buy the right stock before each Lester mission.', 'Open the stock market', '/gta-5/tools/stocks'],
  ['I have a heist coming up', 'Pick a crew and see what everyone takes home.', 'Plan the heist', '/gta-5/tools/heists'],
  ['I am missing something for 100%', 'Tick off what you have and see the rest.', 'Check my save', '/gta-5/tools/save-check'],
  ['My game crashes', 'The fixes that work, for PC and Steam Deck.', 'Fix my game', '/gta-5/tools/fix'],
] as const;
export function Tools() {
  return (
    <GtaPage pic="tools" at="50% 60%" title="Tools" intro="Everything here is for the story of GTA 5. Free, and nothing to install." noButtons noSpoilers>
      <Section id="all" title="Every tool" sub="The map has its own page."><ToolIndex /></Section>
      <Section id="want" title="What do you need" sub="Four quick ways in.">
        <ul className="g5-wants">{WANTS.map(([b, text, key, href]) => <li key={href} className="aa-box g5-pad"><h3>{b}</h3><p>{text}</p><Key href={href} end="go">{key}</Key></li>)}</ul>
      </Section>
    </GtaPage>
  );
}
