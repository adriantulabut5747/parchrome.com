// The questions of the Can I page. Sources: Grand Theft Wiki, Game Rant on the missing two-player mode, and our own pages (each linked).
import type { Topic } from '../ac/Can';

const G = '/gta-san-andreas/';
export const TOPICS: readonly Topic[] = [
  { id: 'state', name: 'In San Andreas', asks: [
    { q: 'Can I go to all three cities from the start?', a: 'No', why: 'Cross early and you have four stars at once. San Fierro opens near the end of part one, Las Venturas after Yay Ka-Boom-Boom.', more: ['All missions', G + 'missions'] },
    { q: 'Can I get the jetpack without a cheat?', a: 'Yes', why: 'One waits at your airfield after the mission Green Goo, and it comes back every time.', more: ['Where it stands', G + 'cars#rides'] },
    { q: 'Can I buy a house?', a: 'Yes', why: 'There are 29 for sale, from $6,000 for a hotel room to $120,000 in Mulholland.', more: ['Prices and places', G + 'tracker#save-homes'] },
    { q: 'Can I fly a plane?', a: 'Yes', why: 'You learn it in the Pilot School, which belongs to the story.', more: ['What the school gives', G + 'cars#rides'] },
    { q: 'Can I tune my car?', a: 'Yes', why: 'Paint, wheels, spoilers and nitro at TransFender, Loco Low Co. and Wheel Arch Angels.' },
    { q: 'Can I find Bigfoot?', a: 'No', why: 'Only with a mod. Rockstar said so in 2005.', more: ['All the myths', G + 'myths'] },
  ] },
  { id: 'cj', name: 'CJ', asks: [
    { q: 'Can I lose the fat again?', a: 'Yes', why: 'On the treadmill or the bike in any gym. We count the days for you.', more: ['Make a plan', G + 'stats'] },
    { q: 'Can I date all six at the same time?', a: 'Yes', why: 'They don’t mind each other. You only have to come when each one is home.', more: ['Who is home now', G + 'girlfriends'] },
    { q: 'Can I run without getting tired?', a: 'Yes', why: 'Do burglaries at night until you have stolen things for $10,000.', more: ['All rewards like this', G + 'stats'] },
    { q: 'Can I dive?', a: 'Yes', why: 'Swim, then hold the fire button to go down. 50 oysters lie under water.', more: ['Show them on the map', G + 'map?kind=oyster'] },
    { q: 'Can I hold my breath forever?', a: 'Yes', why: 'After the last of the 50 oysters.' },
  ] },
  { id: 'story', name: 'The story', asks: [
    { q: 'Can I keep playing after the end?', a: 'Yes', why: 'The whole state stays open, with everything that still counts.', more: ['What is left', G + 'tracker'] },
    { q: 'Can I play a mission again?', a: 'No', why: 'A mission you have won is gone. In the Definitive Edition you can start a failed one again at once.' },
    { q: 'Can I miss something for 100%?', a: 'No', why: 'You can do all of it after the story.' },
    { q: 'Can I miss an achievement?', a: 'Yes', why: 'Three of them belong to one mission each. Save before it.', more: ['Which three', G + 'achievements'] },
  ] },
  { id: 'game', name: 'The two versions', asks: [
    { q: 'Can two people play on one screen?', a: 'No', why: 'Not in the Definitive Edition, not on a phone and not on a PC. The old PlayStation 2 and Xbox discs can.' },
    { q: 'Can I use cheats and still get achievements?', a: 'No', why: 'One code blocks them on that save in the Definitive Edition. Use a second save for the fun.', more: ['All cheats', G + 'cheats'] },
    { q: 'Can I still buy the original on PC?', a: 'Yes', why: 'In Rockstar’s own store, together with GTA III and Vice City. Steam doesn’t sell it any more.' },
    { q: 'Can I load an old save in the Definitive Edition?', a: 'No', why: 'The two games save in a different way.', more: ['Saves for each one', G + 'save-files'] },
    { q: 'Can I play it on a phone?', a: 'Yes', why: 'Get it only from Google Play or the App Store. Files from other places aren’t Rockstar’s.' },
  ] },
];
