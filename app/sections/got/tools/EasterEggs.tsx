// Easter eggs: the three PlayStation shrines on Iki with their answers, the Sucker Punch nods, and the hidden altars.
import { Btn, mapLink, PuzzleCard, Section } from '~/sections/aaa';
import { ART, GOT, GotPage, sources } from '../core';
import SRC from '../data/sources.json';

const SHRINES = [
  { id: 'forgotten-shrine-iki-3', title: 'Blood-Stained Shrine', nod: 'Bloodborne', where: 'The west coast of Iki.',
    answer: <>Wear <b>Kensei Armor</b>, arrive hurt, then <b>heal</b> at the statue.</>,
    how: 'An easy way to arrive hurt is a short fall on the way down to the shrine.', gets: 'Yharnam Vestments, a new look for Kensei Armor, and the Yharnam Helm.' },
  { id: 'forgotten-shrine-iki-1', title: 'Shrine of Ash', nod: 'God of War', where: 'The east coast of Iki.',
    answer: <>Wear <b>Sakai Clan Armor</b>, switch to <b>Stone stance</b>, then draw your sword with the gesture, not an attack, at the statue.</>,
    how: 'On a PlayStation pad the sword is drawn with a swipe on the touchpad. The game shows the gesture when you stand close.', gets: 'The Ghost of Sparta look for Sakai Clan Armor, the Helm of War and the Spartan mask.' },
  { id: 'forgotten-shrine-iki-2', title: 'Shrine in Shadow', nod: 'Shadow of the Colossus', where: "Iki's south coast, by Buddha's Footprints.",
    answer: <>Wear <b>Ghost Armor</b> and throw a <b>smoke bomb</b> at the statue.</>,
    how: 'Any smoke bomb works; buy more from a merchant first if you are out.', gets: 'The Armor of the Colossus look for Ghost Armor and the Mask of the Colossus.' },
];

const NODS: [name: string, text: string][] = [
  ['A Sly Cooper painting', "A small cave in the Buddha's Footprints area of Iki has a wall painting of a raccoon, a hippo and a turtle: Sly, Murray and Bentley."],
  ['An inFAMOUS mural', 'On a side path off the trail up Mount Saruiwa on Iki, a mural shows Cole from inFAMOUS as a samurai, lightning and all.'],
  ['The Cooper Clan outfit', "Wear Gosaku's Armor with the Ocean's Guardian dye, the Crooked Kama Headband from the very top of Jogaku Temple, and the Sly Tanuki sword kit from a Pillar of Honor in south-east Kamiagata. Put them on together for the silver trophy Cooper Clan Cosplayer."],
];

const ALTARS = ['Kechi Fishing Village, at the river dock (Izuhara)', "Tadayori's Rest in Houren's Pasture (Izuhara)", 'Near the Golden Temple (Izuhara)', "The river dock by the Traveler's Rest Inn, south of Kechi (Izuhara)",
  "Yoichi's Crossroads, south-west of Hiyoshi Springs (Izuhara)", 'The coast west of Castle Kaneda (Izuhara)', 'The inn ringed by red flowers in Kashine (Izuhara)', 'Old Kanazawa Marsh, by the Pillar of Honor (Toyotama)',
  'Umugi Cove, where the boardwalk into town starts (Toyotama)', 'The docks just south of Omi Village: two altars, one by the red-leaf tree (Toyotama)'];

export function EasterEggs() {
  return (
    <GotPage title="Easter eggs" art={ART('temple')} intro="Three riddle shrines on Iki that unlock armor from other PlayStation games, nods to Sly Cooper and inFAMOUS, and the hidden altars." sources={sources(SRC.eastereggs)}>
      <Section id="shrines" title="PlayStation shrines on Iki" sub="Each riddle points to one armor and one thing to do at the statue. The rewards are new looks; the perks stay the same.">
        <div className="got-puz">{SHRINES.map(s => (
          <PuzzleCard key={s.id} id={s.id} title={s.title} answer={s.answer} landmark={`${s.where} A nod to ${s.nod}.`} gets={s.gets} steps={[s.how]} shot={s.id} map={mapLink(GOT, s.id)} tick />
        ))}</div>
      </Section>
      <Section id="nods" title="Nods to Sucker Punch's own games" sub="The studio behind Ghost of Tsushima also made Sly Cooper and inFAMOUS.">
        <ul className="got-armor">{NODS.map(([n, d]) => <li key={n} className="aa-box"><h3>{n}</h3><p>{d}</p></li>)}</ul>
      </Section>
      <Section id="altars" title="Hidden altars" sub="Small altars that are not on the map. Bow at 10 of them for the trophy Honor the Unseen.">
        <div className="aa-box got-pad"><p>Stand at the altar and bow: <Btn ps="touchpad" pc="Shown_in_game" />, swiping down on a PlayStation pad. Nature answers, with fish jumping, fireflies or an animal nearby. There is no item.</p></div>
        <ol className="aa-box got-altars">{ALTARS.map(a => <li key={a}>{a}</li>)}</ol>
        <p className="aa-note got-gap">These ten are named the same way by at least two guides. There are more altars than these; if one doesn't answer, bow again.</p>
      </Section>
    </GotPage>
  );
}
