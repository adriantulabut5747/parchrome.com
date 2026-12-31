// The San Andreas map page.
import { GameMap, Section, Tips } from '~/sections/aaa';
import { GtaGame } from '../gta/GtaGame';
import { photo } from '../gta/photo';
import { KINDS, PINS, SHEETS } from './places';

const SOURCES = [['SA.MapCollectibles by Flentric: snapshots, horseshoes and oysters, from the game’s script', 'https://github.com/Flentric/SA.MapCollectibles'], ['SA Navigator by Sparrow38: tags and stunt jumps, read from the running game', 'https://github.com/Sparrow38/SA-Navigator-DE'], ['Multi Theft Auto: the names of the zones', 'https://github.com/multitheftauto/mtasa-blue'], ['Map pictures by Patrick, taken in the game', 'https://github.com/gptrk0/mtasa-map-images'], ['GTA Wiki: what each collection gives', 'https://www.gta.wiki/w/Collectibles']] as const;
const icon = (n: string) => `/aaa/gta-5/icons/${n}.svg`;
const PHOTOS = photo(PINS, p => (p.kind === 'myth' ? 'gta-san-andreas/myths/' + p.id.slice(2) : undefined));

export function Map() {
  return (
    <GtaGame game="gta-san-andreas" pic="map" at="50% 45%" title="Map" intro="All 100 tags, 50 snapshots, 50 horseshoes, 50 oysters and 70 stunt jumps. Tick what you have, and it stays ticked on this device." sources={SOURCES} noButtons noSpoilers>
      <Section id="map" title="All places" sub="Tap a pin to see where it is."><GameMap sheets={SHEETS} kinds={KINDS} pins={PHOTOS} most={Infinity} /></Section>
      <Section id="tips" title="Do it faster" sub="Small things that save hours.">
        <Tips tips={[
          ['Get the jetpack first', 'With it you reach every roof in Las Venturas and every tag on a high wall. It lies in Area 69, or you type a code.', icon('jetpack')],
          ['Swim before you dive', 'Each minute under water makes CJ’s lungs stronger. Start with the pools, then go to the deep ones in the sea.', icon('dive')],
          ['Look for snapshots at night', 'From midnight to 5 AM a pink glow shows where each one is. You can take the photo from far away, even through a building.', icon('camera')],
          ['The game counts for you', 'Pause and open Stats. It shows how many you have of each, but not which ones.', icon('100-percent')],
        ]} />
      </Section>
    </GtaGame>
  );
}
