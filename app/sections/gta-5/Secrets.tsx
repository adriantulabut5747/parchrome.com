// The secrets: a video of each one first, then what to do, where, when and with what.
import { mapLink, Peek, to, VideoAt, type Clip, type Puzzle } from '~/sections/aaa';
import { Find, Ico, Sec } from './bits';
import { CLIPS } from './clips';
import { GTA } from './data';
import { GtaPage } from './GtaPage';
import { Spot } from './Spot';

const SOURCES = [
  ['The game’s own scripts: hours, weather and places', 'https://github.com/calamity-inc/GTA-V-Decompiled-Scripts'], ['GTA Wiki: easter eggs', 'https://gta.wiki/w/Easter_Eggs_in_GTA_V'], ['GamesRadar: GTA 5 easter eggs', 'https://www.gamesradar.com/gta-5-easter-eggs'], ['Gamepressure: easter eggs map', 'https://www.gamepressure.com/gtav/easter-eggs-map/zb5679'], ['SegmentNext: UFO locations', 'https://segmentnext.com/gta-5/items/ufos'],
] as const;
interface Egg extends Puzzle { group: 'ufo' | 'chiliad' | 'sea' }
const EGGS: Egg[] = [
  { id: 'egg-sunken-ufo', group: 'ufo', title: 'The UFO under water', video: CLIPS.ufoSea, answer: 'It lies on the sea floor off the north coast, broken in two. You can go there from the first day.', landmark: 'East of Paleto Bay, north of the small islands, 110 m down.', needs: 'A submarine. Scuba gear kills you that deep.' },
  { id: 'egg-chiliad-ufo', group: 'ufo', title: 'The UFO on Mount Chiliad', video: CLIPS.ufoChiliad, answer: 'Stand on the lookout at the top at 3 in the morning while it rains. It hangs right above you.', landmark: 'The wooden deck behind the cable car station.', needs: '100% of the story mode', when: '3:00 to 4:00, only in rain or thunder',
    steps: ['Take the cable car up, and save at a house first.', ['Be there by 2:30', 'Franklin sleeps eight hours, so go to bed at about 18:00.'], ['Make it rain', 'Wait for it, or use the weather cheat. Cheats switch off achievements until you load your save.'], 'Look up at 3:00. It is gone at 4:00.'] },
  { id: 'egg-zancudo-ufo', group: 'ufo', title: 'The UFO over Fort Zancudo', video: CLIPS.ufoZancudo, answer: 'Fly straight up over the army base until the clouds are below you. It is huge, and it doesn’t move.', landmark: '1,450 m above the control tower.', needs: '100% of the story mode, and something that flies' },
  { id: 'egg-hippy-ufo', group: 'ufo', title: 'The UFO over the painted hill', video: CLIPS.ufoSandy, answer: 'Fly straight up over the hill with the words Beam Me Up. This one pushes you away when you come close.', landmark: '2,400 m above the hill, on the coast road north of Sandy Shores.', needs: '100% of the story mode, and something that flies' },
  { id: 'egg-mural', group: 'chiliad', title: 'The mural of Mount Chiliad', video: CLIPS.mural, answer: 'A mountain with a UFO, an egg and a man with a jetpack. Only the UFO is in the story mode. Nobody ever found a jetpack there.', landmark: 'On the wall inside the cable car station at the top.', needs: 'Nothing. The cable car brings you up.' },
  { id: 'egg-gordo-ghost', group: 'chiliad', title: 'The ghost of Mount Gordo', video: CLIPS.ghost, answer: 'Look through a sniper scope from the cliff. A white woman floats over a rock, with the name JOCK in blood below her.', landmark: 'The rocks north of the lighthouse, high above the sea.', when: '23:00 to midnight', needs: 'A sniper rifle or the phone camera. She is gone when you walk up.' },
  { id: 'egg-hatch', group: 'sea', title: 'The glowing hatch', video: CLIPS.hatch, answer: 'A light shines on the sea floor. Come close, but not too close, and you hear knocking. It is Morse code: “Hey, you never call, how’d you fancy going bowling?”', landmark: 'Far out in the east, 170 m down.', needs: 'A submarine', lose: { title: 'Too deep, and the pressure kills you at once', text: 'Save first, and stop when the screen starts to crack.' } },
  { id: 'egg-sea-monster', group: 'sea', title: 'The sea monster', video: CLIPS.bones, answer: 'The bones of a giant animal. You can see them from a boat when the water is calm.', landmark: 'Off the beach houses of Chumash, 25 m down.', needs: 'Scuba gear or a submarine' },
];
const cards = (g: Egg['group']) => <div className="g5-stack">{EGGS.filter(e => e.group === g).map(e => <Find key={e.id} {...e} tick shot={e.id} pic={<Spot id={e.id} name={e.title} />} map={mapLink(GTA, e.id)} />)}</div>;
const MORE: readonly (readonly [name: string, when: string, text: string, video: Clip])[] = [
  ['A frozen alien', 'In the prologue', 'Turn off to the right before the railway crossing, down to the frozen river, and look at the ice under the bridge. Be quick, or the mission fails. You can replay it from the pause menu.', CLIPS.alien],
  ['Bigfoot in the woods', 'In the mission Predator', 'You look for two brothers from a helicopter, with a scope that shows heat. A third warm dot stands in the lower right and is gone after a few seconds.', CLIPS.bigfoot],
  ['The real hunt for Bigfoot', 'After 100%', 'Franklin finds a new stranger in the woods of Mount Chiliad. The mission is called The Last One.', CLIPS.hunt],
  ['The snowman in the cold store', 'Any time', 'At the Fridgit cold storage in the east of the city one door stands open a little. Shoot away the boxes behind it.', CLIPS.snowman],
  ['The dog at the grave', '10:00 to 14:00', 'At the Hill Valley church in Pacific Bluffs a dog sits down by one grave, like Greyfriars Bobby, who waited for his owner for years.', CLIPS.dog],
  ['Two women and a cliff', 'Around 19:00, by chance', 'Fly near the Altruist camp. Police surround an open car, and it drives off the edge, like the end of Thelma and Louise.', CLIPS.cliff],
  ['A deal gone wrong', 'A random event', 'Four cars and dead men, north-east of the highway bridge at Mount Chiliad. A case with $25,000 lies down the hill. Take it and leave fast.', CLIPS.deal],
];
const BIG: readonly (readonly [name: string, icon: string, text: string, href: string, video: Clip])[] = [
  ['The Murder Mystery', 'murder-mystery', 'Michael solves an old Vinewood murder and gets two film filters.', '/gta-5/tools/murder-mystery', CLIPS.murder],
  ['The Epsilon Program', 'epsilon', 'Join a strange religion for $90,500, or run off with its money.', '/gta-5/guides/epsilon', CLIPS.epsilon],
];

