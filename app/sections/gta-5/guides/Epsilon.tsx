// The Epsilon Program: what it costs, its eight missions in order with a photo and the place of each, the five cars, and the ten papers.
import { Key, Missable, Section, type Clip } from '~/sections/aaa';
import { Ico } from '../bits';
import { CLIPS, goldClip } from '../clips';
import { GtaPage } from '../GtaPage';
import { Places, type PlaceData } from '../Place';
import { PINS } from '../places';
import { OnMap, Rows, type Pics, type Row } from '../Rows';
import { L } from './bits';

const COST = [['phone', 'First gift, on the website', '$500'], ['cash', 'Second gift', '$5,000'], ['cash', 'Third gift', '$10,000'], ['robe', 'The robes', '$25,000'], ['bag', 'For the last meeting', '$50,000']] as const;
const M = 'Michael';
const STEPS: readonly PlaceData[] = [
  { id: 'e1', name: '1. Seeking the Truth', who: M, at: 'The red truck, Raton Canyon', photo: 'gr-eps-1a', map: 'sf-epsilon1', what: 'It starts on the internet. The answers you give there don’t matter.', steps: ['Open epsilonprogram.com on Michael’s phone and fill in Evaluate your identity.', 'Wait for the new sign on the map and walk to the red truck.', 'Open the mail and give $500 on the website. Without it nothing goes on.'], facts: [['When', 'After Complications']] },
  { id: 'e2', name: '2. Accepting the Truth', who: M, at: 'Vinewood', photo: 'gr-eps-2a', map: 'sf-epsilon2', what: 'You meet Marnie, and she wants more money. Then Michael wakes up in the desert in his underwear.', steps: ['Go to the sign in Vinewood.', 'Give $5,000 on the website.'] },
  { id: 'e3', name: '3. Assuming the Truth', who: M, at: 'Grapeseed', photo: 'gr-eps-3a', map: 'sf-epsilon3', what: <p>They want five cars. All five places are <a href="#cars">further down</a>.</p>, steps: ['Steal the five cars, in any order.', 'Bring each one to the garage in Vinewood Hills.'], more: <p className="g5p-keys"><Key small icon="pin" href="/gta-5/map?pin=ep-garage">The garage on the map</Key></p> },
  { id: 'e4', name: '4. Chasing the Truth', who: M, at: 'The desert', photo: 'gr-eps-5a', map: 'sf-epsilon4', shots: [['gr-eps-5b', 'The first place to look'], ['gr-eps-5c', 'The boot they want']], what: 'You look for something old in the sand with a detector.', steps: ['Walk where the detector beeps faster.', 'The third thing you find, an old boot, is the right one.', 'Give $10,000. The website takes $5,000 at a time.'] },
  { id: 'e5', name: '5. Bearing the Truth', who: M, at: 'Ten days in robes', photo: 'gr-eps-6a', map: 'sf-epsilon5', what: 'Buy the robes and live in them.', steps: ['Buy them on the website for $25,000. They come after a day.', 'Put them on and sleep in Michael’s bed again and again. Each sleep is six hours.', 'After ten days a message comes.'] },
  { id: 'e6', name: '6. Delivering the Truth', who: M, at: 'A small plane', clip: goldClip('ep6', 'Delivering the Truth') ?? CLIPS.epsilon, still: 2, map: 'sf-epsilon6', what: 'Fly their plane to the airfield of Sandy Shores.', steps: ['Take off and follow the marker.', 'Land it without damage if you want the gold medal.'] },
  { id: 'e7', name: '7. Exercising the Truth', who: M, at: 'Five miles through the desert', photo: 'gr-eps-7a', map: 'sf-epsilon7', what: 'In the robes, with the medal around your neck, you run five miles inside the yellow field on the map.', steps: ['The way doesn’t matter, only the distance. Run in circles on flat ground.', 'With full stamina he can sprint all the way.'] },
  { id: 'e8', name: '8. Unknowing the Truth', who: M, at: 'The Epsilon Center', photo: 'gr-eps-8a', map: 'sf-epsilon8', what: 'Come in the robes with $50,000 in your account. Then you drive behind them with a car full of money. The mission counts either way, and so does the achievement.',
    more: <ul className="g5-pts g5p-pick"><li><Ico n="cash" /><div><b>Turn off, shoot the guards and drive away</b><small>You get $2,100,000. Take this one.</small></div></li><li><Ico n="tractor" /><div><b>Follow them and hand it over</b><small>You get an old tractor with the plate KIFFLOM1.</small></div></li></ul> },
];
const car = (id: string, name: string, at: string, photo: string, clip: Clip, what: string): PlaceData => ({ id, name, at, photo, clip, what, map: id });
const CARS: readonly PlaceData[] = [
  car('ep-vacca', 'Pegassi Vacca', 'Vinewood Hills', 'car-vacca', CLIPS.vacca, 'On the driveway of 3659 Wild Oats Drive, just down the hill from Franklin’s house.'), car('ep-surano', 'Benefactor Surano', 'Lake Vinewood Estates', 'car-surano', CLIPS.surano, 'On the small car park by the lake.'),
  car('ep-tornado', 'Declasse Tornado', 'Hawick', 'car-tornado', CLIPS.tornado, 'In the yard of the workshop on Elgin Avenue, across the street from the tennis court.'), car('ep-superd', 'Enus Super Diamond', 'Rockford Hills', 'car-superd', CLIPS.diamond, 'On a small car park behind the shops, in the alley near Leopolds.'),
  { ...car('ep-double1', 'Dinka Double T', 'Richman or Rockford Hills', 'car-double', CLIPS.doublet, 'It stands at one of three places. Look in front of the Richman Hotel first.'), more: <p className="g5p-keys"><Key small icon="pin" href="/gta-5/map?pin=ep-double2">The second place, Richman</Key><Key small icon="pin" href="/gta-5/map?pin=ep-double3">The third, Lifeinvader</Key></p> },
];
const TRACTS = PINS.filter(p => p.kind === 'tract'), n = (id: string) => id.split('-')[1];
const LIST: Row[] = TRACTS.map(p => ({ id: p.id, group: '', name: `${n(p.id)}. ${p.name}`, what: p.how, at: p.video, more: <OnMap id={p.id} /> }));
const PICS: Pics = Object.fromEntries(TRACTS.map(p => [p.id, [['gr-tract-' + n(p.id), p.name], ['m-' + p.id, p.name + ' on the map']]]));

