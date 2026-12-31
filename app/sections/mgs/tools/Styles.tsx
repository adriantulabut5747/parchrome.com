// New Style or Legacy Style, the buttons of both, and how Fox Hunt works.
import { useState } from 'react';
import { Controller, type ControlGroup, Missable, Seg, Steps, VideoAt, Section } from '~/sections/aaa';
import { MgPage, src } from '../core';
import { read } from '../guides/bits';
import { Levels, Question } from '../guides/inside';
import { Jobs } from '../show';
import { Tips } from '../signs';

export const NEW: ControlGroup[] = [
  ['Shoot and CQC', [['Shoot and CQC', 'R2', 'Left_Mouse'], ['Reload', 'square', 'R'], ['First person', 'R1', 'Middle_Mouse'], ['Aim', 'L2', 'Right_Mouse'], ['Question a guard you hold', 'L3', 'Z']]],
  ['Move', [['Use, pick up, climb', 'cross', 'F'], ['Crouch and lie down', 'circle', 'C'], ['Roll', 'triangle', 'Space'], ['Stalk: walk without a sound', 'L1', 'Left_Shift']]],
  ['Camo, gear and radio', [['Camo menu', 'up', '1'], ['Radio', 'down', '2'], ['Weapons', 'right', 'E'], ['Items', 'left', 'Q'], ['Survival Viewer', 'touchpad', 'Tab']]],
];
export const OLD: ControlGroup[] = [
  ['Shoot and CQC', [['Shoot', 'R2', 'Left_Mouse'], ['CQC', 'circle', 'C'], ['Reload', 'square', 'R'], ['First person', 'R1', 'Middle_Mouse'], ['Aim', 'L2', 'Right_Mouse'], ['Question a guard you hold', 'L3', 'Z']]],
  ['Move', [['Use, pick up, climb', 'triangle', 'F'], ['Crouch and lie down', 'cross', 'Space'], ['Stalk: walk without a sound', 'L1', 'Left_Shift']]],
  ['Camo, gear and radio', [['Camo menu', 'up', '1'], ['Radio', 'down', '2'], ['Weapons', 'right', 'E'], ['Items', 'left', 'Q'], ['Survival Viewer', 'touchpad', 'Tab']]],
];

