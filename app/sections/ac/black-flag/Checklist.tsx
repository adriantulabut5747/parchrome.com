import { AcPage } from '../core';
import { Hundred, type Help } from '../Hundred';
import cups from './achievements.json';
import { ART, GEAR, MAPS, MODELS, PAINTINGS, PORTRAITS, STONES } from './finds';
import { SHIPS } from './Legendary';
import { QUESTS } from './Lists';
import { PLANS } from './ship';

const ids = (l: readonly { id: string }[]) => l.map(x => x.id), at = '/assassins-creed/black-flag/', v = (id: string, title: string, by = 'PowerPyx', s = 0) => ({ id, at: s, title, by });
const G = '/aaa/ac/black-flag/g/';
const HELP: Record<string, Help> = {
  'Dilettante': { text: '41 art pieces, 11 portraits, the 9 warehouse paintings, 20 ship models, 18 swords and 12 pistols. The art from your fleet takes longest, so keep five Brigs busy from Sequence 4.', clip: v('f7LR0MCFu_M', 'Dilettante', 'akhafasu', 174) },
  'Overdesign IV': { text: 'Board a Brig. Berserk dart, smoke bomb, then run and kick him over the low part of the railing. It doesn’t work every time.' },
  'Blow The Man Down': { text: 'Three bodies hang on Long Bay. Aim at the head from close by, with pistols. One is on top of the northern viewpoint.' },
  'Grandmaster': { text: 'The one-star tables are enough: Salt Key Bank, Andreas Island and Crooked Island. Our Board Games page shows you each move.', clip: v('LXrsihz115w', 'Grandmaster', 'Maka91Productions') },
  'Edward Catway': { text: 'Balconies and doorways in Havana are full of them. The same pot does not count twice.' },
  'The Memory of My Enemy': { text: 'Find all 11, then hang each one in a frame in the manor.', clip: v('7wKrvHYyrzs', 'Hang the portraits', '100% Guides', 599) },
  'Davy Jones’ Locker': { text: 'The trench under the big wreck in The Black Trench. Swim around the broken diving bell at the bottom.', clip: v('YQWzggEDKdQ', 'Davy Jones’ Locker') },
  'Devil of the Caribbean': { text: 'Five ships in four fights. Finish the Jackdaw first.', clip: v('ag5XhuOT0-g', 'All legendary ships') },
  'Last To Leave': { text: 'Pure luck. Burning ships show up as a white mark at sea, and only few of them have a chair to sit on.', clip: v('VmzZknPbXg4', 'Last To Leave') },
  'Unsinkable': { text: 'The storm at the end of The Treasure Fleet in Sequence 2 always has these waves. Later, a new game is quicker than waiting for one.' },
  'Double Tap': { text: 'One ocelot is enough. Parry it twice, for example on Abaco Island.' },
  'Let Me Explain': { text: 'You need a sword with 4 takedowns, like the Officer’s Rapiers. Easiest on a ship you board.' },
  'Among Thieves': { text: 'The locked chest under water in Jiguey. The man next to the brute has the key.' },
  'Hungover': { text: 'Buy five drinks in a row in a tavern.' },
  'Caught ’Em All': { text: 'Five enemies in one smoke bomb. Decks are crowded when you board.' },
  'The Hangman': { text: 'Sit on a branch or beam above someone and use the rope dart. Do it whenever you can.' },
  'Glutton for Nourishment': { text: 'Only food you find counts, like berries, and only when you are hurt.' },
  'Collective Madness': { text: 'Schooner, brig, frigate and Man O’ War. Board one of each and send it to the fleet.' },
  'All Hands On Deck': { text: 'Lucy and the Padre early, Tobias after Sequence 11.' },
};
export const Checklist = () => (
  <AcPage game="black-flag" checked="2026-12-30" title="Black Flag 100% checklist" art="checklist" at="50% 40%" noButtons noSpoilers intro={`How much you have left, and all ${cups.list.length} achievements with help for the tricky ones. None can be missed.`}
    sources={[['Banner: Ubisoft, fan kit of Black Flag Resynced', 'https://www.ubisoft.com/en-au/game/assassins-creed/news/64EgWZziW0Ug1Bzpf1qzGU/assassins-creed-black-flag-resynced-fan-kit'], ['Pictures: PC Gamer, all legendary ships, treasure maps and Art Lover', 'https://www.pcgamer.com/games/assassins-creed/black-flag-resynced-legendary-ships/'], ['Pictures: Vandal, all collectibles', 'https://vandal.elespanol.com/en/assassin-s-creed-black-flag-resynced/assassin-s-creed-black-flag-resynced-all-collectibles.html'], ['Steam, achievements and their shares', 'https://steamcommunity.com/stats/3751950/achievements'], ['PowerPyx, trophy guide', 'https://www.powerpyx.com/assassins-creed-4-black-flag-resynced-trophy-guide-roadmap/']]}>
    <Hundred game="black-flag" cups={cups} help={HELP} lists={[
      { name: 'Treasure maps', href: at + 'treasure-maps', ids: ids(MAPS), pic: G + 'map-7-2.webp' }, { name: 'Art, paintings, portraits', href: at + 'art-and-fleet#collection', ids: ids([...ART, ...PORTRAITS, ...PAINTINGS]), pic: G + 'painting-egypt-2.webp' }, { name: 'Ship models', href: at + 'art-and-fleet?q=Jackdaw', ids: ids(MODELS), pic: G + 'way-model.webp' },
      { name: 'Weapons, trinkets, outfits', href: at + 'weapons-and-outfits', ids: ids(GEAR), pic: G + 'big-persian.webp' }, { name: 'Mayan stones', href: at + 'mayan-stones', ids: ids(STONES), pic: G + 'stone-3-1.webp' }, { name: 'Ultimate plans', href: at + 'jackdaw-planner#plans', ids: PLANS.map(p => 'plan-' + p.id), pic: G + 'map-17-2.webp' },
      { name: 'Legendary fights', href: at + 'legendary-ships', ids: ids(SHIPS), pic: G + 'ship-prince.webp' }, { name: 'Officers, hunts and rifts', href: at + 'officers-and-quests', ids: ids(QUESTS), pic: G + 'q-h1-2.webp' },
    ]} />
  </AcPage>
);
