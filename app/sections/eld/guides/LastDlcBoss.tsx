import { BossGuide, Hush, L, P, Pts, TABLES } from './bits';

export const LastDlcBoss = () => (
  <BossGuide slug="last-dlc-boss" boss="b20010800" level="Scadutree Blessing 15 to 20" next={['blessings', 'missables', 'new-game-plus']}
    intro="At the top of Enir-Ilim. The names stay hidden here until you ask for them."
    lead={<p><b>In short:</b> collect fragments until your blessing is at 15 or more. Stay close, at his right side, and roll after the hits, not only through them, because in the second half light falls behind each one.</p>}
    ready={<Pts>
      <P i="fragment"><b>Blessing 15 at least, and 17 or more is better.</b> It is the best thing you can do for this fight. <L at="guides/blessings">All 50 fragments</L>.</P>
      <P i={18530}><b>Holy protection.</b> Most of the second half is holy damage.</P>
      <P i={12091}><b>A big shield and a thrusting sword or spear</b> is the calm way: block, poke, wait. Rot, bleed and frost all work on him.</P>
      <P i={3801}><b>One rune cures the grab.</b> The Scadutree Avatar drops {<Hush>Miquella’s Great Rune</Hush>}. Use it when he has grabbed you once, because a second grab ends the try.</P>
      <P i="spirit"><b>Helpers cost something.</b> Every person you call raises his health. Your own spirits don’t.</P>
    </Pts>}
    first={[
      ['He opens with a leap from far away', 'Roll left or right just before he lands, then hit him. Call your spirit after that, not before.'],
      ['Three swings in a row', 'Roll into him and end up behind him.'],
      ['Both swords go over his head', 'A slam. Get to the side. Hit him while he pulls the swords out of the ground.'],
      ['He crosses his arms and pulls you in', 'Roll away as the pull ends. A blast follows.'],
      ['Rocks rise around him', 'Run to the side until they have all flown.'],
      ['A burning red cut', 'Roll twice. A second blast follows the first.'],
    ]}
    second={['Around the middle of his health a scene plays, and he is not alone any more. The swings are the same, with light on top.', [
      ['Light falls where he has just hit', 'Roll one more time after each hit, forward or to the side. Never stand where a swing ended.'],
      ['A huge golden circle grows', 'Sprint out of it and keep moving.'],
      ['Copies of him rush at you', 'Watch only the real one. The copies come first.'],
      ['Two arms close around you', 'The grab. Once is a warning. The second time kills you.'],
      ['Near the end he flies up and out of sight', 'He falls like a meteor. Run as far as you can.'],
    ]]}
    hit={<p>After the big slam, and after the leap. One or two hits. If your timing is good, three parries open him up for a big hit.</p>}
    stuck={<ul><li>Stay on his right side or behind him, and never straight in front.</li><li>Use the first tries to watch the second half only. Don’t attack, just roll.</li><li>Change your build for one night. <L at="tools/what-for?q=Larval%20Tear">Larval Tears</L> let you do that at Rennala’s.</li></ul>}
    prize={<><p>500,000 runes, the Circlet of Light, and a <Hush>Remembrance of a God and a Lord</Hush> that trades for one of three things: two swords and a spell. Enia sells his armor.</p><p>Look around the arena when it is quiet. If friends came with you, some of them left something.</p></>}
    sources={[['GamesRadar: the last boss', 'https://gamesradar.com/games/action-rpg/shadow-of-the-erdtree-radahn-final-boss'], ['Windows Central: the last boss', 'https://windowscentral.com/gaming/elden-ring-dlc-how-to-beat-promised-consort-radahn-the-final-boss-in-shadow-of-the-erdtree'], ['Prima Games: levels in the Land of Shadow', 'https://primagames.com/gaming/all-elden-ring-shadow-of-the-erdtree-recommended-level-guide-bosses-and-locations'], TABLES]} />
);