export function Styles() {
  const [style, set] = useState<'new' | 'old'>('new');
  return (
    <MgPage only="delta" title="Styles and Fox Hunt" art="d2" at="50% 40%" checked="2026-12-30" intro="New Style or Legacy Style, the six levels, the first question, and how the online mode Fox Hunt works." sources={[...read('dLevels', 'dLevels2', 'dQuestion'), ...src(
      ['PlayStation Blog: hands-on report', 'https://blog.playstation.com/2025/08/22/metal-gear-solid-delta-snake-eater-hands-on-report-2/'], ['Game8: styles', 'https://game8.co/games/Metal-Gear-Solid-Delta-Snake-Eater/archives/544852'], ['Game8: controls', 'https://game8.co/games/Metal-Gear-Solid-Delta-Snake-Eater/archives/544489'], ['Deltia’s Gaming: which style', 'https://deltiasgaming.com/?p=332860'],
      ['Beebom: Legacy or New', 'https://beebom.com/metal-gear-solid-delta-snake-eater-legacy-vs-new-style'], ['Game8: Fox Hunt', 'https://game8.co/games/Metal-Gear-Solid-Delta-Snake-Eater/archives/543438'], ['GamingBolt: Fox Hunt', 'https://gamingbolt.com/?p=630885'], ['TheSixthAxis: Fox Hunt review', 'https://www.thesixthaxis.com/2025/11/18/metal-gear-solid-delta-snake-eater-fox-hunt-review/'], ['Famitsu: Fox Hunt', 'https://www.famitsu.com/article/202510/56499'],
      ['Luca Games Channel: both styles', 'https://www.youtube.com/watch?v=ep8hyuEDbw4'], ['GamingBolt: Fox Hunt video', 'https://www.youtube.com/watch?v=8ROe5YTMIpc'], ['Pictures: Konami on Steam', 'https://store.steampowered.com/app/2417610/'], ['Photos of the uniforms: Gameranx', 'https://gameranx.com/features/id/546820/article/metal-gear-solid-delta-snake-eater-all-weapon-locations/'])]}>
      <Section id="which" title="Pick New Style" sub="If this is your first Snake Eater, don’t think about it. Pick Legacy only if you played the original and miss it.">
        <Jobs big items={[
          { fixed: true, id: 'style-new', name: 'New Style', tag: 'Best for most', text: 'Plays like a game of today.', pic: 'mgs-st09', rows: [['Camera', 'Behind your shoulder, and you turn it freely.'], ['Aiming', 'You can walk while you aim. Bullets drop over distance.'], ['Help', 'Aim assist is on at first. You can turn it off.'], ['Good for', 'Everyone new, and most people coming back.']] },
          { fixed: true, id: 'style-legacy', name: 'Legacy Style', tag: 'Like 2004', text: 'Plays like the original on PlayStation 2.', pic: 'mgs-st08', rows: [['Camera', 'Fixed from above, as it was then.'], ['Aiming', 'In first person, as in the picture, standing still. Bullets fly straight.'], ['Look', 'You can switch on the old color filter.'], ['Good for', 'People who know the original by heart.']] },
        ]} />
        <div className="mg-watch">
          <VideoAt id="ep8hyuEDbw4" at={605} by="Luca Games Channel" title="Both styles side by side" />
          <div><Missable title="Changing the style sends you back">You can change it at any time in the options, but you start the area again from its entrance. Do it right after you walk into a new one.</Missable>
            <p className="mg-how">Starting a game in each style gives a trophy of its own. Start, get the trophy, and go back to the style you like.</p></div>
        </div>
      </Section>
      <Section id="buttons" title="The buttons">
        <div className="mg-bar"><Seg label="Style" items={[['new', 'New Style'], ['old', 'Legacy Style']] as const} value={style} pick={set} /></div>
        <Controller game="mgd" groups={style === 'new' ? NEW : OLD} />
        <p className="aa-note mg-gap">CQC: press it with the stick still to grab a guard, or with a direction to throw him. A throw knocks him out at once.</p>
      </Section>
      <Section id="levels" title="The six levels" sub="Start on Normal. Take Extreme for a second run, with the prizes of the first one."><Levels /></Section>
      <Section id="question" title="The first question" sub="Before the game starts it asks which Metal Gear you like best. Your answer gives you a present right away."><Question /></Section>
      <Section id="fox" title="Fox Hunt in one minute" sub="The online mode. It is free with the game since October 30, 2025.">
        <Jobs big items={[
          { fixed: true, id: 'fox-who', name: 'Who plays', text: 'You choose a disguise and up to four patterns, then drop in.', pic: 'mgs-st12', rows: [['Players', 'Up to 12, in teams of 2.'], ['Friends', 'Only on the same platform. There is no crossplay.'], ['Needs', 'PlayStation Plus or Game Pass on consoles.']] },
          { fixed: true, id: 'fox-capture', name: 'Survival Capture', text: 'The hunt for the frogs.', pic: 'mgs-st11', rows: [['Win by', 'Holding a Kerotan frog when the time runs out.'], ['Rounds', 'Three, with fewer frogs each time.'], ['Tip', 'Give a spare frog to your partner.']] },
          { fixed: true, id: 'fox-intrude', name: 'Survival Intrude', text: 'The hunt for the ducks.', pic: 'mgs-st13', rows: [['Win by', 'Shooting GA-KO ducks and staying in the zones.'], ['Rounds', 'Three, with less room each time.'], ['Tip', 'Be in the next zone early and lie still.']] },
        ]} />
        <div className="mg-watch"><VideoAt id="8ROe5YTMIpc" at={0} by="GamingBolt" title="Fox Hunt explained in eight minutes" /><div className="aa-box mg-pad"><Steps steps={[
          ['Search crates first', 'You start with nothing. Weapons, food and tools lie in crates.'],
          ['Match the ground', 'You pick your pattern from a wheel. Change it each time the ground changes.'],
          ['Use Naked Sense, but not all the time', 'It shows enemies and items close by. It costs stamina, and others can notice you using it.'],
          ['Aim at heads', 'One good headshot decides most fights. Lie still first, then shoot.'],
          ['Stay with your partner', 'Two people see twice as much, and one can cover while the other searches.'],
        ]} /></div></div>
      </Section>
      <Section id="tips" title="Good to know">
        <Tips tips={[
          ['No shop with real money', 'You earn everything by playing: disguises, patterns, emotes and radio lines come from boxes you buy with points from matches.', 'cash'],
          ['Doubles are not wasted', 'Getting the same thing twice makes it better.', 'gift'],
          ['It is not part of the trophies', 'The platinum of Snake Eater Delta needs no online play at all.', 'achievements'],
        ]} />
      </Section>
    </MgPage>
  );
}
