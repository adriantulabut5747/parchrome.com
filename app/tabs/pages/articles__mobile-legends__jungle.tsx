// /articles/mobile-legends/jungle
import { JUNGLE, LaneArticle, LaneMap, MORE, Start, Table, To } from './mlGuide';

export const Body = () => (
  <LaneArticle id="jungle" title="Jungle: When to Give Up the Turtle" mins={3}
    alt="Let them have it, steal: Lancelot holds a rose while a red path runs through five enemy camps"
    toc={[['rule', "Skip the Turtle You Can't Win"], ['start', 'Before the First Turtle'], ['choose', 'Fight for It or Give It Away?'], ['secret', 'The Real Secret: Steal Their Jungle'], ['won', 'After You Win a Fight'], ['late', 'Late Game: Play for the Lord'], ['faq', 'FAQ']]}
    summary={[
      'Clear all five camps first. That makes you level 4.',
      'Gank a lane, or save your skills for the Turtle.',
      "If your team can't win the Turtle fight, don't join it.",
      'Steal the jungle on the other side while they are busy.',
      'After a won fight, take a turret or the Lord. Never chase.',
    ]}
    end="Lose one Turtle, not the whole match."
    more={[MORE.tier, MORE.draft, MORE.builds]}>
    <h2 id="rule">Skip the Turtle You Can't Win</h2>
    <p>The Turtle spawns. Your roamer is far away and your EXP laner is low, but you go in anyway. Your whole team dies, and then the enemy takes your jungle too.</p>
    <p>This is how most new junglers fall behind. Losing one Turtle is fine. Losing the Turtle, your team and your jungle is not.</p>
    <Start steps={['Clear your five camps and reach level 4.', 'Look at your team before the Turtle.', 'Fight if they are ready. Steal if they are not.']} />

    <h2 id="start">Before the First Turtle</h2>
    <p>Clear all five camps. That makes you level 4 and gives you your ultimate. Always bring Retribution, the spell that finishes camps, the Turtle and the Lord.</p>
    <p>Then look for a gank, which means joining a lane to kill the enemy there. Pick a lane where the enemy is far from their turret, and don't follow them too deep.</p>
    <p>No good gank? Save your skills for the Turtle at 2:00.</p>

    <h2 id="choose">Fight for It or Give It Away?</h2>
    <p>Look at your roamer, mid and EXP laner before you decide.</p>
    <Table head={['', 'Fight for it', 'Give it away']} rows={[
      ['Your heroes', 'Strong early', 'Only strong late'],
      ['Your EXP laner', 'Keeps the enemy away', 'Is losing the fight there'],
      ['Your team', 'Alive and close', 'Dead, low or far away'],
    ]} />

    <h2 id="secret">The Real Secret: Steal Their Jungle</h2>
    <p>While the enemy is at the Turtle, nobody guards their jungle. Wait until you see them there, then go to the other side of the map.</p>
    <LaneMap label="Map of the steal: the enemy team at the Turtle, and you in their jungle on the other side" zones={[JUNGLE.enemyRight]} heroes={[[26.5, 32, 1], [32, 40, 1], [40, 33, 1], [50, 75, 0]]} route="M50 75Q64 75 72 57" spots={[
      [33, 30, 'Their team is here', 'They are busy with the Turtle.'],
      [73, 53, 'You go here', 'Take the buff first, then the camps.'],
    ]} />
    <p><strong>Leave before they finish the Turtle.</strong> You take extra damage in the enemy jungle until 5:00, so don't stay for one more camp.</p>
    {/* SHOT: your jungler on the enemy's buff while the map shows their team at the Turtle. */}

    <h2 id="won">After You Win a Fight</h2>
    <p>Take something before you go home. Dead enemies come back. Turrets don't.</p>
    <Table head={['Enemies dead', 'What to take']} rows={[
      ['Three or more', 'The Lord, if it is up. If a lane to their base is open, end the game.'],
      ['One or two', "The nearest turret, mid first. Can't reach one? Steal their jungle."],
    ]} />
    <p>Never chase the ones who run away.</p>

    <h2 id="late">Late Game: Play for the Lord</h2>
    <p>The first Lord comes at 8:00. In the late game it is the main goal, so stay with your team and take it together.</p>
    <p>The same rule still counts: only fight when your team can win. A dead jungler can't take the Lord. Your EXP laner should keep their jungler away while you do, as the <To href="/articles/mobile-legends/exp-lane">EXP Lane guide</To> shows.</p>

    <h2 id="faq">FAQ</h2>
    <h3>What should a jungler do first in Mobile Legends?</h3>
    <p>Clear all five camps to reach level 4, then gank a lane or get ready for the Turtle.</p>
    <h3>Is it okay to give up the Turtle in Mobile Legends?</h3>
    <p>Yes, when your team can't win the fight. Steal the enemy jungle on the other side instead.</p>
    <h3>When does the Lord spawn in Mobile Legends?</h3>
    <p>The first Lord comes at 8:00.</p>
  </LaneArticle>
);
