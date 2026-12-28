// Everything else that pays in the story, inside the Stock market page.
import { Told, type GuidePart } from '~/sections/aaa';
import { Ico } from '../bits';
import { L, P, Pts } from './bits';

const PARTS: GuidePart[] = [
  { id: 'once', title: 'Good money, once each', body: <ul className="g5-pts"><li><Ico n="epsilon" /><div><L at="guides/epsilon">Keep the car in the last Epsilon mission</L></div><strong>$2,100,000</strong></li><li><Ico n="barrel" /><div><L at="map?kind=waste">All 30 barrels of nuclear waste</L><small>For a dock that costs $250,000</small></div><strong>$940,000</strong></li><li><Ico n="fire" /><div><L at="map?pin=cash-12">The Altruist camp, with Trevor</L><small>In four cases</small></div><strong>$100,000</strong></li><li><Ico n="bmx" /><div><L at="map?pin=re-bikerancho">Bring back a stolen bicycle in Rancho</L><small>By mail</small></div><strong>$100,000</strong></li><li><Ico n="tomb" /><div><L at="map?pin=re-burial">Save the woman at the grave, North Point</L></div><strong>$60,000</strong></li><li><Ico n="deal" /><div><L at="map?pin=re-deal">The deal gone wrong</L></div><strong>$25,000</strong></li><li><Ico n="bag" /><div><L at="map?kind=cash">Money cases under the sea</L></div><strong>$7,000 to $25,000</strong></li></ul> },
  { id: 'again', title: 'Small money, again and again', body: <Pts><P i="truck"><b>Armored vans:</b> a blue dot on the small map. Put a sticky bomb on the back doors, or stop the man with the case, and take $3,000 to $8,000. The police comes at once.</P><P i="stunt"><b>Arms flights with Trevor:</b> buy McKenzie Field Hangar for $150,000. A flight pays $7,000, a ride with the buggy $5,000.</P><P i="stores"><b>Stores:</b> a few hundred dollars each. <L at="guides/stores">How to rob one</L></P></Pts> },
];
export const Money = () => <Told parts={PARTS} />;
