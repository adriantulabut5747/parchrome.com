// Black Flag's look-ups: treasure maps, gear, the manor's collection, the missions and the Mayan stones (finds.ts).
import { Section, Tips } from '~/sections/aaa';
import { AcPage } from '../core';
import { Finder, type Thing } from '../Finder';
import { ART, GEAR, MAPS, MODELS, PAINTINGS, PORTRAITS, STONES } from './finds';

const PP = 'https://www.powerpyx.com/assassins-creed-4-black-flag-resynced-', VA = 'https://vandal.elespanol.com/en/assassin-s-creed-black-flag-resynced/', day = '2026-12-28', yt = (id: string) => 'https://www.youtube.com/watch?v=' + id;
export const Maps = () => (
  <AcPage game="black-flag" checked={day} title="Treasure maps" art={8} at="50% 40%" noButtons noSpoilers intro="All 30. Pick the map you hold: where to dig, what is in it, and the video from the right second."
    sources={[['PowerPyx, all treasure maps', PP + 'all-treasure-map-locations-solutions/'], ['Vandal, all treasure maps', VA + 'assassin-s-creed-black-flag-resynced-all-treasure-maps-and-solutions.html'], ['Vandal, map fragments', VA + 'ac-black-flag-resynced-map-fragments-and-how-to-restore-them.html']]}>
    <Section id="maps" title="Which map do you have?" sub="The name on the map is where the treasure is, not where you found it. You can’t dig without the map. The numbers are the ones your own map shows.">
      <Finder list={MAPS} what="treasure maps" video={{ id: 'ZY3aMrPFyBo', by: 'PowerPyx' }} tick="Dug up" /></Section>
  </AcPage>
);
export const Gear = () => (
  <AcPage game="black-flag" checked={day} title="Weapons, trinkets, outfits" art={7} at="50% 35%" noButtons noSpoilers intro="What each one does and where you get it. The best ones of each kind come first."
    sources={[['Vandal, all weapons', VA + 'assassin-s-creed-black-flag-resynced-all-weapons-and-how-to-get-them.html'], ['PowerPyx, all swords', PP + 'all-sword-locations/'], ['PowerPyx, all pistols', PP + 'all-pistol-locations/'], ['PowerPyx, all trinkets', PP + 'all-trinket-locations/'], ['PowerPyx, all outfits', PP + 'all-outfit-locations/'], ['Backseat Guides, all swords', yt('q5v-5T4MBP8')], ['JorRaptor, all outfits', yt('4phFpoRh_pQ')]]}>
    <Section id="gear" title="Everything you can get in the game" sub="Outfits only change how Edward looks, and any weapon can wear the look of another. What is sold for real money is left out."><Finder list={GEAR} what="weapons, trinkets and outfits" tick="Got it" by="Kind" /></Section>
  </AcPage>
);
const MANOR = [...ART, ...PORTRAITS, ...PAINTINGS, ...MODELS];
export const Art = () => (
  <AcPage game="black-flag" checked={day} title="Art and fleet" art={3} at="50% 40%" noButtons noSpoilers intro="Everything that hangs or stands in your manor, for the achievement Dilettante."
    sources={[['PowerPyx, all art pieces', PP + 'all-art-collection-art-pieces-locations/'], ['PowerPyx, all paintings', PP + 'all-paintings-locations/'], ['PowerPyx, all portraits', PP + 'all-character-portrait-locations/'], ['PowerPyx, all ship models', PP + 'all-ship-model-locations/'], ['Vandal, fleet art pieces', VA + 'ac-black-flag-resynced-how-to-get-fleet-artwork.html'], ['akhafasu, Dilettante step by step', yt('f7LR0MCFu_M')]]}>
    <Section id="fleet" title="The 19 that only your fleet brings" sub="They come by luck, so start early. You have the fleet from Sequence 4, at the table in the manor or in your cabin.">
      <Tips tips={[
        ['Send Brigs, nothing else', 'Only piracy missions for a Brig can bring art. Board Brigs and keep five of them.'],
        ['Take the forts', 'A mission is only open in a region whose fort is yours.'],
        ['Look for a prize with a 1', 'The art prize is the only one that comes as a single piece.'],
        ['Save before you collect', 'Make a save by hand before you accept the report. No new piece? Load it and collect again.'],
        ['Watch the danger', 'Many missions in one region make it more dangerous. The Man O’ War mission there calms it down.'],
        ['Mend your ships', 'A ship at zero health is gone. Repair in the fleet menu after each trip.'],
      ]} />
    </Section>
    <Section id="collection" title="The whole collection" sub="You also need 18 swords and 12 pistols in the cases. The three paintings from the secret shop count apart."><Finder list={MANOR} what="pieces" tick="Got it" by="Kind" /></Section>
  </AcPage>
);
export const Stones = () => (
  <AcPage game="black-flag" checked={day} title="Mayan stones" art={8} at="50% 40%" noButtons noSpoilers intro="The 16 stone puzzles. Climb on top, line up the white lines, and the Mayan Outfit is yours."
    sources={[['PowerPyx, all Mayan stelae', PP + 'all-mayan-stelae-locations/'], ['Arekkz Gaming, all Mayan stones', yt('m3rU59L7258')], ['Vandal, all stelae', VA + 'assassin-s-creed-black-flag-resynced-all-mayan-stelae-and-puzzle-solutions.html']]}>
    <Section id="stones" title="Where they are and how they fit" sub="After the last one a marker shows on Tulum. The door there leads to the outfit, and it gives you the Yax Tun Pendant too."><Finder list={STONES} what="stones" video={{ id: 'm3rU59L7258', by: 'Arekkz Gaming' }} tick="Solved" /></Section>
  </AcPage>
);

