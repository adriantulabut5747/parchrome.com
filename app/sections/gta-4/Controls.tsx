// Resources: every button of the game, drawn as the ones you picked, by where you are.
import { useState } from 'react';
import { Controller, type ControlGroup, Section, Seg } from '~/sections/aaa';
import { GtaGame } from '../gta/GtaGame';

const PLACES: readonly (readonly [name: string, groups: ControlGroup[]])[] = [
  ['On foot', [
    ['Move', [['Run (tap to sprint)', 'cross', 'Shift'], ['Jump or climb', 'square', 'Space'], ['Crouch', 'L3', 'Ctrl'], ['Get in a car', 'triangle', 'F']]],
    ['Fight', [['Aim', 'L2', 'Right_Mouse'], ['Shoot', 'R2', 'Left_Mouse'], ['Take cover', 'R1', 'Q'], ['Reload or hit', 'circle', 'R'], ['Weapon before', 'left', 'Mouse_Wheel'], ['Next weapon', 'right', 'Mouse_Wheel']]],
    ['Phone and people', [['Phone', 'up', 'Up'], ['Zoom the radar', 'down', 'T'], ['Pick up, talk, hail a taxi', 'L1', 'E'], ['Look behind you', 'R3', 'C'], ['Change the view', 'touchpad', 'V']]],
  ]],
  ['In a car', [
    ['Drive', [['Gas', 'R2', 'W'], ['Brake and reverse', 'L2', 'S'], ['Handbrake', 'R1', 'Space'], ['Lean on a bike', 'LS', 'Shift Ctrl']]],
    ['Shoot', [['Shoot out of the window', 'L1', 'Left_Mouse'], ['Next weapon', 'square', 'Q']]],
    ['The car', [['Horn', 'L3', 'G'], ['Next station (hold for off)', 'left', 'Mouse_Wheel'], ['Station before', 'right', 'Mouse_Wheel'], ['Film camera', 'touchpad', 'Caps_Lock'], ['Look behind you', 'R3', 'C'], ['Get out', 'triangle', 'F']]],
  ]],
  ['Helicopter', [
    ['Fly', [['Up', 'R2', 'W'], ['Down', 'L2', 'S'], ['Tilt', 'LS', 'A D'], ['Turn left', 'L1', 'Num_4'], ['Turn right', 'R1', 'Num_6']]],
    ['Forward and shoot', [['Nose down to fly forward, up to brake', 'LS', 'Num_8 Num_2'], ['Guns', 'cross', 'Left_Mouse'], ['Rockets', 'square', 'Shift']]],
  ]],
  ['Fists', [
    ['Hit', [['Lock on', 'L2', 'Right_Mouse'], ['Punch', 'circle', 'Left_Mouse'], ['Other punch', 'triangle', 'R'], ['Kick', 'square', 'Q'], ['Block (move the stick to dodge)', 'cross', 'Space']]],
  ]],
  ['Hidden', [
    ['On foot', [['Aim freely: pull it only half way', 'L2', 'Right_Mouse'], ['Sit in the back of a taxi (hold)', 'triangle', 'F'], ['Set off a bomb', 'left', 'Down']]],
    ['In a car', [['Lights (hold on a controller)', 'square', 'H']]],
  ]],
];
const TIPS = [
  ['Try a mission again', 'When you fail, a message comes on your phone. Open it and press the green button. You start again with what you had, but without the ride there.'],
  ['Skip a taxi ride', 'Tell the driver where to go, then press the button to skip it. It costs a little more.'],
  ['The line on the radar', 'Open the map in the pause menu and put a marker on any place.'],
  ['The menu on a PC', 'The Complete Edition goes straight into your last save. Hold the left Shift key while it starts and you get the menu.'],
] as const;

export function Controls() {
  const [at, set] = useState(PLACES[0][0]);
  return (
    <GtaGame game="gta-4" pic="controls" at="50% 40%" title="Controls" intro="Pick your buttons at the top. Every key on the page changes to yours." noSpoilers sources={[['GTA Wiki: controls for GTA IV', 'https://www.gta.wiki/w/Controls_for_GTA_IV'], ['Gillian’s guide', 'https://gillian-guide.github.io/resources/troubleshooting/']]}>
      <Section id="buttons" title="Every button" sub="One button does different things on foot, in a car and in the air. Hidden has the ones most people miss.">
        <div className="aa-tools"><Seg label="Where you are" items={PLACES.map(([n]) => [n, n] as const)} value={at} pick={set} /></div>
        <Controller game="iv" groups={PLACES.find(p => p[0] === at)![1]} />
      </Section>
      <Section id="tips" title="Things the game says once">
        <ul className="aa-tips">{TIPS.map(([name, text]) => <li key={name} className="aa-box"><b>{name}</b><p>{text}</p></li>)}</ul>
      </Section>
    </GtaGame>
  );
}
