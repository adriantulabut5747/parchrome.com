import { Controls, Spoiler, type Control } from '~/sections/aaa';
import { DELTA, Tabs, useWhich, V } from '../core';
import { NEW } from '../tools/Styles';
import { L, Pts, read } from './bits';
import { MgGuide } from './MgGuide';

const KEYS_V: Control[] = [
  ['Aim', 'L2', 'Right_Mouse'], ['Shoot, or grab when you are close', 'R2', 'Left_Mouse'], ['Reload. Hold to pick up a body', 'circle', 'R'], ['Action', 'triangle', 'E'],
  ['Crouch. Hold to lie down', 'cross', 'C'], ['Quick dive', 'square', 'Space'], ['Run', 'L3', 'Shift'], ['Binoculars', 'R1', 'F'], ['Zoom while aiming', 'R3', 'V'],
  ['Radio. Hold for orders to your buddy', 'L1', 'Q'], ['Big gun, back or hip', 'up', '1'], ['Pistol or Fulton arm', 'down', '2'], ['Things to throw or place', 'right', '3'], ['Items', 'left', '4'], ['iDroid: map, drops, missions', 'touchpad', 'Tab'],
];
export function ComingBack() {
  const [which, pick] = useWhich(), v = which === 'v';
  return (
    <MgGuide key={which} title="Coming back" art={v ? 'v3' : 'd4'} at={v ? '50% 45%' : '50% 45%'} tabs={<Tabs which={which} pick={pick} />}
      intro={`Months away from ${v ? V : DELTA}? The buttons, how to find your place again, and the story so far, one box at a time.`}
      sources={v ? read('vKeys', 'gpKeys', 'vStory', 'gzStory', 'gpTruth', 'gr20') : read('dKeys', 'dStory', 'dStory2', 'dTips', 'dBegin')}
      lead={<p><b>In short:</b> warm up in a quiet place, look at your to-do list, then open only the story boxes you have already played. Each box stops before the next big thing.</p>}
      parts={[
        { id: 'hands', title: 'Get your hands back', body: <><p>{v ? 'These are the ones people forget. Pick your buttons at the top of the page.' : 'New Style, the way the game starts. Playing Legacy Style? '}{!v && <L at="tools/styles">Both side by side</L>}{!v && '.'}</p><Controls rows={v ? KEYS_V : NEW} /></> },
        { id: 'where', title: 'Where was I?', body: v ? <Pts i="map tape helipad">
          <li><b>Open the iDroid and look at the missions.</b> A new main mission on top means the story waits there. Anything yellow is part of the story too.</li>
          <li><b>Listen to the newest tapes.</b> A dot marks the ones you haven’t heard. They tell you what happened last.</li>
          <li><b>Go home once.</b> New people, finished gear and scenes wait at Mother Base.</li>
        </Pts> : <Pts i="radio food cure">
          <li><b>Call Major Zero on the radio.</b> He tells you where to go next.</li>
          <li><b>Look at your food.</b> Food goes bad when you leave the game for a day or more. Throw it out: a rotten snake is still good against a guard.</li>
          <li><b>Open Cure and Camouflage.</b> Fix old wounds and put on what fits the ground you stand on.</li>
        </Pts> },
        ...(v ? [
          { id: 'story-0', title: 'Story: before the game', body: <Spoiler what="Ground Zeroes, 1975"><p>Big Boss gets two young prisoners, Chico and Paz, out of a camp in Cuba. While he is away, a secret unit called XOF destroys his base at sea. On the flight back there is a bomb inside Paz. The helicopter goes down and Big Boss falls into a coma for nine years.</p></Spoiler> },
          { id: 'story-1', title: 'Story: the first missions', body: <><Spoiler what="The hospital to Mission 6"><p>It is 1984. Snake wakes up in a hospital in Cyprus with one arm missing, and soldiers come to kill him. A man with bandages on his face, Ishmael, helps him out, and Ocelot brings him to safety. In Afghanistan he saves his old partner Miller. Together they start again with a new base and a new army, the Diamond Dogs. While fetching a special rocket launcher Snake meets Skull Face, the man behind the attack nine years ago.</p></Spoiler><Spoiler what="Mission 11 to 12"><p>A silent sniper called Quiet duels with Snake, and he can bring her home. Then he gets Huey, the engineer, out of a Soviet base and sees the giant machine Huey built there: Sahelanthropus.</p></Spoiler></> },
          { id: 'story-2', title: 'Story: Africa to the end of Chapter 1', body: <Spoiler what="Mission 13 to 31"><p>In Africa people die of something that sits in their throats: parasites that react to a language. Snake takes in child soldiers, one of them the angry boy Eli. An old man, Code Talker, knows the parasites and finds a cure. Skull Face wants to wipe out the English language and sell weapons to everyone. Snake beats him, and then the giant machine.</p></Spoiler> },
          { id: 'story-3', title: 'Story: Chapter 2', body: <><Spoiler what="Mission 32 to 45"><p>Eli and the children steal the giant machine and leave. The parasites come back at Mother Base, and Snake has to kill his own infected men. Huey is found guilty of it and of what happened nine years ago, and is sent away on a boat. Quiet carries the parasite too. She speaks once to save Snake, and leaves.</p></Spoiler><Spoiler what="The real ending"><p>The man you play is not Big Boss. He is the medic from the helicopter, changed to look and think like him, so the real one could hide. The real one was Ishmael.</p></Spoiler></> },
        ] : [
          { id: 'story-1', title: 'Story: the Virtuous Mission', body: <Spoiler what="The first mission, August 1964"><p>Snake drops into a Soviet jungle to bring home Sokolov, a scientist who builds a new kind of tank. His old teacher, The Boss, changes sides, gives two small nuclear shells to Colonel Volgin and throws Snake off a bridge. Volgin fires one of them.</p></Spoiler> },
          { id: 'story-2', title: 'Story: the jungle and the lab', body: <Spoiler what="Operation Snake Eater, up to the lab"><p>A week later Snake goes back. He has to stop the tank, the Shagohod, and kill The Boss to prove that America had no part in the blast. EVA, a spy on a motorbike, helps him. The young officer Ocelot keeps getting in his way, and so do The Boss’s old soldiers, the Cobras. In the lab the drunk scientist Granin tells him where the Shagohod stands.</p></Spoiler> },
          { id: 'story-3', title: 'Story: the mountain and the fortress', body: <><Spoiler what="The mountains to Groznyj Grad"><p>Snake climbs over the mountains and through the tunnel into Volgin’s fortress. He dresses up as Major Raikov to reach Sokolov, and gets caught. Volgin beats him up, and he loses his right eye. He breaks out through the sewers and jumps into the river, where The Sorrow waits.</p></Spoiler><Spoiler what="The hangar to the lake"><p>With EVA’s explosives he goes back and blows up the hangar. Volgin dies on top of the Shagohod after a long chase. At a lake full of white flowers Snake fights The Boss and has to kill her.</p></Spoiler></> },
          { id: 'story-4', title: 'Story: the truth', body: <Spoiler what="The ending"><p>EVA was a spy for China and leaves with what she thinks is the Philosophers’ Legacy. On tape she tells him the rest: The Boss never changed sides. It was her mission, and she had to die as a traitor. Snake gets the name Big Boss and salutes her grave.</p></Spoiler> },
        ]),
        { id: 'first', title: 'Good things to do first', body: v ? <ol>
          <li><b>One easy Side Op.</b> Pick a “skilled soldier” one: short, and you get a good man out of it.</li>
          <li><b>Spend what came in.</b> Your base earned things while you were away. Look at R&amp;D and build something you like.</li>
          <li><b>Then the next yellow thing.</b> Close to the end? <L at="guides/v-true-ending">The real ending</L> shows what is left.</li>
        </ol> : <ol>
          <li><b>Save in a new slot.</b> Then nothing you try can cost you anything.</li>
          <li><b>Practice on one guard.</b> Lie in the grass, watch your camo number, put him to sleep, search him.</li>
          <li><b>Look at your route.</b> <L at="tools/no-alert">Clear it with no alert</L> has every area in order, with what waits there.</li>
        </ol> },
      ]} />
  );
}
