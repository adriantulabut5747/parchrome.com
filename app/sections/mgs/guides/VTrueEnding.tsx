import { Hush, Spoiler, useTicks } from '~/sections/aaa';
import { TRUTH } from '../data/unlocks';
import { Done, Lines } from '../parts';
import { L, read } from './bits';
import { MgGuide } from './MgGuide';

const t = (id: string) => 'truth-' + id;
export function VTrueEnding() {
  const mine = useTicks();
  return (
    <MgGuide title="The real ending" only="v" art="v2" at="50% 25%" noButtons sources={read('gpTruth', 'shack46', 'twin46', 'gpQuiet', 'vStats')}
      intro="Mission 31 is not the end. Ten steps open the last mission, and the game shows you only some of them."
      lead={<p><b>In short:</b> after Mission 31 play only 32, 35, 38, 41 and 43, do every yellow Side Op, and listen to every tape with a yellow dot. Then Mission 46 shows up.</p>}
      parts={[
        { id: 'list', title: 'The ten steps', body: <>
          <p>Tick them off as you go. They are the same ticks as on the <L at="tools/unlocks">Unlocks</L> page.</p>
          <Done n={TRUTH.filter(s => mine.has(t(s.id))).length} of={TRUTH.length} what="steps done" />
          <Lines items={TRUTH.map((s, i) => ({ id: t(s.id), name: `${i + 1}. ${s.name}`, text: <>{s.text}{s.hush && <> <Hush>{s.hush}</Hush></>}</> }))} />
        </> },
        { id: 'skip', title: 'What you can skip', body: <p>Chapter 2 is full of missions you have played before, now with words like Extreme, Subsistence or Total Stealth behind the name. None of them is needed. Play them later for S ranks if you like them.</p> },
        { id: 'stuck', title: 'Nothing happens?', body: <ol>
          <li><b>Go home.</b> Many scenes only play when you land at Mother Base.</li>
          <li><b>Look at the tapes.</b> One yellow dot is enough to stop the story.</li>
          <li><b>Do two or three Side Ops,</b> any of them. New things come after you have finished something else.</li>
          <li><b>Look at the list again.</b> A yellow Side Op can be far down on it.</li>
          <li><b>Still nothing?</b> Build your Mother Base platforms up to level 2 or 3.</li>
        </ol> },
        { id: 'quiet', title: 'Do you need Mission 45?', body: <p>No. Side Op 150 is yellow too, but it only leads to Mission 45, and three guides say that Mission 46 comes without it. It is about Quiet, and it has its own rules. If you want to keep her as long as you can, read <L at="guides/v-quiet">Quiet, start to finish</L> before you start Side Op 150.</p> },
        { id: 'after', title: 'What you get', body: <>
          <p>A key item that lets you build the <L at="tools/unlocks">Infinity Bandana</L>: endless ammo for every gun. And the answer to a question the game asks in its first hour.</p>
          <Spoiler what="What Mission 46 tells you"><p>You were never Big Boss. You are the medic from the helicopter, made to look and think like him, so that the real one could disappear.</p></Spoiler>
        </> },
      ]} />
  );
}
