// Every duel: where it is, the stance to use, what to watch for and one simple tip. Story duels stay behind the spoiler switch.
import type { ReactNode } from 'react';
import { Icon, Missable, Section, Spoiler, useTicks, VideoAt } from '~/sections/aaa';
import { ART, GotPage, sources } from '../core';
import SRC from '../data/sources.json';
import { VIDEO } from '../data/videos';

interface Duel { id: string; who: string; where: string; stance: string; watch: string; tip: ReactNode }
const d = (id: string, who: string, where: string, stance: string, watch: string, tip: ReactNode): Duel => ({ id, who, where, stance, watch, tip });

const STORY: Duel[] = [
  d('duel-ryuzo-1', 'Ryuzo', 'Castle Kaneda’s courtyard, Act 1', 'Stone', 'After he sheathes for a moment, two red hits come one after the other.', 'Dodge, pause, dodge again. Don’t double-tap into a roll. Then hit two or three times and back off.'),
  d('duel-temuge', 'General Temuge', 'Yarikawa Stronghold, Act 2', 'Water', 'Slow strings of two or three red swings. He can set his weapon on fire.', 'Dodge the whole string, then answer with heavy Water attacks. Roll twice to put out flames.'),
  d('duel-ryuzo-2', 'Ryuzo, again', 'Castle Shimura, Act 2', 'Stone', 'A red, then a blue; or a red, a kick and one or two blues.', 'After each red dodge, be ready to parry at once.'),
  d('duel-khan', 'The Khan', 'Port Izumi and his ship, Act 3', 'Wind for his spear, Water for sword and shield', 'Three wide spear sweeps then a fourth red. On the ship, archers and a burning sword.', 'Here your bow and tools work: clear the archers first. Roll if you catch fire.'),
  d('duel-shimura', 'Lord Shimura', 'The end of Act 3', 'Stone', 'When he sheathes, three reds follow. Another string goes red, red, blue.', 'Dodge the reds, parry the blue, and strike in the slow moment after a perfect dodge.'),
];
const MYTHIC: Duel[] = [
  d('duel-yasuhira', 'Yasuhira Koga', 'Shigenori’s Rest, Izuhara', 'Stone', 'A draw-slash from the sheath that can’t be blocked.', 'One sidestep, not a roll, then hit before he recovers. Finish with the Heavenly Strike.'),
  d('duel-tengu', 'The Tengu Demon', 'Uchitsune’s grotto, Izuhara', 'Stone', 'A long rush of slashes from range, and kicks.', 'Roll away from the rush, then use quick light combos.'),
  d('duel-kaede', 'Kaede', 'Tadayori’s Rest, Izuhara', 'Stone', 'An overhead from mid-range that can’t be blocked.', 'Perfect-parry the first hits of her strings.'),
  d('duel-kojiro', 'Kojiro', 'Omi Monastery, Toyotama', 'Stone', 'Very fast flurries and draw-strikes.', 'Learn Perfect Dodge before this one and stay patient.'),
  d('duel-spirit', 'The Spirit of Yarikawa', 'Garden of the Gods, Toyotama', 'Stone', 'Ronin strings with red hits mixed in.', 'Parry early in her strings; finish with Dance of Wrath when asked.'),
  d('duel-bettomaru', 'Bettomaru', 'Mount Jogaku, Kamiagata', 'Stone', 'While his blade burns, every swing is red and sets you alight.', 'Roll and wait. Parry once the flame dies.'),
];
const RONIN: Duel[] = [
  d('duel-kanetomo', 'Kanetomo', 'Duel Under Autumn Leaves, Toyotama', 'Stone', 'Draw-strikes and red strings.', 'Keep your distance, dodge, hit two or three times, back off.'),
  d('duel-tomotsugu', 'Tomotsugu', 'Duel of Crashing Waves, Toyotama’s east coast', 'Stone', 'Strings you can’t block.', 'Heavenly Strike and Dance of Wrath break a straw hat’s guard.'),
  d('duel-yasumasa', 'Yasumasa', 'Duel in the Drowning Marsh, Toyotama', 'Stone', 'Red combos.', 'He lets his hostage go as you arrive. Then it is a plain duel.'),
  d('duel-hirotsune', 'Hirotsune', 'Duel Among Spider Lilies, Toyotama', 'Stone', 'Fast strings.', 'Parry the first hits, dodge the reds.'),
  d('duel-kiyochika', 'Kiyochika', 'Duel Under Falling Water, Toyotama', 'Stone', 'Fast strings.', 'Dodge, counter, step back. Same as the others.'),
];
const SIDE: Duel[] = [
  d('duel-harunori', 'Warlord Harunori', 'Azamo Bay, Izuhara, in the tale Unfinished Business', 'Stone', 'The usual red and blue glints.', 'Winning frees Azamo Bay, and with it most bamboo strikes.'),
  d('duel-jinroku', 'Jinroku', 'North of Shigenori’s Peak, Izuhara', 'Stone', 'The usual red and blue glints.', 'Dodge the reds, parry the rest.'),
  d('duel-dogar', 'Warlord Dogar', 'Ogawa Dojo, Izuhara', 'Match his weapon', 'The usual red and blue glints.', 'Freeing the dojo starts the duel.'),
  d('duel-conspirator', 'The Conspirator', 'Old Toyotama Hills, in Lady Masako’s tales', 'Stone', 'The usual red and blue glints.', 'Opens late in Masako’s chain of tales.'),
  d('duel-altan', 'Altan', 'Near Mamushi Farmstead, the last of Yuna’s tales', 'Match his weapon', 'The usual red and blue glints.', 'Finish Yuna’s other tales first.'),
  d('duel-sanetoki', 'Sanetoki', 'Near Lady Sanjo’s Bridge, Toyotama', 'Stone', 'The usual red and blue glints.', 'The end of the side tale A Thief of Innocence.'),
  d('duel-bartu', 'General Bartu', 'His camp in Jogaku, Kamiagata', 'Match his weapon', 'The usual red and blue glints.', 'Clearing the camp starts the duel.'),
  d('duel-dogshin', 'General Dogshin', 'His camp west of Mount Jogaku', 'Match his weapon', 'The usual red and blue glints.', 'Clearing the camp starts the duel.'),
];
const IKI: Duel[] = [
  d('duel-riku', 'Black Hand Riku', 'A cave on Iki’s northeast coast', 'Stone', 'Chained strings; he can knock your sword aside.', 'Strike only when a string ends. After he knocks you aside, parry the next swing.'),
  d('duel-khunbish', 'Khunbish', 'Iki’s story', 'Water for his shield, Wind for his spear, Stone for his two swords', 'A red flash each time he changes weapon.', 'He shows each switch in time for you to change stance.'),
  d('duel-eagle', 'The Eagle', 'The end of Iki’s story', 'Stone for her sword, Wind for her glaive', 'Thrown knives that can’t be blocked, and a rolling strike.', 'Sidestep the knives. When the vision starts draining Resolve, just stay alive.'),
];

