// Every duel: where it is, the stance that wins, what to watch for and how to win. Story duels stay behind the spoiler switch.
import type { ReactNode } from 'react';
import { Btn, Section, Spoiler, VideoAt } from '~/sections/aaa';
import { ART, Go, GotPage, sources } from '../core';
import SRC from '../data/sources.json';
import { VIDEO } from '../data/videos';
import { Rows, type Row } from '../Rows';

const d = (group: string, id: string, name: string, sub: string, stance: string, watch: string, what: ReactNode, gets?: string): Row =>
  ({ id: 'duel-' + id, group, name, sub, what, facts: [['Stance', stance], ['Watch for', watch], ...gets ? [['You get', gets] as const] : []] });

const R = 'Straw hat ronin', M = 'Mythic Tales', L = 'Mongol leaders', S = 'Side tales';
export const OPEN: readonly Row[] = [
  d(R, 'hirotsune', 'Hirotsune', 'Duel Among the Spider Lilies. The red flowers northeast of Umugi Cove', 'Stone', 'Fast slashes that follow each other', 'Parry the first hits, step aside for the red ones, then hit two or three times.'),
  d(R, 'kiyochika', 'Kiyochika', 'Duel Under Falling Water. In front of the waterfall southwest of Kishibe Village', 'Stone', 'Fast slashes that follow each other', 'Climb down the cliff or walk around the waterfall. Then dodge, hit back and step away.'),
  d(R, 'kanetomo', 'Kanetomo', 'Duel Under Autumn Leaves. By the sea, east of Yamabushi’s Peak', 'Stone', 'He puts his sword away, then cuts from far', 'Follow the path down to the red maples. Keep your distance, dodge, and hit two or three times.'),
  d(R, 'tomotsugu', 'Tomotsugu', 'Duel of Crashing Waves. The beach north of Urashima’s Village, by Cloud Ridge Shrine', 'Stone', 'Red hits, one after the other', 'Climb over the rocks with the grapple, then down to the beach. Heavenly Strike goes through his guard.'),
  d(R, 'yasumasa', 'Yasumasa', 'Duel in the Drowning Marsh. West of Iijima Farmstead', 'Stone', 'Red hits, one after the other', 'The easiest place to reach: you can ride there. He lets his hostage go when you come.'),
  d(M, 'yasuhira', 'Yasuhira Koga', 'The Heavenly Strike. Shigenori’s Rest, Izuhara', 'Stone', 'He puts his sword away, then cuts from far', 'One step aside, not a roll, and hit back at once. The game asks for the Heavenly Strike at the end.', 'Heavenly Strike'),
  d(M, 'tengu', 'Tengu Demon', 'The Curse of Uchitsune. The grotto above Yoichi’s Slope, Izuhara', 'Stone', 'A long rush from far, and kicks', 'Roll away from the rush, then answer with quick light hits.', 'The Longbow'),
  d(M, 'kaede', 'Kaede', 'The Legend of Tadayori. Tadayori’s Rest, Izuhara', 'Stone', 'A cut from above that you can’t block', 'Parry her first hits at the last moment. Step aside when the sword goes up.', 'The way to Tadayori’s Armor'),
  d(M, 'kojiro', 'Kojiro', 'The Six Blades of Kojiro. Omi Monastery, Toyotama', 'Stone', 'Very fast slashes, and cuts out of the sheath', 'He only waits for you after the five straw hats. Learn Perfect Dodge first. Let him start.', 'Kensei Armor'),
  d(M, 'spirit', 'Spirit of Yarikawa', 'The Spirit of Yarikawa’s Vengeance. Garden of the Gods, Toyotama', 'Stone', 'Red hits in the middle of normal ones', 'Parry early. The game asks for Dance of Wrath at the end.', 'Dance of Wrath'),
  d(M, 'bettomaru', 'Bettomaru', 'The Undying Flame. Mount Jogaku, Kamiagata', 'Stone', 'While his sword burns, every hit is red and sets you on fire', 'Roll away until the fire is out. Then parry and hit.', 'Way of the Flame'),
  d(L, 'harunori', 'Warlord Harunori', 'Azamo Bay, Izuhara. The tale Unfinished Business', 'Water', 'A red push with the shield, then a cut from above', 'Dodge the push, parry the cut and hit three times. Then wait for the next one.', 'Azamo Bay is free'),
  d(L, 'dogar', 'Warlord Dogar', 'Ogawa Dojo, Izuhara. Free the dojo and he comes', 'Water', 'The same shield push and cut', 'Heavy Water attacks break his guard fast.', '2 gold and a technique point'),
  d(L, 'altan', 'Altan', 'Yuna’s last tale, Message in Blood. Toyotama', 'Water', 'A red shield push, then a wide cut', 'Parry the wide cut to fill your Resolve, then use Heavenly Strike or Dance of Wrath.'),
  d(L, 'bartu', 'General Bartu', 'His camp in Jogaku, Kamiagata. Free the camp and he comes', 'Water', 'A cut from above, and a kick', 'The cut from above is slow, so parry it.', '2 gold, a technique point and a part of the Khan’s armor'),
  d(L, 'dogshin', 'General Dogshin', 'His camp west of Mount Jogaku, Kamiagata. Free the camp and he comes', 'Water', 'A cut from above, and a kick', 'The same fight as General Bartu.', 'A part of the Khan’s armor, for the tale Fit for the Khan'),
  d(S, 'jinroku', 'Jinroku', 'By the hot spring in Kashine, Izuhara. The tale The Other Side of Honor', 'Any', 'Nothing', 'Not a real fight: he gives up before the first hit. It still counts.'),
  d(S, 'sanetoki', 'Sanetoki', 'The gate of Numanaka Inn, Toyotama. The tale A Thief of Innocence', 'Stone', 'Two cuts in a row', 'Parry or dodge both cuts, then hit back.'),
  d(S, 'conspirator', 'The Conspirator', 'Old Toyotama Hills. Late in Lady Masako’s tales', 'Stone', 'Two cuts in a row', 'Parry the first attack. Then spend your Resolve on Heavenly Strike or Dance of Wrath.'),
];
export const STORY: readonly Row[] = [
  d('', 'ryuzo-1', 'Ryuzo', 'Castle Kaneda, Act 1', 'Stone', 'He stretches out his left arm, then stabs', 'Parry the stab and hit three times. If he puts his sword away, two red hits come: dodge, wait, dodge again.'),
  d('', 'temuge', 'General Temuge', 'Yarikawa Stronghold, Act 2', 'Water', 'Two or three slow red hits. He can set his sword on fire', 'Dodge all of them, then use heavy Water attacks. Roll twice if you burn.', 'Ghost Stance'),
  d('', 'ryuzo-2', 'Ryuzo, again', 'Castle Shimura, Act 2', 'Stone', 'A red hit, then a blue one. His sword reaches further now', 'Don’t roll backwards, step aside. Then be ready to parry at once.'),
  d('', 'khan', 'The Khan', 'Port Izumi and his ship, Act 3', 'Wind for the spear, Water for the shield', 'Three wide sweeps with the spear, then a fourth red one', 'Stay a little away and rush in after the last sweep. On the ship your bow and tools work: shoot the archers first.'),
  d('', 'shimura', 'Lord Shimura', 'The end of Act 3', 'Stone', 'He steps back, then stabs. If he puts his sword away, three red hits come', 'Parry the stab to fill your Resolve. Step aside for the red hits.'),
];
const IKI: readonly Row[] = [
  d('', 'riku', 'Black Hand Riku', 'A cave on the northeast coast', 'Stone', 'He links his hits and can push your sword away', 'Strike only when he stops. After he pushes your sword away, parry the next hit.', 'Sarugami Armor'),
  d('', 'khunbish', 'Khunbish', 'Fort Sakai, in Iki’s story', 'Water, Wind or Stone', 'A red flash each time he changes his weapon', 'Shield: Water. Spear: Wind. Two swords: Stone. You have time to change with him.'),
  d('', 'eagle', 'The Eagle', 'The end of Iki’s story', 'Stone for the sword, Wind for the spear', 'Three knives you can’t block, and a hit out of a roll', 'Step aside for the knives. When a vision eats your Resolve, only stay alive.'),
];

