// Legends solved: every Mythic Tale, its clue matched to the real spot, where it starts, each step and the reward.
import { Btn, mapLink, Missable, PuzzleCard, Section, type Puzzle } from '~/sections/aaa';
import { ART, GOT, GotPage, sources } from '../core';
import SRC from '../data/sources.json';
import { VIDEO } from '../data/videos';

const pin = (id: string) => mapLink(GOT, 'mythic-' + id);
const TSUSHIMA: Puzzle[] = [
  { id: 'mythic-the-heavenly-strike', title: 'The Heavenly Strike', map: pin('the-heavenly-strike'),
    answer: <>The painting in the watchtower is the dueling ring at <b>Shigenori’s Rest</b> on the Komatsu coast. The white leaves on the table lead to the white-tree grove near Shigenori’s Peak.</>,
    landmark: 'A biwa player at a crossroads in Komatsu, a little south of River Falls Bridge.', needs: 'Act 1, after a few story missions.',
    gets: <>Heavenly Strike: <Btn ps="triangle+circle" pc="Shown_in_game" />, 1 Resolve. A fast slash that can’t be blocked and hits staggered enemies hard. Plus a sword kit.</>,
    steps: [
      'Hear the tale at the crossroads, then ride north to the bridge and find the crying woman under it. She names the killer, Yasuhira Koga.',
      'Follow the horse tracks north (left at the fork) to a small Mongol camp and clear it.',
      'Search the watchtower: the painting shows a dueling ring, and there are white leaves on the table.',
      'Find the grove of white-leafed trees on the road south of Shigenori’s Peak and free the peasant there.',
      'Ride to Shigenori’s Rest: cross the fallen log, squeeze through the rocks and clear the Mongols in the tall grass.',
      ['Duel Yasuhira', 'When he sheathes his sword, don’t swing. Sidestep the draw-slash once, then hit back at once. When the blades lock at the end, press the Heavenly Strike.'],
    ] },
  { id: 'mythic-the-curse-of-uchitsune', title: 'The Curse of Uchitsune', map: pin('the-curse-of-uchitsune'), video: VIDEO.uchitsune,
    answer: <>The first painting is the <b>blue-flowered island off the Hiyoshi coast</b>. The second is a <b>blue-flowered mountain west of Hiyoshi Springs</b>, where the grave grotto holds the bow.</>,
    landmark: 'The musician at Hiyoshi Springs.', needs: 'Act 1, after the opening tales of Lady Masako, Ryuzo and Sensei Ishikawa.',
    gets: 'The Longbow, with explosive arrows. It reaches far and hits hard.',
    steps: [
      'Follow blue flowers along the Hiyoshi coast to a rocky mound and squeeze into Uchitsune’s Tomb.',
      'Look at the painting on the pole: an island ringed by blue flowers. Leave by the far crack.',
      'Swim to that island and take the second painting from the cave at its foot.',
      'Follow the blue flowers up the mountain it shows to a grotto of graves.',
      ['Take the bow and fight the Tengu Demon', 'He hits fast with moves you can’t block. Parry or sidestep, answer with quick light attacks, and roll away when he charges.'],
    ] },
  { id: 'mythic-the-legend-of-tadayori', title: 'The Legend of Tadayori', map: pin('the-legend-of-tadayori'), video: VIDEO.tadayori,
    answer: <>The map at the Violet Crown points to <b>Tadayori’s Rest in Houren’s Pasture</b>: a lamp at the foot of the purple-flowered mountain marks the gap. The guardian’s riddle points to the <b>clifftop memorial above Azamo Bay</b>.</>,
    landmark: 'Yamato tells it in Azamo.', needs: 'Act 1.',
    gets: 'Tadayori’s Armor: more bow damage, faster draw and more time to aim. Not the Longbow, which comes from Uchitsune.',
    lose: { title: 'Yamato can die here', before: 'his skull icon runs out at the memorial', text: 'If a skull shows over him, rush in. The tale fails if he dies, and you reload.' },
    steps: [
      'Follow the violet flowers in northern Azamo up to the Violet Crown and read the map in the box.',
      'Crawl in beside the lamp at Houren’s Pasture to Tadayori’s Rest and look at the two graves.',
      ['Duel Kaede, the guardian', 'Parry the first hits of her strings and punish. When she sheathes, sidestep and counter.'],
      'Go to the peak above Azamo Bay, free Yamato, move the memorial stone for the armor and hold off the Mongols with the bow.',
    ] },
];
const TOYOTAMA: Puzzle[] = [
  { id: 'mythic-the-six-blades-of-kojiro', title: 'The Six Blades of Kojiro', map: pin('the-six-blades-of-kojiro'),
    answer: <>No riddle: <b>five duels appear on the map</b> in any order, then Kojiro waits behind the giant Buddha at <b>Omi Monastery</b>, through a rock gap to the right.</>,
    landmark: 'The ground floor of Lady Sanjo’s house at Umugi Cove.', needs: 'Act 2.',
    gets: 'Kensei Armor: more Resolve from fights, and Ghost weapons hit harder.',
    steps: ['Hear the warning in Umugi Cove: six straw-hat ronin are hunting you.', 'Win the five duels marked on the map.', 'Go back to Yamato, then to Omi Monastery.',
      ['Duel Kojiro', 'Fast and pushy. Parry his quick strings, never swing while he sheathes, dodge the draw-strike and counter.']] },
  { id: 'mythic-the-unbreakable-gosaku', title: 'The Unbreakable Gosaku', map: pin('the-unbreakable-gosaku'),
    answer: <>Free the six farmsteads marked with farm icons: <b>Aoi, Kuta, Ohama and Yagata</b> in Izuhara, <b>Koshimizu and Iijima</b> in Toyotama. Each gives a key. The keys open the stone gate on the marked hill in Akashima.</>,
    landmark: 'Akashima Village, on its southeast side.', needs: 'Act 2, from its first hours.',
    gets: 'Gosaku’s Armor: more stagger damage, and killing a staggered enemy heals you.',
    steps: ['Hear the story in Akashima Village.', 'Free the six farmsteads and take a key from each.', 'Beat the ambush on the hill, open the gate, climb to the top and open the chest.'] },
  { id: 'mythic-the-spirit-of-yarikawa-s-vengeance', title: 'The Spirit of Yarikawa’s Vengeance', map: pin('the-spirit-of-yarikawa-s-vengeance'),
    answer: <>Follow the <b>white smoke</b> around Old Yarikawa: each column has a scroll. The last scroll sends you to the <b>Garden of the Gods</b>, the field full of fireflies in the southeast.</>,
    landmark: 'A crowd around the musician in Yarikawa, west of the Rebels’ Last Stand.', needs: 'Act 2.',
    gets: <>Dance of Wrath: <Btn ps="L1+R1" pc="Shown_in_game" />, 3 Resolve. Three heavy strikes that can’t be blocked, each aimed with the stick.</>,
    steps: ['Find the white smoke by the bridge in the northwest and take the scroll.', 'Break open the cage at the burning camp to the southwest, then follow the next smoke.', 'Follow Heitaro to a grave, then the sound of fighting west to a house.', 'Read the last scroll at the north edge.',
      ['Duel the spirit in the Garden of the Gods', 'Parry early in her strings. At low health the game asks for Dance of Wrath to finish.']] },
];
const KAMIAGATA: Puzzle[] = [
  { id: 'mythic-the-undying-flame', title: 'The Undying Flame', map: pin('the-undying-flame'), video: VIDEO.flame,
    answer: <>No painting: <b>the campfires up Mount Jogaku are the path</b>. Warm up at each one before the cold gets you, and light the dark ones.</>,
    landmark: 'The foot of Mount Jogaku.', needs: 'Act 3, once the Jogaku Temple area opens.',
    gets: 'Way of the Flame: Jin coats his sword in incendiary oil and sets enemies alight. Plus a sword kit.',
    steps: ['Climb from fire to fire. Shoot the wolves before they reach you.', 'Grapple across the gaps and slip past the bear near the top.', ['Duel Bettomaru at the dojo', 'His burning sword can’t be blocked. Keep your distance and roll; parry once the flame goes out.']] },
];
const IKI: Puzzle[] = [
  { id: 'mythic-the-legend-of-black-hand-riku', title: 'The Legend of Black Hand Riku', map: pin('the-legend-of-black-hand-riku'), video: VIDEO.riku,
    answer: <>Wait at Minato’s fire until night: the moon lights the water. <b>Drop from the cliffs on the northeast coast into the glowing sea</b> and swim north to the cave.</>,
    landmark: 'Kashira at Fune’s Refuge, the raiders’ hideout. Iki has storytellers, not a musician.', needs: 'The Iki tale A Raider’s Return.',
    gets: 'Sarugami Armor: a wider perfect parry and dodge, and a strong counter after each one.',
    steps: ['Free Minato on Mount Takenotsuji: the shaman first, then the archers.', 'Light the cave’s braziers with fire arrows and pull the barricades down with the grapple.', ['Duel Riku in the dark', 'He chains attacks, so one dodge may not be enough. Attack only when a string ends.']] },
  { id: 'mythic-the-legacy-of-kazumasa-sakai', title: 'The Legacy of Kazumasa Sakai', map: pin('the-legacy-of-kazumasa-sakai'), video: VIDEO.kazumasa,
    answer: <>The armor is on the <b>easternmost wreck in Zasho Bay</b>, the one with the Sakai flag, sitting on the rocks.</>,
    landmark: 'Jiro at the Sheltered Campsite on the east shore by Zasho Bay. Take off the Sakai Clan Armor first, or the villagers run.', needs: 'Found in the open world on Iki.',
    gets: 'Sakai Horse Armor: a stronger charge, and you fall less when your horse is hit.',
    steps: ['Listen at the fire, get thrown out, then crawl under the wreck on the left to overhear the rest.', 'Climb across the wrecks: pull masts down and roll a hull with the grapple; jump just after a wave breaks.', 'Take the armor and charge through the Mongols on horseback.'] },
];