const SOURCES = sources(SRC.duels);

function Card({ x }: { x: Duel }) {
  const t = useTicks(), done = t.has(x.id);
  return (
    <li className={'aa-box got-duel' + (done ? ' is-done' : '')}>
      <header><h3>{x.who}</h3><button type="button" className="aa-tick" aria-pressed={done} aria-label={'Won: ' + x.who} onClick={() => t.toggle(x.id)}><Icon n="check" /></button></header>
      <p className="got-duel-w">{x.where}</p>
      <dl><div><dt>Stance</dt><dd>{x.stance}</dd></div><div><dt>Watch for</dt><dd>{x.watch}</dd></div><div><dt>Tip</dt><dd>{x.tip}</dd></div></dl>
    </li>
  );
}
const Cards = ({ list }: { list: Duel[] }) => <ul className="got-duels">{list.map(x => <Card key={x.id} x={x} />)}</ul>;

export function Duels() {
  return (
    <GotPage title="Duels" art={ART('duel')} intro="Every duel with the stance to use, what to watch for and one simple tip." sources={SOURCES}>
      <Section id="rules" title="Read the glint" sub="Every duelist warns you before a big hit.">
        <ul className="aa-tips got-rules">
          <li className="aa-box"><b>Red: get out of the way</b><p>It can’t be blocked or parried. Sidestep, or roll if it reaches far.</p></li>
          <li className="aa-box"><b>Blue: parry it</b><p>It breaks a normal block. Parry it once you have Unyielding Sword Parry; before that, dodge it like a red.</p></li>
          <li className="aa-box"><b>A sheathed sword: wait</b><p>A draw-strike is coming. Don’t swing first. Sidestep, then punish.</p></li>
        </ul>
        <Missable title="No duel is lost for good">All 25 for There Can Be Only One stay open after the story. Your bow and tools are locked in most duels; the last fight against the Khan is the exception.</Missable>
      </Section>
      <Section id="mythic" title="Mythic Tale duels" sub="Six legends end in a duel."><Cards list={MYTHIC} /></Section>
      <Section id="ronin" title="The straw hat ronin" sub="Five duels from The Six Blades of Kojiro, marked on the map in any order."><Cards list={RONIN} /></Section>
      <Section id="side" title="Side tales and camps" sub="Optional duels at the end of tales and when you free a leader’s camp."><Cards list={SIDE} /></Section>
      <Section id="story" title="Story duels" sub="These come on their own as the story goes on."><Spoiler what="Who you face in the story"><Cards list={STORY} /></Spoiler></Section>
      <Section id="iki" title="Iki Island" sub="Iki’s duels count for their own trophies, not the 25."><Spoiler what="Who you face on Iki"><Cards list={IKI} /></Spoiler></Section>
      <Section id="hidden-cove" title="The Hidden Cove tournament" sub="Iki’s wooden-sword bouts at Fune’s Refuge, after the tale Jin from Yarikawa.">
        <div className="got-two"><div className="aa-box got-pad"><p>The first to land five hits wins each bout. The last opponent opens after you beat the first three. It is one of the rarest wins on Steam: only 23.8% of players have it.</p><p>Pick the stance that beats each opponent’s weapon, block less than usual and parry more: one clean counter is worth more than a long combo.</p></div><VideoAt {...VIDEO.cove} /></div>
      </Section>
      <Section id="video" title="Watch them all" sub="Where every duel starts."><div className="got-vid"><VideoAt {...VIDEO.duels} wide /></div></Section>
    </GotPage>
  );
}
