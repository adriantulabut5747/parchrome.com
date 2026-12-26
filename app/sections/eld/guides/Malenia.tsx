import { At, BossGuide, L, P, Pts, TABLES } from './bits';

export const Malenia = () => (
  <BossGuide slug="malenia" boss="b15000800" level="Level 120 to 150, weapon +24 or better" next={['hidden-places', 'status-effects', 'levels']}
    intro="Nobody has to fight her. More than a third of all Steam players did it anyway."
    lead={<p><b>In short:</b> she heals with every hit she lands, even on a shield. So don’t get hit, and don’t stand back either. She staggers easily. Learn one attack, the Waterfowl Dance, and the rest is a normal fight.</p>}
    extra={[{ id: 'way', icon: 'areas', title: 'The way to her', body: <p>She waits at the very bottom of the Haligtree, a hidden area. You need two halves of a medallion and a small puzzle in the snow. It is all in <L at="guides/hidden-places#haligtree">hidden places</L>.</p> }]}
    ready={<Pts>
      <P i={68}><b>Bleed and frost work.</b> Poison, scarlet rot and holy damage do little or nothing.</P>
      <P i={12000}><b>Leave the weak shield.</b> A hit on your shield still heals her. Only a very strong one makes it small.</P>
      <P i="pot"><b>Two Freezing Pots</b> stop her Dance in the air. More about that below.</P>
      <P i={47}><b>Preserving Boluses</b> for the rot in the second half.</P>
      <P i={117}><b>A Mimic Tear</b> copies your good weapon and keeps her busy. A weak spirit only feeds her.</P>
    </Pts>}
    first={[
      ['She jumps and hangs in the air for a moment: the Waterfowl Dance', 'Turn and run. That gets you out of the first two flurries. Roll toward her and under her in the third. Roll away from the last. Then she is open.'],
      ['The same jump, and you hold a Freezing Pot', 'Throw it at her in the air. It breaks the Dance. After it has worked about twice she needs two pots.'],
      ['Sparks on her sword arm', 'Two slow cuts, a thrust, or a leap. Wait for the first and roll into it.'],
      ['Her free hand reaches out', 'A grab that nearly kills. Roll to the side.'],
    ]}
    second={['When the bar is empty she comes back with about 80% of it. The second half always opens with the same attack.', [
      ['A red flower opens above and she dives', 'Run straight out of it. When it is over she needs a moment to get up. Hit her then.'],
      ['Pale copies of her fly at you', 'Roll sideways, one roll for each, and watch for the real one at the end.'],
      ['The scarlet rot bar fills up', 'Step away from her. If it gets full, eat a Preserving Bolus.'],
      ['The Dance again', 'The same answer as before.'],
    ]]}
    hit={<><p>Often. After the last hit of nearly every string, one strong attack fits in, and heavy hits make her stumble. Then you can go on. Players who wait too long give her time for the Dance.</p><p>Parrying works too. It takes three to open her up.</p></>}
    stuck={<ul><li>Use the first tries only to practice the Dance. Don’t attack at all.</li><li>Fire is what hurts her most in the game’s own numbers. Put it on your weapon if your build allows.</li><li>She can be left for later. Nothing in the story needs her.</li></ul>}
    prize={<p>480,000 runes, her Great Rune, and a Remembrance for the Hand of Malenia or the Scarlet Aeonia spell. The Hand of Malenia has her Waterfowl Dance as its skill. Rest at <At pin="g71500">the grace she leaves behind</At> before you go.</p>}
    sources={[['PC Gamer: Hand of Malenia', 'https://www.pcgamer.com/hand-of-malenia-elden-ring-location-miquella'], ['GamesRadar: Malenia', 'https://gamesradar.com/elden-ring-malenia-boss-fight-how-to-beat-blade-miquella-goddess-rot'], ['Windows Central: Malenia', 'https://www.windowscentral.com/elden-ring-how-beat-malenia-blade-miquella'], ['Steam: how many players beat each boss', 'https://steamcommunity.com/stats/1245620/achievements'], ['GameLeap: levels', 'https://gameleap.com/articles/elden-ring-all-areas-listed-by-level'], ['Twinfinite: levels', 'https://twinfinite.net/guides/elden-ring-recommended-areas-by-level/'], TABLES]} />
);
