import { Btn, Tips } from '~/sections/aaa';
import { ART, Fig, Go, GotGuide } from '../core';

export function HiddenTips() {
  return (
    <GotGuide title="Hidden tips" art={ART('bird')} noSpoilers sources={[34, 37, 42, 73, 75, 45, 9, 36, 59]}
      intro="What the game never spells out: the flute, the winds that find things for you, and small habits that save time."
      lead={<p><b>In short:</b> mark anything on the map and the wind leads there, buy the wind techniques that find shrines and hot springs, and use the flute to set the weather.</p>}
      parts={[
        { id: 'wind', title: 'The wind goes where you want', body: <>
          <p>Put a marker anywhere on the map and the Guiding Wind blows toward it: <Btn ps="touchpad" pc="G" />, a swipe up on a PlayStation pad.</p>
          <p>The first page of techniques has winds that find things for you, like hot springs, fox dens and shrines. Iki adds winds for animal sanctuaries and archery challenges. Each one turns hours of searching into a ride.</p>
        </> },
        { id: 'signs', title: 'Signs to follow', body: <><Fig k="foxden" note="A fox leads Jin to its den. Follow it and pray at the shrine." /><Tips tips={[
          ['Golden birds', 'Follow one and it lands near something you haven’t found: a tale, gear, or a hidden spot.'],
          ['Foxes', 'A fox runs to a fox den. Each den gives a charm, and some of them open a new charm slot.'],
          ['Smoke', 'Smoke on the horizon is a village under attack, a camp or someone who needs help.'],
          ['Free an area', 'Freeing an occupied area clears the fog around it, and question marks appear all over that part of the map.'],
        ]} /></> },
        { id: 'flute', title: 'The flute sets the weather', body: <><Fig k="flute" />
          <p>Pick a song in your gear, under Accessories, and play it with <Btn ps="touchpad" pc="Y" />, a swipe left on a PlayStation pad. Each song brings its own weather:</p>
          <ul><li><b>The Sun’s Warm Embrace:</b> sun.</li><li><b>A Chorus of Raindrops:</b> rain.</li><li><b>Shadows in the Fog:</b> fog.</li><li><b>Lament of the Storm:</b> a storm.</li></ul>
          <p>No song changes the time of day; only Photo Mode can, and only for the picture. New songs come from singing crickets, which are on the <Go href="map">map</Go>.</p>
        </> },
        { id: 'small', title: 'Small habits that save time', body: <Tips tips={[
          ['Loot from the saddle', 'You can pick up materials without getting off your horse.'],
          ['End their suffering', 'A wounded enemy crawling away gives Resolve when you finish him.'],
          ['Listen for archers', 'Archers shout before they shoot. Dodge on the shout, even if you can’t see them.'],
          ['Hot springs and bamboo', 'Each hot spring adds to your health for good, and each bamboo strike to your Resolve.'],
          ['Gold tales pay most', 'Tales marked in gold on the map give the most Legend, and Legend gives technique points.'],
        ]} /> },
        { id: 'style', title: 'Ghost or samurai, it’s up to you', body: <p>Playing mostly from the shadows brings more storms, and fighting in the open brings clearer skies. It doesn’t change the story or the choice at the end, so play the way you enjoy.</p> },
      ]} />
  );
}
