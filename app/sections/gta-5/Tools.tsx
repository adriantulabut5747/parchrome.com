// The three hub pages: Archive, Resources and Tools. The address says which.
import { Key, ToolIndex, useHub, Section } from '~/sections/aaa';
import { Ico } from './bits';
import { GtaPage } from './GtaPage';

const WANTS = [
  ['stocks', 'I want to be rich', 'Buy the right stock before each Lester mission.', 'See the stocks', '/gta-5/tools/stocks'],
  ['heists', 'I have a heist coming up', 'Pick a crew and see what everyone takes home.', 'Plan the heist', '/gta-5/tools/heists'],
  ['save-check', 'I am missing something for 100%', 'Tick off what you have and see the rest.', 'Check my save', '/gta-5/tools/save-check'],
] as const;
export function Tools() {
  const name = useHub();
  if (name === 'Archive') return (
    <GtaPage pic="guides" at="50% 40%" title={name} intro="Everything to look up in the story of GTA 5: the map, cheats, cars, secrets, missions and endings." noButtons noSpoilers>
      <Section id="all" title="Look it up" sub="The answer first. Spoilers stay hidden."><ToolIndex group={name} /></Section>
    </GtaPage>
  );
  if (name === 'Resources') return (
    <GtaPage pic="mods" at="50% 60%" title={name} intro="What you need around the game: mods, save files, fixes and every button." noButtons noSpoilers>
      <Section id="all" title="All resources" sub="For the story of GTA 5, on PC and on a console."><ToolIndex group={name} /></Section>
    </GtaPage>
  );
  return (
    <GtaPage pic="tools" at="50% 60%" title={name} intro="They count for you. Free, and nothing to install." noButtons noSpoilers>
      <Section id="want" title="What do you need" sub="Three tools for the story of GTA 5.">
        <ul className="g5-wants">{WANTS.map(([icon, b, text, key, href]) => <li key={href} className="aa-box g5-pad"><Ico n={icon} /><h3>{b}</h3><p>{text}</p><Key href={href} end="go">{key}</Key></li>)}</ul>
      </Section>
    </GtaPage>
  );
}
