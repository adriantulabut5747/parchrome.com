import { Missable } from '~/sections/aaa';
import { L, P, Pts, read } from './bits';
import { MgGuide } from './MgGuide';

export const DeltaLastChances = () => (
  <MgGuide title="Last chances" only="delta" art="d9" at="50% 45%" noButtons noSpoilers sources={read('dMiss', 'dTrophies', 'd15', 'dPlus')}
    intro="Every door in Snake Eater Delta that closes behind you, in the order you meet them. Place names only, no story."
    lead={<p><b>In short:</b> five moments lock whole areas. Make a save in a new slot before each of them, and count your frogs and ducks first.</p>}
    parts={[
      { id: 'how', title: 'How to stay safe', body: <Pts i="radio frog again">
        <li><b>Save by radio, in a new slot.</b> The automatic save is overwritten in the next area.</li>
        <li><b>Take the frog and the duck when you enter,</b> not when you leave. Both are on the <L at="map?game=delta&kind=kerotan">map</L>, one pair for nearly every area.</li>
        <li><b>Missed one?</b> It is not lost forever. Frogs, ducks and outfits you have stay with you, so the rest waits in your next run.</li>
      </Pts> },
      { id: 'one', title: '1. Rassvet, first visit', body: <>
        <Missable title="End of the Virtuous Mission" before="you open Sokolov’s door">The whole first mission closes. Frogs and ducks 1 to 5 are only here, and so is the first set of food and outfits.</Missable>
        <p>Shortly after that, in Dremuchij, a scene takes your gun. Catch the <P id="d-food-green-python">Green Tree Python</P> before you walk on.</p>
      </> },
      { id: 'two', title: '2. Bolshaya Past Base', body: <>
        <Missable title="The way to the Crevice" before="you leave the base in the northeast">The base and the jungle before it are closed from then on. Take <P id="d-gun-ak-2">the guns in the base</P> and look at every pair up to here.</Missable>
        <p>The next frog and duck sit in the arena of the <L at="tools/bosses">Ocelot</L> fight, so shoot them before you beat him. In the cave after it, take the outfit of The Pain before you go north.</p>
      </> },
      { id: 'three', title: '3. The lab and the forest', body: <>
        <p>These are smaller, but people forget them:</p>
        <Pts i="film camo scope">
          <li><b>Ponizovje Warehouse:</b> the guard with <P id="d-film-quick">the film The Quick Version</P> is gone after The Fear.</li>
          <li><b>Graniny Gorki South:</b> pick up the <P id="d-camo-spider">Spider outfit</P> before you leave the area.</li>
          <li><b>Sokrovenno:</b> <P id="d-camo-moss">Moss</P>, the <P id="d-gun-mosin">Mosin-Nagant</P> and the <P id="d-food-parrot">parrot</P> belong to the fight with The End. The long ladder after it closes the forest.</li>
        </Pts>
      </> },
      { id: 'four', title: '4. The red door on the mountain', body: <Missable title="The Fury" before="you go through the red door on the Mountaintop">No way back to the mountain. In the tunnel, take the frog, the duck, <P id="d-gear-battery-3">the last battery</P> and the Fire outfit before you climb out: the tunnel falls apart behind you.</Missable> },
      { id: 'five', title: '5. The West Wing', body: <>
        <Missable title="The two guards" before="you walk up to them as Raikov">A long scene starts, and you wake up without your things. The frog and the duck of this corridor are only here, and so is <P id="d-film-usa">the film Made in the U.S.A.</P></Missable>
        <p>You get your bag back later. In <P id="d-kerotan-50">Behind Waterfall</P>, take both before you climb the ladder.</p>
      </> },
      { id: 'six', title: '6. The fourth bomb', body: <>
        <Missable title="From here to the end" before="you place the last C3">Volgin, the chase and the bridge follow without a break. Do everything you still want in Groznyj Grad now.</Missable>
        <p>What is left after that sits inside the fights and on the way to the lake:</p>
        <Pts i="bolt shagohod flower">
          <li><b>Main Wing:</b> one pair before the last bomb, <P id="d-kerotan-52">one pair</P> during the fight with Volgin. Grab his outfit at once.</li>
          <li><b>The chase and the Rail Bridge:</b> <P id="d-kerotan-57">one pair</P> before you shoot the bombs, <P id="d-kerotan-58">one pair</P> while you fight the Shagohod.</li>
          <li><b>Rokovoj Bereg:</b> <P id="d-kerotan-64">the last pair</P> and the <P id="d-food-snakes">last three foods</P>, all during the fight. Take the Snake outfit before the scene starts.</li>
        </Pts>
      </> },
    ]} />
);
