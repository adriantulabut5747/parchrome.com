import { mapLink, Missable, VideoAt, type GuidePart, type Puzzle } from '~/sections/aaa';
import { Find, Ico } from '../bits';
import { CLIPS } from '../clips';
import { GTA } from '../data';
import { GtaGuide } from '../GtaPage';
import { Spot } from '../Spot';
import { Done, L, P, PinList, pin, Pts } from './bits';

const CARS: Puzzle[] = [
  { id: 'ep-vacca', video: CLIPS.vacca, title: 'Pegassi Vacca', answer: 'On the driveway of 3659 Wild Oats Drive.', landmark: 'Just down the hill from Franklin’s house in Vinewood Hills.' }, { id: 'ep-surano', video: CLIPS.surano, title: 'Benefactor Surano', answer: 'On the small car park by the lake.', landmark: 'Lake Vinewood Estates.' }, { id: 'ep-tornado', video: CLIPS.tornado, title: 'Declasse Tornado', answer: 'On the yard of the workshop on Elgin Avenue in Hawick.', landmark: 'Across the street from the tennis court.' },
  { id: 'ep-superd', video: CLIPS.diamond, title: 'Enus Super Diamond', answer: 'On a small car park behind the shops.', landmark: 'The alley near Leopolds in Rockford Hills.' }, { id: 'ep-double1', video: CLIPS.doublet, title: 'Dinka Double T', answer: 'It stands at one of three places. Look at the Richman Hotel first, then at Lifeinvader.', landmark: <>In front of the hotel. The others: <a href={pin('ep-double2')}>Richman</a> and <a href={pin('ep-double3')}>Lifeinvader</a>.</> },
];
const PARTS: GuidePart[] = [
  { id: 'before', title: 'What it costs', body: <>
    <p>Michael pays $90,500 in all. At the end you can take $2.1 million and run.</p>
    <ul className="g5-pts">{([['phone', 'First gift, on the website', '$500'], ['cash', 'Second gift', '$5,000'], ['cash', 'Third gift', '$10,000'], ['robe', 'The robes', '$25,000'], ['bag', 'For the last meeting', '$50,000']] as const).map(([i, a, b]) => <li key={a}><Ico n={i} /><div><b>{a}</b></div><strong className="is-out">{b}</strong></li>)}</ul>
    <Missable title="It needs Michael alive">Finish it before the last mission, or choose <L at="guides/endings">option C</L> there.</Missable>
  </> },
  { id: 'start', title: '1. Join them', body: <><VideoAt {...CLIPS.epsilon} wide /><ol><li>As soon as you can play Michael, open <b>epsilonprogram.com</b> on Michael’s phone and fill in <b>Evaluate your identity</b>. The answers don’t matter.</li><li>Wait for the new sign on the map and walk to the red truck in Raton Canyon. <a href={pin('sf-epsilon1')}>Show it</a></li><li>Open the mail and give $500. Without it nothing goes on.</li><li>Meet Marnie in Vinewood, then give $5,000.</li></ol></> },
  { id: 'cars', title: '2. Five cars', body: <><p>Bring them to <a href={pin('ep-garage')}>the garage in Vinewood Hills</a>. Any car of the same model works, so one you find in traffic is fine too.</p><div className="g5-stack">{CARS.map((e, i) => <Find key={e.id} {...e} n={i + 1} tick shot={e.id} pic={<Spot id={e.id} name={e.title} />} map={mapLink(GTA, e.id)} />)}</div></> },
  { id: 'robes', title: '3. The search and the robes', body: <ol><li>Meet them in the desert. The box beeps faster when you are close: the third thing you find, an old boot, is the one they want.</li><li>Give $10,000. The website takes $5,000 at a time.</li><li>Buy the robes for $25,000. They come after a day.</li><li>Wear them for ten days. The quick way: put them on and sleep in Michael’s bed again and again. Each sleep is six hours.</li><li>Fly a small plane to Sandy Shores for them.</li></ol> },
  { id: 'desert', title: '4. Five miles through the desert', body: <><p>In the robes, with the medal around your neck, run five miles inside the yellow field on the map. The way doesn’t matter, only the distance, so run in circles on flat ground.</p><p>With full stamina he can sprint all the way.</p></> },
  { id: 'end', title: '5. Take the money or not', body: <>
    <p>Go to the Epsilon Center in the robes with $50,000 in your account. Then you drive behind them with a car full of money. The mission counts either way, and so does the achievement Kifflom!</p>
    <Pts><P i="tractor"><b>Drive to the helicopter and hand it over</b><small>You get an old tractor with the plate KIFFLOM1.</small></P><P i="cash"><b>Turn off, shoot the guards and drive away</b><small>You get $2,100,000, and the gold medal if you get out clean.</small></P></Pts><p>So take the money.</p>
  </> },
  { id: 'tracts', title: '6. The ten tracts', body: <><p>After the last mission Marnie sends you after ten papers, one at a time. There is no prize, only the end of the joke.</p><Done kind="tract" /><PinList kind="tract" /></> },
  { id: 'video', title: 'Stuck?', body: <><p>The next sign doesn’t come? Sleep twice in Michael’s house and look at his mails: nearly always a gift is missing. For the papers, this video shows each place.</p><VideoAt {...CLIPS.tracts} wide /></> },
];
export const Epsilon = () => (
  <GtaGuide pic="epsilon" by="Michael" at="50% 40%" title="The Epsilon Program" intro="All eight missions, the five cars, and why you should keep the money." parts={PARTS}
    lead={<p>Pay every gift, sleep a lot, and drive off with the car in the last mission. You put in $90,500 and leave with $2.1 million.</p>}
    sources={[['The game’s own scripts: where the cars stand', 'https://github.com/calamity-inc/GTA-V-Decompiled-Scripts'], ['GTA Wiki: The Truth', 'https://gta.wiki/w/The_Truth_(mission_series)'], ['GTA Wiki: Assuming the Truth', 'https://gta.wiki/w/Assuming_the_Truth'], ['PowerPyx: Kifflom!', 'https://powerpyx.com/guide/grand-theft-auto-v-kifflom-trophy-achievement-guide.html'], ['GamesRadar: Kifflom!', 'https://www.gamesradar.com/au/gta-5-kifflom-guide']]} />
);
