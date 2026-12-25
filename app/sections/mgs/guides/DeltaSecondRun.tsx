import { L, Pts, read } from './bits';
import { MgGuide } from './MgGuide';

const LEVELS = [
  ['Very Easy', 'You start with the EZ Gun. Double health, little damage, sleepy guards.', 'The story, or your first stealth game'],
  ['Easy', 'Half again as much health.', 'A relaxed first run'],
  ['Normal', 'As it was meant to be. Sensors that show living things still exist.', 'Most people'],
  ['Hard', 'More damage, sharper guards, only one sensor left.', 'A second run'],
  ['Extreme', 'A third less health and no sensors at all.', 'The FOXHOUND rank'],
  ['European Extreme', 'The same, and one alert ends the game. Opens after you finish Extreme.', 'Showing off'],
] as const;
const FIRST = [
  ['I’m playing for the first time', 'Mummy', 'No wound needs a bandage.'], ['I like MGS1', 'DPM and Auscam', 'Health comes back twice as fast, or a third less damage.'], ['I like MGS2', 'Desert Tiger, and a mask in the opening', 'Silencers never wear out.'],
  ['I like MGS3', 'Flecktarn', 'Batteries never run down.'], ['I like MGS4', 'Green and Brown face paint', 'Hang on longer, or breathe longer under water.'], ['I like Peace Walker', 'Banana', 'All food tastes great.'], ['I like MGSV', 'Flag face paints', 'Only for looks.'], ['I like all of them', 'Grenade', 'Grenades never run out.'],
] as const;
export const DeltaSecondRun = () => (
  <MgGuide title="Difficulty and New Game+" only="delta" art="d1" at="50% 30%" noButtons noSpoilers sources={read('dLevels', 'dLevels2', 'dPlus', 'dPlus2', 'dQuestion', 'dTrophies')}
    intro="Which of the six levels to pick, what your first answer gives you, and what comes along to your next run."
    lead={<p><b>In short:</b> start on Normal. Then do your second run on Extreme with the prizes of the first one, and most trophies fall on the way.</p>}
    parts={[
      { id: 'levels', title: 'The six levels', body: <>
        <table><thead><tr><th>Level</th><th>What changes</th><th>Good for</th></tr></thead><tbody>{LEVELS.map(([a, b, c]) => <tr key={a}><td><b>{a}</b></td><td>{b}</td><td>{c}</td></tr>)}</tbody></table>
        <p>You can’t change it during a run. Only one trophy needs a special level: FOXHOUND.</p>
      </> },
      { id: 'question', title: 'The first question', body: <>
        <p>Before the game starts it asks which Metal Gear you like best. Your answer gives you a present right away:</p>
        <table><thead><tr><th>Your answer</th><th>You get</th><th>What it does</th></tr></thead><tbody>{FIRST.map(([a, b, c]) => <tr key={a}><td>{a}</td><td><b>{b}</b></td><td>{c}</td></tr>)}</tbody></table>
        <p>Nothing is lost: finish the game once and all of these outfits are yours.</p>
      </> },
      { id: 'plus', title: 'New Game+', body: <>
        <p>Save when the credits are over. Load that save, and a new run starts with your things.</p>
        <Pts i="bag revolver again styles">
          <li><b>Comes along:</b> outfits, face paints, your count of frogs and ducks, food you have eaten, and the prizes for finishing.</li>
          <li><b>New after the first ending:</b> the Patriot, a machine gun that never runs dry, and the Single Action Army.</li>
          <li><b>Starts again:</b> the story from the first mission, and the map. There is no way to jump to a chapter.</li>
          <li><b>Free to pick:</b> any level that is open, harder or easier.</li>
        </Pts>
      </> },
      { id: 'plan', title: 'A good plan for two runs', body: <ol>
        <li><b>First run on Normal.</b> Take your time, put every boss to sleep, shoot each frog and duck you see.</li>
        <li><b>Between them,</b> look at <L at="tools/trophies">the trophy list</L> and tick what you have.</li>
        <li><b>Second run on Extreme.</b> Get what is missing, without a kill and without an alert. <L at="guides/delta-foxhound">The FOXHOUND rank</L></li>
      </ol> },
    ]} />
);
