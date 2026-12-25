import { Tips } from '~/sections/aaa';
import { ART, Fig, Go, GotGuide } from '../core';

export function NewGamePlus() {
  return (
    <GotGuide title="New Game+" art={ART('temple')} sources={[68, 26, 19, 16, 17, 53]}
      intro="What carries over, what resets, the harder difficulties and what Baku the Voiceless sells."
      lead={<p><b>In short:</b> you keep your techniques, armor and looks, and lose story progress and your materials. Spend every material before you start.</p>}
      parts={[
        { id: 'start', title: 'How to start', body: <p>Finish the story once, then pick New Game+ in the main menu. You start just after the opening battle, when the open island begins.</p> },
        { id: 'keep', title: 'What carries over and what doesn’t', body: <>
          <p><b>You keep:</b> every technique, your armor and gear, and every look you own.</p>
          <p><b>You lose:</b> story progress, your collections apart from the Mongol artifacts, and every material in your bag. Spend them first.</p>
        </> },
        { id: 'new', title: 'What is new', body: <><Fig k="swords" /><Tips tips={[
          ['Harder levels', 'Each difficulty has a plus version that is a step harder, and you can switch any time.'],
          ['One more upgrade level', 'For the katana, the bows and the armor, though not the tanto.'],
          ['A new horse', 'Black, with a red mane and tail and its own saddle.'],
          ['Ghost Flowers', 'A new money you earn by doing again what already paid you once.'],
        ]} /></> },
        { id: 'baku', title: 'Baku the Voiceless', body: <>
          <p>The tale <b>Echoes Between Worlds</b> leads you to Baku in southern Izuhara. He sells for Ghost Flowers: hats, masks, armor dyes, new charms and curses, and two outfits.</p>
          <ul><li><b>Deadly Rival’s Attire:</b> Ryuzo’s look, with more health, sword and ghost weapon damage. 25 flowers.</li><li><b>Archery Master’s Attire:</b> Ishikawa’s look, the bow set with bigger numbers. 25 flowers.</li><li><b>Charm of Canine Recruitment:</b> pet Mongol guard dogs and they fight for you. 25 flowers.</li></ul>
          <p>Buying anything from him gives the trophy Grand Opening. Finishing the story again gives A Legend for All Time. Neither is needed for the platinum. The other New Game+ sets are on our <Go href="tools/armor">armor page</Go>.</p>
        </> },
      ]} />
  );
}
