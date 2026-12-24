// /articles/mobile-legends/gold-lane
import { LaneArticle, LaneMap, MORE, Start, To } from './mlGuide';

export const Body = () => (
  <LaneArticle id="gold-lane" title="Gold Lane: Stop Getting Solo Killed" mins={3}
    alt="Empty map means ambush: Helcurt looms out of the dark over his victim"
    toc={[['rule', 'Never Get Solo Killed'], ['map', 'No Enemies on the Map? Stay Back'], ['turtle', 'Should You Go to the First Turtle?'], ['secret', 'The Real Secret: Switch Lanes'], ['late', 'Late Game: Group Up'], ['faq', 'FAQ']]}
    summary={[
      'Never get solo killed. Farm close to your turret.',
      'No enemies on the map? Stay back. They may be in your bush.',
      'The first Turtle depends on the match, but most of the time you skip it.',
      'If you lose your turret early, switch lanes with your EXP laner.',
      'In the late game, leave your lane, stay with your team and take the Lord.',
    ]}
    end="Stay alive early, and your team will have the damage it needs late."
    more={[MORE.builds, MORE.counter, MORE.tier]}>
    <h2 id="rule">Never Get Solo Killed</h2>
    <p>You walk up for one more minion. The lane looks quiet. Then three enemies step out of the bush, and you are dead.</p>
    <p>The gold laner is weak early and strong late. Every time you die alone, the enemy gets gold and a free hit on your turret, and your strong moment comes later. So the main rule is simple: do not die alone.</p>
    <Start steps={['Farm close to your turret.', 'Look at the map before you walk up.', 'Late game, leave your lane and fight with your team.']} />

    <h2 id="map">No Enemies on the Map? Stay Back</h2>
    <p>Most gold laners die because they overextend. That means walking so far up the lane that you can't get back to your turret in time.</p>
    <p>If you can't see any enemies on the map, there is a high chance they are hiding in the bush in your lane. Go back to your turret and wait until you see them.</p>
    <LaneMap label="Map of the gold lane: your turret, the bush beside the lane and the first Turtle on the far side" spots={[
      [68, 91, 'Your turret', 'Farm here. It protects you.'],
      [82, 77, 'The bush', 'They hide here and wait for you to walk too far.'],
      [33, 31, 'The first Turtle', 'It is on the EXP lane side, far away from you.'],
    ]} />
    {/* SHOT: the minimap with no enemies on it, next to the gold lane bush (circle both). */}

    <h2 id="turtle">Should You Go to the First Turtle?</h2>
    <p><strong>It depends, but most of the time, no.</strong></p>
    <p>The walk is long. While you are gone, you lose minions and nobody protects your turret. Your lane also pays extra gold until 5:00, so stay and farm while your team takes care of the Turtle.</p>

    <h2 id="secret">The Real Secret: Turret Gone Early? Switch Lanes</h2>
    <p>This one is for the early game only. Sometimes the enemy gets ahead fast and destroys your first turret in the first minutes. Now you have no safe place to farm.</p>
    <p>Don't stay there and keep dying. Ask your EXP laner to switch lanes with you, as long as their turret is still up. You can farm safely again.</p>
    <p>Leaving before 5:00 can cost you some gold, so it is your call. If they keep hunting you, switch.</p>
    {/* SHOT: your gold lane turret destroyed early while the EXP lane turret still stands. */}

    <h2 id="late">Late Game: Group Up</h2>
    <p>Late in the match, losing a turret is no longer the problem. This is the time to fight as a team, and you are the main damage dealer.</p>
    <p>Leave your lane and stick with your team. Win the fight together, then take the Lord. <strong>That is the main goal of the late game.</strong></p>
    <p>In a fight, let your tank and fighter go in first, then shoot from behind them. Not sure what to buy? Look up your hero in <To href="/mobile-legends/heroes">Heroes</To>.</p>
    {/* SHOT: your whole team at the Lord, with the gold laner behind the tank. */}

    <h2 id="faq">FAQ</h2>
    <h3>How do you play the gold lane in Mobile Legends?</h3>
    <p>Farm close to your turret and never get solo killed. In the late game, leave your lane, stay with your team and deal the damage.</p>
    <h3>Should the gold laner go to the Turtle in Mobile Legends?</h3>
    <p>It depends, but most of the time, no. The first Turtle is on the EXP lane side, far from you.</p>
    <h3>What should a marksman do in the late game in Mobile Legends?</h3>
    <p>Stick with your team, fight from behind your tank and take the Lord together.</p>
  </LaneArticle>
);
