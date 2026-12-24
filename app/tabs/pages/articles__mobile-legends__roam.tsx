// /articles/mobile-legends/roam
import { Heroes, JUNGLE, LaneArticle, LaneMap, MORE, Start, To } from './mlGuide';

export const Body = () => (
  <LaneArticle id="roam" title="Roam: Go Where Your Team Needs You" mins={2}
    alt="Go where you are needed: Tigreal with his shield, and four teammates, one of them almost dead"
    toc={[['rule', 'Help Whoever Needs It Most'], ['start', 'Where Should You Start?'], ['secret', 'The Real Secret: Find Who Is Struggling'], ['fight', 'Protect Your Damage Dealers'], ['franco', 'Extra: Playing Franco'], ['faq', 'FAQ']]}
    summary={[
      'Help whoever is struggling the most. Ask your team who it is.',
      'Your hero decides where you start: gold lane, jungle or mid.',
      'Check the bush before your team walks in.',
      'If someone has to die, make it you.',
      'In the late game, stay with your team and take the Lord.',
    ]}
    end="A good roamer makes everyone else's job easier."
    more={[MORE.draft, MORE.counter, MORE.builds]}>
    <h2 id="rule">Help Whoever Needs It Most</h2>
    <p>You follow your gold laner all game, and they are fine. Your mage has died five times, and nobody was there.</p>
    <p>Roaming is not about following one player. It is about going where you are needed, and that changes during the match.</p>
    <Start steps={['Start where your hero helps the most.', 'Check the bush before your team does.', 'Help whoever is struggling.']} />

    <h2 id="start">Where Should You Start?</h2>
    <p>It depends on your hero.</p>
    <LaneMap label="Map of the three places a roamer can start: gold lane, jungle and mid lane" zones={[JUNGLE.left]} safe spots={[
      [58, 91, 'Gold lane', <>Heroes who heal and protect.<Heroes names={['Diggie', 'Estes']} /></>],
      [25, 58, 'Jungle', <>Heroes who clear camps fast.<Heroes names={['Selena', 'Jawhead', 'Kalea', 'Helcurt', 'Saber']} /></>],
      [50, 50, 'Mid lane', 'Everyone else. Clear the first wave with your mage, then go to the gold or EXP lane.'],
    ]} />

    <h2 id="secret">The Real Secret: Find Who Is Struggling</h2>
    <p>It is not always the gold laner, and not always the jungler. Ask your team.</p>
    <p>For example, your Eudora can hit two enemies with one combo, but the enemy Gloo never leaves her alone. Keep Gloo away from her, and she can win the fight for you.</p>
    <Heroes names={['Eudora', 'Gloo']} />
    {/* SHOT: Gloo on your Eudora in a team fight, with your roamer stepping between them. */}

    <h2 id="fight">Protect Your Damage Dealers</h2>
    <p>Walk into the bush first, so your marksman and mage never have to.</p>
    <p>If someone has to die in a fight, make it you. Losing the gold laner or the jungler hurts your team much more.</p>
    <p>In the late game, stay with your team and help them take the Lord. If your team can't win a fight, tell them to give it away. The <To href="/articles/mobile-legends/jungle">Jungle guide</To> shows what to take instead.</p>

    <h2 id="franco">Extra: Playing Franco</h2>
    <p>Before the first wave, hide in a side lane bush and hook the enemy laner, then Flicker out. It works best on heroes with no escape at level 1, such as Miya or Melissa. If they have Flicker or Purify, don't try it.</p>

    <h2 id="faq">FAQ</h2>
    <h3>What does a roamer do in Mobile Legends?</h3>
    <p>Help the teammate who is struggling the most, check the bushes and protect the damage dealers.</p>
    <h3>Which lane should a roamer start in Mobile Legends?</h3>
    <p>It depends on the hero. Healers start in the gold lane, fast clearers in the jungle, and everyone else in mid.</p>
    <h3>Should a roamer always follow the marksman in Mobile Legends?</h3>
    <p>No. Go to whoever needs you the most. That changes during the match.</p>
  </LaneArticle>
);
