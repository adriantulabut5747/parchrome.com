import { At, BossGuide, L, P, Pts, TABLES } from './bits';
import { Missable } from '~/sections/aaa';

export const Maliketh = () => (
  <BossGuide slug="maliketh" boss="b13000800" level="Level 120 or more, weapon +24 or better" next={['malenia', 'missables', 'placidusax']}
    intro="Fast from the first second, and every cut keeps burning."
    lead={<p><b>In short:</b> stay close and a little behind. Get one or two hits after each long attack. In the second half his blade eats your health for a few seconds, so drink to full straight away.</p>}
    ready={<>
      <Missable title="Finish the capital first"><p>When he dies, Leyndell turns to ash for good. Whole streets, their items and some quests are gone. See <L at="guides/missables#maliketh">what to pick up before</L>.</p></Missable>
      <Pts>
        <P i={94}><b>The Blasphemous Claw</b> can turn his red blade waves back at him. <L at="tools/quests#bernahl">Bernahl</L> drops it when he invades you near the <At pin="g71310">Beside the Great Bridge</At> grace. Use it when the sword glows gold. It takes practice, so treat it as a bonus.</P>
        <P i="spirit"><b>Call your spirit first.</b> There is a short moment at the start. Do it as you walk in.</P>
        <P i={18530}><b>Wear holy protection.</b> The black blade does holy damage.</P>
      </Pts>
    </>}
    open={<p>First you fight the Beast Clergyman. Get off the small bridge at the start, because there is no room to roll there.</p>}
    first={[
      ['Quick cuts with a dagger, one after another', 'Roll through all of them. One hit fits in when he stops, sometimes two.'],
      ['The dagger drags along the ground', 'A cut from below follows. Roll to the side.'],
      ['A claw hits the ground and lines of rock come at you', 'Stand between two lines, or roll toward him.'],
      ['Rocks fly up', 'Dust marks on the ground show where they land. Step off them.'],
    ]}
    second={['At half health he pulls the black blade out of his hand. Every hit from it lowers your full health for a while and burns you for about five seconds.', [
      ['He stabs the sword into the ground', 'Roll away at once. A blast follows.'],
      ['He jumps and red blades fly', 'Dodge sideways as they leave the sword, once for each wave.'],
      ['He roars', 'Move away before you do anything else.'],
      ['He leaps off a pillar and lands far away', 'Run toward the place where he lands. This is the best time to hit him.'],
    ]]}
    hit={<p>After the long leap and after the stab. A few good openings decide this fight. Don’t block: the blade eats your health through the shield.</p>}
    stuck={<ul><li>Drink the moment you are hit, and drink twice. Waiting for the burn to end is how most tries end.</li><li>A Mimic Tear takes some of the attacks, and he turns his back to you.</li><li>The pillars give short cover for a drink. They break, so don’t stay.</li></ul>}
    prize={<><p>220,000 runes and a Remembrance for Maliketh’s Black Blade or the Black Blade spell.</p><p>You wake up in the ashes of the capital. Three fights are left on the main road.</p></>}
    sources={[['GamesRadar: Maliketh', 'https://gamesradar.com/elden-ring-maliketh-boss-fight-black-blade-how-to-beat-beast-clergyman'], ['Windows Central: Maliketh', 'https://www.windowscentral.com/elden-ring-how-beat-maliketh-black-blade'], ['Push Square: Maliketh', 'https://www.pushsquare.com/guides/elden-ring-how-to-beat-beast-clergyman-and-maliketh-the-black-blade'], ['GameLeap: levels', 'https://gameleap.com/articles/elden-ring-all-areas-listed-by-level'], ['Twinfinite: levels', 'https://twinfinite.net/guides/elden-ring-recommended-areas-by-level/'], TABLES]} />
);
