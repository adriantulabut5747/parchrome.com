import { Missable, Tips } from '~/sections/aaa';
import { DELTA, Tabs, useWhich, V } from '../core';
import { L, P, read } from './bits';
import { MgGuide } from './MgGuide';

export function BeforeYouStart() {
  const [which, pick] = useWhich(), v = which === 'v';
  return (
    <MgGuide key={which} title="Before you start" art={v ? 'v7' : 'd4'} at={v ? '50% 40%' : '50% 45%'} noSpoilers tabs={<Tabs which={which} pick={pick} />}
      intro={`What you will be glad you knew before your first hour of ${v ? V : DELTA}. No spoilers.`}
      sources={v ? read('gr20', 'kotaku', 'gosu', 'twin', 'gpStart', 'pcg', 'prima', 'vg13') : read('dTips', 'd15', 'dBegin', 'dLevels', 'dLevels2', 'dQuestion', 'dMiss', 'dHidden')}
      lead={v ? <p><b>In short:</b> look before you go in, put guards to sleep, and send them home with a balloon. Every man you take makes your base stronger.</p>
        : <p><b>In short:</b> pick New Style and Normal, move slowly, match the color of the ground, and put bosses to sleep instead of shooting them.</p>}
      parts={v ? [
        { id: 'setup', title: 'In the first minutes', body: <Tips tips={[
          ['Play Ground Zeroes first', 'It is the short opening chapter. Load its save in the menu, and soldiers and outfits come along.'],
          ['Give your real birthday', 'The game asks once and remembers. Something happens on that day.'],
          ['Skip the names', 'Each mission opens with a list of who is in it. That list can spoil a surprise, so look away.'],
        ]} /> },
        { id: 'first', title: 'What to do first', body: <>
          <ol>
            <li><b>Side Op 1, the Russian interpreter.</b> Without him you can’t understand what a guard tells you. Every guide puts this on top.</li>
            <li><b>Better balloons, better scope.</b> Both come from R&amp;D and pay back all game long. Our <L at="tools/gear">gear page</L> has the full order.</li>
            <li><b>The research platform.</b> Build R&amp;D out first. Nearly everything else waits for it.</li>
          </ol>
          <Missable title="Pick up the puppy" before="you leave the landing zone of Mission 4">A small dog barks close to where you land. Send him home with a balloon the first time you see him: he grows up into the best partner for sneaking.</Missable>
        </> },
        { id: 'know', title: 'Good to know', body: <Tips tips={[
          ['You can’t save by hand', 'The game saves at checkpoints, close to bases and goals. Quit right after one, or you play that part again.'],
          ['Sleep, don’t shoot', 'A dead soldier is worth nothing. A sleeping one can work for you.'],
          ['Marks stay', 'Whoever you mark with the binoculars stays marked, also after you die.'],
          ['Forget the rank', 'S ranks are far easier later, with better gear. On the first run just finish.'],
          ['Keep some money', 'New gear and helicopter flights cost GMP. Don’t spend down to zero.'],
          ['Credits are not the end', 'Names roll after every mission. The story goes on after the big ones too.'],
        ]} /> },
      ] : [
        { id: 'setup', title: 'In the first minutes', body: <Tips tips={[
          ['Pick New Style', <>It plays like a game of today. You can change it later. <L at="tools/styles">What is different</L></>],
          ['Pick Normal', <>You can’t change the difficulty during a run. Very Easy is a fine choice too if you only want the story. <L at="guides/delta-second-run">All six compared</L></>],
          ['The first question is a gift', 'You are asked which Metal Gear you like best. Each answer gives you something small. New here? Take the first answer, for people who start with this one: its Mummy outfit means a wound never needs a bandage.'],
        ]} /> },
        { id: 'first', title: 'What to learn first', body: <>
          <ol>
            <li><b>Read the number.</b> The percentage beside your health says how well you blend in. Lie down, keep still and watch it climb. The higher it is, the closer a guard can come without seeing you.</li>
            <li><b>Walk.</b> Running is loud. Move slowly when a guard is close.</li>
            <li><b>Eat.</b> Food fills STAMINA, and STAMINA is what heals you and steadies your aim.</li>
            <li><b>Treat every wound.</b> An open wound keeps your health bar short until you fix it in the Cure menu.</li>
          </ol>
          <Missable title="Some places open only once" before="you open a new red door or take a long ladder">Frogs, ducks, outfits and food stay behind when an area closes. <L at="guides/delta-last-chances">Last chances</L> lists every such door, in order.</Missable>
        </> },
        { id: 'know', title: 'Good to know', body: <Tips tips={[
          ['Shoot the toys', <>Small green frogs and yellow ducks sit in nearly every area. All of one kind gives a big prize. <P id="d-kerotan-1">The first frog</P> is near your backpack.</>],
          ['Sleep the bosses', <>A boss you put to sleep gives you an outfit. A boss you kill gives nothing. <L at="tools/bosses">How, for each one</L></>],
          ['Save by radio too', 'The game keeps one automatic save. Call Para-Medic for a save of your own before a big place.'],
          ['Hold R1 in scenes', 'When the button shows on the screen, you see what Snake sees. Some of it is worth looking at.'],
          ['Look at the silencer', 'It wears out with every shot. The small bar beside the gun shows how much is left.'],
          ['Search the huts', 'Storage huts hold food, guns and ammo. Open every door.'],
        ]} /> },
      ]} />
  );
}
