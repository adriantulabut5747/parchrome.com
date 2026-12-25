import { Spoiler } from '~/sections/aaa';
import { DELTA, Tabs, useWhich, V } from '../core';
import { L, P, read } from './bits';
import { MgGuide } from './MgGuide';

export function CommonMistakes() {
  const [which, pick] = useWhich(), v = which === 'v';
  return (
    <MgGuide key={which} title="Common mistakes" art={v ? 'v9' : 'd8'} at="50% 45%" tabs={<Tabs which={which} pick={pick} />}
      intro={`What new players of ${v ? V : DELTA} get wrong most often, what it costs, and what to do instead.`}
      sources={v ? read('gr20', 'kotaku', 'gosu', 'gpStart', 'pcg', 'adapt', 'dynamic', 'gpTruth', 'quietBack') : read('dTips', 'd15', 'dBegin', 'dMiss', 'dCure', 'dSupp', 'dNoKill2', 'dLevels', 'dHidden')}
      lead={v ? <p><b>In short:</b> nearly everything in V can be fixed later. The mistakes that hurt are killing good soldiers, using one trick forever, and stopping after the first ending.</p>
        : <p><b>In short:</b> Delta forgives a loud fight, but not a missed area. Look round before every red door, and never shoot a boss with real bullets if you want his outfit.</p>}
      parts={v ? [
        { id: 'base', title: 'Mistakes at the base', body: <>
          <h3>Killing people you could hire</h3><p>Your base grows only through the people in it. Put a guard to sleep, check him with the scope, and send him home. Good ones speed up everything you build.</p>
          <h3>Building everywhere at once</h3><p>Finish the R&amp;D platform first, then Base Development. The others can wait until those two are big.</p>
          <h3>Going broke</h3><p>Weapons, flights and drops all cost GMP. Look at the price before the mission starts, and sell plants or extra vehicles when you run low.</p>
        </> },
        { id: 'field', title: 'Mistakes in the field', body: <>
          <h3>One trick for everything</h3><p>The guards learn. Many headshots bring helmets, many nights bring night vision, and too many balloons make them shoot at balloons. Change your ways now and then, or send your Combat Unit to destroy their supplies. <L at="guides/v-stealth">How the guards change</L></p>
          <h3>Riding right up to a base</h3><p>Guards hear a horse and see a truck from far off. Get off about 150 m away and walk the rest.</p>
          <h3>Waiting for the helicopter</h3><p>You can leave a mission area on your horse, in a car or under a container. It is quicker, and it costs less. <L at="guides/v-shortcuts">All shortcuts</L></p>
          <h3>Quitting in the middle</h3><p>There is no save button. Turn the game off between two checkpoints and you do that part again.</p>
        </> },
        { id: 'story', title: 'Mistakes with the story', body: <>
          <h3>Hunting S ranks on the first run</h3><p>You will own better guns, a quiet suit and a sleep rifle later. The same mission is much less work then. Finish the story first.</p>
          <h3>Stopping after Mission 31</h3><p>Long credits roll there and many people think that was it. A second chapter follows, with the real ending at the end of it. <L at="guides/v-true-ending">How to get there</L></p>
          <h3>Leaving the yellow things</h3><p>A yellow Side Op or a tape with a yellow dot moves the story on. If nothing new shows up, one of those is still waiting.</p>
        </> },
        { id: 'gone', title: 'Can you lose anything for good?', body: <>
          <p>Almost nothing. Side Ops, missions, animals and blueprints can all be done again or later. There is one big exception, and it is about a person.</p>
          <Spoiler what="Who can leave you"><p>Quiet can leave for good in the second chapter. Since a later update there is also a way to bring her back. Our <L at="guides/v-quiet">Quiet guide</L> has both.</p></Spoiler>
        </> },
      ] : [
        { id: 'sneak', title: 'Mistakes while sneaking', body: <>
          <h3>Running</h3><p>Footsteps are loud. Walk near guards, and hold the Stalk button for the last few steps behind one.</p>
          <h3>Wearing the wrong color</h3><p>Leaf in a gray hall is as bad as nothing. Press up on the D-pad each time the ground changes. <L at="tools/camo">What to wear in each area</L></p>
          <h3>Forgetting the silencer</h3><p>It breaks after a number of shots, and spare ones are rare on the higher levels. Take it off for a fight that is loud anyway, and use CQC when you are close.</p>
          <h3>Sleeping men in the mountains</h3><p>Two guides warn about it: vultures eat a man who lies there asleep, and the game counts it as your kill. It only matters if you want a run without kills.</p>
        </> },
        { id: 'body', title: 'Mistakes with your body', body: <>
          <h3>Fighting on with open wounds</h3><p>A wound you don’t treat holds back your health bar. Open the Cure menu, it stops the clock. <L at="guides/delta-healing">What cures what</L></p>
          <h3>Eating everything</h3><p>Some frogs, mushrooms and fish make you ill. Old meat does too, even when you were away for a day. <L at="tools/food">Which food is safe</L></p>
        </> },
        { id: 'miss', title: 'Mistakes you can’t undo', body: <>
          <h3>Killing the bosses</h3><p>Each boss gives an outfit, but only when you empty the lower bar with sleep darts. Kill him and it is gone for this run. <L at="tools/bosses">Every boss without killing</L></p>
          <h3>Walking on too soon</h3><p>The places of the first mission, the big base in Bolshaya and the forest all close behind you. The frogs and ducks inside stay there until your next run. <L at="guides/delta-last-chances">All last chances</L></p>
          <h3>One save</h3><p>The automatic save has one place, and it is overwritten at every new area. Make your own save by radio before a boss and before every red door.</p>
          <h3>Starting too hard</h3><p>The difficulty stays for the whole run. Extreme has no sensors, less health and sharper guards. Learn the places on Normal first.</p>
        </> },
        { id: 'style', title: 'A small one', body: <p>Changing between New Style and Legacy Style takes you back to the entrance of the area. Do it right after you walk into a new one. The first <P id="d-kerotan-1">frog</P> and duck are a good place to test your aim in both.</p> },
      ]} />
  );
}
