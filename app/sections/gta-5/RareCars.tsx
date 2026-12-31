// Rare cars: a garage that fills up, then every car in full with its photo, its numbers and the way to it.
import { useState } from 'react';
import { Section, Seg, Steps, useTicks } from '~/sections/aaa';
import { EARNED, GARAGE, PARKED, RIDES, type Driver, type Ride } from './garage';
import { GtaPage } from './GtaPage';
import { Places, Strip, type PlaceData } from './Place';

const SOURCES = [
  ['GTA BOOM: photos, speeds, seats and prices of the vehicles', 'https://www.gtaboom.com/vehicles'], ['GTABase: pictures of the missions', 'https://www.gtabase.com/grand-theft-auto-v/missions/'], ['GamesRadar: the Space Docker and Epsilon', 'https://www.gamesradar.com/gta-5-beyond-stars-guide'],
  ['GTA Wiki: special vehicles', 'https://gta.wiki/w/Special_Vehicles_in_GTA_V'], ['Twinfinite: special vehicles in story mode', 'https://twinfinite.net/guides/gta-v-special-vehicles-story-mode-how-get/'], ['SegmentNext: rare vehicles', 'https://segmentnext.com/gta-5/items/rare-vehicles'], ['Playerassist: the sea plane', 'https://playerassist.com/?p=412741'], ['GTA Wiki: properties and garages', 'https://gta.wiki/w/Properties_in_GTA_V'],
] as const;
const card = (r: Ride): PlaceData => ({ ...r, facts: [['Top speed', r.mph && `${Math.round(r.mph)} mph`], ['Seats', r.seats], ['In a shop', r.price]] });
const List = ({ of }: { of: readonly Ride[] }) => <Places of={of.map(card)} tick="Got it" />;

export function RareCars() {
  const t = useTicks(), [who, setWho] = useState<'' | Driver>(''), n = t.count(GARAGE.map(r => r.id));
  const mine = RIDES.filter(r => !who || r.who === who || r.who === 'Everyone');
  return (
    <GtaPage pic="rare-cars" at="50% 45%" checked="2026-12-30" title="Rare cars" intro="Every special car, plane and boat of the story: what it can do, where it stands and which ones you get only once." sources={SOURCES} noButtons noSpoilers>
      <Section id="garage" title="Your garage" sub={`${n} of ${GARAGE.length} found. Tap one to see how to get it.`}>
        <Strip of={GARAGE} />
      </Section>
      <Section id="places" title="Parked somewhere" sub="They stand at the same place all through the story. Go and take them." all={['All on the map', '/gta-5/map?kind=car']}><List of={PARKED} /></Section>
      <Section id="earned" title="A prize or a chance on the road" sub="Some old versions have the Duke, the Dodo and the Kraken only for players who came from PS3 or Xbox 360."><List of={EARNED} /></Section>
      <Section id="missions" title="Only from a mission" sub="No shop sells these versions.">
        <div className="aa-tools"><Seg label="Character" items={[['', 'All'], ['Michael', 'Michael'], ['Franklin', 'Franklin'], ['Trevor', 'Trevor']] as const} value={who} pick={setWho} /></div>
        <List of={mine} />
      </Section>
      <Section id="keep" title="How to keep one" sub="A car that you leave on the street is gone.">
        <div className="g5-two">
          <div className="aa-box g5-pad"><h3>Bring it home</h3><Steps steps={[['Drive it into your own garage', 'Every safehouse has one. It keeps the car just as it is.'], ['Buy the second garage', 'Each of the three can buy one for $30,000. Four more cars fit in.'], ['Save after you park', 'Leave the garage, save in bed, then drive something else.'], ['Lost it on the road', 'Look at the police impound in Davis. It holds the last cars you left behind, for $250 each.']]} /></div>
          <div className="aa-box g5-pad"><h3>Fast cars without a hunt</h3><Steps steps={[['Rockford Hills and Vinewood Hills', 'Rich streets have rich cars. Drive around the block a few times.'], ['Drive the same kind of car', 'Players find that the streets fill with cars like the one you drive. Come in a sports car to see more sports cars.'], ['Buy it on the phone', 'Legendary Motorsport brings every supercar to your garage. It costs up to $10 million, which is nothing after the stock market.']]} /></div>
        </div>
        <p className="aa-note g5-gap">Speeds are Broughy1322’s tests, as GTA BOOM lists them. A car straight from the street can be slower.</p>
      </Section>
    </GtaPage>
  );
}
