import { Steps } from '~/sections/aaa';
import { ART, Fig, Go, GotGuide } from '../core';

const FULL: [string, string][] = [['Side tales', '61'], ['Mythic Tales', '7'], ['Duels', '25'], ['Fox dens', '49'], ['Hot springs', '18'], ['Bamboo strikes', '16'], ['Shinto shrines', '16'], ['Haiku', '19'], ['Lighthouses', '8'], ['Hidden altars', '10'], ['Dye merchants', 'both']];
const PART: [string, string][] = [['Vanity gear', '30'], ['Records', '20'], ['Mongol artifacts', '20'], ['Singing crickets', '5'], ['Pillars of Honor', '1'], ['Gifts', '10']];

export function FastestHundred() {
  return (
    <GotGuide title="The fastest 100%" art={ART('rider')} sources={[66, 52, 67, 61]}
      intro="The order that wastes nothing, what the platinum really needs, and what you can leave half done."
      lead={<p><b>In short:</b> nothing can be missed, no trophy asks for a difficulty, and several collectibles only need part of the total. Play the story, free every area to clear the fog, then sweep up.</p>}
      parts={[
        { id: 'order', title: 'The order', body: <>
          <Steps steps={[
            ['Play the story', 'Do side content as you like on the way. Region by region, the story order is the right order.'],
            ['Free every occupied area', 'It clears the fog, so the rest of the island’s question marks show up on the map.'],
            ['Sweep up', 'Tales, Mythic Tales, duels, then the collectibles with the wind techniques that find them.'],
            ['Finish the odd trophies', 'Photo Mode, a Standoff with the most kills, and the like.'],
            ['Iki last', 'Its story, its camps, then its collectibles and tales. None of it counts for the platinum.'],
          ]} />
          <p>Lighthouses can only all be lit once you reach Act 3, so leave the last of them for the north.</p>
        </> },
        { id: 'all', title: 'What you need all of', body: <><Fig k="foxden" /><table><tbody>{FULL.map(([a, b]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td></tr>)}</tbody></table></> },
        { id: 'part', title: 'What you only need part of', body: <>
          <table><tbody>{PART.map(([a, b]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td></tr>)}</tbody></table>
          <p>Sashimono banners count for no trophy at all.</p>
        </> },
        { id: 'early', title: 'Do these early', body: <ul>
          <li><b>Perfect Parry:</b> the trophy Flash of Steel needs 20 kills with it, and they come on their own once you have it.</li>
          <li><b>The Charm of Inari:</b> more supplies from everything means fewer trips for upgrades.</li>
          <li><b>The finding winds:</b> buy them as soon as they are offered.</li>
        </ul> },
        { id: 'save', title: 'Save by hand', body: <p>Make a save by hand now and then. Guides report the odd tale marker that doesn’t appear until you load again. Your progress shows on our <Go href="tools/checklist">100% page</Go>, ticked straight from the map.</p> },
      ]} />
  );
}
