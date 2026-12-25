// The secrets: each one with its answer first, the spot from above, the hour and what you need.
import { Fold, mapLink, PuzzleCard, Section, to, type Puzzle } from '~/sections/aaa';
import { GTA } from './data';
import { GtaPage } from './GtaPage';
import { Spot } from './Spot';

const SOURCES = [
  ['The game’s own scripts: hours, weather and places', 'https://github.com/calamity-inc/GTA-V-Decompiled-Scripts'], ['GTA Wiki: easter eggs', 'https://gta.wiki/w/Easter_Eggs_in_GTA_V'], ['GamesRadar: GTA 5 easter eggs', 'https://www.gamesradar.com/gta-5-easter-eggs'], ['Gamepressure: easter eggs map', 'https://www.gamepressure.com/gtav/easter-eggs-map/zb5679'], ['SegmentNext: UFO locations', 'https://segmentnext.com/gta-5/items/ufos'],
] as const;
interface Egg extends Puzzle { group: 'ufo' | 'chiliad' | 'sea' }
const EGGS: Egg[] = [
  { id: 'egg-sunken-ufo', group: 'ufo', title: 'The UFO under water', answer: 'Take a submarine to the sea floor off the north coast. The ship lies there, broken in two, from the first day of the game.', landmark: 'East of Paleto Bay, north of the cluster of small islands, about 110 m down.', needs: 'A submarine. You die at that depth in scuba gear.', when: 'Any time' },
  { id: 'egg-chiliad-ufo', group: 'ufo', title: 'The UFO on Mount Chiliad', answer: 'Stand on the lookout at the top of the mountain at 3 in the morning while it rains or thunders. It hangs right above you.', landmark: 'The wooden deck behind the cable car station.', needs: '100% of the story mode', when: 'From 3:00 to 4:00, only in rain or a thunderstorm',
    steps: ['Take the cable car up and save at a house first, so you can try again.', ['Get there by 2:30', 'Sleeping moves the clock. Franklin sleeps eight hours, so go to bed at about 18:00.'], ['Make it rain', 'Wait for bad weather, or use the weather cheat until it rains. Cheats switch off achievements until you load your save.'], 'Look up at 3:00. It is gone at 4:00.'] },
  { id: 'egg-zancudo-ufo', group: 'ufo', title: 'The UFO over Fort Zancudo', answer: 'Fly straight up above the control tower of the army base until the clouds are below you. It is huge, and it doesn’t move.', landmark: 'About 1,450 m above the tower.', needs: '100% of the story mode, and something that flies', when: 'Any time' },
  { id: 'egg-hippy-ufo', group: 'ufo', title: 'The UFO over the painted hill', answer: 'Fly straight up above the hill with the words Beam Me Up. It is the highest of the four. It pushes you away when you come close.', landmark: 'About 2,400 m above the hill, on the coast road north of Sandy Shores.', needs: '100% of the story mode, and something that flies', when: 'Any time' },
  { id: 'egg-mural', group: 'chiliad', title: 'The mural of Mount Chiliad', answer: 'The drawing on the wall of the cable car station shows the mountain with a UFO, an egg and a man with a jetpack. Only the UFO is in the story mode. Nobody has ever found a jetpack there.', landmark: 'Inside the station at the top. The same signs are painted on the rocks around it.', needs: 'Nothing. The cable car brings you up.', when: 'Any time' },
  { id: 'egg-gordo-ghost', group: 'chiliad', title: 'The ghost of Mount Gordo', answer: 'Stand on the cliff north of the lighthouse an hour before midnight and look through a sniper scope. A white woman floats over a rock, with the name JOCK in blood below her.', landmark: 'The rocks on the north-east side, high above the sea.', when: 'From 23:00 to midnight', needs: 'A sniper rifle or the phone camera. She is gone when you walk up.' },
  { id: 'egg-hatch', group: 'sea', title: 'The glowing hatch', answer: 'Far out in the east a light shines on the sea floor. Come close, but not too close, and you hear knocking: Morse code for “Hey, you never call, how’d you fancy going bowling?”', landmark: 'Straight east of the San Chianski mountains, about 170 m down.', needs: 'A submarine', when: 'Any time', lose: { title: 'The pressure kills you at once if you dive too deep', text: 'Save first and stop when the screen starts to crack.' } },
  { id: 'egg-sea-monster', group: 'sea', title: 'The sea monster', answer: 'The bones of a giant animal lie on the sea floor off Chumash. You can see it from a boat when the water is calm.', landmark: 'Off the beach houses of Chumash, about 25 m down.', needs: 'Scuba gear or a submarine', when: 'Any time' },
];
const card = (e: Egg) => <PuzzleCard key={e.id} {...e} tick shot={e.id} pic={<Spot id={e.id} name={e.title} />} map={mapLink(GTA, e.id)} />;
const MORE = [
  ['A frozen alien', 'In the first minutes of the game.', 'In the prologue you drive to a railway crossing. Turn off to the right before it, go down to the frozen river and look at the ice under the bridge. Be quick, the mission fails if you stay too long. You come back to this snow once more later in the story, and you can replay the mission from the pause menu.'],
  ['Bigfoot in the woods', 'In the mission Predator.', 'As Michael you look for two brothers from a helicopter, with a scope that shows heat. A third warm dot stands in the lower right and is gone after a few seconds.'],
  ['The real hunt for Bigfoot', 'The reward for 100%.', 'Finish everything, and Franklin finds a new stranger in the woods of Mount Chiliad. The mission is called The Last One.'],
  ['The snowman in the cold store', 'Any time.', 'Go to the Fridgit cold storage in the east of the city. One door stands open by a hand’s width. Shoot away the boxes behind it, and a snowman looks back at you.'],
  ['The dog at the grave', 'From 10:00 to 14:00.', 'At the gate of the Hill Valley church in Pacific Bluffs a dog walks up the path and sits down by one grave. It is a bow to Greyfriars Bobby, the dog that waited for its owner for years.'],
  ['Two women and a cliff', 'In the early evening, by chance.', 'Fly near the Altruist camp around 19:00. Police cars surround an open car on the cliff, and it drives off the edge, like the end of Thelma and Louise.'],
  ['A deal gone wrong', 'A random event.', 'North-east of the highway bridge at Mount Chiliad four cars stand between dead men. A case with $25,000 lies further down the hill. Take it and leave fast, because more people are on their way.'],
  ['The party at the mansion', 'At night.', 'In Richman, in the north-west of the city, is a big house with a pool party every night. Walk in through the gate and go round the back.'],
] as const;