const O = (at: number, title: string) => ({ id: '5InzpxfA8Hw', at, title, by: 'Ben-Gun' }), Hu = (at: number, title: string) => ({ id: 'anOf2AKSjvI', at, title, by: 'Assassin’s Creed Series' }), R = (at: number, title: string) => ({ id: 'yB47E33p2_M', at, title: 'Where ' + title + ' is', by: 'HarryNinetyFour' });
export const QUESTS: Thing[] = [
  { id: 'q-lucy', group: 'Officers', name: 'Lucy Baldwin', sub: 'Perfect Brace', at: O(60, 'Lucy Baldwin'), what: 'Brace at the last moment and a hit does almost nothing. Get her first.', steps: ['A Proper Shipwright: go ashore at Salt Key Bank.', 'The One With the Gun: meet her on Great Inagua. She is yours from here on. Then sink a small fleet at Black Island and find the note on the table upstairs.', 'Plantain!: build the tavern on Great Inagua and wait for her there. Prize: Baldwin’s Golden Pistols.', 'Big Wig: wait for her in the north of Havana.'], warn: ['Finish “The One With the Gun” before the end of the story', 'Players report that it can start over after the last main mission and then blocks the third officer.'], k: 'officer crew' },
  { id: 'q-padre', group: 'Officers', name: 'The Padre', sub: 'Ram Dash', at: O(1871, 'The Padre'), what: 'The Jackdaw shoots forward and rams a ship so hard that you can often board it at once.', steps: ['A Second Chance: go ashore at Caracol, in the north-east of Punta Guarico.', 'Loyalty, Discipline, and Courage: read the letter on the barrel in the camp at Cumberland Bay, then sail back to Caracol. He joins you.', 'If Thy Right Hand Offend Thee: Cape Bonavista. Look at the three marked things in the cave.', 'The Other Cheek: meet him in Kingston. The letter is on a man east of the two women at the harbor. Prize: the Small Goblet.'], k: 'officer crew abel galvao' },
  { id: 'q-tobias', group: 'Officers', name: 'Tobias “Deadman” Smith', sub: 'Extra Salvo', at: O(3456, 'Tobias “Deadman” Smith'), what: 'One more volley from your cannons. He comes last: you meet him in A World Without Gold.', steps: ['No Box Dark Enough: kill the commander in Petite Caverne.', 'All Love Must End: free the people of Crooked Island and follow him to the grave.', 'Very Little, But Something: he gives you his own mortar. Sink the British ships with it.'], k: 'officer crew' },
  { id: 'q-gold', group: 'Late quests', name: 'A World Without Gold', sub: '8 missions, after Sequence 11', what: 'Brings the third officer, the HMS Ipswich model, the Queen Anne’s Revenge sails and Maynard’s portrait. It starts at the harbor of Great Inagua.', steps: ['That Bastard Maynard.', 'Not Even a Real Captain: three clues around the warehouse in Kingston. An officer inside carries the third.', 'What the Devil!: board the HMS Demolition south-east of Eleuthera. Don’t sink it.', 'It’s a Start: you need Lucy and the Padre in your crew.', 'Not Our Natural Allies, in Santanillas, and I Just Want to Talk, in Nassau. In any order.', 'A Cockalorum: the manor on Tortuga. The note is on a barrel across from the bed.', 'A World Without Gold: Port Royal. Drop fire barrels on the Ipswich, then ram and board it.'], k: 'maynard anne' },
  { id: 'q-kidd', group: 'Where people get stuck', name: 'Follow James Kidd over the gap', sub: 'The Sage’s Buried Secret, Sequence 4', at: { id: 'wA4FTfjl6qY', at: 0, title: 'Follow James Kidd', by: 'GuidingLight' }, what: 'Stand at the gap and look left of the stairs. Climb the part of the wall in the sunlight, then take the root that runs across it to the other side.', k: 'use those blocks bridge tomb' },
  { id: 'q-shop', group: 'Where people get stuck', name: 'The secret shop', sub: '550, 638', what: 'On an island without a name, south of Andreas Island. Smoke rises from the cave that runs through it. It sells the Skeleton Crew for 206 bones, three paintings and Captain Drake’s Flintlocks.', facts: [['Bones', 'From skinned animals, or 1,000 reales each at the Treasure Dealer']], k: 'skeleton crew bones merchant' },
  { id: 'q-harbor', group: 'Where people get stuck', name: 'Ship upgrades are locked', sub: 'The harbormaster', what: 'Build the harbormaster’s office at the docks of Great Inagua, in Sequence 4, then pay him to raise his level: 500, 2,500 and 5,000 reales.', k: 'upgrade locked harbormaster' },
  { id: 'q-jones', group: 'Where people get stuck', name: 'The lowest point on the map', sub: 'Davy Jones’ Locker', at: { id: 'YQWzggEDKdQ', at: 0, title: 'The lowest point on the map', by: 'PowerPyx' }, what: 'Dive at The Black Trench. From the air barrel in the middle of the big wreck swim straight down, to a broken diving bell. Swim around it until it counts.', k: 'black trench dive' },
  { id: 'q-r1', group: 'Animus rifts', name: 'Wayward Souls', sub: 'After Sequence 4', at: R(0, 'Wayward Souls'), what: 'On the island off the south coast of Great Inagua. Prize: the Lock of Hair.', warn: ['Keep the chest in your hands', 'You lose health whenever you put it down, so open the way fast and pick it up again.'], k: 'rift' },
  { id: 'q-r2', group: 'Animus rifts', name: 'Wayward Desires', sub: 'From Sequence 8', at: R(27, 'Wayward Desires'), what: 'On the island straight north of Nassau. Step out of every green circle. Prize: the Queen Anne’s Revenge wheel.', k: 'rift' },
  { id: 'q-r3', group: 'Animus rifts', name: 'Wayward Minds', sub: 'After Delirium, Sequence 11', at: R(51, 'Wayward Minds'), what: 'North-west of Contoy, 14, 559. After the ropes, climb the stairs before you kill the shooter, or you can’t go on. At the end stay out of the light.', k: 'rift' },
  { id: 'q-r4', group: 'Animus rifts', name: 'True Purpose', sub: 'After the story', at: R(75, 'True Purpose'), what: 'North-east of Serranilla, 363, 176. A hard boss waits at the end. Save your bullets for its second half. Prize: the Dark Animus Corsair Pistol Swords.', k: 'rift' },
  { id: 'q-h1', group: 'Templar Hunts', name: 'Opía Apito', sub: 'Cayman Sound, 304, 311', at: Hu(65, 'Opía Apito'), what: 'Four missions, one key, and the Rabbit’s Foot.', k: 'templar key taino' },
  { id: 'q-h2', group: 'Templar Hunts', name: 'Rhona Dinsmore', sub: 'Havana, 216, 569', at: Hu(975, 'Rhona Dinsmore'), what: 'Four missions, one key. In the last one stay close to Rhona and shoot the barrel next to Flint when he stops.', k: 'templar key flint' },
  { id: 'q-h3', group: 'Templar Hunts', name: 'Antó', sub: 'Kingston, 618, 161', at: Hu(1851, 'Antó'), what: 'Four missions, one key.', k: 'templar key maroon' },
  { id: 'q-h4', group: 'Templar Hunts', name: 'Upton Travers', sub: 'South-east Nassau', at: Hu(2856, 'Upton Travers'), what: 'Four missions, one key. In the last one take the branches from the cliff and drop on Vance when he walks below.', k: 'templar key' },
];
export const Quests = () => (
  <AcPage game="black-flag" checked={day} title="Officers and quests" art={4} at="50% 40%" noButtons noSpoilers intro="Your three officers, the late quests, the rifts, and the places where people get stuck."
    sources={[['Vandal, officer missions', VA + 'assassin-s-creed-black-flag-resynced-all-officer-missions.html'], ['Vandal, A World Without Gold', VA + 'ac-black-flag-resynced-all-a-world-without-gold-missions-and-how-to-complete-them.html'], ['Vandal, all rifts', VA + 'assassin-s-creed-black-flag-resynced-all-animus-rifts.html'], ['Vandal, Templar Hunts', VA + 'assassin-s-creed-black-flag-resynced-all-templar-hunts.html'], ['Vandal, follow James Kidd', VA + 'how-to-follow-james-kidd-through-the-tomb-in-assassin-s-creed-black-flag-resynced.html'], ['PowerPyx, trophy guide', PP + 'trophy-guide-roadmap/']]}>
    <Section id="quests" title="What are you after?" sub="Officers and hunts open with Great Inagua, in Sequence 4 to 6."><Finder list={QUESTS} what="quests" tick="Done" by="Kind" /></Section>
  </AcPage>
);

