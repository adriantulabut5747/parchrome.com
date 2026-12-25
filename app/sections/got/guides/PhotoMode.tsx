import { Btn, Tips } from '~/sections/aaa';
import { ART, Fig, Go, GotGuide } from '../core';

const SPOTS: [string, string][] = [
  ['The Golden Forest and Golden Temple', 'Izuhara. Yellow leaves around a temple pagoda; the spot most guides name first.'],
  ['Golden Summit', 'Above the Golden Forest. One of the widest views in the game, with a shrine climb to the top.'],
  ['Castle Kaneda at sunset', 'Izuhara. Blue flowers on the hill and Mongol ships out at sea.'],
  ['Father’s Grave by Omi Village', 'Toyotama. Red maples around a lake.'],
  ['Benkei’s Fall', 'A waterfall with a bridge across it.'],
  ['Scarlet Rock Shrine', 'Toyotama. A shrine in a sea of red flowers.'],
  ['The snowy shrines of Jogaku', 'Kamiagata. Frost Cliff and Snowlit Peak, white on white.'],
];

export function PhotoMode() {
  return (
    <GotGuide title="Photo Mode and spots" art={ART('haiku')} noSpoilers sources={[2, 44, 12, 41, 7, 42]}
      intro="What each Photo Mode setting does, how to get sharp shots, and the places worth the ride."
      lead={<p><b>In short:</b> open Photo Mode with <Btn ps="right" pc="P" />, turn the moving world off for a sharp still, use the wind to move the cape and the grass, and set the time of day yourself.</p>}
      parts={[
        { id: 'settings', title: 'What you can change', body: <><Fig k="kurosawa" note="The black and white look with film grain." /><ul>
          <li><b>The camera:</b> focal length, tilt, depth of field and focus distance.</li>
          <li><b>The look:</b> color presets, black and white among them, and how strong they are; exposure.</li>
          <li><b>The world:</b> time of day, weather, clouds, wind speed and direction, and whether the world keeps moving.</li>
          <li><b>Jin:</b> the look on his face.</li>
          <li><b>Moving shots:</b> a camera path through several points, for video.</li>
        </ul></> },
        { id: 'tips', title: 'Tips for better shots', body: <><Fig k="rope" note="A color filter can turn the whole sky red." /><Tips tips={[
          ['Stop the world', 'Turn the moving world off and nothing blurs.'],
          ['Wind does the work', 'Point the wind across Jin to throw his cape and the grass in one direction.'],
          ['Golden hour', 'Set the sun low; the game’s colors shine at sunrise and sunset.'],
          ['Hide the screen', 'On PC, the Toggle HUD mod clears everything with one key. It is on our mods page.'],
        ]} /></> },
        { id: 'spots', title: 'Places worth the ride', body: <ul>{SPOTS.map(([a, b]) => <li key={a}><b>{a}:</b> {b}</li>)}</ul> },
        { id: 'trophy', title: 'The trophy', body: <p>Change anything in a Photo Mode shot and you get <b>A Moment in Time</b>. It is part of the platinum, on our <Go href="tools/checklist">trophy list</Go>.</p> },
      ]} />
  );
}
