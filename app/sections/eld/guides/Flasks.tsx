import { At, EldGuide, L, P, Pts, Way } from './bits';

const HP = [250, 345, 430, 505, 570, 625, 670, 700, 730, 755, 780, 795, 810], FP = [80, 95, 110, 125, 140, 150, 160, 170, 180, 190, 200, 210, 220];
const CHARGE: readonly (readonly [string, string, string])[] = [['5 and 6', '1 each', '2'], ['7 and 8', '2 each', '6'], ['9 and 10', '3 each', '12'], ['11 and 12', '4 each', '20'], ['13 and 14', '5 each', '30']];
export const Flasks = () => (
  <EldGuide slug="flasks" next={['spirit-ashes', 'levels', 'status-effects']} calm
    intro="Golden Seeds give you more drinks. Sacred Tears make each one stronger."
    lead={<p><b>In short:</b> 30 Golden Seeds give you all 14 charges, and 12 Sacred Tears take the flask to +12. The first five tears help the most, and four of them lie in the first two areas.</p>}
    parts={[
      { id: 'seeds', icon: 383, title: 'Golden Seeds: more drinks', body: <><p>You start with 4 charges. Rest at a grace and pick Flasks to use your seeds.</p><table><thead><tr><th scope="col">Charges</th><th scope="col">Seeds</th><th scope="col">All in all</th></tr></thead><tbody>{CHARGE.map(r => <tr key={r[0]}>{r.map(c => <td key={c}>{c}</td>)}</tr>)}</tbody></table><p>There are 45 in the world, so you can miss 15 and still get everything. Look for small glowing golden trees beside the road. Two of them near the capital give two seeds each. <L at="map?kind=seed">All of them on the map</L>.</p></> },
      { id: 'tears', icon: 384, title: 'Sacred Tears: stronger drinks', body: <><p>Each tear adds one level, and there are exactly 12. They all lie at the feet of a statue in a church.</p><table><thead><tr><th scope="col">Flask</th><th scope="col">Red heals</th><th scope="col">Blue gives</th></tr></thead><tbody>{HP.map((h, i) => <tr key={h}><td>+{i}</td><td>{h}</td><td>{FP[i]} FP</td></tr>)}</tbody></table><p>First these four, in the first two areas:</p><Way n="four-tears" name="The first four Sacred Tears" pin="t1046387100" /><ol>
        <li><At pin="t1046387100">Third Church of Marika</At>, in the east of Limgrave.</li>
        <li><At pin="t1043357100">Church of Pilgrimage</At>, just over the bridge to the Weeping Peninsula.</li>
        <li><At pin="t1041337200">Fourth Church of Marika</At>, in the west of it.</li>
        <li><At pin="t1044337100">Callu Baptismal Church</At>, in the east of it.</li>
      </ol><p><L at="map?kind=tear">All 12 on the map</L>.</p></> },
      { id: 'split', icon: 407, title: 'How to split them', body: <p>If you fight with a weapon, two blue ones are enough: one for your spirit and one for a skill. If you cast, start with half and half. You can change it at every grace, and it costs nothing.</p> },
      { id: 'physick', icon: 408, title: 'The Flask of Wondrous Physick', body: <><p>A third flask, with one drink for each rest. It stands in the <At pin="t1046387100">Third Church of Marika</At>. You mix two Crystal Tears in it, and the mix is yours to change.</p><Pts>
        <P i={408}><b>For anyone:</b> <At pin="b1043330800">Opaline Bubbletear</At> takes most of one hit, and <At pin="b1047400800">Greenburst</At> brings your stamina back faster.</P>
        <P i={425}><b>For casters:</b> <At pin="b1037540810">Cerulean Hidden Tear</At>. For ten seconds nothing costs FP. Cast your biggest spell.</P>
        <P i={426}><b>For heavy weapons:</b> <At pin="b1051400800">Stonebarb</At> breaks stance faster, and <At pin="oc-spiked-cracked-tear">Spiked Cracked Tear</At> makes charged attacks stronger.</P>
        <P i={413}><b>For fast weapons:</b> <At pin="b1050570850">Thorny Cracked Tear</At> adds damage while you keep hitting.</P>
        <P i={427}><b>For Mohg:</b> <At pin="oc-purifying-crystal-tear">Purifying Crystal Tear</At>. It cleans off the curse of his blood rite, the part of the fight that kills most people.</P>
      </Pts><p>Most tears come from the big tree monsters under the small golden trees. Each name here opens the one who has it.</p></> },
      { id: 'help', icon: 18000, title: 'Two talismans that help', body: <p>The Crimson Seed Talisman makes red flasks heal 20% more, and the Cerulean Seed Talisman does it for blue ones. The expansion has a +1 of both, for 30%. <L at="tools/items?q=seed%20talisman">Where they are</L>.</p> },
    ]}
    sources={[['Elden Ring Wiki: Flask of Crimson Tears', 'https://eldenring.wiki.gg/wiki/Flask_of_Crimson_Tears'], ['Elden Ring Wiki: Flask of Cerulean Tears', 'https://eldenring.wiki.gg/wiki/Flask_of_Cerulean_Tears'], ['Gamer Tag Mythras: flask upgrades', 'https://gamertagmythras.com/blog/elden-ring/elden-ring-flask-upgrade-guide'], ['Shacknews: Sacred Flask', 'https://shacknews.com/article/128970/how-to-upgrade-the-sacred-flask-elden-ring'], ['Windows Central: Flask of Wondrous Physick', 'https://www.windowscentral.com/elden-ring-flask-wondrous-physick'], ['PC Gamer: Crystal Tears', 'https://pcgamer.com/elden-ring-tears-locations-sacred-crystal-flask-of-wondrous-physick'], ['SegmentNext: Physick mixes', 'https://segmentnext.com/elden-ring/items/best-flask-of-wondrous-physick-mixes']]} />
);
