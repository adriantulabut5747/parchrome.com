// The GTA IV map page.
import { GameMap, Section, Tips } from '~/sections/aaa';
import { GtaGame } from '../gta/GtaGame';
import { photo } from '../gta/photo';
import { CARS } from './lists';
import { KINDS, PINS, SHEETS } from './places';

const SOURCES = [['The game’s own scripts, for the exact places', 'https://github.com/0x52617665/GTAIVMissionScripts'], ['Pigeon Locator by Wes Hampson: how to reach each pigeon, and the map', 'https://github.com/whampson/pigeon-locator'], ['GTA Wiki: stunt jumps', 'https://www.gta.wiki/w/Stunt_Jumps_in_GTA_IV']] as const;
const icon = (n: string) => `/aaa/gta-5/icons/${n}.svg`;
const CAR = Object.fromEntries(CARS.map(c => [c.id, c.pic]));
const PHOTOS = photo(PINS, p => (p.kind === 'car' ? 'gta-4/cars/' + CAR[p.id] : p.kind === 'stranger' ? 'gta-4/strangers/' + p.id.slice(2) : undefined));

export function Map() {
  return (
    <GtaGame game="gta-4" pic="map" at="50% 45%" title="Map" intro="All 200 pigeons, all stunt jumps, and the cars and people you have to find. Tick what you have, and it stays ticked on this device." sources={SOURCES} noButtons noSpoilers>
      <Section id="map" title="All places" sub="Tap a pin to see how to get there."><GameMap sheets={SHEETS} kinds={KINDS} pins={PHOTOS} most={Infinity} /></Section>
      <Section id="tips" title="Do it faster" sub="Small things that save hours.">
        <Tips tips={[
          ['Take a sniper rifle', 'Many pigeons sit high up or on small islands. You can shoot them from far away, and you save the climb.', icon('aim')],
          ['Call no police', 'A shot in the city can bring them. Clear a street, drive one block away, and go on there.', icon('police')],
          ['Do one part at a time', 'Turn on pigeons and jumps together. Clear one part completely, then cross the bridge.', icon('map')],
          ['The game counts for you', 'Pause and open Stats. It shows how many pigeons and jumps you have, but not which ones.', icon('100-percent')],
        ]} />
      </Section>
    </GtaGame>
  );
}
