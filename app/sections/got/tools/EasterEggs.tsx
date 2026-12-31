// Easter eggs: the four PlayStation shrines on Iki with their riddles and answers, Sucker Punch's own nods, and the hidden altars.
import { Btn, Icon, mapLink, Section, to, VideoAt } from '~/sections/aaa';
import { ART, Go, GOT, GotPage, HOME, sources } from '../core';
import SRC from '../data/sources.json';
import { VIDEO } from '../data/videos';
import { Rows, type Row } from '../Rows';

const p = (n: number, name: string, game: string, sub: string, riddle: string, what: Row['what'], steps: Row['steps'], gets: string, set: string): Row => ({
  id: 'forgotten-shrine-iki-' + n, group: '', name, tag: game, sub, what, steps, facts: [['Riddle', <i>{riddle}</i>], ['You get', gets]],
  more: <p className="got-links"><a {...to(`${HOME}/tools/armor?want=${set}`)}>How to get that armor<Icon n="go" /></a><a {...to(mapLink(GOT, 'forgotten-shrine-iki-' + n))}>On our map<Icon n="go" /></a></p>,
});
const SHRINES: readonly Row[] = [
  p(1, 'Shrine of Ash', 'God of War', 'On the east side of Iki', 'In fall, a tree fruits, which grows from seed to sapling, a stranger and son. Boy, honor your father’s fight. Show him the strength of your blade.',
    <>Wear <b>Sakai Clan Armor</b> and draw your sword in front of the statue.</>, ['Put your sword away and switch to Stone stance.', <>Stand at the statue and draw your sword with <Btn ps="touchpad right" xbox="right+rs" pc="5" />. On a pad that is a swipe or a push to the right. Don’t attack: that also draws the sword, but it doesn’t count.</>],
    'Ghost of Sparta, a new look for the Sakai Clan Armor, the Helm of War and the Spartan mask', 'sakai'),
  p(3, 'Blood-Stained Shrine', 'Bloodborne', 'On the west coast of Iki', 'The first green of spring sickens to black, decaying, plagued by blood and beast. Hunter, reject death’s allure. Prepare to duel man’s frailty.',
    <>Wear <b>Kensei Armor</b> and heal in front of the statue.</>, ['You must be hurt. Jump from a low rock on the way there.', <>Stand at the statue and heal with <Btn ps="down" pc="Shown_in_game" />.</>],
    'Yharnam Vestments, a new look for the Kensei Armor, and the Yharnam Helm', 'kensei'),
  p(2, 'Shrine in Shadow', 'Shadow of the Colossus', 'On the south coast of Iki, by Buddha’s Footprints', 'Stone knows no season, nor the colossus that was felled to save one soul. Wanderer, come like through mist, a ghost casting no shadow.',
    <>Wear <b>Ghost Armor</b> and throw a <b>smoke bomb</b> in front of the statue.</>, ['No smoke bomb left? A trapper sells them.', <>Pick the smoke bomb and throw it with <Btn ps="R1" pc="F" />.</>],
    'Armor of the Colossus, a new look for the Ghost Armor, and the Mask of the Colossus', 'ghost'),
  p(4, 'Forbidden Shrine', 'Horizon', 'On the northernmost island of Iki, in Raider’s Promontory', 'The old world is gone, though life is never-ending. Focus your spirit. Take up the archer’s mantle. A Seeker must aim for truth.',
    <>Wear <b>Tadayori’s Armor</b>, listen, and shoot the three points that light up.</>, ['Bandits wait at the shrine. Beat them first.', <>Look at the statue and use Focused Hearing, <Btn ps="touchpad" xbox="Shown_in_game" pc="Middle_Mouse" />. Three points light up.</>, 'Shoot each one with an arrow. If nothing happens, use flaming arrows: one guide says you need them.'],
    'Seeker’s Attire, Aloy’s look for Tadayori’s Armor, and the Sign of the Hunter headband', 'tadayori'),
];

const NODS: readonly Row[] = [
  { id: 'egg-cooper', group: '', name: 'Dress up as Sly Cooper', tag: 'Silver trophy', sub: 'From Act 3', what: 'Sucker Punch made the Sly Cooper games. Wear these four things together and you get the trophy Cooper Clan Cosplayer.',
    steps: [<>Gosaku’s Armor, from the Mythic Tale <Go href="tools/mythic-tales#mythic-the-unbreakable-gosaku">The Unbreakable Gosaku</Go>.</>, 'The dye Ocean’s Guardian. Any merchant in Toyotama or Kamiagata sells it for 10 flowers.', 'The Crooked Kama Headband, on the very top of Jogaku Temple. Climb the corners of the roof with the grapple.', 'The sword kit Sly Tanuki, on the Pillar of Honor in the southeast corner of Kamiagata. The way up is a climb like a shrine.'] },
  { id: 'egg-sly', group: '', name: 'The Sly Cooper painting', tag: 'Iki', sub: 'A small cave by Buddha’s Footprints', what: 'A raccoon, a hippo and a turtle on the wall: Sly, Murray and Bentley.' },
  { id: 'egg-infamous', group: '', name: 'The inFAMOUS mural', tag: 'Iki', sub: 'On a side path off the trail up Mount Saruiwa', what: 'Cole from inFAMOUS, painted as a samurai with his lightning.' },
];