export const Epsilon = () => (
  <GtaPage pic="epsilon" at="50% 40%" checked="2026-12-30" title="The Epsilon Program" intro="Eight missions for Michael. You put in $90,500 and leave with $2.1 million." noButtons noSpoilers
    sources={[['The game’s own scripts: where the cars stand', 'https://github.com/calamity-inc/GTA-V-Decompiled-Scripts'], ['GamesRadar: Kifflom!, with photos', 'https://www.gamesradar.com/gta-5-kifflom-guide/'], ['GTA Wiki: The Truth', 'https://gta.wiki/w/The_Truth_(mission_series)'], ['GTA Wiki: Assuming the Truth', 'https://gta.wiki/w/Assuming_the_Truth'], ['PowerPyx: Kifflom!', 'https://powerpyx.com/guide/grand-theft-auto-v-kifflom-trophy-achievement-guide.html']]}>
    <Section id="before" title="What it costs">
      <div className="g5-two"><div className="aa-box g5-pad"><ul className="g5-pts g5p-cost">{COST.map(([i, a, b]) => <li key={a}><Ico n={i} /><div><b>{a}</b></div><strong className="is-out">{b}</strong></li>)}<li><Ico n="bag" /><div><b>What you can take at the end</b></div><strong>$2,100,000</strong></li></ul></div>
        <div className="g5p-side"><Missable title="It needs Michael alive">Finish it before the last mission, or choose <L at="guides/endings">option C</L> there.</Missable>
          <div className="aa-box g5-pad"><h3>The next sign doesn’t come?</h3><p>Sleep twice in Michael’s house and look at his mails. Nearly always a gift is missing.</p></div></div></div>
    </Section>
    <Section id="missions" title="The eight missions" sub="They come one after the other, with a day or two between them."><Places of={STEPS} tick="" /></Section>
    <Section id="cars" title="The five cars" sub="Any car of the same model works, so one you find in traffic is fine too. The ones you find may have another color."><Places of={CARS} tick="Delivered" pair /></Section>
    <Section id="tracts" title="The ten tracts" sub="After the last mission Marnie sends you after ten papers, one at a time. There is no prize, only the end of the joke."><Rows pics={PICS} list={LIST} what="tracts" tick="Found" watch="Watch this one" /></Section>
  </GtaPage>
);
