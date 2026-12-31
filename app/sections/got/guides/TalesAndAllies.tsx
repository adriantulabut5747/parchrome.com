// Tales and allies: all 61 side tales on Tsushima, each ally's own in order, then the ones on Iki. Where it starts, what opens it, what you do, what you get, a tick.
import { Section } from '~/sections/aaa';
import { ART, Go, GotPage, sources } from '../core';
import SRC from '../data/sources.json';
import TALES from '../data/tales.json';
import { Rows, type Row } from '../Rows';

const LIST: readonly Row[] = TALES.map(t => ({ id: t.id, group: t.group, name: t.name, sub: t.at, what: t.do, facts: [['After', t.after], ['You get', t.gets]] }));
const LINES = {
  'Sensei Ishikawa': 'Eight tales, after the story tale The Tale of Sensei Ishikawa. All of them give the trophy The Unbending Archer.',
  'Lady Masako': 'Nine tales, after the story tale The Tale of Lady Masako. All of them give the trophy The Vengeful Warrior.',
  Yuna: 'Four tales in Act 2. All of them give the trophy The Headstrong Thief.',
  Norio: 'Nine tales, from Act 2 on. All of them give the trophy The Warrior Monk.',
  Kenji: 'Three tales, in any order. No trophy of their own.',
  Yuriko: 'Two tales in Act 2, both quiet ones. Do them before you leave for Act 3: the story reads better.',
  Izuhara: '13 more, from people you meet.', Toyotama: 'Nine more in Act 2.', Kamiagata: 'Four more in Act 3.',
};

const i = (id: string, group: string, name: string, sub: string, what: string, gets?: string, steps?: Row['steps']): Row => ({ id: 'tale-iki-' + id, group, name, sub, what, steps, facts: gets ? [['You get', gets]] : undefined });
const SIDE = 'Side tales', UN = 'Unwritten tales';
export const IKI: readonly Row[] = [
  i('troubled-waters', SIDE, 'Troubled Waters', 'North of Zasho Bay, on the coast', 'A burned raider ship. Run right along the beach out of the fire arrows, then find Sugi.', 'Charm of Fleet Foraging, 10 linen'),
  i('bloodletting', SIDE, 'Bloodletting', 'Thieves’ Rest. After Troubled Waters', 'Take over a ship with Sugi and turn its rockets on the Mongols.', 'A melee charm, 4 leather'),
  i('ghost', SIDE, 'The Ghost of Iki Island', 'Kemono Trail. After the first Iki tale', 'Somebody else calls himself the Ghost. Track him down.', 'A utility charm, 4 leather'),
  i('impact', SIDE, 'The Impact of Loss', 'Lake Nagata', 'You must choose between saving a monk and a husband. You can’t save both.', 'A ranged charm, 10 linen'),
  i('caretakers', SIDE, 'Caretakers of the Eagle', 'Cloud Forest Temple', 'Go into the temple as one of the believers. Wear the Ronin Attire.', 'A defense charm, 10 linen'),
  i('law', SIDE, 'A Mother’s Law', 'Fune’s Refuge. After the Iki story', 'Help Fune take a Mongol supply ship.', 'A melee charm, 2 silk'),
  i('helping', SIDE, 'A Helping Hand', 'The game never marks it. Most people miss this one', 'Give the same man materials in three places. He always sits by a small fire.', 'Charm of Iron Grip', ['In the forest: the clearing north of Tatsu’s Ladder.', 'In the grass: the white field far east of Kidafure Battleground, near Zasho River.', 'On the beach: the wrecks west of Yahata Lighthouse.', 'Not there? Fast travel once and look again. After the third time his house is on the map, west of Fort Sakai.']),
  i('captain', UN, 'Bury the ship captain', 'The north beach where your boat broke, by Sly Hunter’s Forest', 'Bury him.'),
  i('beekeeper', UN, 'Hachibee the beekeeper', 'Old Gambler’s Wood, in the west', 'Talk to him, stop the Mongols who come, and talk to him again.'),
  i('kodama', UN, 'Kodama’s burned house', 'East of Lake Nagata', 'Look at the banner. Follow her up to the purple trees, beat the Mongols there, go back to the house and read the letter.'),
  i('lake', UN, 'The people in the lake', 'Buddha’s Footprints, in the south', 'Mongols are drowning farmers. Stop them. Doesn’t it count? Run around the lakes again.'),
  i('memorial', UN, 'The man at the Raider Memorial', 'Far south of Buddha’s Footprints', 'Do any archery challenge first. Then talk to him in Tadayori’s Armor and shoot the lanterns.'),
  i('uta', UN, 'Uta’s story', 'A hut east of Yahata Forest', 'You must have finished the story of Legends mode. Not needed for the trophy.', 'The white fox mask'),
];

export function TalesAndAllies() {
  return (
    <GotPage noButtons noSpoilers title="Tales and allies" art={ART('tales')} checked="2026-12-30" intro="All 61 side tales: where each one starts, what opens it and what you get. Then the ones on Iki." sources={sources(SRC.tales)}>
      <Section id="allies" title="On Tsushima" sub={<>They stay open after the story, so none is lost. All 61 give the gold trophy Helping Sword Hand. The seven <Go href="tools/mythic-tales">Mythic Tales</Go> count apart.</>}>
        <Rows list={LIST} what="tales" tick="Done" lines={LINES} />
      </Section>
      <Section id="iki" title="On Iki Island" sub={<>You need the Iki Island expansion. The seven side tales, the nine story tales and the <Go href="tools/mythic-tales">two Mythic Tales</Go> give the trophy Friend to All Raiders. The unwritten ones have a trophy of their own, Common Courtesy.</>}>
        <Rows list={IKI} what="Iki tales" tick="Done" lines={{ [UN]: 'No marker, no journal, about a minute each. You need the first five. The trophy can get stuck: save by hand before you start, and do them in one go.' }} />
      </Section>
    </GotPage>
  );
}