export function Secrets() {
  return (
    <GtaPage pic="secrets" at="50% 40%" title="Secrets" intro="Four UFOs, a ghost, a hatch in the sea and a mountain that never told us everything. Each one with its place and its hour." sources={SOURCES} noButtons noSpoilers>
      <Section id="ufos" title="The four UFOs" sub="One is there from the start. The other three wait for 100%."><div className="g5-stack">{EGGS.filter(e => e.group === 'ufo').map(card)}</div></Section>
      <Section id="mountains" title="The mountains" sub="A drawing, and a woman who fell."><div className="g5-stack">{EGGS.filter(e => e.group === 'chiliad').map(card)}</div></Section>
      <Section id="sea" title="Under the sea" sub="Bring a submarine. The Sonar Collections Dock comes with one."><div className="g5-stack">{EGGS.filter(e => e.group === 'sea').map(card)}</div></Section>
      <Section id="more" title="More to see" sub="Short ones, for when you are close.">{MORE.map(([b, when, text]) => <Fold key={b} title={b} sub={when}>{text}</Fold>)}</Section>
      <Section id="mystery" title="Two bigger mysteries" sub="They have their own pages."><div className="g5-two">
        <a className="aa-box g5-pad g5-link" {...to('/gta-5/tools/murder-mystery')}><h3>The Murder Mystery</h3><p>Michael solves an old Vinewood murder and gets two film filters for the whole game.</p></a>
        <a className="aa-box g5-pad g5-link" {...to('/gta-5/guides/epsilon')}><h3>The Epsilon Program</h3><p>Join a strange religion, give away $90,500 and earn an achievement. Or run off with its money.</p></a>
      </div></Section>
    </GtaPage>
  );
}
