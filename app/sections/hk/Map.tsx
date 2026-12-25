// The map page: one map for each game, on our own drawing of its rooms.
import { GameMap, Section, Tips } from '~/sections/aaa';
import { GameSwitch, HkPage, useWhich } from './HkPage';
import { KINDS, MAP_SOURCES, PINS, SHEETS } from './map';

const INTRO = {
  hk: 'Every bench, grub, charm, mask shard and boss. Tick what you have, and it stays ticked on this device.',
  ss: 'Every bench, flea, tool, mask shard, boss and wish. Tick what you have, and it stays ticked on this device.',
};
export function HkMap() {
  const [which, pick] = useWhich();
  return (
    <HkPage title={which === 'ss' ? 'Silksong map' : 'Hollow Knight map'} intro={INTRO[which]} sources={MAP_SOURCES} noButtons noSpoilers>
      <GameSwitch which={which} pick={pick} />
      <Section id="map" title="All places" sub={which === 'ss' ? 'Our own plan of the rooms, not the map from the game. A box is a room and a line is a door. Bosses and Act 3 places are on it too.' : 'Our own plan of the rooms, not the map from the game. A box is a room and a line is a door.'}>
        <GameMap key={which} sheets={SHEETS[which]} kinds={KINDS[which]} pins={PINS[which]} />
      </Section>
      <Section id="tips" title="Read it like this">
        <Tips tips={[
          ['Start at the bench', 'Each place tells you the way from the closest bench, room by room.'],
          ['Check what it needs', 'If you miss an ability it names, leave the place and come back later.'],
          ['Show one kind', which === 'ss' ? 'Pick only fleas or only mask shards when you clean up an area.' : 'Pick only grubs or only mask shards when you clean up an area.'],
          ['Let your save tick it', 'Save Check reads your own save file and ticks what you already have.'],
        ]} />
      </Section>
    </HkPage>
  );
}
