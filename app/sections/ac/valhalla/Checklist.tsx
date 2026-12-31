import { AcPage } from '../core';
import { Hundred, type Help } from '../Hundred';
import cups from './achievements.json';
import { LEGS } from './hunts';
import { RIVALS } from './insults';
import { BEASTS } from './Lists';
import { ORDER } from './order';
import { REGIONS } from './regions';
import { PUZZLES } from './stuck';

const ids = (l: readonly { id: string }[]) => l.map(x => x.id), at = '/assassins-creed/valhalla/', puz = (k: string) => ids(PUZZLES.filter(p => p.id.startsWith('puz-' + k)));
const HELP: Record<string, Help> = {
  'Skadi’s Hobby': { text: 'One slope in Rygjafylke is long enough: slide 150 meters in the snow without stopping.' },
  'Good Catch!': { text: 'One of every fish with the line. Fish killed with a bow or a blade don’t count.' },
  'Orlog Champion': { text: 'All 19 players: two in Norway, 17 in England.' },
  'Overdesign II': { text: 'Go to Werham in Hamtunscire below power 300, on easy. Bring three standard bearers close to death, set yourself on fire and finish them. One at a time is fine, as long as the fight goes on.' },
  'Row Rage': { text: 'The river south of Botolphston, Lincolnscire. Raise the sail and ram five small boats.' },
  'Equine Attack': { text: 'Use the straw dolls at the Hidden Ones Bureau. Crouch on your horse and wait for the sign.' },
  'Silent Viking': { text: 'Ledecestre at night. Save first, take only people who stand alone, and learn Chain Assassination.' },
  'A Picture of Grace': { text: 'Learn Sprint Bash, then run through pots and fences.' },
  'We’re in the End Game Now': { text: 'Power 280. The story gives you 180 points, the mysteries the rest.' },
  'Twinkle Twinkle': { text: 'Catch a firefly at night and let it go in Ravensthorpe.' },
  'Home Sweet Home': { text: 'Finish the story and build everything in Ravensthorpe.' },
  'Pioneer': { text: 'After the six under the Warden of War, Hytham sends you to Vinland.' },
  'Decked Out': { text: 'Dublin Champion: three pieces from Azar, two from the Lost Drengr.' },
  'Vendange': { text: 'The Reaper set comes from Pierre’s rebel missions.' },
  'Old School Treasure Hunt': { text: 'Five of the 21 treasure maps.', clip: { id: 'HJ9Dde3pSeE', at: 36, title: 'The treasure maps', by: 'AndyReloads' } },
  'Caladfwlch': { text: 'Excalibur. Eight caves and three Zealots.', clip: { id: '6T-QBG1Z6Ec', at: 1515, title: 'Excalibur', by: 'HarryNinetyFour' } },
  'Worthy': { text: 'The last thing you do: all of Thor’s armor first, then the far north of Norway.', clip: { id: 'fDq_Kif0kek', at: 242, title: 'Mjolnir', by: 'Arekkz Gaming' } },
};
export const Checklist = () => (
  <AcPage game="valhalla" checked="2026-12-29" title="Valhalla 100% checklist" art="checklist" at="50% 33%" noButtons noSpoilers intro={`How much you have left, and all ${cups.list.length} achievements with help for the tricky ones. The ones with an expansion’s name need that expansion.`}
    sources={[['Steam, achievements and their shares', 'https://steamcommunity.com/stats/2208920/achievements'], ['PowerPyx, trophy guide', 'https://www.powerpyx.com/assassins-creed-valhalla-trophy-guide-roadmap/']]}>
    <Hundred game="valhalla" cups={cups} help={HELP} lists={[
      { name: 'Regions', href: at + 'what-next', ids: ids(REGIONS), pic: '/aaa/ac/valhalla/reg/cent.webp' }, { name: 'The Order', href: at + 'the-order', ids: ids(ORDER), pic: '/aaa/home/valhalla/p/the-order.webp' }, { name: 'Legendary gear', href: at + 'legendary-gear', ids: LEGS.map(l => l.id).filter(i => i.startsWith('gear-')), pic: '/aaa/home/valhalla/p/legendary-gear.webp' },
      { name: 'Excalibur’s caves', href: at + 'legendary-gear', ids: LEGS.map(l => l.id).filter(i => i.startsWith('tre-')), pic: '/aaa/assassins-creed/valhalla/gear/excalibur.webp' }, { name: 'Boss fights', href: at + 'animals-and-bosses', ids: ids(BEASTS), pic: '/aaa/home/valhalla/p/animals-and-bosses.webp' }, { name: 'Flytings', href: at + 'flyting', ids: ids(RIVALS), pic: '/aaa/home/valhalla/p/flyting.webp' },
      { name: 'Standing stones', href: at + 'stuck-puzzles#puz-stone-1', ids: puz('stone'), pic: '/aaa/ac/valhalla/g/puz-stone-1-2.webp' }, { name: 'Mushrooms', href: at + 'stuck-puzzles#puz-mush-1', ids: puz('mush'), pic: '/aaa/ac/valhalla/g/puz-mush-1-2.webp' }, { name: 'Altars', href: at + 'stuck-puzzles#puz-altar-1', ids: puz('altar'), pic: '/aaa/ac/valhalla/g/puz-altar-1-2.webp' }, { name: 'Cairns', href: at + 'stuck-puzzles#puz-cairn-1', ids: puz('cairn'), pic: '/aaa/ac/valhalla/g/puz-cairn-10-3.webp' }, { name: 'Treasure maps', href: at + 'stuck-puzzles#puz-map-1', ids: puz('map'), pic: '/aaa/ac/valhalla/g/puz-map-1-2.webp' },
    ]} />
  </AcPage>
);
