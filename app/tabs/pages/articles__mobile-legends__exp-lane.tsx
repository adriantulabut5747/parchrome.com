// /articles/mobile-legends/exp-lane
import { LaneArticle, LaneMap, MORE, Start, To } from './mlGuide';

export const Body = () => (
  <LaneArticle id="exp-lane" title="EXP Lane: Hit Level 4 Before the Turtle" mins={2}
    alt="No Turtle before level 4: Yu Zhong with the level 4 badge over his head"
    toc={[['rule', 'Reach Level 4 First'], ['secret', 'The Real Secret: Cut the Lane'], ['zone', 'How to Zone the Turtle'], ['after', 'After the Turtle'], ['faq', 'FAQ']]}
    summary={[
      'Reach level 4 before the first Turtle at 2:00.',
      'Not level 4 yet? Keep clearing minions, then go.',
      'Cut the lane from wave 2, but only when their jungler and mid are far away.',
      'Zone their jungler away from the Turtle. You do not need the kill.',
      'Do the same at the Lord.',
    ]}
    end="Get to the Turtle ready, and your jungler can take it in peace."
    more={[MORE.tier, MORE.counter, MORE.builds]}>
    <h2 id="rule">Reach Level 4 First</h2>
    <p>The Turtle spawns and you walk in at level 3, with no ultimate. Their EXP laner is already level 4. You have lost that fight before it starts.</p>
    <p>The first Turtle comes at 2:00, right next to your lane. Your job is to keep the enemy away from it, and you need your ultimate for that. If you are not level 4 yet, keep clearing minions and go when you are.</p>
    <Start steps={['Clear every wave as fast as you can.', 'Reach level 4.', 'Keep their jungler away from the Turtle.']} />

    <h2 id="secret">The Real Secret: Cut the Lane</h2>
    <p>Cutting the lane means killing the enemy minions behind their first turret, before they reach your lane. You level up faster, and the enemy EXP laner falls behind.</p>
    <p>Clear wave 1 in your own lane. Then cut wave 2 and leave before anyone comes for you.</p>
    <p><strong>Only do it when you can see their jungler and mid on the map, far from you.</strong> If your roamer is near, clear or cut the wave together.</p>
    <LaneMap label="Map of the EXP lane: where to cut the wave, the bush to hide in and the first Turtle" spots={[
      [45, 9, 'Cut the wave here', 'Behind their first turret, from wave 2.'],
      [18, 27, 'Hide in the bush', 'Wait here before the Turtle fight starts.'],
      [33, 31, 'The first Turtle', 'It spawns at 2:00. Keep their jungler away from it.'],
    ]} />
    {/* SHOT: your hero behind the enemy's first EXP turret, clearing wave 2. */}

    <h2 id="zone">How to Zone the Turtle</h2>
    <p>Zoning means scaring the enemy away from a place. At the Turtle, your target is their jungler.</p>
    <ol>
      <li>Hide in the bush before they arrive.</li>
      <li>When you see their jungler, hit them with your skills.</li>
      <li>When their HP is low, they have to back off.</li>
    </ol>
    <p>You do not need the kill. If they leave, your jungler takes the Turtle and you have done your job.</p>
    {/* SHOT: your EXP laner waiting in the bush beside the Turtle, enemy jungler walking in. */}

    <h2 id="after">After the Turtle</h2>
    <p>Go back to your lane. Until 5:00, the big siege minions there give extra EXP.</p>
    <p>If your gold laner loses their turret early and asks to switch lanes, say yes. The <To href="/articles/mobile-legends/gold-lane">Gold Lane guide</To> explains why.</p>
    <p>The first Lord comes at 8:00. Zone their jungler away from it the same way.</p>

    <h2 id="faq">FAQ</h2>
    <h3>What does the EXP laner do in Mobile Legends?</h3>
    <p>Reach level 4 early, then keep the enemy jungler away from the Turtle and later the Lord.</p>
    <h3>How do you reach level 4 faster in the EXP lane in Mobile Legends?</h3>
    <p>Clear every wave fast. From wave 2, cut the lane when the enemy jungler and mid are far away.</p>
    <h3>When does the first Turtle spawn in Mobile Legends?</h3>
    <p>At 2:00. The first Lord comes at 8:00.</p>
  </LaneArticle>
);
