import { Peek, type Clip, type GuidePart } from '~/sections/aaa';
import { Ico } from '../bits';
import { CLIPS } from '../clips';
import { GtaGuide } from '../GtaPage';
import { Done, L } from './bits';

const ALL: readonly (readonly [kind: string, name: string, gets: string, need: string, video: Clip])[] = [
  ['part', '50 spaceship parts', 'The Space Docker, a car that hums like a UFO', 'All of them', CLIPS.parts], ['scrap', '50 letter scraps', 'The mission A Starlet in Vinewood', 'All of them', CLIPS.scraps], ['jump', '50 stunt jumps', 'The achievement Show Off', '25 of them', CLIPS.jumps], ['bridge', '50 bridges', 'Half of the achievement Close Shave', '25 of them', CLIPS.bridges], ['knife', '15 knife flights', 'The other half of it', '8 of them', CLIPS.knife],
  ['waste', '30 barrels of nuclear waste', '$23,000 each, and $250,000 for all', '', CLIPS.waste], ['mosaic', '50 monkey mosaics', 'Monkey clothes for Trevor', '', CLIPS.mosaics], ['peyote', '27 peyote plants', 'You play as an animal', '', CLIPS.peyote], ['golden', '7 golden peyotes', 'You play as Bigfoot', '', CLIPS.golden], ['cash', '12 hiding places with money', '$7,000 to $100,000 each', '', CLIPS.cases], ['tract', '10 Epsilon tracts', 'Nothing. It is a joke.', '', CLIPS.tracts],
];
const cards = (need: boolean) => <ul className="g5-peeks">{ALL.filter(a => !!a[3] === need).map(([k, name, gets, n, video]) => <li key={k} className="aa-box"><Peek clip={video} /><div><b><L at={'map?kind=' + k}>{name}</L></b>{n && <small><Ico n="100-percent" />{n} for 100%</small>}<p>{gets}</p></div></li>)}</ul>;
const PARTS: GuidePart[] = [
  { id: 'all', title: 'What there is', body: <><h3>You need these for 100%</h3>{cards(true)}<h3>For money or fun</h3>{cards(false)}</> },
  { id: 'first', title: '1. Parts and scraps in one ride', body: <><p>Do these two together, because many lie close to each other. Wait until Franklin has met Omega in Far Out, right after the story mission Fame or Shame: before that the parts are not there.</p><Done kind="part" /><Done kind="scrap" /><p>Go round the coast first, then the desert, then the city. A helicopter lands on nearly every roof you need, and Franklin or Michael can swim down to the wet ones without gear. You hear a part hum when you are near it.</p></> },
  { id: 'fly', title: '2. Bridges and knife flights', body: <p>Finish the flight school before you try. Take the Buzzard for the bridges, its blades are short, and a stunt plane for the gaps between the towers. Fly in from far away and keep it slow. If you crash, you only start that one again.</p> },
  { id: 'jumps', title: '3. Stunt jumps', body: <p>A fast motorbike, Franklin and a quicksave before each ramp. <L at="guides/stunt-jumps">All 50 with a list to tick</L></p> },
  { id: 'sea', title: '4. Under the sea', body: <p>Buy the Sonar Collections Dock for $250,000 after The Merryweather Heist. It comes with a submarine and a boat that shows the barrels. All 30 pay $940,000 together. Take the money cases on the way, they lie on the same wrecks.</p> },
  { id: 'phone', title: '5. With your phone', body: <p>Lamar tells Franklin about the monkey mosaics after Repossession. A photo of each is enough. Beverly has a second photo job: 20 kinds of animals, and the prize is the Kraken, a submarine for four.</p> },
  { id: 'last', title: 'Last of all', body: <p>Golden peyotes need 100%, the mission The Last One and all 27 normal plants. Each grows on one day of the week, and only in fog or snow. <L at="tools/secrets">More secrets</L></p> },
];
export const Collectibles = () => (
  <GtaGuide pic="collectibles" by="Franklin" at="50% 45%" title="Every collectible" intro="What they are for, which ones you need, and the order that saves the most time." parts={PARTS}
    lead={<p>Only parts, scraps, stunt jumps, bridges and knife flights count for 100%. The rest is for money or fun.</p>}
    sources={[['The game’s own scripts: every place', 'https://github.com/calamity-inc/GTA-V-Decompiled-Scripts'], ['Sportskeeda: collectibles and rewards', 'https://www.sportskeeda.com/gta/full-list-collectibles-rewards-gta-5'], ['GamesRadar: wildlife photos', 'https://www.gamesradar.com/gta-5-wildlife-photography-challenge-guide'], ['Beebom: hidden packages', 'https://beebom.com/gta-5-hidden-packages-locations'], ['GTA Wiki: properties', 'https://gta.wiki/w/Properties_in_GTA_V']]} />
);