const G = (at: number, title: string) => ({ id: 'brJo9KxRzHU', at, title, by: 'PlayStationGrenade' });
const FIRST: Thing[] = ([
  ['shells', 'Exotic Sea Shells', 'You get more from every animal you skin, and skins pay for your health, pistols and pouches. Take it before you hunt anything.', 'A chest between two buildings in Havana, 214, 568', G(78, 'Exotic Sea Shells')],
  ['fort', 'The fort in Dry Tortuga', 'Gives your front cannons a double shot, and opens the region for your fleet. You can win it without a mortar.', 'Dry Tortuga, the fort on the map', G(155, 'The first fort')],
  ['privateer-e', 'Privateer’s Cutlasses', '25 damage instead of 17, for nothing.', 'A chest on Florida, 376, 791', { id: 'q5v-5T4MBP8', at: 978, title: 'Privateer’s Cutlasses', by: 'Backseat Guides' }],
  ['morgan', 'Captain Morgan’s coat and pistols', 'A legendary outfit and quicker pistols, both on one island.', 'Black Island, 915, 618 and, under water, 917, 616', G(107, 'Captain Morgan’s outfit')],
  ['drake', 'Captain Drake’s Swords and outfit', '38 damage, as much as any sword in the game.', 'Sacrifice Island in the far west, 15, 550 and 23, 552', G(368, 'Captain Drake’s outfit and swords')],
  ['anchor', 'Anchor Medallion', 'Better loot from everything that floats at sea. You are there anyway.', 'Sacrifice Island too, 16, 544', G(398, 'Anchor Medallion')],
  ['lucy', 'Lucy Baldwin', 'Her Perfect Brace makes hard sea fights possible.', 'Go ashore at Salt Key Bank', O(60, 'Lucy Baldwin')],
  ['rapiers', 'Officer’s Rapiers', 'Four takedowns in a row after a good parry.', 'General store on Great Inagua at level 2, for 8,500', G(307, 'Officer’s Rapiers')],
  ['bourgeoys', 'Le Bourgeoys Blades', 'Swords that fire three shots without using bullets, with 38 damage.', 'The quest Art Lover. Talk to the butler in the manor and bring him art', G(274, 'Le Bourgeoys Blades')],
  ['brigs', 'Five Brigs for your fleet', 'They bring money while you play, and the 19 art pieces that come from nowhere else.', 'Board them from Sequence 4 on', { id: 'f7LR0MCFu_M', at: 205, title: 'Kenway’s Fleet', by: 'akhafasu' }],
  ['bones', 'Bones for the Skeleton Crew', 'It takes 206. Start saving when you start hunting.', 'The secret shop at 550, 638', G(22, 'The Skeleton Crew')],
  ['keys', 'Animus Keys', 'The floating blocks. They buy Ezio’s and Altaïr’s swords, Naoe’s Shadowblade and three old outfits.', 'All over the map. Spend them in the rift in your cabin', G(457, 'Animus Keys')],
] as const).map(([id, name, what, where, at], i) => ({ id: 'get-' + id, name: `${i + 1}. ${name}`, group: 'In this order', what, at, facts: [['Where', where]] as const }));
export const Early = () => (
  <AcPage game="black-flag" checked={day} title="Get these early" art={6} at="50% 40%" noButtons noSpoilers intro="Twelve things that make the rest of Black Flag easier, in a good order."
    sources={[['PlayStationGrenade, items to get early', yt('brJo9KxRzHU')], ['gameranx, things the game doesn’t tell you', yt('pRBdl9WpluE')], ['Boomstick Gaming, 25 tips', yt('TmrLZJPXvmQ')], ['Vandal, all weapons', VA + 'assassin-s-creed-black-flag-resynced-all-weapons-and-how-to-get-them.html']]}>
    <Section id="first" title="In this order"><Finder list={FIRST} what="things to get" tick="Got it" /></Section>
    <Section id="tips" title="Small things that help"><Tips tips={[
      ['Forts first, then the ship', 'Forts pay in metal, wood and money, and open the sea map for your fleet.'],
      ['Don’t buy the diving bell', 'It costs 5,000 at the shipwright. Do what Adé asks in Sequence 6 and you get it for free.'],
      ['Any sword can look like any other', 'In the inventory, hover over a weapon and press Customize.'],
      ['Nothing can be missed', 'Every place opens again after the story, and enemies at warehouses come back after two hours.'],
      ['Five drinks in the tavern of Grand Cayman', 'You wake up next to a chest you can’t reach in another way.'],
      ['The rogue wave', 'Let it hit your side in the storm at the end of The Treasure Fleet, Sequence 2. That is the easy way to the achievement Unsinkable.'],
    ]} /></Section>
  </AcPage>
);
