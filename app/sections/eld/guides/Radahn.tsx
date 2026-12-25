import { At, BossGuide, L, P, Pts, TABLES } from './bits';

export const Radahn = () => (
  <BossGuide slug="radahn" boss="b1252380800" level="Level 60 to 70, weapon +10" next={['hidden-places', 'maliketh', 'dlc-start']}
    intro="A battle more than a duel. Ride, call helpers, and call them again."
    lead={<p><b>In short:</b> stay on Torrent and touch every gold sign. Your helpers come back, and there is no limit. Hit his back legs while he looks at them, and ride away when he leaves the ground.</p>}
    extra={[{ id: 'festival', icon: 'flag', title: 'Open the festival', body: <><p>The gate of <At pin="g76419">Redmane Castle</At> opens for the fight only when the festival is on. One of these is enough:</p><ul><li>Light any grace on the Altus Plateau.</li><li>Follow <L at="tools/quests#ranni">Ranni’s quest</L> until the festival starts.</li></ul><p>Then talk to the man at the top of the steps in the castle’s courtyard. Go through the church behind him, take the lift down, and touch the portal.</p></> }]}
    ready={<Pts>
      <P i={5}><b>Three signs</b> stand right in front of you when you arrive, one more to the left and one to the right. Up to six helpers fight at once.</P>
      <P i={18871}><b>Look for friends.</b> <L at="tools/quests#blaidd">Blaidd</L> and <L at="tools/quests#alexander">Alexander</L> are here if you met them.</P>
      <P i={10646}><b>Bring a weapon that works from a horse.</b> A long reach and light attacks are enough.</P>
      <P i={612}><b>Scarlet rot is very strong here.</b> One dose keeps eating his health while you ride.</P>
    </Pts>}
    first={[
      ['A purple glow far away: one huge arrow', 'Wait, then roll or jump at the last moment. The piles of swords in the sand stop it too, until they break.'],
      ['A rain of arrows', 'Ride straight on, out of it. Don’t stop to look.'],
      ['He pulls everything toward him', 'A blast follows. There is a short gap after the pull. Use it to ride away.'],
      ['Up close, wide swings with two swords', 'Stay behind him, at the legs. His front is where people die.'],
    ]}
    second={['At half health he flies up and out of sight for about half a minute. Drink, call your helpers again and keep riding.', [
      ['An orange glow in the sky', 'He comes down like a meteor. Ride away as fast as Torrent goes. This can kill you from full health.'],
      ['Four rocks float up around him', 'They fly at you one after another. Ride to the side, not back.'],
      ['Purple swords and pulls', 'The same rule: in from behind, out when the ground shakes.'],
    ]]}
    hit={<p>When he turns to a helper. Ride past behind him, hit two or three times and go on. If Torrent dies, a flask charge brings him back.</p>}
    stuck={<ul><li>Never fight alone. When you see fewer than two helpers, ride a circle and touch the signs again.</li><li>Raise Vigor. The arrow and the meteor decide most tries.</li><li>He can’t be parried, so leave the small shield at home.</li></ul>}
    prize={<><p>His Great Rune, 70,000 runes and a Remembrance for the Starscourge Greatsword or the Lion Greatbow.</p><p>A star falls when he dies. It opens the way into Nokron, under Limgrave. See <L at="guides/hidden-places#nokron">how to get in</L>. He is also one of the two bosses that open <L at="guides/dlc-start">Shadow of the Erdtree</L>.</p></>}
    sources={[['GamesRadar: Radahn', 'https://gamesradar.com/elden-ring-radahn-boss-fight'], ['Elden Ring Wiki: Starscourge Radahn', 'https://eldenring.wiki.gg/Starscourge_Radahn'], ['Push Square: Starscourge Radahn', 'https://www.pushsquare.com/guides/elden-ring-how-to-beat-starscourge-radahn'], TABLES]} />
);
