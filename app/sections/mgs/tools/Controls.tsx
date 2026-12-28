// Resources: every button of both games, drawn as the ones you picked.
import { useState } from 'react';
import { Controller, type ControlGroup, Section, Seg } from '~/sections/aaa';
import { MgPage, Tabs, useWhich } from '../core';
import { L, read } from '../guides/bits';
import { NEW, OLD } from './Styles';

const KEYS_V: ControlGroup[] = [
  ['Shoot', [['Aim', 'L2', 'Right_Mouse'], ['Shoot, or grab when you are close', 'R2', 'Left_Mouse'], ['Reload. Hold to pick up a body', 'circle', 'R'], ['Zoom while aiming', 'R3', 'V']]],
  ['Move', [['Crouch. Hold to lie down', 'cross', 'C'], ['Quick dive', 'square', 'Space'], ['Run', 'L3', 'Shift']]],
  ['Weapons and items', [['Big gun, back or hip', 'up', '1'], ['Pistol or Fulton arm', 'down', '2'], ['Things to throw or place', 'right', '3'], ['Items', 'left', '4']]],
  ['Look and talk', [['Action', 'triangle', 'E'], ['Binoculars', 'R1', 'F'], ['Radio. Hold for orders to your buddy', 'L1', 'Q'], ['iDroid: map, drops, missions', 'touchpad', 'Tab']]],
];

export function Controls() {
  const [which, pick] = useWhich(), v = which === 'v', [style, set] = useState<'new' | 'old'>('new');
  return (
    <MgPage key={which} title="Controls" art={v ? 'v3' : 'd4'} at="50% 45%" tabs={<Tabs which={which} pick={pick} />} sources={v ? read('vKeys') : read('dKeys')} noSpoilers
      intro="Pick your buttons at the top. Every key on the page changes to yours.">
      {v ? <Section id="buttons" title="Every button"><Controller game="mgv" groups={KEYS_V} /></Section> : <Section id="buttons" title="Every button" sub={<>The game starts in New Style. Legacy Style is like the original on PlayStation 2. <L at="tools/styles">Which one to pick</L>.</>}>
        <div className="aa-tools"><Seg label="Style" items={[['new', 'New Style'], ['old', 'Legacy Style']] as const} value={style} pick={set} /></div>
        <Controller game="mgd" groups={style === 'new' ? NEW : OLD} />
      </Section>}
    </MgPage>
  );
}