export function Secrets() {
  return (
    <GtaPage pic="secrets" at="50% 40%" title="Secrets" intro="Four UFOs, a ghost, a hatch in the sea and a mountain that never told us everything." sources={SOURCES} noButtons noSpoilers>
      <Sec id="ufos" title="The four UFOs" by="Franklin" say="One is there from the start. The other three wait for 100%.">{cards('ufo')}</Sec>
      <Sec id="mountains" title="The mountains" by="Michael" say="A drawing nobody has solved, and a woman who fell.">{cards('chiliad')}</Sec>
      <Sec id="sea" title="Under the sea" by="Trevor" say="Bring a submarine. The Sonar Collections Dock comes with one.">{cards('sea')}</Sec>
      <Sec id="more" title="More to see" ico="eye" say="Short ones, for when you are close.">
        <ul className="g5-peeks">{MORE.map(([b, when, text, video]) => <li key={b} className="aa-box"><Peek clip={video}><p>{text}</p></Peek><div><b>{b}</b><small><Ico n="clock" />{when}</small><p>{text}</p></div></li>)}
          <li className="aa-box"><span className="g5-tile"><Ico n="party" /></span><div><b>The party at the mansion</b><small><Ico n="clock" />Every night</small><p>A big house in Richman, in the north-west of the city, has a pool party. Walk in through the gate and go round the back.</p></div></li></ul>
      </Sec>
      <Sec id="mystery" title="Two bigger mysteries" ico="secrets" say="They have their own pages.">
        <div className="g5-two">{BIG.map(([b, icon, text, href, video]) => <div key={href} className="aa-box g5-bigm"><VideoAt {...video} wide /><a className="g5-link" {...to(href)}><Ico n={icon} /><span><b>{b}</b><small>{text}</small></span></a></div>)}</div>
      </Sec>
    </GtaPage>
  );
}
