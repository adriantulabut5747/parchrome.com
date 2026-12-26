import { At, BossGuide, L, P, Pts, TABLES } from './bits';

export const Messmer = () => (
  <BossGuide slug="messmer" boss="b21010800" level="Scadutree Blessing 8 to 10" next={['blessings', 'bayle', 'last-dlc-boss']}
    intro="He never lets you breathe, until you learn to walk toward him."
    lead={<p><b>In short:</b> roll into his spear, not away from it. Learn the leap he opens with, because it comes back all fight long and leaves him open. Bring holy damage and leave fire at home.</p>}
    ready={<Pts>
      <P i="fragment"><b>Blessing 8 to 10.</b> In the expansion this counts more than your level. <L at="guides/blessings">Where the next fragments are</L>.</P>
      <P i={18510}><b>Protect yourself from fire.</b> The Flamedrake Talisman and Fireproof Dried Liver both help a lot, because almost every hit burns.</P>
      <P i={5}><b>Hornsent can join you.</b> His sign lies inside the room. It shows if you stood with him in <L at="tools/quests#hornsent">his quest</L>, or if you left that fight alone.</P>
      <P i={605}><b>What works:</b> holy damage, frost and bleed. Heavy jump attacks knock him over.</P>
    </Pts>}
    first={[
      ['He opens with a leap and a ball of fire', 'Roll the landing, wait a moment, then roll the blast. Now hit him.'],
      ['A string of cuts with a burning spear', 'Roll toward him each time. You end up beside him when it stops.'],
      ['A sweep in the air, quick thrusts, then spears come out of the ground', 'Roll through him, not back. Then sprint away from the ground spears.'],
      ['He jumps and throws the spear from the air', 'Dodge it. He takes long to pick himself up, and that is your best time to hit.'],
      ['His hand burns and reaches for you', 'A grab that nearly kills. Roll to the side or run.'],
    ]}
    second={['At half health a scene plays, and the snake inside him comes out. His leap is still the same.', [
      ['A snake bites, up to three times', 'Roll each bite. Hit the snake or him when its head is down.'],
      ['He floats and snakes fly at you from far away', 'Sprint to get distance, then roll each bite as it arrives.'],
      ['Pillars of fire', 'Run in a circle around him until they are gone.'],
    ]]}
    hit={<p>After the leap, after the thrown spear, and after the last snake bite. Two quick hits or one heavy one. If you drink, do it straight after one of these too.</p>}
    stuck={<ul><li>Two more blessings change this fight more than ten levels.</li><li>In the second half he takes even more from holy damage, so save your strongest holy attack for it.</li><li>He can’t be put to sleep.</li></ul>}
    prize={<><p>400,000 runes, a Remembrance for the Spear of the Impaler or Messmer’s Orb, and Messmer’s Kindling.</p><p>The Kindling is the key to the end of the expansion. Using it at the <At pin="g76945">Church of the Bud</At> closes most quests, so read <L at="guides/missables#sealing-tree">what to finish first</L>.</p></>}
    sources={[['Elden Ring Wiki: Messmer the Impaler', 'https://eldenring.wiki.gg/wiki/Messmer_the_Impaler'], ['Windows Central: Messmer', 'https://www.windowscentral.com/gaming/elden-ring-dlc-how-to-beat-messmer-the-impaler-in-shadow-of-the-erdtree'], ['Push Square: Messmer', 'https://www.pushsquare.com/guides/elden-ring-how-to-beat-messmer-the-impaler'], ['Prima Games: levels in the Land of Shadow', 'https://primagames.com/gaming/all-elden-ring-shadow-of-the-erdtree-recommended-level-guide-bosses-and-locations'], TABLES]} />
);
