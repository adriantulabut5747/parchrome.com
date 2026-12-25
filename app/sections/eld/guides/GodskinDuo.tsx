import { At, BossGuide, L, P, Pts, TABLES } from './bits';

export const GodskinDuo = () => (
  <BossGuide slug="godskin-duo" boss="b13000850" level="Level 100 to 120, weapon +20" next={['maliketh', 'spirit-ashes', 'status-effects']}
    intro="It looks like two bosses. It is one health bar with two bodies."
    lead={<p><b>In short:</b> they share one health bar, so hit whichever is closer. Put them to sleep, keep a pillar between you and the other one, and bring a spirit that can take a beating.</p>}
    ready={<>
      <Pts>
        <P i={69}><b>Sleep is the big trick.</b> Sleep Pots, Soporific Grease on your weapon, or St. Trina’s Arrows. One falls asleep and you fight only the other.</P>
        <P i={117}><b>Call a strong spirit.</b> A Mimic Tear or any with a lot of health holds one of them while you work on the other.</P>
        <P i="ruins"><b>Learn the six pillars.</b> They stop fireballs completely. The spin attack and the rolling ball break them, and the stumps still block your way.</P>
      </Pts>
      <p>The thin one with the twin blade is the Apostle. The big one with the thin sword is the Noble.</p>
    </>}
    first={[
      ['The Noble pulls back the thin sword', 'A thrust with a second one behind it. Roll twice, to the side.'],
      ['The Noble puffs up and rolls', 'Get behind a pillar or run sideways. He comes back, so dodge at least twice.'],
      ['The Apostle spins the twin blade', 'Back away until it ends. It reaches further than it looks, because he can stretch.'],
      ['Either one throws black fire', 'Step behind a pillar, or keep moving sideways.'],
      ['Either one rises in a ring of black fire', 'Run or roll away at once, then come back in.'],
    ]}
    hit={<><p>When one of them has just finished a string and the other is asleep, busy or behind a pillar. If both look at you, don’t attack. Walk around a pillar until one gets there first.</p><p>When one dies, the other goes on, and the dead one soon comes back. That is normal. You will put one of them down four or five times before the shared bar is empty. Then both are gone for good.</p></>}
    stuck={<ul><li>Bleed and frost work on both, and they count toward the same bar.</li><li><L at="tools/quests#bernahl">Bernahl</L> can stand by the door as a helper if you followed his quest.</li><li>Fire hardly hurts them. Change your weapon’s skill or your spells if yours is a fire build.</li></ul>}
    prize={<p>170,000 runes, the skill Black Flame Tornado, and a bell bearing that lets the shop at Roundtable Hold sell the stones that take a normal weapon to +24. The road goes on to <L at="guides/maliketh">Maliketh</L>. A hidden dragon is close too: <L at="guides/placidusax">Placidusax</L>, from the <At pin="g71310">Beside the Great Bridge</At> grace.</p>}
    sources={[['GamesRadar: Godskin Duo', 'https://gamesradar.com/elden-ring-godskin-duo-apostle-noble-how-to-beat'], ['Windows Central: Godskin Duo', 'https://windowscentral.com/elden-ring-how-beat-godskin-duo'], TABLES]} />
);
