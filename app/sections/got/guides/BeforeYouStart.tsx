import { Btn, Tips } from '~/sections/aaa';
import { ART, Fig, Go, GotGuide } from '../core';

export function BeforeYouStart() {
  return (
    <GotGuide title="Before you start" art={ART('bridge')} noSpoilers sources={[9, 45, 59, 73, 75, 51]}
      intro="Ten things worth knowing in the first hour. No story spoilers."
      lead={<p><b>In short:</b> play the opening story missions before you wander, wait for the enemy instead of mashing, and follow the wind. Nothing in the game can be missed for good.</p>}
      parts={[
        { id: 'tips', title: 'Ten short tips', body: <><Fig k="grass" /><Tips tips={[
          ['Do the first story missions first', 'The opening is narrow on purpose. It hands you the bow, the grappling hook and your first allies.'],
          ['Wait, then strike', 'Fights reward patience. Block, parry when an attack flashes, then counter. Mashing gets you killed.'],
          ['Blue means parry', 'An attack with a blue glint can be parried. A red or orange one cannot be blocked at all: dodge it.'],
          ['Follow the wind', <>There is no on-screen arrow. Swipe up on the touchpad, or press <Btn ps="touchpad" pc="G" />, and the wind blows toward where you are going.</>],
          ['Golden birds and foxes', 'A golden bird leads you to something worth finding nearby. A fox leads you to a fox den and a new charm.'],
          ['Smoke on the horizon', 'A column of smoke usually means people in trouble or a camp to free. Ride to it.'],
          ['Call your horse', <>Whistle with <Btn ps="left" pc="H" />. It works right after fast travel too.</>],
          ['Watch a leader before you kill him', 'Each Mongol leader you watch unseen and then kill brings you closer to a new stance.'],
          ['Heal with Resolve', <>Parries and kills build Resolve. Spend it to heal with <Btn ps="down" pc="Z" />, and keep one heal back.</>],
          ['Your way is fine', 'Fighting in the open or from the shadows changes the weather a little, never the ending.'],
        ]} /></> },
        { id: 'settings', title: 'Two settings to look at', body: <>
          <p><b>Difficulty.</b> Medium is the normal game. Lethal makes everyone, you included, die in a few hits; it came later in a patch and has its own <Go href="guides/lethal">guide</Go>. You can change it any time.</p>
          <p><b>Kurosawa Mode.</b> A black-and-white film look with grain and stronger wind, a nod to old samurai films. Try it for an hour; you can switch it off in the options.</p>
        </> },
        { id: 'next', title: 'Where to go next', body: <p>The <Go href="guides/first-hours">first hours</Go> guide says what to do in Izuhara, and the <Go href="map">map</Go> has the fox dens, hot springs and bamboo strikes that make you stronger.</p> },
      ]} />
  );
}
