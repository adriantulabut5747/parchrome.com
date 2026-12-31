// Mythic Tales: every one with pictures of its places, what its clue points to, each step and the reward.
import type { ReactNode } from 'react';
import { Btn, Icon, mapLink, Section, to } from '~/sections/aaa';
import { ART, GOT, GotPage, HOME, sources } from '../core';
import SRC from '../data/sources.json';
import { VIDEO } from '../data/videos';
import { Rows, type Row } from '../Rows';

const w = (set: string) => `${HOME}/tools/armor?want=${set}`;
interface Tale extends Omit<Row, 'facts' | 'group'> { needs: string; gets: ReactNode; /** Its armor set, on the armor page. */ set?: string }
const list = (group: string, tales: readonly Tale[]): Row[] => tales.map(({ needs, gets, set, ...t }) => ({
  ...t, group, facts: [['You get', gets], ['Opens', needs]],
  more: <p className="got-links">{set && <a {...to(w(set))}>The armor and its numbers<Icon n="go" /></a>}<a {...to(mapLink(GOT, t.id))}>The start on our map<Icon n="go" /></a></p>,
}));

const TALES: readonly Row[] = [
  ...list('Izuhara', [
    { id: 'mythic-the-heavenly-strike', name: 'The Heavenly Strike', sub: 'Starts at a crossroads in Komatsu, a little south of River Falls Bridge',
      what: <>The painting shows the dueling ring at <b>Shigenori’s Rest</b> on the coast. The white leaves come from the <b>white tree by Shigenori’s Peak</b>.</>,
      needs: 'Act 1, after a few story missions', gets: <>Heavenly Strike, <Btn ps="triangle+circle" pc="Shown_in_game" /> for 1 Resolve: a fast slash nobody can block. And a sword kit</>,
      steps: ['Talk to the crying woman under the bridge, then follow the horse tracks with her. Go left at the fork.', 'Clear the camp and search the watchtower. Look at the painting and the white leaves on the table.', 'Take the road south from Shigenori’s Peak to the white tree and free the peasant at the house.',
        'Ride southwest, cross the fallen tree and clear the Mongols at Shigenori’s Rest.', 'Beat Yasuhira Koga. When he puts his sword away, step aside once and hit back. Use the Heavenly Strike when the game asks for it.'] },
    { id: 'mythic-the-curse-of-uchitsune', name: 'The Curse of Uchitsune', sub: 'Starts at Hiyoshi Springs', at: VIDEO.uchitsune,
      what: <>The first painting is the <b>island off the Hiyoshi coast</b>, north of Mending Rock Shrine. The second is the <b>mountain above Yoichi’s Slope</b>. Look for blue flowers at both.</>,
      needs: 'Act 1, after the first tales of Lady Masako, Ryuzo and Sensei Ishikawa', gets: 'The Longbow. It hits harder and further than the half bow, but it draws slowly and you can’t crouch while you aim',
      steps: ['Go east from the springs and follow the blue flowers to a tomb in the rocks. Squeeze in.', 'Look at the painting on the pole, then leave through the gap on the far side.', 'Go north along the coast, swim to the island and take the second painting out of its cave.', 'Go southwest and follow blue flowers up the mountain to the grotto.', 'Take the bow and beat the Tengu Demon. Step aside when he rushes at you, then answer with quick hits.'] },
    { id: 'mythic-the-legend-of-tadayori', name: 'The Legend of Tadayori', sub: 'Starts in Azamo, east of Kishi Village', at: VIDEO.tadayori, set: 'tadayori',
      what: <>The map points to <b>Tadayori’s Rest in Houren’s Pasture</b>. The riddle on the graves points to the <b>memorial on the cliff above Azamo Bay</b>.</>,
      needs: 'Act 1, after the first tales of Lady Masako, Ryuzo and Sensei Ishikawa', gets: 'Tadayori’s Armor, the set for the bow', warn: ['Yamato can die at the end', 'If a skull shows over him, help him first. If he dies, you only go back to the last save.'],
      steps: ['Follow the violet flowers in the north of Azamo up to the Violet Crown and read the map in the box.', 'Ride north to Houren’s Pasture. At the foot of the mountain, crawl through the hole to the left of the lamp.', 'Look at the graves and beat Kaede. When she lifts her sword with one hand on the blade, step aside.', 'Ride to Azamo Bay. Before the gate, go right and climb the cliff, then free Yamato.', 'Take the armor from behind the statue and hold the Mongols off with your bow.'] },
  ]),
  ...list('Toyotama', [
    { id: 'mythic-the-six-blades-of-kojiro', name: 'The Six Blades of Kojiro', sub: 'Starts at Umugi Cove, in Lady Sanjo’s house', set: 'kensei',
      what: <>No riddle. <b>Five duels appear on your map</b>, in any order. Four torn banners mark each place. Then Kojiro waits at <b>Omi Monastery</b>.</>,
      needs: 'Act 2, after A New Horizon', gets: 'Kensei Armor, the set for ghost weapons',
      steps: ['Hear the tale at Umugi Cove.', 'Win the five duels. Fill your Resolve on some Mongols before each one.', 'Go back to Umugi Cove and talk to Yamato again.', 'At Omi Monastery, stand before the great Buddha, go right and squeeze through the gap in the rocks.', 'Beat Kojiro. Let him swing first, hit two or three times and step back. Never swing while he puts his sword away.'] },
    { id: 'mythic-the-unbreakable-gosaku', name: 'The Unbreakable Gosaku', sub: 'Starts at the south entrance of Akashima Village', set: 'gosaku',
      what: <>Six farmsteads each hold a key. In Izuhara: <b>Aoi, Kuta, Ohama and Yagata</b>. In Toyotama: <b>Koshimizu and Iijima</b>. If you freed some before, you already have those keys.</>,
      needs: 'Act 2, after A New Horizon', gets: 'Gosaku’s Armor, which breaks guards and heals you. And a sword kit',
      steps: ['Hear the tale in Akashima.', 'Free all six farmsteads. Stay hidden: the Mongols only hurt the farmers once they see you.', 'Follow the wind to the hill in Akashima and beat the ambush.', 'Open the stone gate with the keys, climb up with the grapple and open the chest.'] },
    { id: 'mythic-the-spirit-of-yarikawa-s-vengeance', name: 'The Spirit of Yarikawa’s Vengeance', sub: 'Starts in Yarikawa, west of the Rebels’ Last Stand',
      what: <>Follow the <b>white smoke</b>: every column has a scroll. The last one sends you to the <b>Garden of the Gods</b>, a hill full of fireflies in the southeast.</>,
      needs: 'Act 2', gets: <>Dance of Wrath, <Btn ps="L1+R1" pc="Shown_in_game" /> for 3 Resolve: three hits nobody can block, on three enemies</>,
      steps: ['Take the first scroll from the rock near the bridge in the northwest of Old Yarikawa.', 'Go to the Mongol camp in the southwest and open the cage.', 'Take the next scroll further southwest, then follow Heitaro from the refugee camp to a grave.', 'Go west to the house where you hear fighting. Enter at the back and look at everything inside.', 'Take the scroll north of the house, then go to the fireflies.', 'Beat the spirit. When she puts her sword away, hit her at once. At the end the game asks for Dance of Wrath.'] },
  ]),
  ...list('Kamiagata', [
    { id: 'mythic-the-undying-flame', name: 'The Undying Flame', sub: 'Starts at the foot of Mount Jogaku', at: VIDEO.flame,
      what: <>No riddle. <b>The campfires show you the way up.</b> The cold hurts you between them, so warm up at each one.</>,
      needs: 'Act 3', gets: 'Way of the Flame: you set your sword on fire. And a sword kit', warn: ['The cold kills you', 'If the edges of the screen freeze, run to the next fire. Don’t stop to fight.'],
      steps: ['Go west to the ledges and warm up at the first fire.', 'Go right, over the bridge. Shoot the two wolves first.', 'Use the grapple on the branch, and light the fires that are out.', 'Go around the bear near the top. The dojo is right behind it.', 'Beat Bettomaru. While his sword burns, stay away and roll. When the game asks you to, light your own.'] },
  ]),
  ...list('Iki Island', [
    { id: 'mythic-the-legend-of-black-hand-riku', name: 'The Legend of Black Hand Riku', sub: 'Starts at Fune’s Refuge, the raiders’ hideout', at: VIDEO.riku, set: 'sarugami',
      what: <>Rest at Minato’s fire until it is night. Then <b>drop into the glowing water</b> below Thunderhead Cliffs, on the northeast coast.</>,
      needs: 'After the tale A Raider’s Return', gets: 'Sarugami Armor, for perfect parries',
      steps: ['Hear the tale from Kashira.', 'Free Minato on Mount Takenotsuji. Kill the shaman first, then the archers.', 'Rest at her fire, go east to the cliffs and dive in. Swim into the cave.', 'Light the braziers with fire arrows and pull the barricades down with the grapple.', 'Beat Riku. He links his hits, so dodge twice and strike only when he stops. His crew waits outside.'] },
    { id: 'mythic-the-legacy-of-kazumasa-sakai', name: 'The Legacy of Kazumasa Sakai', sub: 'Starts at the Sheltered Campsite on the east shore', at: VIDEO.kazumasa, set: 'horse',
      what: <>The armor is in <b>the last wreck in Zasho Bay</b>, the one with the Sakai flag.</>,
      needs: 'After the tale A Raider’s Return. Take the Sakai Clan Armor off first, or the villagers run', gets: 'Sakai Horse Armor, for a stronger charge',
      steps: ['Listen at the fire. They throw you out, so crawl back in under the wreck and hear the rest.', 'Climb the back of the wreck on the far left and go to its bow. A rope leads up to the next mast.', 'Go from mast to mast. Where a mast stands in the way, pull it down with the grapple.', 'Swim through the gap in the wreck, turn left and pull the loose piece out of the big hull.', 'Swing over the last three masts and take the armor.', 'Put it on your horse and charge through the Mongols on the beach.'] },
  ]),
];

export function MythicTales() {
  return (
    <GotPage title="Mythic Tales" art={ART('mythic-tales')} checked="2026-12-30" noSpoilers intro="All nine, with pictures of the places the paintings and riddles mean, every step and what you get." sources={sources(SRC.mythic)}>
      <Section id="tales" title="All nine tales" sub="You can’t lose any of them. They all stay open after the story.">
        <Rows tall list={TALES} what="tales" tick="Done" watch="Watch the whole tale" lines={{ Izuhara: 'Act 1. The musician Yamato tells them. Look for the blue mark on your map.', Toyotama: 'Act 2, once the story takes you north.', Kamiagata: 'Act 3.', 'Iki Island': 'You need the Iki Island expansion. The Director’s Cut has it.' }} />
      </Section>
    </GotPage>
  );
}
