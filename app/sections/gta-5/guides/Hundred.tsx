import { Missable, type GuidePart } from '~/sections/aaa';
import { Ico } from '../bits';
import { GtaGuide } from '../GtaPage';
import { SHARES } from '../hundred';
import { L, P, Pts } from './bits';

const HOW: Record<string, string> = { story: '69 missions', misc: 'Collectibles and things you do once', sf: '20 side missions, all for Franklin', hobby: '42 races, lessons and games', event: 'Any 14 random events', friend: 'Four evenings out' };
const SIGN: Record<string, string> = { story: 'missions', misc: 'collectibles', sf: 'people', hobby: 'golf', event: 'star-plus', friend: 'drunk' };
const PARTS: GuidePart[] = [
  { id: 'counts', title: 'What counts', body: <>
    <p>This is how the game itself adds it up:</p>
    <ul className="g5-pts g5-shares">{SHARES.map(s => <li key={s.id}><Ico n={SIGN[s.id]} /><div><b>{s.name}</b><small>{HOW[s.id]}</small><i aria-hidden="true"><u style={{ width: s.share + '%' }} /></i></div><strong>{s.share}%</strong></li>)}</ul>
    <p>Gold medals, rampages, mosaics, peyotes, submarine parts and Epsilon don’t count.</p>
  </> },
  { id: 'story', title: '1. The story, 55%', body: <>
    <p>Just play it, and stop for every red or blue dot on the small map. Those are random events, and you need 14 of them.</p>
    <Missable title="Choose option C at the end">With one of the three gone you can still finish 100%, but you lose his side missions and a few achievements.</Missable>
  </> },
  { id: 'franklin', title: '2. Franklin’s side missions, 10%', body: <>
    <p>Tonya’s tow truck, Hao’s race, Beverly’s photos, Barry’s stash cars, Dom’s jumps and Mary Ann’s last run. All of them are Franklin’s, and most open one after the other when you do the one before. <a href="/gta-5/map?kind=stranger">See them on the map</a></p>
    <p>Omega and Dreyfuss need all the spaceship parts and all the letter scraps, so they come last.</p>
  </> },
  { id: 'flight', title: '3. In the air', body: <>
    <p>Do the flight school first. It makes every plane calmer, and that helps with the rest:</p>
    <Pts><P i="heli">25 bridges, with a helicopter with short blades</P><P i="stunt">8 knife flights between two buildings</P><P i="parachute">13 parachute jumps</P></Pts><p><L at="guides/gold-medals">The gold medal guide</L> has the times.</p>
  </> },
  { id: 'collect', title: '4. The long search', body: <><p>50 parts, 50 scraps and 25 stunt jumps. Many parts and scraps lie close together, so take both on the same ride. A helicopter saves you hours. <L at="guides/collectibles">The collecting guide</L> has the order, and <L at="map">the map</L> remembers what you have.</p></> },
  { id: 'hobbies', title: '5. Hobbies and one evening out', body: <>
    <Pts><P i="race"><b>Races:</b> five in the street, six off the road, four at sea. The first three places count.</P><P i="triathlon"><b>Triathlons:</b> three of them. The last one takes about half an hour, so raise the stamina to full first. Then you never get tired.</P><P i="aim"><b>Shooting range:</b> bronze in all three challenges of all six guns.</P><P i="golf"><b>Small ones:</b> golf at par, one tennis match, one game of darts, one private dance.</P><P i="chop"><b>Friends:</b> pick up Lamar and visit a bar, the cinema, darts and the strip club in one night.</P></Pts>
  </> },
  { id: 'once', title: '6. The small ones people forget', body: <><Pts><P i="house">Buy five properties that earn money</P><P i="net">Buy one vehicle on the phone’s internet</P><P i="dog">Walk Chop and throw the ball</P><P i="stores">Rob one store</P><P i="film">See a film alone, to the end</P><P i="party">One booty call and one prostitute</P></Pts><p><L at="tools/save-check">Tick them off in the save check.</L></p></> },
  { id: 'reward', title: 'What you get', body: <p>The achievement Career Criminal, UFOs over the map, and The Last One: a mission for Franklin with a hunter in the woods. After that the golden peyotes open. <L at="tools/secrets">The secrets page</L> shows where the UFOs hang.</p> },
];
export const Hundred = () => (
  <GtaGuide pic="100-percent" by="Michael" at="50% 40%" title="The road to 100%" intro="What counts, in which order it goes fastest, and the small things nearly everyone forgets." parts={PARTS}
    lead={<p>Finish the story first, do the flight school next, and leave the 100 collectibles for the end. Expect 50 to 60 hours in all.</p>}
    sources={[['The game’s own scripts: the list and the shares', 'https://github.com/calamity-inc/GTA-V-Decompiled-Scripts'], ['PowerPyx: 100% checklist', 'https://www.powerpyx.com/gta-v-100-completion-checklist-guide/'], ['PowerPyx: trophy guide and hours', 'https://www.powerpyx.com/gta-v-trophy-guide-roadmap/'], ['GamesRadar: 100% guide', 'https://www.gamesradar.com/gta-5-100-completion-guide']]} />
);
