// Resources: every button of the game, drawn as the ones you picked, by where you are.
import { useState } from 'react';
import { Controller, type ControlGroup, Section, Seg } from '~/sections/aaa';
import { GtaPage } from '../GtaPage';

const PLACES: readonly (readonly [name: string, groups: ControlGroup[]])[] = [
  ['On foot', [
    ['Move', [['Run (tap to sprint)', 'cross', 'Shift'], ['Jump or climb', 'square', 'Space'], ['Sneak', 'L3', 'Ctrl'], ['Get in a car', 'triangle', 'F']]],
    ['Fight', [['Aim', 'L2', 'Right_Mouse'], ['Shoot', 'R2', 'Left_Mouse'], ['Take cover', 'R1', 'Q'], ['Reload or hit', 'circle', 'R'], ['Weapon wheel (hold)', 'L1', 'Tab']]],
    ['Phone and people', [['Phone', 'up', 'Up'], ['Change character (hold)', 'down', 'Alt']]],
  ]],
  ['In a car', [
    ['Drive', [['Gas', 'R2', 'W'], ['Brake and reverse', 'L2', 'S'], ['Handbrake', 'R1', 'Space']]],
    ['Shoot', [['Aim out of the window', 'L1', 'Right_Mouse'], ['Shoot out of the window', 'L1+R1', 'Left_Mouse']]],
    ['The car', [['Horn or siren', 'L3', 'E'], ['Lights', 'right', 'H'], ['Radio (hold for the wheel)', 'left', 'Q']]],
  ]],
  ['In the air', [
    ['Fly', [['Up, or more speed', 'R2', 'W'], ['Down, or less speed', 'L2', 'S'], ['Turn left', 'L1', 'A'], ['Turn right', 'R1', 'D']]],
    ['Tilt and land', [['Nose down and up', 'LS', 'Num_8 Num_5'], ['Roll', 'LS', 'Num_4 Num_6'], ['Landing gear', 'L3', 'G']]],
  ]],
  ['Hidden', [
    ['In a fight', [['Special ability', 'L3+R3', 'Caps_Lock'], ['Throw a grenade while you aim', 'L2+left', 'G'], ['Set off sticky bombs', 'left', 'G'], ['Combat roll', 'L2+square', 'Right_Mouse+Space']]],
    ['In a car', [['Duck in a car', 'cross', 'X'], ['Open or close the roof, standing still (hold)', 'right', 'H'], ['Film camera in a car', 'circle', 'R']]],
    ['Anywhere', [['Look behind you', 'R3', 'C'], ['Call a taxi', 'right', 'E'], ['Change the view, first person too', 'touchpad', 'V']]],
  ]],
];
const MENUS = [
  ['Set your own marker', 'Open the map and press the button on any place. The yellow or purple line shows the way.'],
  ['Skip a taxi ride', 'You can also skip most of a drive with a friend by calling a taxi for both of you.'],
  ['Replay a mission', 'It is in the pause menu, under Game. You keep the better medal.'],
  ['Quicksave', 'Use the phone. It works on the PC, PS4, PS5 and Xbox One versions and newer.'],
] as const;

export function Shortcuts() {
  const [at, set] = useState(PLACES[0][0]);
  return (
    <GtaPage pic="shortcuts" at="50% 50%" title="Controls" intro="Pick your buttons at the top. Every key on the page changes to yours." noSpoilers
      sources={[['StrategyWiki: controls', 'https://strategywiki.org/wiki/Grand_Theft_Auto_V/Controls'], ['GTA Wiki: controls', 'https://www.gta.wiki/w/Controls_for_GTA_V'], ['GTA BOOM: PC keys', 'https://www.gtaboom.com/gta-5-pc-keyboard-controls-guide/']]}>
      <Section id="buttons" title="Every button" sub="One button does different things on foot, in a car and in the air. Hidden has the ones most people miss.">
        <div className="aa-tools"><Seg label="Where you are" items={PLACES.map(([n]) => [n, n] as const)} value={at} pick={set} /></div>
        <Controller game="gta" groups={PLACES.find(p => p[0] === at)![1]} />
      </Section>
      <Section id="menus" title="Menus that save time">
        <ul className="aa-tips">{MENUS.map(([name, text]) => <li key={name} className="aa-box"><b>{name}</b><p>{text}</p></li>)}</ul>
      </Section>
    </GtaPage>
  );
}
