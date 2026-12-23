// /articles/valorant/economy. The numbers are the calculator's own (sections/valorant/economyRules.ts).
import { Guide, Tool } from './valorantGuide';

export const Body = () => (
  <Guide title="Valorant Economy: When to Buy, Save or Force" pic="/images/valorant/maps/split.webp" alt="Split, a ranked Valorant map" mins={4}
    toc={[['income', 'What each round pays'], ['full-buy', 'What a full buy costs'], ['loss', 'The number that decides it'], ['pistol', 'After the pistol round'], ['stay-alive', 'Staying alive can cost you'], ['faq', 'FAQ']]}
    summary={[
      'A win pays 3,000. Losses pay 1,900, then 2,400, then 2,900 for every loss after that.',
      'A full buy is about 3,900: a Vandal or Phantom and heavy shields. Abilities are extra.',
      'Before you spend, check that a loss still leaves you 3,900 next round.',
      'Buy and save together. One rifle on a saving team is usually a gift to the enemy.',
    ]}
    more={[
      { href: '/valorant/economy', icon: 'economy', name: 'Economy Calculator', text: 'Test your buy before the round.' },
      { href: '/valorant/weapons', icon: 'weapons', name: 'Weapons', text: 'Prices, damage and shots to kill.' },
      { href: '/articles/valorant/ranked', icon: 'ranks', name: 'How Ranked Works', text: 'RR, shields and parties.' },
    ]}>
    <h2 id="income">What each round pays</h2>
    <p>You lose a close round, buy a rifle with everything you have, lose again, and now you can't afford shields. Most bad economies start like that. The fix is knowing what the next round will pay before you spend.</p>
    <div className="ap-table"><table>
      <thead><tr><th>What happens</th><th>Credits</th></tr></thead>
      <tbody>
        <tr><td>Your team wins</td><td>3,000</td></tr>
        <tr><td>First loss</td><td>1,900</td></tr>
        <tr><td>Second loss in a row</td><td>2,400</td></tr>
        <tr><td>Third loss in a row and every one after</td><td>2,900</td></tr>
        <tr><td>Each kill</td><td>200</td></tr>
        <tr><td>Spike planted (each attacker)</td><td>300</td></tr>
      </tbody>
    </table></div>
    <p>A win sets your loss streak back to zero, so the next loss pays 1,900 again. You can never hold more than 9,000 credits.</p>
    <h2 id="full-buy">What a full buy costs</h2>
    <p>A Vandal or a Phantom costs 2,900 and heavy shields cost 1,000. That's 3,900 before abilities, and most agents want a few hundred more for those. Light shields cost 400 and soak up 25 damage instead of 50.</p>
    <p>If you can pay for all of it, buy. There's no prize for finishing a match with credits in the bank.</p>
    <h2 id="loss">The number that decides it</h2>
    <p>When you can't full buy, ask one question: if we lose this round too, can I full buy the next one? The loss bonus tells you how much you need to keep.</p>
    <div className="ap-table"><table>
      <thead><tr><th>Losses in a row so far</th><th>This loss would pay</th><th>Keep at least</th></tr></thead>
      <tbody>
        <tr><td>None</td><td>1,900</td><td>2,000</td></tr>
        <tr><td>One</td><td>2,400</td><td>1,500</td></tr>
        <tr><td>Two or more</td><td>2,900</td><td>1,000</td></tr>
      </tbody>
    </table></div>
    <p>Anything above that line is safe to spend. With 2,300 credits and no losses yet, you have 300 for a Shorty or some abilities, and you still full buy next round whatever happens.</p>
    <p>Below the line, saving alone won't get you there. That's when a force buy makes sense, as long as the whole team does it. The <Tool href="/valorant/economy" icon="economy">Economy Calculator</Tool> does this sum for you.</p>
    <h2 id="pistol">After the pistol round</h2>
    <p>Both halves start with 800 credits. Say you spend it all, get no kills and lose:</p>
    <ul>
      <li><strong>You save round two.</strong> You have 1,900, keep it, lose again and get 2,400. Round three starts with 4,300: a full buy.</li>
      <li><strong>You force round two.</strong> You spend the 1,900 and lose. Round three starts with 2,400: no rifle with shields until round four.</li>
    </ul>
    <p>The force can still win you the round. If it fails, you play two weak rounds instead of one. Planting helps either way, because every attacker gets 300 even when the round is lost.</p>
    <h2 id="stay-alive">Staying alive can cost you</h2>
    <p>If your team loses but you live, you can get 1,000 instead of the loss bonus. It happens to attackers who never planted, and to defenders who are still alive after the spike goes off.</p>
    <p>Keeping an Operator is worth it. Keeping a Sheriff isn't: you'd give up at least 900 credits to save an 800 credit gun.</p>
    <h2 id="faq">FAQ</h2>
    <h3>Should I buy when my team is saving?</h3>
    <p>Usually not. You'd be the only rifle in the fight, and if you die the other team picks it up. If you have credits to spare, buy a gun for a teammate on the next full buy.</p>
    <h3>Do kills change much?</h3>
    <p>Two kills are 400 credits, the price of light shields. It helps, but plan around the loss bonus and treat kills as extra.</p>
  </Guide>
);
