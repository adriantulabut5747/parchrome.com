// Rare cars: the ones that stand somewhere, the ones you can only take in a mission, and how to keep them.
import { useState } from 'react';
import { Icon, mapLink, matches, None, Peek, Search, Seg, Steps, to, useTicks, VideoAt, type Clip } from '~/sections/aaa';
import { Face, Ico, Sec } from './bits';
import { clip, CLIPS, goldClip } from './clips';
import { GTA } from './data';
import { GtaPage } from './GtaPage';
import { PINS } from './places';
import { Spot } from './Spot';

const SOURCES = [
  ['GTA Wiki: special vehicles', 'https://gta.wiki/w/Special_Vehicles_in_GTA_V'], ['Twinfinite: special vehicles in story mode', 'https://twinfinite.net/guides/gta-v-special-vehicles-story-mode-how-get/'], ['SegmentNext: rare vehicles', 'https://segmentnext.com/gta-5/items/rare-vehicles'], ['GTA Wiki: properties and garages', 'https://gta.wiki/w/Properties_in_GTA_V'],
] as const;
interface Ride { id: string; name: string; who: 'Everyone' | 'Michael' | 'Franklin' | 'Trevor'; mission: string; how: string; video?: Clip; /** Only possible at that moment. */ once?: boolean }
const RIDES: Ride[] = [
  { id: 'penumbra', video: clip('JJndOG14tSg', 'Hao’s Penumbra, in Shift Work'), name: 'Hao’s Penumbra', who: 'Franklin', mission: 'Shift Work', once: true, how: 'Come with a tow truck. Before you start the race, hook up Hao’s car and tow it to your garage.' },
  { id: 'comet', video: clip('M_0RMURDL4Y', 'The Comet, in Closing the Deal'), name: 'Lime green Comet', who: 'Trevor', mission: 'Closing the Deal', how: 'The man you chase gives you the car at the end. Drive it straight to your garage.' },
  { id: 'tailgater', video: CLIPS.epsilon, name: 'Epsilon Tailgater', who: 'Michael', mission: 'Unknowing the Truth', once: true, how: 'Don’t bring the money to the helicopter. Keep the car, and the $2.1 million in it. The price is the tractor below.' },
  { id: 'tractor', video: CLIPS.epsilon, name: 'Tractor with the plate KIFFLOM1', who: 'Michael', mission: 'Unknowing the Truth', once: true, how: 'Bring the money to the helicopter like a good believer. This old tractor is your thanks. It is this one or the Tailgater.' },
  { id: 'f620', video: CLIPS.epsilon, name: 'Epsilon blue F620', who: 'Michael', mission: 'Delivering the Truth', how: 'After the mission Jimmy Boston drives off in it. Stop him and take the car.' },
  { id: 'velum', video: CLIPS.epsilon, name: 'Epsilon blue Velum', who: 'Michael', mission: 'Delivering the Truth', how: 'It is the plane of the mission. Leave it, finish, and come back for it.' },
  { id: 'tornado', video: clip('7VTaElZzp98', 'The mariachi car, in The Civil Border Patrol'), name: 'Mariachi Tornado', who: 'Trevor', mission: 'The Civil Border Patrol', once: true, how: 'Stop the band with the stun gun. Then take their painted car instead of leaving it.' },
  { id: 'premier', video: clip('jKi0sybJNys', 'The Premier, in The Last Act'), name: 'Light blue Premier', who: 'Trevor', mission: 'Vinewood Souvenirs: The Last Act', once: true, how: 'Let Al Di Napoli go, and the car is yours.' },
  { id: 'beejay', video: goldClip('arm3', 'The BeeJay XL, in Complications'), name: 'Yellow BeeJay XL', who: 'Franklin', mission: 'Complications', how: 'The car you fetch from Michael’s house. You can keep it after the mission.' },
  { id: 'monied', video: goldClip('fin', 'The Tornado, in The Third Way'), name: 'Devin’s Tornado, plate MONIED', who: 'Everyone', mission: 'The Third Way', once: true, how: 'In the last mission, stop at Los Santos Customs and change anything on the car. It waits at the police impound later.' },
  { id: 'cheetah', video: goldClip('cs1', 'The two cars, in I Fought the Law'), name: 'Blue Cheetah, orange Entity XF', who: 'Everyone', mission: 'I Fought the Law', once: true, how: 'Kill the driver of the car, so the mission fails, and drive it into your garage. Then play the mission again.' },
  { id: 'blazer', name: 'Hot Rod Blazer', who: 'Trevor', mission: 'After the ending', how: 'You can buy it once the story is over, if Trevor is still alive.' },
  { id: 'frogger', video: goldClip('fbi2', 'The Frogger, in Three’s Company'), name: 'Trevor’s painted Frogger', who: 'Trevor', mission: 'Three’s Company', how: 'From this mission on it stands at his airfield.' },
];
/** What each one looks like where it stands. */
const SEEN: Record<string, Clip> = { 'car-adder': CLIPS.adder, 'car-fib': CLIPS.fib, 'car-ranger': CLIPS.ranger, 'car-tractor': CLIPS.tractor, 'car-dozer': CLIPS.dozer, 'car-tank': CLIPS.tank, 'car-buzzard': CLIPS.buzzard, 'car-docker': CLIPS.docker };
const cars = PINS.filter(p => p.kind === 'car');

