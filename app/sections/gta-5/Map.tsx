// The GTA 5 map page.
import { GameMap, Tips } from '~/sections/aaa';
import { Sec } from './bits';
import { CHECKED } from './data';
import { GtaPage } from './GtaPage';
import { KINDS, PINS, SHEETS } from './places';

const SOURCES = [
  ['The game’s own scripts, for the exact places', 'https://github.com/calamity-inc/GTA-V-Decompiled-Scripts'], ['GTA V interactive map by Dan Harper', 'https://github.com/danharper/GTAV'], ['PowerPyx: collectibles guide', 'https://www.powerpyx.com/gta-v-collectibles-guide-all-collectible-locations/'],
  ['GTA Wiki: stunt jumps', 'https://gta.wiki/w/Stunt_Jumps_in_GTA_V'], ['GTA Wiki: peyote plants', 'https://gta.wiki/w/Peyote_Plants_in_GTA_V'], ['GTA BOOM: monkey mosaics', 'https://www.gtaboom.com/monkey-mosaic-artwork-all-50-locations-guide-cc50'], ['Gamepressure: hidden packages', 'https://gamepressure.com/gtav/hidden-packages/z4566c'], ['GTA Wiki: easter eggs', 'https://gta.wiki/w/Easter_Eggs_in_GTA_V'],
] as const;

export function Map() {
  return (
    <GtaPage pic="map" at="50% 40%" checked={CHECKED} title="Map" intro="Everything worth finding in Los Santos and Blaine County. Tick what you have, and it stays ticked on this device." sources={SOURCES} noButtons>
      <Sec id="map" title="All places" by="Franklin" say="Tap a pin to see how to get there."><GameMap sheets={SHEETS} kinds={KINDS} pins={PINS} most={12} /></Sec>
      <Sec id="tips" title="Do it faster" by="Trevor" say="Small things that save hours.">
        <Tips tips={[
          ['Fly a helicopter', 'Many parts and scraps sit on roofs and rocks. The Buzzard on the roof of the N.O.O.S.E. building is free, and it is the best one for all of this.', '/aaa/gta-5/icons/heli.svg'],
          ['Do one corner at a time', 'Turn on parts, scraps and jumps together. Clear one corner of the map completely, then go to the next.', '/aaa/gta-5/icons/map.svg'],
          ['Buy the Sonar Collections Dock', 'It costs $250,000 and gives you a submarine and scuba gear. The nuclear waste alone pays that back three times.', '/aaa/gta-5/icons/sub.svg'],
          ['Take Chop with you', 'When you play as Franklin, Chop can sniff out the nearest spaceship part or letter scrap.', '/aaa/gta-5/icons/chop.svg'],
        ]} />
      </Sec>
    </GtaPage>
  );
}
