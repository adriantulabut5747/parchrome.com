// Tools: the six endings, what each one takes, how to pick it at the end, and how to undo the Frenzied Flame.
import { Icon, Missable, Page, Spoiler, Steps, Tips, to, useSpoilers, Section } from '~/sections/aaa';
import { withBase } from '~/shell/paths';
import { at, Done, mapPin, Pic } from './bits';
import { CHECKED, ELD } from './data';
import { MUST_BASE } from './must';
import { mustIds, QUESTS } from './questList';

const SOURCES = [
  ['PC Gamer: the best endings', 'https://pcgamer.com/uk/best-elden-ring-ending-good-secret'], ['RPG Site: how to get every ending', 'https://rpgsite.net/feature/12474-elden-ring-endings-guide-how-to-get-every-ending'],
  ['The game’s own tables, read with an open tool', 'https://github.com/thefifthmatt/SoulsRandomizers'], ['Steam achievements and their numbers', 'https://steamvault.dev/guides/game/1245620'],
  ['Push Square: New Game Plus', 'https://pushsquare.com/guides/elden-ring-new-gameplus-what-carries-over-and-how-to-start-new-gameplus'],
] as const;

interface End { id: string; /** Its name while spoilers are hidden. */ veil: string; name: string; quest?: string; icon: number; item?: string; take: string; pick: string; what: string; cup: string; pct: number }
const ENDS: readonly End[] = [
  { id: 'fracture', veil: 'The normal ending', name: 'Age of Fracture', icon: 176, take: 'Nothing extra. Beat the eight bosses on the way to the end, and this one is always there.', pick: 'Touch the statue and mend the ring without a special rune.', what: 'You mend the Elden Ring as it is and take the throne as Elden Lord.', cup: 'Elden Lord', pct: 23.9 },
  { id: 'stars', veil: 'Ranni’s ending', name: 'Age of the Stars', quest: 'ranni', icon: 3050, item: 'Dark Moon Ring', take: 'Finish Ranni’s quest and give her the ring. You need no item at the end.', pick: 'Don’t touch the statue yet. Look for the blue sign on the ground in the same arena, and touch that.', what: 'Ranni comes, ends the rule of the Golden Order and takes it far away with her, and you go with her into the cold night.', cup: 'Age of the Stars', pct: 28.2 },
  { id: 'order', veil: 'Goldmask’s ending', name: 'Age of Order', quest: 'corhyn', icon: 3116, item: 'Mending Rune of Perfect Order', take: 'Finish the quest of Corhyn and Goldmask. The rune lies on Goldmask in the burned capital.', pick: 'Touch the statue and choose this rune.', what: 'You repair the ring with Goldmask’s answer: an order that even the gods can’t bend to their moods.', cup: 'Elden Lord', pct: 23.9 },
  { id: 'duskborn', veil: 'Fia’s ending', name: 'Age of the Duskborn', quest: 'fia', icon: 3117, item: 'Mending Rune of the Death-Prince', take: 'Finish Fia’s quest and beat the dragon in Deeproot Depths. You need the Cursemark of Death from Ranni’s quest.', pick: 'Touch the statue and choose this rune.', what: 'Death becomes a part of the order again, and those who live in death get their place in the world.', cup: 'Elden Lord', pct: 23.9 },
  { id: 'despair', veil: 'The Dung Eater’s ending', name: 'Blessing of Despair', quest: 'dungeater', icon: 3118, item: 'Mending Rune of the Fell Curse', take: 'Bring the Dung Eater five Seedbed Curses. There are six in the world, and the two in the capital are gone once it burns.', pick: 'Touch the statue and choose this rune.', what: 'You curse everyone, and everyone who will ever be born.', cup: 'Elden Lord', pct: 23.9 },
  { id: 'flame', veil: 'The flame ending', name: 'Lord of Frenzied Flame', quest: 'hyetta', icon: 11249, take: 'Take the hand of the Three Fingers, deep below the capital. Hyetta’s quest leads you there, but you can go alone.', pick: 'Touch the statue. This is the only choice you have left.', what: 'Your head becomes a ball of yellow fire, and the whole world burns. Melina lives, and swears to find you.', cup: 'Lord of Frenzied Flame', pct: 16.4 },
];

/** Ranni herself, and for the others the place where it is decided. */
const SEEN: Record<string, string> = { fracture: 'g/g71100', stars: 'who/ranni', order: 'g/g71123', duskborn: 'g/g71230', despair: 'g/g73501', flame: 'g/g73504' };

