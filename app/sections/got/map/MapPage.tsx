// The map: our own boards of Izuhara, Toyotama, Kamiagata and Iki (scripts/got-map.py), with every place of
// data/places.json pinned inside its named area. Fox dens, bamboo strikes and hot springs show first: they make Jin stronger.
import { GameMap, Section, type MapKind, type MapPin, type MapSheet } from '~/sections/aaa';
import { withBase } from '~/shell/paths';
import { ART, Go, GotPage, HOME, sources } from '../core';
import SRC from '../data/sources.json';
import PINS from '../data/pins.json';
import PICS from '../pics.json';
import { Rows, type Row } from '../Rows';

const B = '/aaa/ghost-of-tsushima/map/';
const sheet = (id: string, name: string, h: number): MapSheet => ({ id, name, src: `${B}${id}.webp`, small: `${B}${id}-s.webp`, w: 2400, h, credit: 'Area board drawn by Parchrome: a pin marks the area, its card says how to get there', sea: '#0d0e11' });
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
  { id: 'singing-cricket', name: 'Singing crickets', color: '#3fa197', d: 'M4 15a8 4.5 0 1 0 16 0 8 4.5 0 1 0-16 0zM15 10l5-6 1.5 1-5 6z', about: 'Follow the chirp to a small cage, mostly in a graveyard. 5, 10 and 20 crickets each teach your flute a song that changes the weather.' },
  { id: 'hidden-altar', name: 'Hidden altars', color: '#b45c82', d: 'M3 18h18v3H3zM6 11h12v6H6zM12 3l6 7H6z', about: 'A small shrine to bow at. Any 10 earn the Honor the Unseen trophy. The Easter Eggs page has photos of ten, and eight more.' },
  { id: 'mythic', name: 'Mythic Tales', color: '#c84a4a', d: 'M6 3h10a3.5 3.5 0 0 1 0 7H8v11H6zM10 13h8a3.5 3.5 0 0 1 0 7h-8z', about: 'Where each legend starts. The Mythic Tales page has every step.' },
  { id: 'animal-sanctuary', name: 'Animal sanctuaries', color: '#8fae57', d: 'M7 16a5 4 0 1 0 10 0 5 4 0 1 0-10 0zM4 10a2 2.6 0 1 0 4 0 2 2.6 0 1 0-4 0zM16 10a2 2.6 0 1 0 4 0 2 2.6 0 1 0-4 0zM9.5 6a2.5 2.8 0 1 0 5 0 2.5 2.8 0 1 0-5 0z', about: 'Iki only. Play the flute to calm the animals. Three each of cats, deer and monkeys, and each animal has its own charm.' },
  { id: 'archery-challenge', name: 'Archery challenges', color: '#c2633f', d: 'M2 20.5 13.5 9l-2-2L18 3l3 3-4 6.5-2-2L3.5 22z', about: 'Iki only. Shoot every target fast. The eighth appears only while you wear Tadayori’s Armor.' },
  { id: 'memory', name: 'Memories of your father', color: '#6f8fc9', d: 'M12 2c2 3 5.5 5.5 5.5 10a5.5 5.5 0 0 1-11 0c0-2.5 1-4 2.3-5.2 0 2.2 1 3.3 2.2 3.3 0-3-1-5.6 1-8.1z', about: 'Iki only. Short scenes from Jin’s past. The fifth appears after the other four.' },
  { id: 'forgotten-shrine', name: 'Forgotten shrines', color: '#a8844a', d: 'M3 5h18v3H3zM5 8h3v13H5zM16 8h3v13h-3zM10 11h4v5h-4z', about: 'Iki only. Riddle shrines that ask for a certain armor. Each gives a look from another PlayStation game. The Easter Eggs page has every answer.' },
];

