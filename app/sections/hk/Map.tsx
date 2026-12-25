// The map page: one map for each game, on our own drawing of its rooms.
import { GameMap, Section, Tips } from '~/sections/aaa';
import { HkPage } from './HkPage';
import { KINDS, MAP_SOURCES, PINS, SHEETS } from './map';

export function HkMap() {
  return (
    <HkPage title="Map" intro="Every bench, grub, charm, mask shard and boss. Tick what you have, and it stays ticked on this device." sources={MAP_SOURCES} noButtons>
      <Section id="map" title="All places" sub="Our own plan of the rooms, not the map from the game. A box is a room and a line is a door."><GameMap key="hk" sheets={SHEETS.hk} kinds={KINDS.hk} pins={PINS.hk} /></Section>
      <Section id="tips" title="Read it like this">
        <Tips tips={[
          ['Start at the bench', 'Each place tells you the way from the closest bench, room by room.'],
          ['Check what it needs', 'If you miss an ability it names, leave the place and come back later.'],
          ['Show one kind', 'Pick only grubs or only mask shards when you clean up an area.'],
          ['Tick by save file', 'Save Check can tick your charms and abilities for you from your own save.'],
        ]} />
      </Section>
    </HkPage>
  );
}
