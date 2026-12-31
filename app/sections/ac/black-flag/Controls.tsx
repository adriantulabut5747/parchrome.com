// Controls: the whole pad and keyboard for the place you are in, then the keys and moves the game says once.
import { useState } from 'react';
import { Controller, type ControlGroup, Section, Seg } from '~/sections/aaa';
import { AcPage } from '../core';
import '../valhalla/resources.css';

const PLACES: readonly (readonly [name: string, groups: ControlGroup[]])[] = [
  ['On foot', [
    ['Move', [['Sprint', 'L3', 'Shift'], ['Climb up, jump (hold)', 'cross', 'Space'], ['Climb down (hold)', 'circle', 'Ctrl'], ['Crouch', 'square', 'C'], ['Hood up or down', 'left', 'T']]],
    ['Look and find', [['Eagle Vision (hold)', 'R3', 'V'], ['Open, take, talk', 'triangle', 'E'], ['Map', 'touchpad', 'M'], ['Show the way (hold)', 'up', 'Z']]],
    ['Useful', [['Heal', 'up', 'Z'], ['Whistle (hold to pass the time)', 'right', 'X'], ['Smoke bomb (hold to throw coins)', 'down', 'G'], ['Pause', 'options', 'Esc'], ['Photo mode', 'L3+R3', 'F3']]],
  ]],
  ['In a fight', [
    ['Hit', [['Attack (hold for a heavy one)', 'R1', 'Left_Mouse'], ['Takedown', 'triangle', 'E'], ['Kick', 'R2+square', '1'], ['Sweep', 'R2+cross', '2'], ['Smoke bomb', 'down', 'G']]],
    ['Pistols and tools', [['Aim', 'L2', 'Right_Mouse'], ['Shoot', 'L2+R2', 'Left_Mouse'], ['Quick shot', 'R2+triangle', '3'], ['Pull with the rope dart', 'R2+circle', '4'], ['Reload', 'L2+triangle', 'R']]],
    ['Stay alive', [['Parry', 'L1', 'Q'], ['Dodge (twice to roll)', 'circle', 'Alt'], ['Look at one enemy', 'R3', 'Middle_Mouse'], ['Heal', 'up', 'Z']]],
  ]],
  ['On the Jackdaw', [
    ['Sail', [['Steer', 'ls', 'A+D'], ['More sail (hold for all)', 'cross', 'W'], ['Less sail (hold for none)', 'circle', 'S'], ['Sail by itself (hold)', 'triangle', 'E'], ['Show the way (hold)', 'up', 'Z']]],
    ['Fight', [['Aim the cannons', 'L2', 'Right_Mouse'], ['Fire', 'R2', 'Left_Mouse'], ['Other kind of shot, while you aim', 'triangle', 'E'], ['Aim the mortar (hold)', 'L1', 'Q'], ['Swivel guns (hold)', 'R1', 'Shift']]],
    ['Stay afloat', [['Brace (hold)', 'square', 'Space'], ['Ram Dash', 'L1+R1', 'R'], ['Spyglass', 'R3', 'F']]],
    ['Songs', [['Pick a song (hold)', 'down', 'C'], ['Singing on or off', 'right', 'V'], ['Hints', 'L3', 'X']]],
  ]],
  ['Under water', [
    ['Swim', [['Down (hold)', 'circle', 'Ctrl'], ['Up (hold)', 'cross', 'Space'], ['Fast', 'L3', 'Shift'], ['Eagle Vision (hold)', 'R3', 'V'], ['Open chests', 'triangle', 'E']]],
  ]],
];
const KEYS: readonly (readonly [string, readonly (readonly [string, string])[]])[] = [
  ['Menus', [['I', 'Inventory'], ['O', 'Quests'], ['P', 'Codex'], ['J', 'The Jackdaw']]],
  ['Pick a tool', [['1', 'Pistols'], ['2', 'Rope dart'], ['3', 'Smoke bombs'], ['4', 'Blowpipe']]],
  ['On the way', [['Tab', 'Location Tracker'], ['B', 'Walk or run by itself'], ['Ctrl', 'Walk slowly (hold)'], ['F2', 'Frames per second']]],
  ['Spyglass', [['F', 'Take it out'], ['Wheel', 'Closer and further'], ['Left mouse', 'Mark a ship']]],
];
const TIPS = [
  ['Break their defense, then finish', 'Every enemy has a bar for defense. Hits, a parry, a kick into a wall or a quick shot empty it. Then press takedown.'],
  ['Brutes can’t be parried', 'Dodge, then shoot them with a quick shot. That breaks their defense at once.'],
  ['A rope dart stops a gunner', 'Pull him while he aims. It works on bosses too.'],
  ['Don’t do the same thing twice', 'Enemies learn. Wait for a parry too often and they use hits nobody can block.'],
  ['The sword decides the heavy hit', 'A rapier stabs one enemy, a cutlass sweeps through several, and pistol swords fire two shots.'],
  ['Look before you board', 'The spyglass shows what a ship carries. Boarding gives twice as much as sinking.'],
] as const;

export function ControlsPage() {
  const [at, set] = useState(PLACES[0][0]);
  return (
    <AcPage game="black-flag" checked="2026-12-30" title="Controls" art="controls" at="50% 35%" noSpoilers intro="Every button on foot, in a fight, on the Jackdaw and under water, for a controller and for a keyboard."
      sources={[['Shacknews: controls and keys', 'https://www.shacknews.com/article/149927/assassins-creed-black-flag-resynced-controls'], ['Prima Games: complete controls', 'https://primagames.com/tips/assassins-creed-black-flag-resynced-complete-controls-pc-controllers'], ['Ubisoft on Steam: how fights work, and the naval deep dive', 'https://store.steampowered.com/news/app/3751950']]}>
      <Section id="buttons" title="Every button" sub="Pick your buttons at the top. Every key on the page changes to yours.">
        <div className="aa-tools"><Seg label="Where you are" items={PLACES.map(([n]) => [n, n] as const)} value={at} pick={set} /></div>
        <Controller game="acb" groups={PLACES.find(p => p[0] === at)![1]} />
        <p className="aa-note">These are the ones the game starts with. You can change every one of them in the options.</p>
      </Section>
      <Section id="keys" title="More keys on a keyboard" sub="On a controller, most of these are in the menus or on the arrows while you hold L2.">
        <div className="va-keys">{KEYS.map(([name, list]) => <div key={name}><h3>{name}</h3><dl>{list.map(([k, what]) => <div key={k}><dt>{k}</dt><dd>{what}</dd></div>)}</dl></div>)}</div>
      </Section>
      <Section id="tips" title="Things the game says once"><ul className="aa-tips">{TIPS.map(([name, text]) => <li key={name} className="aa-box"><b>{name}</b><p>{text}</p></li>)}</ul></Section>
    </AcPage>
  );
}
