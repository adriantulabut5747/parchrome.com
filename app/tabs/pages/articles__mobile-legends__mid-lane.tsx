// /articles/mobile-legends/mid-lane
import { JUNGLE, LaneArticle, LaneMap, MORE, Start, To } from './mlGuide';

export const Body = () => (
  <LaneArticle id="mid-lane" title="Mid Lane: Clear First, Then Help Your Team" mins={2}
    alt="Lose mid, lose your jungle: Eudora beside a map with the first mid turret circled and the jungle behind it in red"
    toc={[['rule', 'Clear Mid First'], ['turret', 'Why the First Mid Turret Matters'], ['secret', 'The Real Secret: Clear, Look, Help, Return'], ['who', 'Which Lane Should You Help?'], ['turtle', 'Turtle and Late Game'], ['faq', 'FAQ']]}
    summary={[
      'Always clear the mid wave first. Help after that.',
      'Your first mid turret guards the road to your jungle. Protect it.',
      'Help the lane that is losing, then return for the next wave.',
      'Never trade your mid turret for one kill.',
      'In the late game, stay with your team and take the Lord.',
    ]}
    end="Hold the middle, and your whole team is safer."
    more={[MORE.draft, MORE.counter, MORE.builds]}>
    <h2 id="rule">Clear Mid First</h2>
    <p>You see a fight in the gold lane and run to help. You arrive late, and nobody dies. When you look back, your mid turret is gone.</p>
    <p>Helping is good, but your own wave comes first. If you leave while minions are alive, they walk straight to your turret.</p>
    <Start steps={['Clear the mid wave.', 'Help the lane that is losing.', 'Return before the next wave.']} />

    <h2 id="turret">Why the First Mid Turret Matters</h2>
    <p>It is the most important turret early in the match, because it guards the road to your jungle and your buffs.</p>
    <p>If you lose it early, the enemy can walk in and steal your camps. Your jungler falls behind, and the other lanes lose their help.</p>
    <LaneMap label="Map of the mid lane: your first mid turret and the two jungle areas behind it" zones={[JUNGLE.left, JUNGLE.bottom]} spots={[
      [42, 58, 'Your first mid turret', 'It blocks the way in.'],
      [25, 58, 'Your jungle', 'Both red areas are open to the enemy once the turret is gone.'],
    ]} />
    {/* SHOT: the map after your first mid turret falls, with the open path into your jungle drawn on it. */}

    <h2 id="secret">The Real Secret: Clear, Look, Help, Return</h2>
    <p>Mid is the shortest lane, so you can reach the others before anyone else. A new wave comes every 30 seconds. Use the time in between.</p>
    <ol>
      <li><strong>Clear</strong> the whole wave.</li>
      <li><strong>Look</strong> at the map. Who is losing?</li>
      <li><strong>Help</strong> that lane. If nothing happens, don't wait.</li>
      <li><strong>Return</strong> before the next wave reaches your turret.</li>
    </ol>
    <p>Many roamers start in mid with you. Clear the first wave together, and you are both free sooner.</p>

    <h2 id="who">Which Lane Should You Help?</h2>
    <p>The one that is losing, gold or EXP. If you are not sure, ask your team.</p>
    <p>If both lanes are fine, stay near mid and guard your turret.</p>

    <h2 id="turtle">Turtle and Late Game</h2>
    <p>Clear your wave just before 2:00, then help at the Turtle. If your jungler gives it away, stay and guard mid. The <To href="/articles/mobile-legends/jungle">Jungle guide</To> explains when that is the right choice.</p>
    <p>In the late game, don't walk around alone. Stay with your team, win the fight and take the Lord.</p>
    {/* SHOT: mid wave cleared just before 2:00, your mage already walking to the Turtle. */}

    <h2 id="faq">FAQ</h2>
    <h3>What should a mid laner do in Mobile Legends?</h3>
    <p>Clear the mid wave, help the lane that is losing, then return for the next wave.</p>
    <h3>When should a mid laner rotate in Mobile Legends?</h3>
    <p>Right after your wave is dead. Rotating means moving to another lane to help.</p>
    <h3>Why is the mid turret important in Mobile Legends?</h3>
    <p>The first mid turret guards the road to your jungle. Without it, the enemy can easily steal your camps and buffs.</p>
  </LaneArticle>
);