const SOURCES = sources(SRC.mythic);

const List = ({ list }: { list: Puzzle[] }) => <div className="got-puz">{list.map((p, i) => <PuzzleCard key={p.id} shot={p.id} {...p} n={i + 1} tick />)}</div>;

export function MythicTales() {
  return (
    <GotPage title="Legends solved" art={ART('lilies')} intro="Every Mythic Tale on Tsushima and Iki: what the clue really points to, where it starts, each step and what you earn." sources={SOURCES}>
      <Section id="how" title="How a Mythic Tale works" sub="Answer first on every card. Tick a tale when it is done; the tick stays on this device.">
        <Missable title="No Mythic Tale can be lost for good">Each one stays open after the story ends. Only Yamato’s life in Tadayori’s tale can fail, and that just means a reload.</Missable>
      </Section>
      <Section id="izuhara" title="Izuhara" sub="Act 1. Three tales, and the Longbow is one of them."><List list={TSUSHIMA} /></Section>
      <Section id="toyotama" title="Toyotama" sub="Act 2. Three tales."><List list={TOYOTAMA} /></Section>
      <Section id="kamiagata" title="Kamiagata" sub="Act 3. One tale, up a frozen mountain."><List list={KAMIAGATA} /></Section>
      <Section id="iki" title="Iki Island" sub="Two tales told by storytellers.">
        <List list={IKI} />
      </Section>
    </GotPage>
  );
}
