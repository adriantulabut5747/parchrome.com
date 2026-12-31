// Photo spots: places with a real picture and the way there.
import { Btn, Icon, mapLink, Section, to } from '~/sections/aaa';
import { ART, Go, GOT, GotPage, HOME, sources } from '../core';
import SRC from '../data/sources.json';
import { Rows, type Row } from '../Rows';

const s = (id: string, group: string, name: string, sub: string, what: string, way: string[], pin?: string, page?: readonly [name: string, path: string]): Row => ({
  id: 'photo-' + id, group, name, sub, what, steps: way,
  more: <p className="got-links">{pin && <a {...to(mapLink(GOT, pin))}>On our map<Icon n="go" /></a>}{page && <a {...to(`${HOME}/${page[1]}`)}>{page[0]}<Icon n="go" /></a>}</p>,
});
const A = 'Izuhara', B = 'Toyotama', C = 'Kamiagata', I = 'Iki Island', climb = (id: string) => ['The climb, step by step', 'tools/shrines#' + id] as const;
const SPOTS: readonly Row[] = [
  s('golden', A, 'Golden Summit', 'Ariake', 'Yellow trees around a shrine, high over the Golden Forest.', ['Ride south from the Golden Temple to the hill with the yellow trees.', 'Stand below for the whole hill, or climb up for the view.'], 'shinto-shrine-izuhara-4', climb('shinto-shrine-izuhara-4')),
  s('white-tree', A, 'The white tree', 'Shigenori’s Peak, Komatsu', 'One white tree alone on a cliff, with a shrine next to it.', ['Go north from Komatsu Forge to Plum Blossom Shrine.', 'You see both from the path below. The tree opens in the Mythic Tale The Heavenly Strike.'], 'shinto-shrine-izuhara-3', ['The Heavenly Strike', 'tools/mythic-tales#mythic-the-heavenly-strike']),
  s('red-tree', A, 'The red tree', 'Winding Mountain, Komatsu', 'A red tree over the gate of a shrine. Go at sunset.', ['South of Cloud Pass, beside Fallen Outpost.', 'The picture is from the foot of the climb.'], 'shinto-shrine-izuhara-2', climb('shinto-shrine-izuhara-2')),
  s('violets', A, 'The violet field', 'Tadayori’s Rest, Houren’s Pasture', 'A valley full of violets, with small graves in the middle.', ['Ride to Houren’s Pasture, north of Azamo.', 'After the tale of Tadayori the field is quiet, and nobody waits there for a duel.'], 'hidden-altar-izuhara-1', ['The Legend of Tadayori', 'tools/mythic-tales#mythic-the-legend-of-tadayori']),
  s('lilies', B, 'The red flowers', 'Field of the Equinox Flower, Umugi', 'Red spider lilies from one side to the other.', ['Go northeast from Umugi Cove.', 'Scarlet Rock Shrine is close by and gives you a view from above.'], 'haiku-toyotama-2', climb('shinto-shrine-toyotama-2')),
  s('maples', B, 'Red maples', 'Omi Monastery, Kubara', 'Red trees over raked sand and a pond.', ['The monastery is in the north of Toyotama, by Omi Lake.', 'Lady Masako’s tale The Family Man starts here.']),
  s('fireflies', B, 'Garden of the Gods', 'The southeast of Toyotama', 'White flowers and fireflies. Only good at night.', ['The last scroll of the Mythic Tale The Spirit of Yarikawa’s Vengeance leads you there.'], undefined, ['The way there', 'tools/mythic-tales#mythic-the-spirit-of-yarikawa-s-vengeance']),
  s('hazy', B, 'Hazy Cliff', 'Otsuna, on the west coast', 'Rock towers in the sea, and one red tree on top.', ['Follow the coast of Otsuna north to the shrine.', 'The picture is from the path before the climb.'], 'shinto-shrine-toyotama-3', climb('shinto-shrine-toyotama-3')),
  s('frost', C, 'Frost Cliff', 'Kin, on the east coast', 'Snow and ice over a blue sea.', ['Ride to the small headland on the east coast of Kin.', 'Take the picture before you start to climb.'], 'shinto-shrine-kamiagata-1', climb('shinto-shrine-kamiagata-1')),
  s('crane', C, 'Crane Mountain', 'Sago, above Fort Kikuchi', 'A small red shrine alone in the snow.', ['Go up the mountain west of Bitter Hills.', 'You must do the whole climb for this one.'], 'shinto-shrine-kamiagata-2', climb('shinto-shrine-kamiagata-2')),
  s('kin', C, 'Kin Lighthouse', 'Kin, on the east coast', 'A dark tower behind a field of white grass.', ['East of Twilight’s Edge Overlook.', 'Stand low in the grass on the path to the door.'], 'lighthouse-kamiagata-2'),
  s('glow', I, 'The glowing sea', 'Below Thunderhead Cliffs, on the northeast coast', 'Bright blue water, only at night.', ['Rest at a fire until it is dark.', 'Look down from the cliffs. Black Hand Riku’s tale starts in this water.'], undefined, ['The Legend of Black Hand Riku', 'tools/mythic-tales#mythic-the-legend-of-black-hand-riku']),
  s('senjo', I, 'Senjo Gorge', 'The south of Iki', 'Violet wisteria over the water, and a hot spring above it.', ['Go west from Cloud Forest Temple, along the gorge.', 'Keep to the left side and climb around to the spring. The best light is in the evening.'], 'hot-spring-iki-2'),
];

export function PhotoMode() {
  return (
    <GotPage noSpoilers title="Photo spots" art={ART('photo-spots')} checked="2026-12-30" intro="Thirteen places worth the ride: what you see and how you get there." sources={sources(SRC.photo)}>
      <Section id="spots" title="Where to go" sub={<>Open Photo Mode with <Btn ps="right" pc="P" />. For a sharp picture turn Animated Environment off, or the grass and leaves blur. You set the hour and the weather yourself, so you never have to wait for the sun.</>}>
        <Rows list={SPOTS} what="places" tick="Been there" lines={{ [I]: 'You need the Iki Island expansion.' }} />
        <p className="aa-note got-gap">Change anything in one picture and you get the trophy A Moment in Time. It counts for the platinum: <Go href="tools/checklist">all trophies</Go>.</p>
      </Section>
    </GotPage>
  );
}
