// The three hub pages: Archive, Resources and Tools, each a picture card per page. The address says which.
import { ToolIndex, useHub, Section } from '~/sections/aaa';
import { GtaPage } from './GtaPage';

const SAY = {
  Archive: ['guides', '50% 40%', 'Everything to look up in the story of GTA 5: cheats, cars, secrets, missions and endings.'],
  Resources: ['mods', '50% 60%', 'What you need around the game: mods, save files, fixes and every button.'],
  Tools: ['tools', '50% 60%', 'The map, and tools that count for you. What you pick and tick stays on this device.'],
} as const;
export function Tools() {
  const name = useHub(), [pic, at, say] = SAY[name];
  return (
    <GtaPage pic={pic} at={at} checked="2026-12-30" title={name} intro={say} noButtons noSpoilers>
      <Section id="all" title={name === 'Archive' ? 'All pages' : `All ${name.toLowerCase()}`}><ToolIndex key={name} group={name} art="/aaa/home/gta/p/" /></Section>
    </GtaPage>
  );
}
