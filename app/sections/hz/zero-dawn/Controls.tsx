// Every button of Zero Dawn, by where you are, drawn as the ones you picked.
import { useState } from 'react';
import { Controller, type ControlGroup, Section, Seg } from '~/sections/aaa';
import { HzPage } from '../core';

const PLACES: readonly (readonly [name: string, groups: ControlGroup[]])[] = [
  ['On foot', [
    ['Move', [['Sprint', 'L3', 'Shift'], ['Jump or climb', 'cross', 'Space'], ['Dodge or roll', 'circle', 'Ctrl'], ['Crouch or slide', 'square', 'C'], ['Pick up, open, talk', 'triangle', 'E'], ['Walk or run', 'LS', 'Caps_Lock']]],
    ['Look', [['Focus', 'R3', 'V'], ['Map, quests and gear', 'touchpad', 'Enter'], ['Pause', 'options', 'Esc']]],
    ['Tools', [['Heal', 'up', 'Q'], ['Use a tool or trap', 'down', 'F'], ['Tool before', 'left', 'Z'], ['Next tool', 'right', 'X']]],
  ]],
  ['In a fight', [
    ['Bow', [['Aim', 'L2', 'Right_Mouse'], ['Shoot', 'L2+R2', 'Right_Mouse+Left_Mouse'], ['Slow down time', 'L2+R3', 'Right_Mouse+Shift'], ['Reload', 'L2+R1', 'R'], ['Weapons and ammo (hold)', 'L1', 'Tab']]],
    ['Spear', [['Light hit', 'R1', 'Left_Mouse'], ['Heavy hit', 'R2', 'Shift+Left_Mouse'], ['Dodge or roll', 'circle', 'Ctrl']]],
    ['Stay alive', [['Heal', 'up', 'Q'], ['Use a tool or trap', 'down', 'F']]],
  ]],
  ['On a mount', [
    ['Ride', [['Get on or off', 'triangle', 'E'], ['Faster (tap again)', 'cross', 'Shift'], ['Slower, then stop', 'circle', 'Ctrl'], ['Light hit', 'R1', 'Left_Mouse'], ['Heavy hit', 'R2', 'Shift+Left_Mouse'], ['Keep the camera on a machine', 'R3', '']]],
  ]],
];
/** Keyboard only: no controller button does these. */
const KEYS = [['1 to 4', 'Your four weapons'], ['G', 'Save anywhere, but not in a fight'], ['H', 'Hold it to see your quest and markers'], ['I', 'Inventory'], ['M', 'Map'], ['O', 'Crafting'], ['K', 'Skills'], ['J', 'Quests'], ['N', 'Notebook']] as const;
const TIPS = [
  ['See your quest again', 'Touch the touchpad, don’t press it. On a keyboard hold H.'],
  ['Craft in the middle of a fight', 'Hold the weapon wheel. Time slows down, and you can make ammo right there.'],
  ['Ride faster', 'Tap the button a few times. Each tap is one step faster, and dodge takes one step off.'],
] as const;

export function Controls() {
  const [at, set] = useState(PLACES[0][0]);
  return (
    <HzPage game="zero-dawn" checked="2026-12-29" title="Controls" art={3} at="50% 30%" intro="Pick your buttons at the top. Every key on the page changes to yours." noSpoilers
      sources={[['Gamepressure: controls and keys', 'https://www.gamepressure.com/horizon-zero-dawn/controls-keybinds-interface/z997de'], ['StrategyWiki: controls', 'https://strategywiki.org/wiki/Horizon_Zero_Dawn/Controls']]}>
      <Section id="buttons" title="Every button" sub="One button does different things on foot, in a fight and on a mount.">
        <div className="aa-tools"><Seg label="Where you are" items={PLACES.map(([n]) => [n, n] as const)} value={at} pick={set} /></div>
        <Controller game="hzd" groups={PLACES.find(p => p[0] === at)![1]} />
        <p className="aa-note">The keyboard is the one of the Complete Edition on PC. We found no proof that every key is the same in the Remastered, so look under Settings, Controls if one is off.</p>
      </Section>
      <Section id="keys" title="More keys on a keyboard" sub="No controller button does these.">
        <ul className="hz-keys">{KEYS.map(([k, what]) => <li key={k} className="aa-box"><kbd>{k}</kbd>{what}</li>)}</ul>
      </Section>
      <Section id="tips" title="Things the game says once"><ul className="aa-tips">{TIPS.map(([name, text]) => <li key={name} className="aa-box"><b>{name}</b><p>{text}</p></li>)}</ul></Section>
    </HzPage>
  );
}