const shots = PICS as unknown as Record<string, readonly (readonly [file: string, alt: string])[]>;
const PAGE: Record<string, readonly [name: string, path: string]> = { mythic: ['Every step of this tale', 'mythic-tales'], 'shinto-shrine': ['The climb, step by step', 'shrines'], 'forgotten-shrine': ['The riddle and the answer', 'easter-eggs'], 'hidden-altar': ['More about it', 'easter-eggs'] };
const PINS_LIST: MapPin[] = (PINS as { id: string; kind: string; sheet: string; x: number; y: number; name: string; region: string; how: string; gets: string; one: boolean }[]).map(p => {
  const how = (p.region.includes('·') ? 'In ' + p.region.split('· ')[1] + '. ' : '') + p.how, page = PAGE[p.kind], pic = shots[p.id]?.slice(0, 2);
  return { id: p.id, kind: p.kind, sheet: p.sheet, x: p.x, y: p.y, name: p.name, gets: p.gets, also: `${p.region} ${p.how}`, shot: p.id, more: page && [page[0], `${HOME}/tools/${page[1]}#${p.id}`] as const,
    how: pic ? <><span className="got-pin">{pic.map(([f, alt]) => <img key={f} src={withBase(`/aaa/ghost-of-tsushima/g/${f}.webp`)} alt={alt} loading="lazy" decoding="async" />)}</span>{how}</> : how };
});

const SOURCES = sources(SRC.map);

/** Things the game counts that guides only number, never place: said here so nobody looks for them on the board. */
const COUNTED = [
  ['40', 'Records', 'Notes and letters in villages and camps. 20 earn a trophy.'], ['50', 'Mongol artifacts', 'Found in camps and on bodies. 20 earn a trophy.'],
  ['80', 'Sashimono banners', 'Most come from freeing camps. Trade them at Komatsu Forge for saddles.'], ['25', 'Records of Iki', 'Iki’s own notes, all over the island.'],
] as const;
const SHOPS = [
  ['Swordsmith', 'Komatsu Forge and the Golden Temple. Later Akashima Village, Yarikawa Stronghold, Umugi Cove and Jogaku Temple. On Iki: Fune’s Refuge.'],
  ['Bowyer', 'Azamo Bay, the Golden Temple and Hiyoshi Springs. Later Akashima Village and Jogaku Temple. On Iki: Fune’s Refuge and Cloud Forest Temple.'],
  ['Armorer', 'Azamo Bay, Komatsu Forge and the Golden Temple. Later Akashima Village, Yarikawa Stronghold and Jogaku Temple. On Iki: Katayama Market and Fune’s Refuge.'],
  ['Trapper', 'In every survivor camp.'],
  ['White dyes', 'A tower in white cloth on a hill west of Wanderer’s Pass, Kashine. Open from Act 1.'],
  ['Black dyes', 'A cave in bamboo on Toyotama’s east coast, north of Yarikawa Stronghold. Needs Act 2.'],
  ['Banner monk', 'Komatsu Forge: sashimono banners for saddles.'],
  ['Baku the Voiceless', <>Only in New Game+. <Go href="tools/armor#baku">Where he is and what he sells</Go></>],
] as const;

