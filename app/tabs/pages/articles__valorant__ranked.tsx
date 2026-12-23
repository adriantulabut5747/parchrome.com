// /articles/valorant/ranked. Facts: Riot's support pages, as on /valorant/ranks (sections/valorant/Ranks.tsx).
import { Guide, Tool } from './valorantGuide';

export const Body = () => (
  <Guide title="How Valorant Ranked Works: RR, Shields and Parties" pic="/images/valorant/maps/ascent.webp" alt="Ascent, a ranked Valorant map" mins={5}
    toc={[['start', 'Before your first ranked match'], ['rr', 'How RR moves'], ['mmr', 'Why your friend gains more'], ['shields', 'Rank shields'], ['party', 'Who you can queue with'], ['resets', 'Resets and new acts'], ['faq', 'FAQ']]}
    summary={[
      'Ranked opens at account level 20 and starts with 5 placement matches.',
      'You need 100 RR for each division. Winning matters most, then the round difference, then how you played.',
      'If you win more RR than you lose, the game thinks you belong higher. Keep playing.',
      'A new rank gives you 2 shields against dropping back out of it.',
      'Parties can be 1, 2, 3 or 5 players. Never 4.',
    ]}
    more={[
      { href: '/valorant/ranks', icon: 'ranks', name: 'Ranks', text: 'Every rank and a party checker.' },
      { href: '/valorant/player/', icon: 'player-tracker', name: 'Player Tracker', text: 'Your rank, RR and matches.' },
      { href: '/articles/valorant/economy', icon: 'economy', name: 'Economy Guide', text: 'When to buy, save or force.' },
    ]}>
    <h2 id="start">Before your first ranked match</h2>
    <p>Competitive unlocks at account level 20. You play 5 placement matches, then get a rank and start it on 50 RR. The best first rank anyone can get is Ascendant, so nobody lands straight in Immortal.</p>
    <p>There are nine ranks: Iron, Bronze, Silver, Gold, Platinum, Diamond, Ascendant, Immortal and Radiant. All but Radiant have three divisions.</p>
    <h2 id="rr">How RR moves</h2>
    <p>RR means Rank Rating. Reach 100 and you go up a division, starting the next one with at least 10. Three things set how much a match is worth:</p>
    <ul>
      <li><strong>The result.</strong> A win gives RR. A loss never does, even if you topped the scoreboard.</li>
      <li><strong>The score.</strong> A 13-2 win gives more than a 13-9 win.</li>
      <li><strong>Your play.</strong> It counts for less, and only from Iron to Ascendant. From Immortal up, only wins and losses count.</li>
    </ul>
    <p>Dropping takes two steps. You hit 0 RR first, and only the next loss sends you down. You then start the lower division on at least 70 RR, so one good match can put you close again.</p>
    <h2 id="mmr">Why your friend gains more</h2>
    <p>Riot also keeps a hidden rating for you, called MMR. It's the game's real guess at your level. When it's higher than your rank, you gain more RR than you lose until your rank catches up. When it's lower, the opposite happens.</p>
    <p>So look at your last ten matches. If wins give you 22 and losses take 15, you're on your way up. If it's the other way around, the game thinks you're ranked too high, and only winning more matches changes that.</p>
    <h2 id="shields">Rank shields</h2>
    <p>Reach division 1 of a new rank and you get 2 shields. Each one blocks a drop into the rank below. They only guard that border: you can still fall from Gold 3 to Gold 2. Dodges and remakes don't use one up.</p>
    <h2 id="party">Who you can queue with</h2>
    <p>For duos and trios, the lowest rank in the party sets the limit:</p>
    <div className="ap-table"><table>
      <thead><tr><th>Lowest rank</th><th>Highest allowed</th></tr></thead>
      <tbody>
        <tr><td>Iron or Bronze</td><td>Silver 3</td></tr>
        <tr><td>Silver</td><td>Gold 3</td></tr>
        <tr><td>Gold</td><td>Platinum 3</td></tr>
        <tr><td>Platinum and up</td><td>One full rank higher (Platinum 2 with Diamond 2)</td></tr>
      </tbody>
    </table></div>
    <p>A party of 5 can mix any ranks, but you may get less RR for it. Four players can't queue, because the fifth would be a stranger stuck with a full group. From Immortal 1, trios are out too.</p>
    <p>Not sure about your group? The <Tool href="/valorant/ranks" icon="ranks">Ranks page</Tool> checks two ranks for you.</p>
    <h2 id="resets">Resets and new acts</h2>
    <p>At the start of a season and halfway through it, everyone plays 5 placement matches again. In the other acts it's 1 match, and a bad one can lower your rank. Immortal and Radiant players also lose 90% of their RR there.</p>
    <h2 id="faq">FAQ</h2>
    <h3>Does my rank drop if I stop playing?</h3>
    <p>No, ranks don't decay. Immortal and Radiant players do have to play once every 7 days to stay on the leaderboard.</p>
    <h3>What does Radiant take?</h3>
    <p>Enough RR for your region's cutoff and a place in its top 500. The cutoff moves, so check the live one on the Ranks page.</p>
    <h3>I lost to a cheater. Is that RR gone?</h3>
    <p>Riot gives some of it back when the cheater is caught, up to a limit each act.</p>
  </Guide>
);
