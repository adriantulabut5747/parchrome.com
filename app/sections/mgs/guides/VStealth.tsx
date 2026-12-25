import { Btn } from '~/sections/aaa';
import { L, Pts, read } from './bits';
import { MgGuide } from './MgGuide';

const LEARN = [
  ['Many headshots', 'Helmets', 'Come close and grab'], ['Many missions at night', 'Flashlights, then night vision', 'Go by day for a while'], ['Balloons they can see', 'They shoot the balloons down', 'Carry men out of sight before you send them home'],
  ['Taking whole bases unseen', 'Cameras, dummies, mines', 'Turn the power off first'], ['Loud fights', 'Vests, shields, more men', 'Be quiet for a few missions'], ['Shots from far away', 'Snipers of their own', 'Mark the towers and roofs first'], ['Smoke and sleep gas', 'Gas masks', 'Darts and grabs'],
];
export const VStealth = () => (
  <MgGuide title="Stealth in MGS V" only="v" art="v4" at="50% 30%" noSpoilers sources={read('gr20', 'gpStealth', 'sneak', 'kotaku', 'gosu', 'dynamic', 'adapt', 'revenge')}
    intro="Look first, go in quietly, and never do the same trick twice in a row. How bases work, and how the guards learn from you."
    lead={<p><b>In short:</b> mark everyone from a hill, go in at night, put a sleep dart in each head, and hide who you leave behind. When they start to wear helmets, change your ways.</p>}
    parts={[
      { id: 'look', title: '1. Look before you go', body: <Pts i="mountain binos dish door">
        <li>Stop on high ground about 150 m away. Leave the horse there.</li>
        <li>Hold <Btn ps="R1" pc="F" /> and look at every man. He is marked now, and you see him through walls and on the map.</li>
        <li>Look for the radio dish, the power box and the towers. Those three decide how hard the base is.</li>
        <li>Pick your way out before your way in.</li>
      </Pts> },
      { id: 'time', title: '2. Pick your moment', body: <>
        <Pts i="night rain sun">
          <li><b>Night:</b> they see much less.</li>
          <li><b>Rain:</b> nobody hears your steps.</li>
          <li><b>Sandstorm:</b> you can walk right past them. Balloons don’t work in it.</li>
        </Pts>
        <p>A Phantom Cigar lets the hours run. Smoke it somewhere hidden, not in the grass beside a base.</p>
      </> },
      { id: 'in', title: '3. Go in', body: <Pts i="steps mk22 hand revolver rifle box">
        <li><b>Crouch or crawl.</b> Walk slowly when you are close.</li>
        <li><b>Sleep darts to the head</b> work at once. They don’t go through a helmet.</li>
        <li><b>Grab from behind,</b> hold <Btn ps="L1" pc="Q" /> and ask. He tells you where the others are, and what is worth taking.</li>
        <li><b>Aim at his back from close by</b> and he puts his hands up. Tell him to lie down and he stays there.</li>
        <li><b>Throw an empty magazine</b> to send a man where you want him. Knocking on your arm does the same.</li>
        <li><b>Hide them:</b> trash bins and toilets hold a man each. Or send him home.</li>
      </Pts> },
      { id: 'cut', title: 'Cut them off', body: <>
        <table><thead><tr><th>Break this</th><th>And this happens</th></tr></thead><tbody>
          <tr><td><b>Radio station</b></td><td>They can’t call other bases for help.</td></tr>
          <tr><td><b>Power box</b></td><td>Lights and cameras go out.</td></tr>
          <tr><td><b>Anti-air radar</b></td><td>Your helicopter can land there from now on, forever.</td></tr>
        </tbody></table>
      </> },
      { id: 'seen', title: 'When someone sees you', body: <ol>
        <li><b>Reflex Mode:</b> time slows down for a moment. Shoot that man in the head, and nobody else learns of it.</li>
        <li><b>Too late?</b> Break the line, run, and lie down somewhere they don’t expect. They search, and then they go back.</li>
        <li><b>Failed three times?</b> The game offers you the Chicken Hat. Guards laugh and let you off a few times. Your rank can’t go over A with it.</li>
      </ol> },
      { id: 'learn', title: 'How the guards learn', body: <>
        <p>They remember how you play, in both lands. Small pictures on the right side of the iDroid map show it, and red ones are at the top.</p>
        <table><thead><tr><th>You do this a lot</th><th>They bring</th><th>What helps</th></tr></thead><tbody>{LEARN.map(([a, b, c]) => <tr key={a}><td><b>{a}</b></td><td>{b}</td><td>{c}</td></tr>)}</tbody></table>
        <p>The quickest cure: send your Combat Unit on the missions that hit their supply of helmets, shields or night vision. Then a while without them.</p>
        <p>Go on with <L at="tools/no-alert">what each mission pays for staying unseen</L>, and <L at="tools/gear">which buddy helps with what</L>.</p>
      </> },
    ]} />
);
