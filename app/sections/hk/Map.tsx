// The map page: one map for each game, the game's own, with every place on it.
import { useMemo } from 'react';
import { GameMap, Hush, Section, Tips, useSpoilers, type MapPin } from '~/sections/aaa';
import { HkPage, useWhich } from './HkPage';
import { KINDS, late, MAP_SOURCES, PINS, SHEETS } from './mapData';

const INTRO = {
  hk: 'Every bench, grub, charm, mask shard and boss. Tick what you have, and it stays ticked on this device.',
  ss: 'Every bench, flea, tool, mask shard, boss and wish. Tick what you have, and it stays ticked on this device.',
};
/** Spoilers off: a late place keeps its pin and its tick, but not its name, and the way there opens with a tap. */
const LATER: Record<string, string> = { boss: 'A later boss', ability: 'A later ability', crest: 'A later crest', tool: 'A later tool', key: 'A later key', shop: 'A later face', wish: 'A later wish' };
const LATE_AREAS = ['Verdania', 'The Cradle', 'The Abyss'];
const veil = (p: MapPin): MapPin => (late(p) ? { ...p, name: LATER[p.kind] ?? p.name, also: '', shot: undefined, pic: undefined, how: <Hush key={p.id}><b>{p.name}.</b> {p.how}</Hush>, needs: undefined, gets: p.gets && <Hush key={p.id}>{p.gets}</Hush> } : p);

export function HkMap() {
  const tabs = useWhich(), [which] = tabs, [open] = useSpoilers();
  const pins = useMemo(() => (open ? PINS[which] : PINS[which].map(veil)), [open, which]);
  const sheets = useMemo(() => (open || which === 'hk' ? SHEETS[which] : SHEETS[which].map(s => ({ ...s, names: s.names?.filter(n => !LATE_AREAS.includes(n[0])) }))), [open, which]);
  return (
    <HkPage checked="2026-12-28" tabs={tabs} title={which === 'ss' ? 'Silksong map' : 'Hollow Knight map'} intro={INTRO[which]} sources={MAP_SOURCES} noButtons noSpoilers={which === 'hk'}>
      <Section id="map" title="All places" sub={which === 'ss' ? 'The map from the game itself, with everything on it. Late places keep their names to themselves until you turn spoilers on.' : 'The map from the game itself, with everything on it. Scroll or pinch to zoom in.'}>
        <GameMap key={which} sheets={sheets} kinds={KINDS[which]} pins={pins} />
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
