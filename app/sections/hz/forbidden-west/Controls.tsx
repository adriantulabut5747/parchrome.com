// Every button of Forbidden West, by where you are, drawn as the ones you picked.
import { useState } from 'react';
import { Controller, type ControlGroup, Section, Seg } from '~/sections/aaa';
import { HzPage } from '../core';

const PLACES: readonly (readonly [name: string, groups: ControlGroup[]])[] = [
  ['On foot', [
    ['Move', [['Sprint', 'L3', 'Shift'], ['Jump or grapple', 'cross', 'Space'], ['Dodge', 'circle', 'Ctrl'], ['Crouch or slide', 'square', 'C'], ['Pick up, open, talk', 'triangle', 'E']]],
    ['Look', [['Focus', 'R3', 'V'], ['Menu and map', 'touchpad', 'Tab'], ['Pause', 'options', 'Esc']]],
    ['Tools', [['Heal (hold to refill)', 'up', 'Q'], ['Use a tool (hold for the Hunter’s Kit)', 'down', 'R'], ['Tool before', 'left', 'Z'], ['Next tool', 'right', 'X']]],
  ]],
  ['In a fight', [
    ['Bow', [['Aim', 'L2', 'Right_Mouse'], ['Shoot', 'L2+R2', 'Right_Mouse+Left_Mouse'], ['Slow down time', 'L2+R3', 'Right_Mouse+Shift'], ['Weapon technique', 'L2+R1', 'Middle_Mouse'], ['Weapons (hold)', 'L1', 'F']]],
    ['Spear', [['Light hit', 'R1', 'Left_Mouse'], ['Heavy hit', 'R2', 'G'], ['Dodge', 'circle', 'Ctrl']]],
    ['Big moments', [['Valor Surge', 'L1+R1', 'F+Space'], ['Heal', 'up', 'Q'], ['Other technique', 'right', 'X']]],
  ]],
  ['In the air and water', [
    ['Air', [['Open the Shieldwing', 'square', 'Space'], ['Close it, or dive', 'circle', 'Ctrl'], ['Pullcaster', 'L2+triangle', 'Right_Mouse+E']]],
    ['Water', [['Swim up', 'cross', 'Space'], ['Swim down', 'square', 'C']]],
  ]],
  ['On a mount', [
    ['Ride', [['Get on or off', 'square', 'E'], ['Faster', 'cross', 'Shift'], ['Brake', 'circle', 'Ctrl'], ['Light hit', 'R1', 'Left_Mouse'], ['Heavy hit', 'R2', 'G']]],
  ]],
];
const TIPS = [
  ['Aloy dodges by herself on a keyboard', 'Two quick taps on a move key count as a dodge. Turn off Double Tap to Dodge under Settings, Mouse & Keyboard. It isn’t in the list of keys but further down.'],
  ['The Pullcaster, step by step', 'Aim, press the button once to take it out, then hold the shoot button to pull.'],
  ['A higher launch from a grapple', 'Press dodge at the end of the pull. Aloy lets go and flies up, high enough for the Shieldwing.'],
  ['Flying with a keyboard', 'S climbs and W dives. Space goes straight up, Shift is faster, Ctrl brakes. Hold E to jump off.'],
  ['See the markers again', 'Swipe up on the touchpad. The screen shows your quest and what is around you for a moment.'],
  ['Hold a button or press it once', 'The settings let you choose for sprint, aiming and more. It also has a switch to change the sticks around.'],
] as const;

export function Controls() {
  const [at, set] = useState(PLACES[0][0]);
  return (
    <HzPage game="forbidden-west" checked="2026-12-29" title="Controls" art={2} intro="Pick your buttons at the top. Every key on the page changes to yours." noSpoilers
      sources={[['Gamepressure: controls', 'https://www.gamepressure.com/horizon-forbidden-west/controls/z4f626'], ['Samurai Gamers: controls', 'https://samurai-gamers.com/horizon-forbidden-west/game-controls-38/'], ['Gamer Tweak: controls', 'https://gamertweak.com/controls-forbidden-west'], ['StrategyWiki: controls', 'https://strategywiki.org/wiki/Horizon_Forbidden_West/Controls'], ['Nixxes: patch 1.5.80', 'https://support.nixxes.com/hc/en-us/articles/48738705084691']]}>
      <Section id="buttons" title="Every button" sub="One button does different things on foot, in a fight, in the air and on a mount.">
        <div className="aa-tools"><Seg label="Where you are" items={PLACES.map(([n]) => [n, n] as const)} value={at} pick={set} /></div>
        <Controller game="hfw" groups={PLACES.find(p => p[0] === at)![1]} />
        <p className="aa-note">These are the ones the game starts with. You can change them in the settings.</p>
      </Section>
      <Section id="tips" title="Things the game says once"><ul className="aa-tips">{TIPS.map(([name, text]) => <li key={name} className="aa-box"><b>{name}</b><p>{text}</p></li>)}</ul></Section>
    </HzPage>
  );
}
