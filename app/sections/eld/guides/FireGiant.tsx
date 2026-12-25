import { At, BossGuide, L, P, Pts, TABLES } from './bits';

export const FireGiant = () => (
  <BossGuide slug="fire-giant" boss="b1052520800" level="Level 100 to 120, weapon +20" next={['godskin-duo', 'maliketh', 'missables']}
    intro="Long, loud and slower than it looks. One ankle decides the first half."
    lead={<p><b>In short:</b> hit the left ankle, the one with the brace, until it breaks. In the second half ride behind him and hit the hands when they land near you.</p>}
    ready={<Pts>
      <P i={18871}><b>Alexander can help.</b> His sign is by the door if you followed <L at="tools/quests#alexander">his quest</L>. But calling any helper takes Torrent away for the whole fight. Pick one or the other.</P>
      <P i={115}><b>Take a spirit with a lot of health,</b> or Latenna. She stays where you call her and shoots from far away.</P>
      <P i={18510}><b>Dress for fire.</b> Almost everything he does is fire or a heavy hit.</P>
      <P i={65}><b>Don’t bring fire yourself.</b> He hardly feels it. Lightning and magic work.</P>
    </Pts>}
    first={[
      ['The plate comes down or sweeps the snow', 'Roll as it arrives. You are safest between his feet.'],
      ['A wave of snow rolls at you', 'Roll through it when it reaches you, not before.'],
      ['A quick ball of fire', 'Step to the side.'],
      ['A slow ball of fire that floats and follows', 'Let it come close, then run past it. If you run early, it finds you.'],
      ['He rolls over', 'Get out to the side at once and come back to the ankle.'],
    ]}
    second={['At half health he tears off the hurt leg and crawls. You can’t be hit in the scene, so get back on Torrent as it ends.', [
      ['One hand rises to slam', 'Ride under it, to his back, and hit the hand on the way.'],
      ['He looks up and fire rains from the sky', 'Stay close to him. The fire never falls right beside him.'],
      ['Both palms go flat on the ground', 'The burning spots around you are about to blow up. Ride off them.'],
      ['He rolls again', 'Ride away sideways and come back in a curve.'],
    ]]}
    hit={<><p>In the first half, stay at the ankle and hit it between the slams. It breaks after enough hits, and the second half begins.</p><p>In the second half the hands take the most damage, but they are also what kills you. Behind him it is calmer, and you can keep hitting.</p></>}
    stuck={<ul><li>Don’t chase him across the field. Ride in a curve and arrive from behind.</li><li>If the camera fights you, turn off lock-on and swing at what is in front of you.</li><li>Come back at level 110 or more, with a weapon at +20.</li></ul>}
    prize={<><p>180,000 runes and a Remembrance for the Giant’s Red Braid or the spell Burn, O Flame!</p><p>Rest at <At pin="b1052520800">the forge</At> after him and the story moves on for good. Look at <L at="guides/missables">what you can still miss</L> before you say yes there.</p></>}
    sources={[['GamesRadar: Fire Giant', 'https://gamesradar.com/elden-ring-fire-giant-boss-fight-how-to-beat'], ['Windows Central: Fire Giant', 'https://windowscentral.com/elden-ring-how-beat-fire-giant'], TABLES]} />
);
