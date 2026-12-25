import { At, BossGuide, L, P, Pts, TABLES } from './bits';

export const Bayle = () => (
  <BossGuide slug="bayle" boss="b2054390800" level="Scadutree Blessing 14 or more" next={['messmer', 'blessings', 'last-dlc-boss']}
    intro="Bring the right sword and the loudest helper in the game."
    lead={<p><b>In short:</b> get the Dragon-Hunter’s Great Katana on the way up, call Igon, and hit the head. When fire and lightning grow on his back, stay close.</p>}
    extra={[{ id: 'way', icon: 'areas', title: 'The way up', body: <ol>
      <li>Find the Dragon’s Pit, a cave in the southeast of the Gravesite Plain, south of Castle Ensis.</li>
      <li>At its end, beat the Ancient Dragon-Man. He drops the Dragon-Hunter’s Great Katana, made for this fight.</li>
      <li>Go on through to the <At pin="g76850">Foot of the Jagged Peak</At> and climb. Drakes live on the way.</li>
      <li>Rest at the <At pin="g76852">Jagged Peak Summit</At>. He is just above.</li>
    </ol> }]}
    ready={<Pts>
      <P i={3802}><b>Call Igon.</b> Talk to <At pin="c2048420700">Igon</At> by the road, and again on the mountain after the dragons there are dead. His gold sign only appears once the fight has started, left of the way in.</P>
      <P i={18520}><b>Dress for lightning and fire.</b></P>
      <P i={10646}><b>Spears and thrusting swords</b> do well too. Most other damage does less, and he never sleeps.</P>
    </Pts>}
    first={[
      ['Three swipes, one after another', 'Roll toward him each time and stay near the leg that has no foot.'],
      ['Lightning gathers in his mouth', 'A grab. Roll to the side.'],
      ['He roars', 'Lightning falls around him. Sprint until it stops.'],
      ['He jumps up for a slam', 'Wait, and dodge just before he lands.'],
      ['He leaps past you', 'The tail comes round. Roll once more before you turn.'],
    ]}
    second={['Somewhere past the first third of his health he blows up in fire and lightning, and grows new wings. Run out of the blast.', [
      ['Pillars of fire and lightning around him', 'Either stand close under him or get far away. The middle is the bad place.'],
      ['One long beam', 'Run to the side and keep running.'],
    ]]}
    hit={<p>When the head comes down after a swipe or a slam. The head takes the most. Hits on the leg stump break his stance sooner, and then you can stab his eye for a big hit. Turn lock-on off when you are under him, or the camera spins.</p>}
    stuck={<ul><li>Come back with a higher blessing. This is one of the hardest fights in the expansion.</li><li>The katana needs to be upgraded to be worth it. It takes somber stones.</li><li>Stay close, so the dragon looks at you while Igon shoots.</li></ul>}
    prize={<><p>490,000 runes and the Heart of Bayle. The <At pin="g76840">Grand Altar of Dragon Communion</At> trades it for one of two spells: Bayle’s Flame Lightning or Bayle’s Tyranny.</p><p>Go back to where Igon sat. <L at="tools/quests#igon">His quest</L> ends there.</p></>}
    sources={[['PC Gamer: Bayle', 'https://pcgamer.com/games/rpg/elden-ring-shadow-of-the-erdtree-bayle-the-dread-boss'], ['Windows Central: Bayle', 'https://www.windowscentral.com/gaming/elden-ring-dlc-how-to-beat-bayle-the-dread-in-shadow-of-the-erdtree'], ['Gamepressure: Bayle', 'https://www.gamepressure.com/elden-ring/bayle-the-dread/zc114cc'], TABLES]} />
);
