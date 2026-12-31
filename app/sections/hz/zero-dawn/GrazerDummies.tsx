// Grazer Dummies: ten places to tick off, for the players who sit at 22 and don't know which one is left.
import { Section } from '~/sections/aaa';
import { HzPage } from '../core';
import { withBase } from '~/shell/paths';
import { Rows } from '../Rows';
import pics from './pics.json';
import { DUMMIES } from './dummies';

const LIST = DUMMIES.map(({ n, ...d }, i) => ({ ...d, tag: `${i + 1} on the map`, group: 'Places', sub: n === 1 ? '1 dummy' : `${n} dummies` }));
export function GrazerDummies() {
  return (
    <HzPage game="zero-dawn" checked="2026-12-30" title="Grazer Dummies" art="grazer-dummies" noButtons noSpoilers intro="All 23 straw dummies for the trophy, in ten places. They are all in the Nora land, where the game starts."
      sources={[['GamesRadar and PC Gamer (the maps; the rings are ours)', 'https://www.pcgamer.com/uk/all-horizon-zero-dawn-power-cells-armor-ancient-armory'], ['PowerPyx, all dummy locations', 'https://www.powerpyx.com/horizon-zero-dawn-all-grazer-training-dummy-locations/'], ['Gamepressure, where to find them', 'https://www.gamepressure.com/horizon-zero-dawn/grazer-dummies-where-to-find/z8992d'], ['Horizon Wiki, Grazer dummy', 'https://horizon.fandom.com/wiki/Grazer_dummy'], ['GoSuNoob, dummy locations', 'https://www.gosunoob.com/horizon-zero-dawn/grazer-training-dummy-locations/']]}>
      <Section id="places" title="The ten places" sub="Numbered in the order of the video. Tick a place when all its dummies are down.">
        <figure className="aa-box hz-map"><img src={withBase('/aaa/horizon/zero-dawn/g/d-all.webp')} alt="Map of the Nora land with the ten places numbered" width={1600} height={1191} loading="lazy" decoding="async" /><figcaption>The Nora land. The numbers are the places below.</figcaption></figure>
        <Rows game="zero-dawn" pics={pics} list={LIST} what="places" video={{ id: 'qHxrX_ueq08', by: 'PowerPyx' }} watch="See the dummies" tick="Cleared" /></Section>
      <Section id="how" title="Good to know">
        <ul className="ac-ways">{[['Stuck at 22?', 'Walk past them again. A dummy you already got falls over by itself when you come near. The one that stays up is the one you miss.'], ['Use the strong attack', 'One hit with your spear is enough, but only the strong one: R2 on a PlayStation controller, RT on an Xbox one. Arrows do nothing.'], ['Your Focus shows them', 'Switch it on in the village and the dummies light up.'], ['Three more don’t count', 'The dummies near Meridian, where you test Petra’s cannon, are not part of the 23.']].map(([a, b]) => <li key={a} className="aa-box"><b>{a}</b><p>{b}</p></li>)}</ul>
      </Section>
    </HzPage>
  );
}