export function Duels() {
  return (
    <GotPage title="Duels" art={ART('duels')} checked="2026-12-30" intro="Every duel: where it is, the stance to use, what to watch for and how to win." sources={sources(SRC.duels)}>
      <Section id="rules" title="How to win any duel">
        <ul className="aa-tips got-rules">
          <li className="aa-box"><b>Red light: move away</b><p>You can’t block it. Step aside with <Btn ps="circle" pc="Shown_in_game" />, or roll if it reaches far.</p></li>
          <li className="aa-box"><b>Blue light: parry</b><p>It breaks a normal block. You can parry it once you have the skill Unyielding Sword Parry. Until then, dodge.</p></li>
          <li className="aa-box"><b>Sword away: wait</b><p>A red cut comes next. Step aside, then hit back.</p></li>
          <li className="aa-box"><b>Shield means Water</b><p>All six Mongol leaders fight with sword and shield. Everyone else has a sword: use Stone.</p></li>
          <li className="aa-box"><b>Fill your Resolve first</b><p>Bow and tools don’t work in a duel. Healing, Heavenly Strike and Dance of Wrath do, and they cost Resolve.</p></li>
          <li className="aa-box"><b>Wear the right armor</b><p>Samurai Clan or Sakai Clan Armor. <Go href="tools/armor">Compare all armor</Go></p></li>
        </ul>
        <p className="aa-note got-gap">You can’t lose a duel for good: all of them stay open after the story. The trophy There Can Be Only One needs every duel on Tsushima. Guides count 25: our 24, and the fight in the opening that you always lose.</p>
      </Section>
      <Section id="open" title="Every duel outside the story">
        <Rows list={OPEN} what="duels" tick="Won" lines={{ [R]: 'Act 2. All five are on your map once you start The Six Blades of Kojiro. Win them in any order.', [M]: <>The end of each legend. <Go href="tools/mythic-tales">Every step before the duel</Go></>, [L]: 'They come out when their camp falls.', [S]: 'At the end of three smaller tales.' }} />
      </Section>
      <Section id="story" title="Story duels" sub="They come by themselves."><Spoiler what="Who you face in the story"><Rows list={STORY} what="duels" tick="Won" /></Spoiler></Section>
      <Section id="iki" title="Iki Island" sub="You need the Iki Island expansion. These don’t count for the Tsushima trophy."><Spoiler what="Who you face on Iki"><Rows list={IKI} what="duels" tick="Won" /></Spoiler></Section>
      <Section id="hidden-cove" title="The Hidden Cove tournament" sub="Iki. Wooden swords at Fune’s Refuge, after the tale Jin from Yarikawa.">
        <div className="got-two"><div className="aa-box got-pad"><p><b>The first to land five hits wins.</b> Three fighters stand open from the start. Beat them and the last one comes.</p><p>Use the stance for their weapon. Block less and parry more: one clean answer is worth more than a long attack.</p><p>Only 23.8% of players on Steam have won it.</p></div><VideoAt {...VIDEO.cove} /></div>
      </Section>
      <Section id="video" title="Where every duel starts"><div className="got-vid"><VideoAt {...VIDEO.duels} wide /></div></Section>
    </GotPage>
  );
}
