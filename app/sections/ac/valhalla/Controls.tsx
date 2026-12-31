// Controls: the whole pad and keyboard for the place you are in, then the moves the game says once.
import { useState } from 'react';
import { Controller, type ControlGroup, Section, Seg } from '~/sections/aaa';
import { AcPage } from '../core';
import './resources.css';

const PLACES: readonly (readonly [name: string, groups: ControlGroup[]])[] = [
  ['On foot', [
    ['Move', [['Sprint', 'L3', 'Shift'], ['Climb, jump, swim up', 'cross', 'Space'], ['Dodge (hold to roll)', 'square', 'Alt'], ['Crouch, climb down, dive', 'circle', 'C']]],
    ['Look and find', [['Odin’s Sight (hold)', 'R3', 'V'], ['Send the raven', 'up', 'V'], ['Open, take, talk', 'triangle', 'E'], ['Map', 'touchpad', 'M']]],
    ['Useful', [['Eat and heal', 'right', 'H'], ['Whistle (hold for your mount)', 'left', 'X'], ['Quick wheel (hold)', 'down', 'G'], ['Pause', 'options', 'Esc'], ['Photo mode', 'L3+R3', 'F3']]],
  ]],
  ['In a fight', [
    ['Hit', [['Light attack', 'R1', 'Left_Mouse'], ['Heavy attack', 'R2', 'Shift+Left_Mouse'], ['Assassinate', 'R1', 'F'], ['Block and parry', 'L1', 'Q']]],
    ['Bow and powers', [['Aim', 'L2', 'Right_Mouse'], ['Shoot', 'L2+R2', 'Right_Mouse+Left_Mouse'], ['Powers (hold, then pick one)', 'R2', '1'], ['Bow powers (hold, then pick one)', 'L2', 'Right_Mouse+1']]],
    ['Stay alive', [['Dodge (hold to roll)', 'square', 'Alt'], ['Look at one enemy', 'R3', 'Middle_Mouse'], ['Eat and heal', 'right', 'H']]],
  ]],
  ['On a mount', [
    ['Ride', [['Call it (hold)', 'left', 'X'], ['Gallop', 'L3', 'Shift'], ['Get off (hold)', 'circle', 'C'], ['Send the raven', 'up', 'V']]],
  ]],
];
const KEYS: readonly (readonly [string, readonly (readonly [string, string])[]])[] = [
  ['Menus and saves', [['I', 'Inventory'], ['Y', 'Skills'], ['U', 'Abilities'], ['Tab', 'Quests'], ['O', 'The Order'], ['F5', 'Quick save'], ['F9', 'Quick load']]],
  ['On the way', [['Z', 'Follow the road or river (hold)'], ['B', 'Hood and disguise'], ['T', 'Torch'], ['J', 'Call the longship, or hold for the horn'], ['Enter', 'Movie camera (hold)'], ['F1', 'Frames per second']]],
  ['The raven', [['V', 'Send it, and come back'], ['Space', 'Fly faster'], ['Right mouse', 'Hang still in the air (hold)'], ['Left mouse', 'Put a marker'], ['C', 'Take all markers away (hold)']]],
  ['The longship', [['Space', 'Open or close the sail'], ['R', 'Start, change or stop a song'], ['T', 'Another story'], ['Q', 'Crew takes cover (hold)'], ['Z', 'Follow the river (hold)']]],
];
const TIPS = [
  ['Red light means dodge', 'You can’t parry an attack that glows red. Step to the side, then hit back.'],
  ['Shoot the yellow spots', 'Aim the bow and the weak points light up. Hit all of them and the enemy is stunned.'],
  ['Press R3 on a stunned enemy', 'It does a brutal finishing hit. On a keyboard the game shows the key over the enemy.'],
  ['No strength left? Hit lightly', 'Light attacks that land fill the bar. Heavy attacks, dodges and misses empty it.'],
  ['The quick wheel holds the small things', 'The torch, your hood, the fishing line, the horn, the longship and a rest to pass the time.'],
  ['The raven doesn’t mark enemies', 'That was Odyssey. In Valhalla you find them with Odin’s Sight, on the ground.'],
] as const;

export function ControlsPage() {
  const [at, set] = useState(PLACES[0][0]);
  return (
    <AcPage game="valhalla" checked="2026-12-29" title="Controls" art="controls" at="50% 35%" noButtons noSpoilers intro="Every button, for a controller and for a keyboard."
      sources={[['Outsider Gaming', 'https://outsidergaming.com/assassins-creed-valhalla-complete-controls-guide-for-pc-ps4-ps5-xbox-one-and-xbox-series-x/'], ['Magic Game World', 'https://www.magicgameworld.com/?p=47160'], ['Shacknews: PlayStation', 'https://www.shacknews.com/article/121398/playstation-controls-assassins-creed-valhalla'], ['Shacknews: Xbox', 'https://www.shacknews.com/article/121402/xbox-controls-assassins-creed-valhalla'], ['Gamer Tweak', 'https://gamertweak.com/assassins-creed-valhalla-controls'], ['Twinfinite: stun attacks', 'https://twinfinite.net/guides/assassins-creed-valhalla-stun-enemies/']]}>
      <Section id="buttons" title="Every button" sub="Pick your buttons at the top. Every key on the page changes to yours.">
        <div className="aa-tools"><Seg label="Where you are" items={PLACES.map(([n]) => [n, n] as const)} value={at} pick={set} /></div>
        <Controller game="acv" groups={PLACES.find(p => p[0] === at)![1]} />
        <p className="aa-note">These are the ones the game starts with. You can change them in the settings.</p>
      </Section>
      <Section id="keys" title="More keys on a keyboard" sub="On a controller, most of these are on the quick wheel or in the menu.">
        <div className="va-keys">{KEYS.map(([name, list]) => <div key={name}><h3>{name}</h3><dl>{list.map(([k, what]) => <div key={k}><dt>{k}</dt><dd>{what}</dd></div>)}</dl></div>)}</div>
      </Section>
      <Section id="tips" title="Things the game says once"><ul className="aa-tips">{TIPS.map(([name, text]) => <li key={name} className="aa-box"><b>{name}</b><p>{text}</p></li>)}</ul></Section>
    </AcPage>
  );
}
