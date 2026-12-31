import { AcPage } from '../core';
import { Hundred, type Help } from '../Hundred';
import cups from './achievements.json';
import { CULT, cultId } from './cult';
import { SET_IDS, WEAPONS } from './gear';
import { ANIMALS, BEASTS } from './beasts';
import { RIDDLES, TOMBS } from './ostraka';
import { REGIONS } from './regions';

const at = '/assassins-creed/odyssey/', ids = (l: readonly { id: string }[]) => l.map(x => x.id), mon = (k: 'myth' | 'beast') => ids(k === 'myth' ? BEASTS : ANIMALS);
const HELP: Record<string, Help> = {
  'Your Own Medicine': { text: 'In The Fate of Atlantis. Put the Blessing of Kronos on, then kill ten Isu soldiers.' },
  'Child of Poseidon': { text: 'All 42 places under water. Get Poseidon’s Trident first, and you never have to come up for air.' },
  'Hermes’s Homie': { text: 'Uncover the whole map. Some small islands don’t count at once: sail through every corner again and wait, it can come hours later.' },
  'A Pirate’s Life for Me': { text: 'All of Xenia’s treasure hunts. Start them before the end of the story: some players couldn’t after it.' },
  'Trust Me, I’m a Doctor': { text: 'All quests of Hippokrates, from Argolis to Boeotia. Start them before the end of the story.' },
  'Stink Eye': { text: 'Finish chapter 1, go back to Kephallonia and kill goats. One of the first twenty or so has it. Loot each one.' },
  'The Argonauts': { text: 'Four golden helpers at once, so improve the hull four times. Fort Tiryns in Argolis often has one. Knock them out, don’t kill them.' },
  'Lord of the Seas': { text: 'You need 44 ancient tablets. They lie in ruins, and some blacksmiths sell one.' },
  'Wrath of the Amazons': { text: 'Get the free female Assassins crew in Ubisoft Connect, then ram a weak ship at full speed.' },
  'I Have the Power': { text: 'Learn Overpower Attacks and Overpower Bow Strike. Then one with a sword, dagger, spear, staff, heavy blade, heavy blunt weapon and bow.' },
  'War Master': { text: 'Burn supplies and take the chest until the purple bar is empty. Only then kill the leader.' },
  'Infamous': { text: 'Fight in a big fort for a few minutes until all five helmets are red. Don’t pay.' },
  'Island Hopper': { text: 'Side quests only, no contracts: Pephka, Hydrea, Melos, Euboea and Skyros.' },
  'Top of the Food Chain': { text: 'Every stronger mercenary you beat lifts you by one place. Pick them in the mercenaries menu.' },
  'Fashion’s Creed': { text: 'Any full legendary set. Snake and Artemis are the first ones you can finish.' },
  'Aphrodite’s Embrace': { text: 'Any romance will do. Alkibiades says yes at the very first party.' },
  'Misthios in Training': { text: 'Take everything from every board. They fill up by themselves.' },
  'In Perseus’s Image': { text: 'Beat Medusa. Six quests on Lesbos open her temple, so come with level 46 or more.' },
  'Everybody Benefits': { text: 'After Kephallonia, Markos turns up again on Kos. Do all his quests there.' },
};
export const Checklist = () => (
  <AcPage game="odyssey" checked="2026-12-30" title="Odyssey 100% checklist" art="checklist" at="50% 40%" noButtons noSpoilers intro={`How much you have left, and all ${cups.list.length} achievements with help for the tricky ones.`}
    sources={[['Steam, achievements and their shares', 'https://steamcommunity.com/stats/812140/achievements'], ['PowerPyx, trophy guide', 'https://www.powerpyx.com/assassins-creed-odyssey-trophy-guide-roadmap/'], ['Assassin’s Creed Wiki, pictures', 'https://assassinscreedwiki.accesstheanimus.com/']]}>
    <Hundred game="odyssey" cups={cups} help={HELP} lists={[
      { name: 'Cultists', href: at + 'cult-hunter', ids: CULT.map(c => cultId(c.id)), pic: '/aaa/home/odyssey/p/cult-hunter.webp' }, { name: 'Regions', href: at + 'level-and-money', ids: ids(REGIONS), pic: '/aaa/ac/odyssey/reg/attika.webp' }, { name: 'Myths and Cyclopes', href: at + 'monsters', ids: mon('myth'), pic: '/aaa/home/odyssey/p/monsters.webp' }, { name: 'Animals of Artemis', href: at + 'monsters', ids: mon('beast'), pic: '/aaa/ac/odyssey/g/say-daphnae-1.webp' },
      { name: 'Set pieces', href: at + 'weapons-and-armor', ids: SET_IDS, pic: '/aaa/home/odyssey/p/weapons-and-armor.webp' }, { name: 'Weapons', href: at + 'weapons-and-armor#weapons', ids: ids(WEAPONS), pic: '/aaa/ac/odyssey/g/first-heitor-2.webp' }, { name: 'Stone riddles', href: at + 'riddles-and-tombs', ids: ids(RIDDLES), pic: '/aaa/home/odyssey/p/riddles-and-tombs.webp' }, { name: 'Tombs', href: at + 'riddles-and-tombs#tombs', ids: ids(TOMBS), pic: '/aaa/ac/odyssey/g/first-tombs-2.webp' },
    ]} />
  </AcPage>
);
