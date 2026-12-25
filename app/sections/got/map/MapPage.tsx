// The map: our own boards of Izuhara, Toyotama, Kamiagata and Iki (scripts/got-map.py), with every place of
// data/places.json pinned inside its named area. Fox dens, bamboo strikes and hot springs show first: they make Jin stronger.
import { GameMap, Missable, Section, type MapKind, type MapPin, type MapSheet } from '~/sections/aaa';
import { ART, GotPage, HOME, src } from '../core';
import PINS from '../data/pins.json';

const B = '/aaa/ghost-of-tsushima/map/';
const sheet = (id: string, name: string, h: number): MapSheet => ({ id, name, src: `${B}${id}.webp`, small: `${B}${id}-s.webp`, w: 2400, h, credit: 'Area board drawn by Parchrome: a pin marks the area, its card gives the exact way there', sea: '#0d0e11' });
const SHEETS: MapSheet[] = [sheet('izuhara', 'Izuhara', 3000), sheet('toyotama', 'Toyotama', 3000), sheet('kamiagata', 'Kamiagata', 3000), sheet('iki', 'Iki Island', 2400)];

/** Filled icons in a 24 box. */
const KINDS: MapKind[] = [
  { id: 'fox-den', name: 'Fox dens', on: true, color: '#c8742a', d: 'M3 4l5 5h8l5-5v9l-9 8-9-8z', about: 'Follow the fox to an Inari shrine and pray. Every few shrines add a charm slot; 20 bring the Charm of Inari’s Might and 24 the Charm of Silence.' },
  { id: 'bamboo-strike', name: 'Bamboo strikes', on: true, color: '#5e9a45', d: 'M10 2h4v6h-4zM10 9h4v6h-4zM10 16h4v6h-4zM14 5l5-2v2l-5 2z', about: 'Press the buttons the game shows before the timer runs out. Each one adds Resolve. Most open after the tale Unfinished Business.' },
  { id: 'hot-spring', name: 'Hot springs', on: true, color: '#3f86c8', d: 'M12 3c3.5 4.5 6 7.5 6 10.5a6 6 0 0 1-12 0C6 10.5 8.5 7.5 12 3z', about: 'Sit, think a moment, and your maximum health goes up a little. All 18 on Tsushima also unlock an outfit.' },
  { id: 'shinto-shrine', name: 'Shinto shrines', color: '#c9a43a', d: 'M2 5h20v3h-2v13h-3V8H7v13H4V8H2zM6 11h12v2H6z', about: 'A climb to a gate at the top. Each one gives a major charm. The Shrine Climbs page has every route.' },
  { id: 'haiku', name: 'Haiku', color: '#9b7cc4', d: 'M19 3C9.5 3 5 9.5 5 21c2.5-6 7-10 14-18zM5 21h4', about: 'Sit, look around and pick three lines. Each one gives a headband. Three more are written during tales, not on the map.' },
  { id: 'pillar-of-honor', name: 'Pillars of honor', color: '#9a7a55', d: 'M15 2h7v7L10 21l-4-4zM5 16l3 3-3 3-3-3z', about: 'A katana cosmetic kit hangs on each pillar. Some sit on cliffs: look for the white cloth.' },
  { id: 'lighthouse', name: 'Lighthouses', color: '#8d97a3', d: 'M10 2h4l1 4H9zM8.5 7h7L18 22H6zM4 9l3 1-3 1zM20 9l-3 1 3 1z', about: 'Clear the guards, climb and light the fire. Two are lit during the story.' },
  { id: 'singing-cricket', name: 'Singing crickets', color: '#3fa197', d: 'M4 15a8 4.5 0 1 0 16 0 8 4.5 0 1 0-16 0zM15 10l5-6 1.5 1-5 6z', about: 'Follow the chirp, then copy the tune with the flute. Each cricket teaches part of a song that changes the weather.' },
  { id: 'hidden-altar', name: 'Hidden altars', color: '#b45c82', d: 'M3 18h18v3H3zM6 11h12v6H6zM12 3l6 7H6z', about: 'A small shrine to bow at. Any 10 earn the Honor the Unseen trophy.' },
  { id: 'mythic', name: 'Mythic Tales', color: '#c84a4a', d: 'M6 3h10a3.5 3.5 0 0 1 0 7H8v11H6zM10 13h8a3.5 3.5 0 0 1 0 7h-8z', about: 'Where each legend starts. The Legends Solved page has every step.' },
  { id: 'animal-sanctuary', name: 'Animal sanctuaries', color: '#8fae57', d: 'M7 16a5 4 0 1 0 10 0 5 4 0 1 0-10 0zM4 10a2 2.6 0 1 0 4 0 2 2.6 0 1 0-4 0zM16 10a2 2.6 0 1 0 4 0 2 2.6 0 1 0-4 0zM9.5 6a2.5 2.8 0 1 0 5 0 2.5 2.8 0 1 0-5 0z', about: 'Iki only. Play the flute to calm the animals. Three each of cats, deer and monkeys, and each animal has its own charm.' },
  { id: 'archery-challenge', name: 'Archery challenges', color: '#c2633f', d: 'M2 20.5 13.5 9l-2-2L18 3l3 3-4 6.5-2-2L3.5 22z', about: 'Iki only. Shoot every target fast. The eighth appears only while you wear Tadayori’s Armor.' },
  { id: 'memory', name: 'Memories of your father', color: '#6f8fc9', d: 'M12 2c2 3 5.5 5.5 5.5 10a5.5 5.5 0 0 1-11 0c0-2.5 1-4 2.3-5.2 0 2.2 1 3.3 2.2 3.3 0-3-1-5.6 1-8.1z', about: 'Iki only. Short scenes from Jin’s past. The fifth appears after the other four.' },
  { id: 'forgotten-shrine', name: 'Forgotten shrines', color: '#a8844a', d: 'M3 5h18v3H3zM5 8h3v13H5zM16 8h3v13h-3zM10 11h4v5h-4z', about: 'Iki only. Riddle shrines that ask for a certain armor. Each gives a look from another PlayStation game. A fourth one is reported by a single guide, so it is not here.' },
];

