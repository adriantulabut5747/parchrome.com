// What is it for: tap a find, a piece of gear or an odd vehicle and see who wants it and what you get.
import { ItemFor, Key, VideoAt, type Clip, type Item } from '~/sections/aaa';
import { Sec } from './bits';
import { CLIPS, goldClip } from './clips';
import { withBase } from '~/shell/paths';
import { GtaPage } from './GtaPage';

const SOURCES = [
  ['The game’s own scripts', 'https://github.com/calamity-inc/GTA-V-Decompiled-Scripts'], ['Sportskeeda: collectibles and rewards', 'https://www.sportskeeda.com/gta/full-list-collectibles-rewards-gta-5'], ['GTA Wiki: properties', 'https://gta.wiki/w/Properties_in_GTA_V'], ['GTA Wiki: random events', 'https://gta.wiki/w/Random_Events_in_GTA_V'], ['PowerPyx: submarine pieces', 'https://www.powerpyx.com/gta-v-all-submarine-piece-locations-death-at-sea-walkthrough/'], ['GamesRadar: wildlife photos', 'https://www.gamesradar.com/gta-5-wildlife-photography-challenge-guide'],
] as const;
const map = (kind: string) => ({ href: '/gta-5/map?kind=' + kind, link: 'Show them on the map' }), pin = (id: string) => ({ href: '/gta-5/map?pin=' + id, link: 'Show it on the map' });
const pic = (n: string, clip?: Clip) => ({ img: withBase(`/aaa/gta-5/icons/${n}.svg`), show: clip && <VideoAt {...clip} /> });
const ITEMS: Item[] = [
  { name: 'Spaceship part', ...pic('part', CLIPS.parts), kind: 'Finds', use: 'Omega wants all 50. He builds the Space Docker from them, a car that sounds like a UFO. They also count for 100%.', from: 'All over the map, after Franklin met Omega in Far Out.', ...map('part') },
  { name: 'Letter scrap', ...pic('scrap', CLIPS.scraps), kind: 'Finds', use: 'All 50 make one letter: the confession of an old murder. Franklin then gets the mission A Starlet in Vinewood. They count for 100%.', from: 'All over the map, from the start.', also: 'paper confession leonora johnson', ...map('scrap') },
  { name: 'Nuclear waste', ...pic('barrel', CLIPS.waste), kind: 'Finds', use: '$23,000 for each barrel, and $250,000 more for all 30. The achievement Waste Management.', from: 'The sea floor, once you own the Sonar Collections Dock.', also: 'barrel', ...map('waste') },
  { name: 'Submarine piece', ...pic('piece', CLIPS.sub), kind: 'Finds', use: 'Abigail wants all 30 from Michael. When you have them she calls for the mission What Lies Beneath. Not needed for 100%.', from: 'The sea floor, after Blitz Play and with the Sonar dock.', ...pin('sf-abigail1') },
  { name: 'Monkey mosaic', ...pic('mosaic', CLIPS.mosaics), kind: 'Finds', use: 'Take a photo of all 50 and Trevor gets monkey clothes. Not needed for 100%.', from: 'Walls all over the city. Lamar tells Franklin about them after Repossession.', ...map('mosaic') },
  { name: 'Peyote plant', ...pic('peyote', CLIPS.peyote), kind: 'Finds', use: 'Eat it and you play as an animal until you wake up. There are 27, with dogs, birds, fish and more.', from: 'Wild places on the land and under water.', also: 'cactus animal', ...map('peyote') },
  { name: 'Golden peyote', ...pic('golden', CLIPS.golden), kind: 'Finds', use: 'You play as Bigfoot. Seven days, seven plants, and a surprise at the end.', from: 'One for each day of the week, only after 100% and all 27 normal plants.', also: 'bigfoot beast', ...map('golden') },
  { name: 'Epsilon tract', ...pic('tract', CLIPS.tracts), kind: 'Finds', use: 'Nothing. Each one only holds a hint for the next, and the tenth ends the joke.', from: 'After the last Epsilon mission, with Michael.', ...map('tract') },
  { name: 'Money case', ...pic('cash', CLIPS.cases), kind: 'Finds', use: 'Pick it up and the money is yours, between $7,000 and $25,000.', from: 'Wrecks on the sea floor and the Altruist camp.', also: 'briefcase hidden package', ...map('cash') },
  { name: 'Epsilon robes', ...pic('robe', CLIPS.epsilon), kind: 'Gear', use: 'Michael has to wear them for ten days, and for the run through the desert. Keep them on for the last meeting too.', from: 'The Epsilon website, $25,000.', keep: 'keep', href: '/gta-5/guides/epsilon', link: 'The Epsilon guide' },
  { name: 'Scuba gear', ...pic('scuba'), kind: 'Gear', use: 'You can stay under water as long as you like. You need it for the barrels, the money cases and the Murder Mystery.', from: 'It comes with the boat at the Sonar dock.', also: 'diving suit', ...pin('sf-abigail1') },
  { name: 'Stun gun', ...pic('stungun', CLIPS.bonds), kind: 'Gear', use: 'It puts people down without killing them. Trevor’s bail bonds pay more for a target who is alive.', from: 'The random event with the abandoned van in Grand Senora Desert.', keep: 'keep', also: 'taser', ...pin('re-surfer') },
  { name: 'BZ gas', ...pic('gas', goldClip('jhp2a', 'BZ Gas Grenades')), kind: 'Gear', use: 'It puts everyone in a room to sleep. You use it in the quiet plan for the jewel store. Keep out of the cloud yourself.', from: 'Stolen in the setup for the quiet plan.', href: '/gta-5/tools/heists', link: 'The heist planner' },
  { name: 'Sticky bomb', ...pic('sticky'), kind: 'Gear', use: 'Throw it, walk away, set it off. It opens armored vans and the boarded mine of the Murder Mystery.', from: 'Ammu-Nation.', keep: 'use', href: '/gta-5/tools/murder-mystery', link: 'The Murder Mystery' },
  { name: 'Black and white filter', ...pic('film', CLIPS.murder), kind: 'Gear', use: 'Two film looks for the whole game. Call Isaac on the phone to switch between them.', from: 'The end of the Murder Mystery, with Michael.', also: 'noir film', href: '/gta-5/tools/murder-mystery', link: 'How to get it' },
  { name: 'Space Docker', ...pic('docker', CLIPS.docker), kind: 'Vehicles', use: 'Omega’s car, with its own lights and sounds. There is only one.', from: 'All 50 spaceship parts.', keep: 'keep', ...pin('car-docker') },
  { name: 'Duke O’Death', ...pic('muscle', CLIPS.duke), kind: 'Vehicles', use: 'An armored muscle car. Nearly nothing stops it.', from: 'The random event Duel on Route 68.', keep: 'keep', ...pin('re-duel') },
  { name: 'Kraken', ...pic('sub', CLIPS.wildlife), kind: 'Vehicles', use: 'A submarine with a big window. Good for the barrels and the wrecks.', from: 'Send in photos of all 20 kinds of animals. It waits at the pier of Cape Catfish.', keep: 'keep', also: 'submarine wildlife', href: '/gta-5/guides/collectibles', link: 'All collectibles' },
  { name: 'Dodo', ...pic('seaplane', CLIPS.dodo), kind: 'Vehicles', use: 'A plane that lands on water. It makes the coast and the islands easy.', from: 'The random event Sea plane in the east.', keep: 'keep', also: 'seaplane', ...pin('re-seaplane') },
  { name: 'KIFFLOM1 tractor', ...pic('tractor', CLIPS.epsilon), kind: 'Vehicles', use: 'A rusty tractor, and a joke. You only get it when you give the $2.1 million back.', from: 'The last Epsilon mission.', href: '/gta-5/guides/epsilon', link: 'Take the money instead' },
];
export const Items = () => (
  <GtaPage pic="items" at="50% 45%" title="What is it for" intro="You found something strange? Pick it here and see who wants it, what you get and whether to keep it." sources={SOURCES} noButtons noSpoilers>
    <Sec id="items" title="Pick what you found" by="Franklin" say="Tap it. I tell you who wants it and what you get."><ItemFor items={ITEMS} what="finds, gear and vehicles" /><div className="g5-more g5-gap"><Key href="/gta-5/guides/collectibles" end="go">The best order to collect</Key></div></Sec>
  </GtaPage>
);