const a = (id: string, name: string, sub: string, what: string, gets: string): Row => ({ id, group: 'With a photo and the map', name, sub, what, facts: [['When you bow', gets]] });
const b = (id: string, name: string, sub: string, what: string, gets?: string): Row => ({ ...a(id, name, sub, what, ''), group: 'More of them', facts: gets ? [['When you bow', gets]] : undefined });
const ALTARS: readonly Row[] = [
  a('altar-izuhara-clearing', 'Izuhara Clearing', 'Hiyoshi, Izuhara. West of Castle Kaneda', 'Look for one big tree in the middle of a white field.', 'A bird with a red breast lands'),
  a('altar-kashine-forest', 'Kashine Forest', 'Kashine, Izuhara. The north edge of the forest', 'In a very old tree, together with a fox shrine.', 'Butterflies'),
  a('altar-isonade', 'Isonade Coast', 'Hiyoshi, Izuhara. The road down to the coast', 'Go through the gate. A big stone frog stands on the right.', 'Frogs, a lot of them'),
  a('hidden-altar-izuhara-3', 'Kechi Fishing Village', 'Between Hiyoshi and Komoda, Izuhara', 'At the end of the wooden pier by the river.', 'Fish jump out of the water'),
  a('altar-kaneda-inlet', 'Kaneda Inlet', 'Izuhara. On the beach west of Castle Kaneda', 'Next to the Pillar of Honor.', 'Crabs'),
  a('hidden-altar-izuhara-4', 'Kashine Hills', 'Kashine, Izuhara', 'A big house with pink flowers. The altar is by the pond in front of it.', 'Fireflies'),
  a('altar-graveyard', 'Kashine Forest Graveyard', 'Izuhara. East of Kashine Forest', 'Under the crooked old tree, next to a small stone statue.', 'Dragonflies'),
  a('hidden-altar-toyotama-1', 'Fishing hut', 'Toyotama. South of Old Kanazawa Marsh, on the east side of the river', 'On the wooden pier by the hut.', 'Fish'),
  a('hidden-altar-toyotama-4', 'Omi Lake', 'Kubara, Toyotama. The west shore', 'On the pier near the big tree with red leaves.', 'Fish'),
  a('altar-urashima', 'Urashima’s Village', 'Kushi, Toyotama. The headland north of the village', 'Follow the road up the cliff into a gorge full of stone frogs. Bow at the one with the sign.', 'Frogs'),
  b('hidden-altar-izuhara-1', 'Tadayori’s Rest', 'Houren’s Pasture, Izuhara', 'In the middle of the violet field. You come past it in the tale of Tadayori.', 'Violet leaves turn around you'),
  b('hidden-altar-izuhara-2', 'Graveyard by Komatsu Forge', 'Komatsu, Izuhara. Southwest of the forge', 'In the small graveyard between Brown River Gorge and Cloud Pass.', 'A bird lands on it'),
  b('hidden-altar-izuhara-5', 'Yoichi’s Crossroads', 'Hiyoshi, Izuhara. Southwest of Yoichi’s Slope', 'At the wall by the small graveyard, in the bamboo.', 'Insects'),
  b('altar-golden-temple', 'Golden Temple', 'Ariake, Izuhara', 'Close to the temple.'),
  b('altar-travelers-rest', 'Traveler’s Rest Inn', 'Izuhara. South of Kechi', 'On the pier at the river.'),
  b('hidden-altar-toyotama-3', 'Umugi Cove', 'Toyotama. Southwest of Lady Sanjo’s Bridge', 'On the pier where the boardwalk into the town starts.', 'Fish'),
  b('hidden-altar-toyotama-2', 'Old Kanazawa Marsh', 'Toyotama. In the fields south of the marsh', 'Next to the Pillar of Honor.', 'Red dragonflies'),
  b('hidden-altar-toyotama-5', 'Omi Village', 'Kubara, Toyotama. East along the lake', 'On a small pier where two people fish.', 'Fish'),
];

export function EasterEggs() {
  return (
    <GotPage noSpoilers title="Easter eggs" art={ART('easter-eggs')} checked="2026-12-30" intro="Four riddle shrines with armor from other PlayStation games, Sly Cooper, and 18 hidden altars, ten of them with a photo." sources={sources(SRC.eastereggs)}>
      <Section id="shrines" title="Armor from other PlayStation games" sub="You need the Iki Island expansion. The new looks only change how the armor looks, not what it does.">
        <Rows tall list={SHRINES} what="shrines" tick="Solved" />
      </Section>
      <Section id="nods" title="Sucker Punch’s own games">
        <Rows tall list={NODS} what="nods" />
      </Section>
      <Section id="altars" title="Hidden altars" sub={<>They are on no map in the game. Look for a small sign with a bowing person and bow with <Btn ps="touchpad" xbox="right+rs" pc="6" />. On a pad, swipe or push down. Ten of them give the trophy Honor the Unseen.</>}>
        <Rows list={ALTARS} what="altars" tick="Bowed" lines={{ 'With a photo and the map': 'These ten are enough for the trophy. The red arrow points to the altar.', 'More of them': 'If one of the ten doesn’t count for you, take one of these.' }} />
      </Section>
      <Section id="watch" title="Watch the altars">
        <VideoAt {...VIDEO.altars} wide />
      </Section>
    </GotPage>
  );
}
