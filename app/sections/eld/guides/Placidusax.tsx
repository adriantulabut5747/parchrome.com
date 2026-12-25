import { At, BossGuide, L, P, Pts, TABLES } from './bits';

export const Placidusax = () => (
  <BossGuide slug="placidusax" boss="b13000830" level="Level 120 or more, weapon +24 or better" next={['hidden-places', 'maliketh', 'fastest-100']}
    intro="An old dragon in the middle of a storm. The hard part is finding the door."
    lead={<p><b>In short:</b> in Farum Azula, drop down the floating rocks under the great bridge and lie down where one place is empty. In the fight, hit the heads and look up when he turns into a cloud.</p>}
    extra={[{ id: 'way', icon: 'areas', title: 'The way there', body: <><ol>
      <li>Start at the <At pin="g71310">Beside the Great Bridge</At> grace in Crumbling Farum Azula.</li>
      <li>Take the lift down, then go down the stairs and through the temple with the beastmen.</li>
      <li>Outside, walk to the edge of the cliff in the southwest. A ledge is half hidden below you. Drop onto it.</li>
      <li>Follow the floating rocks down until you reach the big flat stone with bodies lying on it.</li>
      <li>One place among them is empty. Stand there, and the game asks you to lie down.</li>
    </ol></> }]}
    ready={<Pts>
      <P i={3230}><b>Hit the heads.</b> They take about twice as much damage as the rest of him.</P>
      <P i={18520}><b>Dress for fire and lightning.</b> Those are the two things he throws.</P>
      <P i={117}><b>A Mimic Tear</b> is the best spirit here.</P>
    </Pts>}
    first={[
      ['A claw lifts slowly', 'A long wind-up is your sign. Step out, let it land, then hit the head.'],
      ['Red lightning marks the ground', 'Leave the marks. The strike comes a moment later.'],
      ['He breathes fire across the floor', 'Run to his side. Going straight back keeps you in it.'],
    ]}
    second={['At half health he starts to vanish into the clouds.', [
      ['He is gone, and thunder rolls', 'Unlock the camera and look for the red flash. He dives at you, more than once. Roll through the claws.'],
      ['Thin beams from both heads', 'They sweep the whole floor. Get close to his body, or keep running around him.'],
      ['A long spear of lightning in his claw', 'It lands with a big blast. Run, don’t roll.'],
    ]]}
    hit={<p>After each slow slam, when the heads hang low. Two hits, then back to middle distance, where you can see both necks.</p>}
    stuck={<ul><li>Pierce weapons, like spears and thrusting swords, are what he feels most. Other damage does less.</li><li>Sleep doesn’t work on him.</li><li>The way back is short: you start right at the place where you lay down.</li></ul>}
    prize={<><p>280,000 runes and a Remembrance for the Dragon King’s Cragblade or the spell Placidusax’s Ruin.</p><p>His arena is also the only place where Miquella’s Needle works. It takes <L at="tools/endings#undo">the Frenzied Flame</L> out of you if you let it in.</p></>}
    sources={[['GamesRadar: Placidusax', 'https://gamesradar.com/elden-ring-dragonlord-placidusax-location-boss-fight-how-to-beat'], ['PC Gamer: how to find him', 'https://www.pcgamer.com/elden-ring-dragonlord-placidusax-location'], ['GameLeap: levels', 'https://gameleap.com/articles/elden-ring-all-areas-listed-by-level'], ['Twinfinite: levels', 'https://twinfinite.net/guides/elden-ring-recommended-areas-by-level/'], TABLES]} />
);