function EndBox({ e }: { e: End }) {
  const [open] = useSpoilers(), q = QUESTS.find(x => x.id === e.quest);
  return (
    <article className="aa-box eld-end" id={e.id}>
      <img className="eld-end-p" src={withBase(`/aaa/elden-ring/${SEEN[e.id]}.webp`)} alt="" loading="lazy" decoding="async" />
      <header><Pic i={e.icon} size={56} /><h3>{open ? e.name : e.veil}<small>Achievement: {e.cup}, {e.pct}%</small></h3></header>
      <dl>
        <div><dt>It takes</dt><dd>{e.take}</dd></div>
        <div><dt>At the end</dt><dd>{e.pick}</dd></div>
      </dl>
      <Spoiler what="How it ends"><p className="eld-end-s">{e.what}</p></Spoiler>
      <footer>
        {q ? <><Done ids={mustIds(q)} what="steps done" /><a className="aa-key is-small" {...to('/elden-ring/tools/quests#' + q.id)}>{e.id === 'flame' ? 'Hyetta’s quest' : 'Open the quest'}<Icon n="go" /></a></>
          : <><Done ids={MUST_BASE} what="must-beat bosses" /><a className="aa-key is-small" {...to('/elden-ring/tools/bosses?show=must')}>Who they are<Icon n="go" /></a></>}
      </footer>
    </article>
  );
}

export function Endings() {
  return (
    <Page game={ELD} className="eld-page" checked={CHECKED} title="All six endings" art="/aaa/elden-ring/photos/leap.webp" intro="What each ending takes, and how to pick it after the last boss. Names and stories stay hidden until you show them." sources={SOURCES} noButtons>
      <Section id="endings" title="The six endings" sub="Five of them need a quest or a visit. You can prepare all of them in one game and choose at the very end. The percent is how many players on Steam have the achievement."><div className="eld-ends">{ENDS.map(e => <EndBox key={e.id} e={e} />)}</div></Section>
      <Section id="last" title="After the last boss" sub="You get one choice for each playthrough, so do these first.">
        <Steps steps={[
          ['Stop before you touch the statue', 'Nothing happens until you do. You can still leave and finish quests.'],
          ['Back up your save on a PC', 'Copy the save folder now. Load it again after the credits, and you can see the next ending without a new game.'],
          ['Look for the blue sign', 'It lies on the ground if Ranni’s quest is done. Touch it only if you want that ending.'],
          ['Choose your rune', 'Touch the statue. Every mending rune you own is in the list.'],
          ['Stay or start again', 'After the credits the game asks if you want to begin the next journey. Say no to keep exploring. You can start it later at the big grace in Roundtable Hold, but you can’t choose another ending until then.'],
        ]} />
      </Section>
      <Section id="undo" title="The Frenzied Flame, and how to undo it" sub="The hand of the Three Fingers closes every other ending. One quest item opens them again.">
        <Missable title="Every other ending" before="you take the hand of the Three Fingers">Melina leaves you for good, and the burns on your body stay, even after you undo it.</Missable>
        <div className="eld-two">
          <div className="aa-box eld-pad"><h3>How to reach the Three Fingers</h3><Steps steps={[
            ['Go below the capital', 'Take the well in the lower part of Leyndell down into the Subterranean Shunning-Grounds.'],
            ['Beat Mohg, the Omen', 'He waits in the Cathedral of the Forsaken.'],
            ['Hit the altar', <>It stands behind the chest in his room, and it is fake. <a className="aa-link" {...to(mapPin('w35000820'))}>Show on the map</a></>],
            ['Drop down to the bottom', 'Jump from ledge to ledge. Rest at the Frenzied Flame Proscription grace.'],
            ['Take off all your clothes', 'The door only opens for a naked guest.'],
          ]} /></div>
          <div className="aa-box eld-pad"><h3>How to undo it</h3><Steps steps={[
            ['Finish Millicent’s quest', <>At the end, help her in the fight against her sisters. She gives the gold needle back to you. <a className="aa-link" {...to('/elden-ring/tools/quests#millicent')}>Open the quest</a></>],
            ['Beat Malenia', <>Then use the needle on the red flower in her arena. You get Miquella’s Needle. <a className="aa-link" {...to(mapPin('g71500'))}>Show on the map</a></>],
            ['Go to Dragonlord Placidusax', <>His arena hides in Crumbling Farum Azula: lie down in the broken ground near the grace Beside the Great Bridge. <a className="aa-link" {...to(mapPin('b13000830'))}>Show on the map</a></>],
            ['Use the needle there', 'Stand in the arena and use Miquella’s Needle from your items. The flame is gone, and it can’t come back in this playthrough.'],
          ]} /></div>
        </div>
      </Section>
      <Section id="tips" title="Good to know" sub="Before you pick the last one.">
        <Tips tips={[
          ['Three endings are enough', 'The four endings that mend the ring all give the same achievement. Ranni’s ending and the flame each have their own. So see three endings, and you have every one.', at('erdtree')],
          ['Do Ranni’s quest anyway', 'It gives you the Cursemark of Death that Fia needs, one of the best swords, and a whole area.', at(3050)],
          ['Leave the flame for last', 'It is the only one that takes something away from you. Back up your save before you go down.', at(11249)],
          ['The new story has no ending of its own', 'Beating the last boss of the Land of Shadow changes nothing about these six.', at('dlc-start')],
        ]} />
      </Section>
    </Page>
  );
}
