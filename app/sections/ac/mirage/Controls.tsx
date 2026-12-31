// Controls: the whole pad and keyboard for the place you are in, then the keys that only a keyboard has.
import { useState } from 'react';
import { Controller, type ControlGroup, Section, Seg } from '~/sections/aaa';
import { AcPage } from '../core';
import '../valhalla/resources.css';

const PLACES: readonly (readonly [name: string, groups: ControlGroup[]])[] = [
  ['On foot', [
    ['Move', [['Sprint', 'L3', 'Shift'], ['Climb and jump', 'cross', 'Space'], ['Crouch, climb down, dive', 'circle', 'C'], ['Follow the road (on a mount)', 'square', 'Z']]],
    ['Look and find', [['Eagle Vision (hold)', 'left', 'V'], ['Send Enkidu, the eagle', 'up', 'B'], ['Take, talk, pick a pocket', 'triangle', 'E'], ['Focus the camera', 'R3', 'Middle_Mouse']]],
    ['Useful', [['Whistle (hold for your mount)', 'right', 'X'], ['Drink an elixir', 'down', 'H'], ['Photo mode', 'L3+R3', 'F3'], ['Pause', 'options', 'Esc']]],
  ]],
  ['In a fight', [
    ['Hit', [['Light attack', 'R1', 'Left_Mouse'], ['Heavy attack (hold)', 'R1', 'Shift+Left_Mouse'], ['Assassinate', 'R1', 'F'], ['Kick', 'triangle', 'E']]],
    ['Stay alive', [['Parry', 'L1', 'Q'], ['Dodge (twice to roll)', 'square', 'Alt'], ['Drink an elixir', 'down', 'H'], ['Look at one enemy', 'R3', 'Middle_Mouse']]],
  ]],
  ['Tools and Focus', [
    ['Tools', [['Pick a tool (hold)', 'R2', 'G'], ['Aim', 'L2', 'Right_Mouse'], ['Throw', 'L2+R2', 'Right_Mouse+Left_Mouse']]],
    ['Assassin’s Focus', [['Start it', 'R3', 'R'], ['Mark a person', 'R1', 'Left_Mouse'], ['Strike them all', 'cross', 'Space'], ['Leave', 'circle', 'C']]],
  ]],
  ['As the eagle', [
    ['Enkidu', [['Fly, and come back', 'up', 'B'], ['Put a marker', 'cross', 'Left_Mouse'], ['Take all markers away', 'square', 'C'], ['Hang still in the air', 'L2', 'Right_Mouse'], ['Fly faster', 'R2', 'Space'], ['Hide the icons', 'L1', 'E'], ['What is in this area', 'R3', 'R']]],
  ]],
];
const KEYS: readonly (readonly [string, readonly (readonly [string, string])[]])[] = [
  ['Menus', [['M', 'Map'], ['I', 'Inventory'], ['Y', 'Skills'], ['U', 'Tools'], ['O', 'Investigation'], ['Tab', 'Contracts'], ['P', 'Codex']]],
  ['Throw without aiming', [['1', 'Trap'], ['2', 'Smoke bomb'], ['3', 'Noisemaker'], ['4', 'Blowdart'], ['5', 'Throwing knife']]],
  ['On the way', [['Ctrl', 'Walk'], ['T', 'Torch'], ['K', 'Let the time pass'], ['Enter', 'Movie camera']]],
  ['Your game', [['F5', 'Quick save'], ['F9', 'Quick load'], ['F1', 'Frames per second'], ['F3', 'Photo mode']]],
];
const TIPS = [
  ['Yellow you parry, red you dodge', 'An attack that glows gold can be parried, and then you can kill with one hit. A red one goes through: get out of the way.'],
  ['Hit guards from behind', 'Heavy armor stops your blade from the front. Dodge around, then strike the back.'],
  ['Focus is filled by quiet kills', 'Every kill nobody sees fills one part of the bar. Then you can mark several people and strike them all in a moment.'],
  ['Let Enkidu look first', 'If the eagle turns around at a place, an archer is watching the sky. Take him out and it can fly there.'],
  ['Free Jump is off at the start', 'Turn it on in the gameplay options. There is a Modern set of buttons that goes with it.'],
  ['People point at you? Tear down a poster', 'Every wanted poster you pull off a wall makes the guards forget you a little. A town crier does it for a token.'],
] as const;

export function ControlsPage() {
  const [at, set] = useState(PLACES[0][0]);
  return (
    <AcPage game="mirage" checked="2026-12-30" title="Controls" art="controls" at="50% 40%" noButtons noSpoilers intro="Every button, for a controller and for a keyboard."
      sources={[['WhatIfGaming', 'https://whatifgaming.com/assassins-creed-mirage-all-controls-list/'], ['Frondtech: the keyboard', 'https://frondtech.com/assassins-creed-ac-mirage-pc-keyboard-controls-and-key-bindings/'], ['Gamepressure', 'https://www.gamepressure.com/assassins-creed-mirage/controls/z711014'], ['Shortcut Posters: the keyboard', 'https://shortcutposters.com/games/assassins-creed-mirage/'], ['Ubisoft: update 1.1.0', 'https://www.ubisoft.com/en-us/game/assassins-creed/news/1MJugDnnhNpzaXZBkAQbXt/ac-mirage-title-update-110-release-notes'], ['Ubisoft: update 1.1.1', 'https://www.ubisoft.com/en-us/game/assassins-creed/news/6lwuoJeJbHTyxSX5DklbjU/ac-mirage-title-update-111-release-notes']]}>
      <Section id="buttons" title="Every button" sub="Pick your buttons at the top. Every key on the page changes to yours.">
        <div className="aa-tools"><Seg label="Where you are" items={PLACES.map(([n]) => [n, n] as const)} value={at} pick={set} /></div>
        <Controller game="acm" groups={PLACES.find(p => p[0] === at)![1]} />
        <p className="aa-note">These are the ones the game started with. Update 1.1.1 changed the parry key on the keyboard and doesn’t say to which one: if Q does nothing, look in Options, Controls.</p>
      </Section>
      <Section id="keys" title="More keys on a keyboard" sub="On a controller, these are in the menu or on the wheel of tools.">
        <div className="va-keys">{KEYS.map(([name, list]) => <div key={name}><h3>{name}</h3><dl>{list.map(([k, what]) => <div key={k}><dt>{k}</dt><dd>{what}</dd></div>)}</dl></div>)}</div>
      </Section>
      <Section id="tips" title="Things the game says once"><ul className="aa-tips">{TIPS.map(([name, text]) => <li key={name} className="aa-box"><b>{name}</b><p>{text}</p></li>)}</ul></Section>
    </AcPage>
  );
}