const PINS_LIST: MapPin[] = (PINS as { id: string; kind: string; sheet: string; x: number; y: number; name: string; region: string; how: string; gets: string; one: boolean }[])
  .map(p => ({ id: p.id, kind: p.kind, sheet: p.sheet, x: p.x, y: p.y, name: p.name, how: (p.region.includes('·') ? 'In ' + p.region.split('· ')[1] + '. ' : '') + p.how, gets: p.gets, also: p.region,
    more: p.kind === 'mythic' ? ['Every step of this tale', HOME + '/tools/mythic-tales#' + p.id] as const : p.kind === 'shinto-shrine' ? ['The climb, step by step', HOME + '/tools/shrines'] as const : undefined }));

const SOURCES = src(
  ['PowerPyx: all collectibles', 'https://www.powerpyx.com/ghost-of-tsushima-all-collectibles-locations-guide/'],
  ['PowerPyx: Inari shrines', 'https://www.powerpyx.com/ghost-of-tsushima-all-inari-shrines-locations-fox-dens/'],
  ['Fextralife wiki: Bamboo Strikes', 'https://ghostoftsushima.wiki.fextralife.com/Bamboo+Strikes'],
  ['Fextralife wiki: Hot Springs', 'https://ghostoftsushima.wiki.fextralife.com/Hot+Springs'],
  ['Gamer Guides: Director’s Cut checklists', 'https://www.gamerguides.com/ghost-of-tsushima-directors-cut/checklists/shinto-shrine-locations'],
  ['Samurai Gamers: pillars of honor', 'https://samurai-gamers.com/ghost-of-tsushima/all-pillar-of-honor-locations/'],
  ['GameSpot: haiku locations', 'https://www.gamespot.com/articles/ghost-of-tsushima-haiku-location-guide/1100-6480004/'],
  ['PowerPyx: Iki archery challenges', 'https://www.powerpyx.com/ghost-of-tsushima-iki-island-all-archery-challenge-locations/'],
  ['Gamer Guides: Iki animal sanctuaries', 'https://gamerguides.com/ghost-of-tsushima-directors-cut/guide/iki-island-expansion/collectibles/animal-sanctuaries'],
  ['GameSpot: Iki memories', 'https://www.gamespot.com/articles/ghost-of-tsushima-iki-island-expansion-guide-memory-locations/1100-6495383/'],
  ['SegmentNext: Mongol territories (where each area lies)', 'https://segmentnext.com/ghost-of-tsushima-forgotten-shrines'],
);

/** Things the game counts that guides only number, never place: said here so nobody looks for them on the board. */
const COUNTED = [
  ['40', 'Records', 'Notes and letters in villages and camps. 20 earn a trophy.'], ['50', 'Mongol artifacts', 'Found in camps and on bodies. 20 earn a trophy.'],
  ['80', 'Sashimono banners', 'Most come from freeing camps. Trade them at Komatsu Forge for saddles.'], ['25', 'Records of Iki', 'Iki’s own notes, all over the island.'],
] as const;
const SHOPS = [
  ['Armorer', 'Azamo Bay, Komatsu Forge and the Golden Temple in Izuhara; later Akashima Village and Jogaku Temple.'],
  ['Swordsmith', 'The Golden Temple and Komatsu Forge in Izuhara.'],
  ['Bowyer and trapper', 'The Golden Temple, Ariake.'],
  ['White dyes', 'A tower in white cloth on a hill west of Wanderer’s Pass, Kashine. Open from Act 1.'],
  ['Black dyes', 'A cave in bamboo on Toyotama’s east coast, north of Yarikawa Stronghold. Needs Act 2.'],
  ['Banner monk', 'Komatsu Forge: sashimono banners for saddles.'],
] as const;

export function MapPage() {
  return (
    <GotPage title="The map" art={ART('coast')} intro="Every fox den, bamboo strike, hot spring and shrine on Tsushima and Iki, with the way there and what you get." sources={SOURCES}>
      <Section id="map" title="Every place, by area" sub="Pick a region above the map. Fox dens, bamboo strikes and hot springs are on first: they make Jin stronger.">
        <GameMap sheets={SHEETS} kinds={KINDS} pins={PINS_LIST} />
        <p className="aa-note got-mapnote">Sony never published a map picture, so these boards are our own: one plate for each named area of the in-game map, north at the top. A pin shows the area, not the exact spot. Its card says exactly how to get there.</p>
      </Section>
      <Section id="counted" title="Counted, not pinned" sub="The game keeps these on its own map once you are close. Guides number them, so we do too.">
        <ul className="got-count">{COUNTED.map(([n, what, say]) => <li key={what} className="aa-box"><b>{n}</b><span><strong>{what}</strong>{say}</span></li>)}</ul>
        <Missable title="Nothing on this map can be lost for good">Every collectible stays after the story ends, so you can finish them later.</Missable>
      </Section>
      <Section id="shops" title="Best merchants" sub="Who to visit, and where they stand.">
        <dl className="aa-box got-shops">{SHOPS.map(([who, where]) => <div key={who}><dt>{who}</dt><dd>{where}</dd></div>)}</dl>
      </Section>
    </GotPage>
  );
}
