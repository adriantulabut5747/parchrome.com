// What is worth getting first in Mirage, in the order to get it.
import { Section, Tips, Watch } from '~/sections/aaa';
import { AcPage } from '../core';
import { Finder, type Thing } from '../Finder';

const J = (at: number, title: string) => ({ id: 'EzfgVLnEI9o', at, title, by: 'JorRaptor' }), A = (at: number, title: string) => ({ id: 'iHYgQnB995M', at, title, by: 'AndyReloads' }), G = (at: number, title: string) => ({ id: 'sn8nZkKVP_s', at, title, by: 'gameranx' });
const FIRST = ([
  { id: 'get-sword', name: 'Hidden One Sword and Dagger', what: 'Poison without using a tool. Every fifth hit poisons, and killing a poisoned guard spreads it to the others.', where: 'Six gear chests in the Wilderness. You can go as soon as the city opens.', clip: J(0, 'Hidden One Sword and Dagger') },
  { id: 'get-zanj', name: 'Zanj Uprising Outfit', what: 'Crimes make you less wanted. It keeps the hunters off you while you learn the game.', where: 'The ship at the harbor in Harbiyah, a few streets from your first hideout.', clip: J(91, 'Zanj Uprising Outfit') },
  { id: 'get-trader', name: 'Cheaper prices at every trader', what: 'Give a trader one merchant token and all prices drop by 30%, for good. Do it before you buy parts for your tools.', where: 'Steal tokens from people in the street. Any trader takes one.', clip: J(154, 'Money and merchant tokens') },
  { id: 'get-map', name: 'Maps from the cartographer', what: 'A scholar token shows you what is hidden in a district.', where: 'Cartographers have a map sign in the city.', clip: J(258, 'Scholar tokens at the cartographer') },
  { id: 'get-focus', name: 'All tools and Assassin’s Focus', what: 'Play the story up to your first Order target. That opens the blowdart, Focus and the free part of the game.', where: 'The main case First Order, then Branching Out.', clip: J(292, 'Play the story first') },
  { id: 'get-skills', name: 'More room for tools', what: 'Take the skills that add tool slots early. More knives and smoke help in every mission.', where: 'The Trickster side of the skill tree.', clip: G(308, 'Tool skills') },
  { id: 'get-rostam', name: 'Rostam Sword', what: 'Each hit in a row does 5% more damage, up to 50%.', where: 'The contract The Weapons Dealer, on the board in a Hidden Ones’ bureau.', clip: J(438, 'Rostam Sword') },
  { id: 'get-quiet', name: 'Rostam Outfit', what: 'Guards hear you less when you move. The best clothes for not being seen.', where: 'The contract The Marked Coins, after you finish any other contract.', clip: A(121, 'Rostam Outfit') },
  { id: 'get-knight', name: 'Abbasid Knight Outfit', what: 'Your health comes back by itself up to half, as long as nobody sees you.', where: 'Three gear chests in Karkh.', clip: J(482, 'Abbasid Knight Outfit') },
  { id: 'get-milad', name: 'Milad’s Outfit', what: 'Lightning on every air assassination. You need all ten shards for the whole chamber, and five for this one.', where: 'Under the Northern Oasis, east of Anbar.', clip: G(153, 'Milad’s Outfit') },
]).map(({ clip, where, ...x }, i): Thing => ({ ...x, name: `${i + 1}. ${x.name}`, group: 'In this order', at: clip, facts: [['Where', where]] }));
export function Early() {
  return (
    <AcPage game="mirage" checked="2026-12-28" title="Get these early" art={5} at="50% 30%" noButtons noSpoilers intro="Ten things that make the rest of Mirage easier, in the order to get them."
      sources={[['JorRaptor, things to get early', 'https://www.youtube.com/watch?v=EzfgVLnEI9o'], ['AndyReloads, before you play', 'https://www.youtube.com/watch?v=iHYgQnB995M'], ['gameranx, things the game doesn’t tell you', 'https://www.youtube.com/watch?v=sn8nZkKVP_s'], ['PowerPyx, all weapons', 'https://www.powerpyx.com/assassins-creed-mirage-all-weapons-locations/']]}>
      <Section id="first" title="In this order"><Finder list={FIRST} what="things to get" tick="Got it" /></Section>
      <Section id="tips" title="Small things that help"><Tips tips={[
        ['Steal without the button test', 'Options, Gameplay, Guaranteed Pickpocket. Every steal works, and achievements still count.'],
        ['Money comes from pockets', <>What you steal sells at any trader. The Round City has the richest people. <Watch clip={G(217, 'Pickpocket in the Round City')}>Watch it</Watch></>],
        ['Buy parts whenever a trader has them', <>Upgrading every tool takes 1,460 components. They are the rarest thing in the game. <Watch clip={G(400, 'Components from contracts')}>Watch it</Watch></>],
        ['Look around the corner', <>Stand at a corner and you can peek without stepping out. <Watch clip={G(554, 'Peek around corners')}>Watch it</Watch></>],
        ['Viewpoints first', 'They clear the map and let you travel. After the first chapters you have a camel, so do them in one round.'],
        ['Jump whenever you want', 'The free update of November 2025 added Free Jump. It is off until you switch it on in the options.'],
      ]} /></Section>
    </AcPage>
  );
}
