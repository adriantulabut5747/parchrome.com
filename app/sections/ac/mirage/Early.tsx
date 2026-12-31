// What is worth getting first in Mirage, in the order to get it.
import { Section, Tips } from '~/sections/aaa';
import { AcPage } from '../core';
import { Rows, type Row } from './Rows';

const J = (at: number, title: string) => ({ id: 'EzfgVLnEI9o', at, title, by: 'JorRaptor' }), A = (at: number, title: string) => ({ id: 'iHYgQnB995M', at, title, by: 'AndyReloads' }), G = (at: number, title: string) => ({ id: 'sn8nZkKVP_s', at, title, by: 'gameranx' });
const S = 'As soon as the city opens', L = 'After your first Order target';
const FIRST: Row[] = [
  { id: 'get-zanj', group: S, name: 'Zanj Uprising Outfit', sub: 'Harbiyah, next to your first hideout', what: 'Crimes make you less wanted. It keeps the hunters off you while you learn the game.', steps: ['Open the chest on the ship at the Upper Harbor.', 'Open the one on the roof of the Khurasan Gate Guardhouse, and the one in the Prince’s Palace. They hold the plans that make it stronger.', 'Bring the plans to a tailor.'], at: J(91, 'Zanj Uprising Outfit') },
  { id: 'get-trader', group: S, name: 'Cheaper prices at traders', sub: 'Any trader who takes a token', what: 'Give a trader one merchant token and the prices drop by 30%. Do it before you buy parts for your tools.', steps: ['Steal the green merchant tokens from people in the street.', 'Talk to a trader and pay one token.'], at: J(154, 'Money and merchant tokens') },
  { id: 'get-map', group: S, name: 'Maps from a cartographer', sub: 'The stall with the green star banner', what: 'The map shows what is hidden in a district, so you don’t have to search for it.', steps: ['Steal scholar tokens, the ones with a feather.', 'Buy the map of the district you are in.'], at: J(258, 'Scholar tokens at the cartographer') },
  { id: 'get-sword', group: S, name: 'Hidden One Dagger and Sword', sub: 'The Wilderness, outside the city', what: 'Poison without using a tool. Every fifth hit of the sword poisons, and with the dagger a poisoned guard who dies poisons the others.', steps: ['Dagger: the cave under Dur-Kurigalzu, the Winter Palace in Anbar and the Water Mill.', 'Sword: the Abandoned Caravanserai, the Southern Camp and the Spymaster’s Camp.', 'The first chest of each gives the weapon, the other two make it stronger.'], at: J(0, 'Hidden One Sword and Dagger') },
  { id: 'get-focus', group: S, name: 'Assassin’s Focus and the blowdart', sub: 'The story, up to First Order', what: 'Play the story until your first Order target is dead. That gives you Focus, the blowdart, and the free part of the game.', at: J(292, 'Play the story first') },
  { id: 'get-skills', group: L, name: 'More kinds of tools', sub: 'The skill Extra Tool Capacity', what: 'Each step lets you take one more kind of tool, like smoke bombs or the noisemaker.', steps: ['Open the skills and go to the Trickster side.', 'Take Extra Tool Capacity. It has three steps, two points each. You can’t take these points back.', 'Pick the new tool at the Banu Musa in a bureau.'], at: G(308, 'Tool skills') },
  { id: 'get-rostam', group: L, name: 'Rostam Sword', sub: 'The contract The Weapons Dealer', what: 'Every hit in a row does 5% more damage, up to 50%.', steps: ['Go to a bureau of the Hidden Ones.', 'Take the contract from the board there.'], at: J(438, 'Rostam Sword') },
  { id: 'get-quiet', group: L, name: 'Rostam Outfit', sub: 'The contract The Marked Coins', what: 'Guards hear you less when you move. The best clothes for not being seen.', steps: ['Finish any other contract first.', 'Take The Marked Coins from the board in a bureau.', 'The contracts The Traitor and Orion’s Belt give its two upgrade plans.'], at: A(121, 'Rostam Outfit') },
  { id: 'get-knight', group: L, name: 'Abbasid Knight Outfit', sub: 'Karkh, south and east of the Round City', what: 'Your health comes back by itself up to half, as long as nobody sees you.', steps: ['Start with the Monastery of the Virgins.', 'Then the Tax Collector’s Mansion and the Officer’s Club, for the plans.'], at: J(482, 'Abbasid Knight Outfit') },
  { id: 'get-milad', group: L, name: 'Milad’s Outfit', sub: 'The lake of the Northern Oasis, east of Anbar', what: 'Lightning on every air assassination.', steps: ['Take five of the ten mysterious shards from the people dressed in black.', 'Dive in the lake and follow the tunnel to the hidden chamber.', 'Put the five shards in the stand of the middle chest.'], at: G(153, 'Milad’s Outfit') },
];
export function Early() {
  return (
    <AcPage game="mirage" checked="2026-12-30" title="Get these early" art="get-these-early" at="50% 35%" noButtons noSpoilers intro="Ten things that make the rest of Mirage easier, in the order to get them."
      sources={[['JorRaptor, things to get early', 'https://www.youtube.com/watch?v=EzfgVLnEI9o'], ['AndyReloads, before you play', 'https://www.youtube.com/watch?v=iHYgQnB995M'], ['gameranx, things the game doesn’t tell you', 'https://www.youtube.com/watch?v=sn8nZkKVP_s'], ['PowerPyx, all weapons', 'https://www.powerpyx.com/assassins-creed-mirage-all-weapons-locations/'], ['Gamepressure, outfits and tokens', 'https://www.gamepressure.com/assassins-creed-mirage/all-outfits/z511021'], ['Sportskeeda, the maps', 'https://www.sportskeeda.com/esports/all-assassin-s-creed-mirage-mysterious-shards-locations'], ['Assassin’s Creed Wiki, pictures', 'https://assassinscreed.fandom.com/wiki/Assassin%27s_Creed:_Mirage']]}>
      <Section id="first" title="In this order"><Rows list={FIRST} what="things to get" tick="Got it" /></Section>
      <Section id="tips" title="Small things that help"><Tips tips={[
        ['Steal without the button test', 'Options, Gameplay, Guaranteed Pickpocket. Every steal works, and achievements still count.'],
        ['Money comes from pockets', 'What you steal sells at any trader. The Round City has the richest people.'],
        ['Buy parts whenever a trader has them', 'Upgrading every tool takes 1,460 components. They are the rarest thing in the game.'],
        ['Look around the corner', 'Stand at a corner and you can peek without stepping out.'],
        ['Viewpoints first', 'They clear the map and let you travel. Do them in one round, on your camel.'],
        ['Jump whenever you want', 'The free update of November 2025 added Free Jump. It is off until you switch it on in the options.'],
      ]} /></Section>
    </AcPage>
  );
}
