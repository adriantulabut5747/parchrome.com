// The GTA 5 map page.
import { Btn, GameMap, Section, Steps, Tips } from '~/sections/aaa';
import { GtaPage } from './GtaPage';
import { KINDS, PINS, SHEETS } from './places';

const SOURCES = [
  ['The game’s own scripts, for the exact places', 'https://github.com/calamity-inc/GTA-V-Decompiled-Scripts'], ['GTA V interactive map by Dan Harper', 'https://github.com/danharper/GTAV'], ['PowerPyx: collectibles guide', 'https://www.powerpyx.com/gta-v-collectibles-guide-all-collectible-locations/'],
  ['GTA Wiki: stunt jumps', 'https://gta.wiki/w/Stunt_Jumps_in_GTA_V'], ['GTA Wiki: peyote plants', 'https://gta.wiki/w/Peyote_Plants_in_GTA_V'], ['GTA BOOM: monkey mosaics', 'https://www.gtaboom.com/monkey-mosaic-artwork-all-50-locations-guide-cc50'], ['Gamepressure: hidden packages', 'https://gamepressure.com/gtav/hidden-packages/z4566c'], ['GTA Wiki: robberies', 'https://gta.wiki/w/Robberies'], ['SegmentNext: store robberies', 'https://segmentnext.com/gta-5/quests/store-robberies'], ['GTA Wiki: easter eggs', 'https://gta.wiki/w/Easter_Eggs_in_GTA_V'],
] as const;

export function Map() {
  return (
    <GtaPage pic="map" at="50% 40%" checked="2026-12-30" title="Map" intro="Everything worth finding in Los Santos and Blaine County. Tick what you have, and it stays ticked on this device." sources={SOURCES} noButtons>
      <Section id="map" title="All places" sub="Tap a pin to see how to get there."><GameMap sheets={SHEETS} kinds={KINDS} pins={PINS} /></Section>
      <Section id="store" title="Robbing a store" sub="There are 19 you can rob in the story. One is enough for 100%.">
        <div className="g5-two">
          <div className="aa-box g5-pad"><h3>One robbery, step by step</h3><Steps steps={[['Park close', 'With the front to the street and the doors free.'], ['Aim at the clerk', <>Walk to the counter and hold <Btn ps="L2" pc="Right_Mouse" />. He puts the money into a bag.</>], ['Keep aiming until the bag is yours', 'Some clerks pull a gun when you look away. If he only stares at you, shoot a shelf.'], ['Shoot open the second register', 'If there is one, take the small money too.'], ['Leave', 'You get two stars. Turn off the main road and keep out of their sight.']]} /></div>
          <div className="aa-box g5-pad"><h3>Doing it again</h3><Steps steps={[['They remember you', 'Come back with another character or in other clothes, or the clerk reaches for his gun.'], ['Closed?', 'A store that was just robbed shuts for a while. Drive to the next one.'], ['Don’t shoot the clerk', 'You get less money and more police.'], ['The achievement Stick Up Kid', 'It wants 20 stores and only counts in GTA Online. The 20th is there, in Sandy Shores.']]} /></div>
        </div>
      </Section>
      <Section id="tips" title="Do it faster" sub="Small things that save hours.">
        <Tips tips={[
          ['Fly a helicopter', 'Many parts and scraps sit on roofs and rocks. The Buzzard on the roof of the N.O.O.S.E. building is free, and it is the best one for all of this.', '/aaa/gta-5/icons/heli.svg'],
          ['Do one corner at a time', 'Turn on parts, scraps and jumps together. Clear one corner of the map completely, then go to the next.', '/aaa/gta-5/icons/map.svg'],
          ['Buy the Sonar Collections Dock', 'It costs $250,000 and gives you a submarine and scuba gear. The nuclear waste alone pays that back three times.', '/aaa/gta-5/icons/sub.svg'],
          ['Take Chop with you', 'When you play as Franklin, Chop can sniff out the nearest spaceship part or letter scrap.', '/aaa/gta-5/icons/chop.svg'],
        ]} />
      </Section>
    </GtaPage>
  );
}