const k = (id: string, name: string, count: string, what: string, steps: Row['steps'], gets: string, group = 'On both islands'): Row => ({ id: 'kind-' + id, group, name, sub: count, what, steps, facts: [['You get', gets]] });
const LOOK: readonly Row[] = [
  k('bamboo', 'Bamboo strike', '16 on Tsushima, 4 on Iki', 'A stand with bamboo sticks and buttons on them.', ['Press the buttons in order before the time is over.', 'Missed one? Try again as often as you like.'], 'More Resolve, up to 10'),
  k('spring', 'Hot spring', '18 on Tsushima, 2 on Iki', 'Steam over the water, easy to see from far away.', ['Sit down and pick something to think about. Both answers give the same.'], 'More health. All 18 on Tsushima also give the fundoshi, an outfit'),
  k('haiku', 'Haiku', '19 on Tsushima, 3 on Iki', 'A mat on the ground in a beautiful place.', ['Sit down and look around.', 'Pick a line three times. Every choice is right.'], 'A headband each'),
  k('pillar', 'Pillar of honor', '23 on Tsushima, 4 on Iki', 'A tall stone with a sword on it, often on a cliff or a hill.', ['Take the sword.'], 'A sword kit: new colors for your katana'),
  k('lighthouse', 'Lighthouse', '8 on Tsushima, 2 on Iki', 'A tower on the coast. Some have Mongols around them.', ['Climb the ladders inside.', 'Light the big fire at the top with the torch.'], 'A little Legend. All 8 on Tsushima give the trophy Light the Way'),
  k('shrine', 'Shinto shrine', '16 on Tsushima, 1 on Iki', 'A gate at the foot of a mountain, and a climb.', ['Follow the white cloth up.', 'Pray at the top.'], 'One strong charm each'),
  k('fox', 'Fox den', '49', 'A hole under a tree, often with orange light and flowers around it.', ['Go close and the fox comes out. Follow it.', 'Pray at the small shrine it shows you.'], 'More charm slots, up to six. 20 shrines also give the Charm of Inari’s Might, 24 the Charm of Silence', 'Only on Tsushima'),
  k('altar', 'Hidden altar', '10 needed for the trophy', 'A small sign with a bowing person. The game never marks it.', ['Stand in front of it and bow.'], 'A small surprise, and a trophy for ten', 'Only on Tsushima'),
  k('cricket', 'Singing crickets', '20, and 5 are enough for the trophy', 'A small yellow cage, nearly always in a graveyard. You hear it before you see it.', ['Walk to the cage and take it.'], 'New songs for your flute. They change the weather', 'Only on Tsushima'),
  k('sanctuary', 'Animal sanctuary', '9: three each of cats, deer and monkeys', 'A quiet place with animals. Often there are Mongols first.', ['Free the place if you have to.', 'Take out the flute and tilt the controller to keep the ball between the lines.'], 'A charm for each animal, stronger with every place. All nine give a trophy', 'Only on Iki'),
  k('archery', 'Archery challenge', '8', 'Friendly archers with a stand of arrows.', ['Shoot every target: 22 seconds for bronze, 15 for silver, 7 for gold.', 'Aim a little high at the far ones.', 'Can’t make it? Wear Tadayori’s Armor: you draw faster.'], 'The Charm of Concentration, stronger with every medal', 'Only on Iki'),
  k('memory', 'Memory of your father', '5', 'A torn black flag, with a white deer or a white tree close by.', ['Go in and do what the scene asks.', 'After the first four, the fifth shows on the map.'], 'A little Legend. All five give the sword kit Tempest’s End and a trophy', 'Only on Iki'),
];

export function MapPage() {
  return (
    <GotPage noButtons noSpoilers title="The map" art={ART('map')} checked="2026-12-30" intro="Every fox den, bamboo strike, hot spring and shrine on Tsushima and Iki, with the way there and what you get." sources={SOURCES}>
      <Section id="map" title="Every place, by area" sub="Pick a region above the map. Fox dens, bamboo strikes and hot springs are on first: they make Jin stronger.">
        <GameMap sheets={SHEETS} kinds={KINDS} pins={PINS_LIST} />
        <p className="aa-note got-mapnote">These boards are our own drawing: one plate for each named area of the game’s map, north at the top. A pin shows the area, not the exact spot. Its card says how to get there. Many also have a photo and a piece of the game’s own map, with the spot marked.</p>
      </Section>
      <Section id="look" title="What to look for" sub="Twelve kinds of places, and what they are worth.">
        <Rows list={LOOK} what="places" />
      </Section>
      <Section id="counted" title="Counted, not pinned" sub="The game keeps these on its own map once you are close. Guides number them, so we do too.">
        <ul className="got-count">{COUNTED.map(([n, what, say]) => <li key={what} className="aa-box"><b>{n}</b><span><strong>{what}</strong>{say}</span></li>)}</ul>
        <p className="aa-note got-gap">Nothing on this map can be lost. Everything is still there after the story.</p>
      </Section>
      <Section id="shops" title="Merchants" sub="Who stands where.">
        <dl className="aa-box got-shops">{SHOPS.map(([who, where]) => <div key={who}><dt>{who}</dt><dd>{where}</dd></div>)}</dl>
      </Section>
    </GotPage>
  );
}