export function RareCars() {
  const t = useTicks(), [q, setQ] = useState(''), [who, setWho] = useState<'' | Ride['who']>('');
  const list = RIDES.filter(r => (!who || r.who === who || r.who === 'Everyone') && matches([r.name, r.mission, r.who].join(' '), q));
  const tick = (id: string, name: string) => <button type="button" className="aa-tick" aria-pressed={t.has(id)} aria-label={`Got it: ${name}`} onClick={() => t.toggle(id)}><Icon n="check" /></button>;
  return (
    <GtaPage pic="rare-cars" at="50% 45%" title="Rare cars" intro="Where they stand, which ones you get only once, and how not to lose them again. Tick what is in your garage." sources={SOURCES} noButtons noSpoilers>
      <Sec id="places" title="Go and get them" by="Franklin" say="These stand somewhere on the map. Tick what is in your garage." all={['All on the map', '/gta-5/map?kind=car']}>
        <ul className="g5-cars">{cars.map(p => (
          <li key={p.id} className={'aa-box' + (t.has(p.id) ? ' is-done' : '')}>
            <div className="g5-car-p">{SEEN[p.id] && <VideoAt {...SEEN[p.id]} />}<Spot id={p.id} name={p.name} /></div>
            <div className="g5-car-t"><header><b>{p.name}</b>{tick(p.id, p.name)}</header><p>{p.how}</p>{p.gets && <p className="g5-dim"><Ico n="gift" />{p.gets}</p>}{p.needs && <p className="g5-dim"><Ico n="key" />{p.needs}</p>}<a className="aa-link" {...to(mapLink(GTA, p.id))}><Icon n="pin" />Show on the map</a></div>
          </li>
        ))}</ul>
      </Sec>
      <Sec id="missions" title="Only from a mission" by="Trevor" say="No shop sells these. The red mark means that you get one chance.">
        <div className="aa-tools"><Search what={RIDES.length + ' cars'} value={q} set={setQ} /><Seg label="Character" items={[['', 'All'], ['Michael', 'Michael'], ['Franklin', 'Franklin'], ['Trevor', 'Trevor']] as const} value={who} pick={setWho} /></div>
        {list.length > 0 ? <ul className="aa-box g5-rides">{list.map(r => <li key={r.id} className={t.has('ride-' + r.id) ? 'is-done' : ''}>{tick('ride-' + r.id, r.name)}{r.video ? <Peek clip={r.video} /> : <span className="g5-tile"><Ico n="cart" /></span>}<div><b>{r.name}{r.once && <small>One chance</small>}</b><p>{r.how}</p></div><span>{r.who !== 'Everyone' && <Face who={r.who} />}<span>{r.mission}<small>{r.who}</small></span></span></li>)}</ul> : <None clear={() => { setQ(''); setWho(''); }}>No car fits that.</None>}
      </Sec>
      <Sec id="keep" title="How to keep one" ico="garage" say="A car that you leave on the street is gone.">
        <div className="g5-two">
          <div className="aa-box g5-pad"><h3>Bring it home</h3><Steps steps={[['Drive it into your own garage', 'Every safehouse has one. It keeps the car just as it is.'], ['Buy the second garage', 'Each of the three can buy one for $30,000. Four more cars fit in.'], ['Save after you park', 'Leave the garage, save in bed, then drive something else.'], ['Lost it on the road', 'Look at the police impound in Davis. It holds the last cars you left behind, for $250 each.']]} /></div>
          <div className="aa-box g5-pad"><h3>Fast cars without a hunt</h3><Steps steps={[['Rockford Hills and Vinewood Hills', 'Rich streets have rich cars. Drive around the block a few times.'], ['Drive the same kind of car', 'Players find that the streets fill with cars like the one you drive. Come in a sports car to see more sports cars.'], ['Buy it on the phone', 'Legendary Motorsport brings every supercar to your garage. It costs up to $10 million, which is nothing after the stock market.']]} /></div>
        </div>
      </Sec>
    </GtaPage>
  );
}
