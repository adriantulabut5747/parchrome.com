import { At, BossGuide, L, P, Pts, TABLES } from './bits';

export const Margit = () => (
  <BossGuide slug="margit" won={554} boss="b10000850" level="Level 20 to 30, weapon +3" next={['godrick', 'levels', 'spirit-ashes']}
    intro="He is meant to stop you. Go away, grow a little, and the same fight feels fair."
    lead={<><p><b>In short:</b> clear the Weeping Peninsula first and come back with a +3 weapon. In the fight, wait. His arm stays up on purpose, so roll when it comes down, not when it goes up.</p></>}
    ready={<>
      <Pts>
        <P i={162}><b>Come at level 20 or more.</b> Below that he kills you in two or three hits. The <At pin="g76157">Weeping Peninsula</At> in the south is made for this gap: its bosses are easier and it has three Sacred Tears.</P>
        <P i="stone"><b>Get a weapon to +3.</b> The <At pin="g73201">Limgrave Tunnels</At>, a mine north of Agheel Lake, have your first ones. See <L at="tools/areas#stones">where the stones are</L>.</P>
        <P i={597}><b>Buy Margit’s Shackle.</b> <At pin="n31000701">Patches</At> sells it for 5,000 runes once you spare him in Murkwater Cave. It pins Margit to the ground twice, only in the first half.</P>
        <P i={104}><b>Bring the wolves.</b> The Lone Wolf Ashes pull his eyes off you. Rogier’s gold sign stands by the fog door on the right, and he does the same.</P>
      </Pts>
    </>}
    first={[
      ['A slow hit with the cane, then quick cuts with a light blade', 'Roll past the first, and don’t hit back until the blade is gone. One hit, then step away.'],
      ['The cane goes up and stays up', 'Wait. He holds it so you roll too early. Move when the arm starts to fall.'],
      ['You step back to drink and two light knives fly at you', 'Drink only right after his own attack ends. The knives go through shields, so step to the side.'],
      ['You stand behind him', 'His tail swings round. Hit once or twice, then get ready to roll.'],
    ]}
    second={['It starts at about 60% of his health. The same moves stay, and a light hammer joins them.', [
      ['He leaps up with a big gold hammer', 'Roll toward him and under it as it lands. He is slow to get up, and this is your best opening.'],
      ['A light sword, one cut after another', 'Too fast to answer. Dodge all of it and wait for the cane or the hammer.'],
    ]]}
    hit={<><p>After the hammer lands, and after the last hit of a cane string. Take one or two hits, never three.</p><p>Blocking works for a while, but his strings drain your stamina fast. Jump attacks and charged strong attacks fill his hidden stagger bar. When he drops to one knee, walk up to his front and press attack for a big hit.</p></>}
    stuck={<ul><li>Leave. Nothing in this fight runs away, and three more levels in Vigor change it.</li><li>Use a spirit and Rogier together, and hit only when Margit looks at them.</li><li>You can go around him. From <At pin="g76102">Stormhill Shack</At> ride north, under the big bridge, to the small broken bridge. Drop down on its left side and follow the narrow path along the cliff. It ends behind the castle, in Liurnia.</li></ul>}
    prize={<p>12,000 runes and a Talisman Pouch, which gives you one more talisman to wear. The castle behind him has the first big boss, <L at="guides/godrick">Godrick</L>. At the gate, a man offers you a side way in. Take it: the front gate is full of arrows.</p>}
    sources={[['PC Gamer: Margit', 'https://www.pcgamer.com/elden-ring-margit-the-fell-omen-guide'], ['GamesRadar: Margit', 'https://www.gamesradar.com/elden-ring-margit-boss-how-to-beat-fell-omen'], ['GameSpot: what to do first', 'https://gamespot.com/articles/what-to-do-first-in-elden-ring-best-route-weapons-and-important-map-locations/1100-6501034/'], ['The Loadout: the way around the castle', 'https://www.theloadout.com/elden-ring/skip-stormveil-castle'], ['Upcomer: skip Margit and Godrick', 'https://upcomer.com/how-to-skip-the-margit-and-godrick-boss-fights-in-elden-ring'], ['Gamer Tag Mythras: early route', 'https://gamertagmythras.com/blog/elden-ring/elden-ring-early-game-route'], TABLES]} />
);
