import { At, BossGuide, L, P, Pts, TABLES } from './bits';

export const Godrick = () => (
  <BossGuide slug="godrick" boss="b10000800" level="Level 30 to 40, weapon +3 or better" next={['great-runes', 'radahn', 'levels']}
    intro="Two fights in one: an axe in the first half, a dragon’s head in the second."
    lead={<p><b>In short:</b> stay close and a little behind him. Hit after the ground slams. When he cuts off his arm at half health, run in: the long scene is free damage.</p>}
    ready={<Pts>
      <P i={481}><b>Find Nepheli.</b> <At pin="c10000730">She stands in a small room</At> before the big courtyard. Talk to her until she repeats herself, and her gold sign appears by the fog door.</P>
      <P i={104}><b>Call a group.</b> Wolves or soldiers are best here, because he turns to each one and shows you his back.</P>
      <P i="grace"><b>Rest close by.</b> The grace just outside the door makes every new try short.</P>
    </Pts>}
    first={[
      ['The axe goes up over his head', 'He slams the ground two times and each slam sends out a ring. Step back out of it, then run in and hit.'],
      ['Wind turns around him', 'Get away. Two gusts follow, or one rolling slam.'],
      ['The axe drags along the ground', 'Wait for the swing up, and roll through that.'],
      ['He jumps', 'Roll toward him, under the jump. You come out behind him.'],
      ['A long string of swings', 'Stay at his left leg and dodge. Two or three hits fit in when it ends.'],
    ]}
    second={['At half health he cuts off his arm and puts it into a dragon’s head. He is open for the whole scene, so use your strongest attack.', [
      ['The dragon arm sweeps fire from one side to the other', 'Roll through it against its direction, or run in close under the arm.'],
      ['Fire straight ahead', 'Run back. It doesn’t reach far.'],
      ['Three slams instead of two', 'The same answer: out of the rings, then back in.'],
      ['Wind, now with fire in it', 'Get out as before. It hurts more.'],
    ]]}
    hit={<p>After every slam and after the fire stops. Charged strong attacks and jump attacks break his stance in a few hits, and then you get a big free hit from the front.</p>}
    stuck={<ul><li>Explore the castle first. It has two Golden Seeds and enough runes for a few levels.</li><li>Put on what lowers fire damage for the second half.</li><li>He is big and slow to turn. If you use magic, let Nepheli and a spirit hold him and stay far away.</li></ul>}
    prize={<><p>His Great Rune, 20,000 runes and a Remembrance. Enia in Roundtable Hold trades the Remembrance for the Axe of Godrick or the Grafted Dragon.</p><p>The Great Rune does nothing yet. Carry it to the top of the <At pin="g73412">Divine Tower of Limgrave</At>, over the bridge from the castle. <L at="guides/great-runes">How Great Runes work</L>.</p></>}
    sources={[['GamesRadar: Godrick', 'https://gamesradar.com/elden-ring-godrick-boss-fight-how-to-beat-the-grafted'], ['Windows Central: Godrick', 'https://windowscentral.com/elden-ring-how-defeat-godrick-grafted'], TABLES]} />
);
