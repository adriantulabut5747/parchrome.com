import { Parts } from '~/sections/aaa';
import { at } from '../bits';
import { At, L, P, Pts, Way, type Part } from './bits';
import { RUNES } from '../areaList';

const LEAD = <p><b>In short:</b> early, the rolling ball at Lenne’s Rise. Later, the ledge at Mohgwyn Palace. Nothing else in the main game comes close.</p>;
const PARTS: Part[] = [
  { id: 'places', icon: 161, title: 'The four places', body: <>{RUNES.map((r, i) => <div key={r.n}><h3>{r.n}</h3><Way n={'farm-' + (i + 1)} name={r.n} pin={r.pin} /><p><b>{r.when}. {r.get}.</b> {r.how} <At pin={r.pin}>Open it on the map</At></p></div>)}</> },
  { id: 'mohgwyn', icon: 'palace', title: 'How to get to Mohgwyn early', body: <><p>You don’t have to be strong to stand there. You only need the door.</p><ol>
        <li>Get one Great Rune. Godrick’s is the easiest.</li>
        <li>Do <L at="tools/quests#varre">Varré’s quest</L>. It has three short fights against other players. If you play offline, one fight at the Writheblood Ruins counts instead.</li>
        <li>He gives you a medal. Use it from your bag and you stand in the palace.</li>
      </ol><p>Without him, a red portal in the west of the <L at="tools/puzzles#mohgwyn">Consecrated Snowfield</L> goes to the same place.</p></> },
  { id: 'more', icon: 18120, title: 'Get more from every kill', body: <Pts>
        <P i={18120}><b>Gold Scarab, +20%:</b> a talisman from the two Cleanrot Knights in the <At pin="g73120">Abandoned Cave</At> in Caelid. Wear it only while you farm.</P>
        <P i={62}><b>Gold-Pickled Fowl Foot, +30%:</b> eat one before a big kill. You can craft it once you have the right cookbook, and Patches sells a few.</P>
        <P i={157}>Both count for bosses too. Eat the foot before the boss is down, not after.</P>
      </Pts> },
  { id: 'worth', icon: 'skull', title: 'What the big bosses pay', body: <><p>Sometimes the next boss is the better farm:</p><table><thead><tr><th scope="col">Boss</th><th scope="col">Runes</th></tr></thead><tbody>
        {[['Margit', '12,000'], ['Godrick', '20,000'], ['Rennala', '40,000'], ['Starscourge Radahn', '70,000'], ['Morgott', '120,000'], ['Fire Giant', '180,000'], ['Placidusax', '280,000'], ['Mohg, Lord of Blood', '420,000'], ['Malenia', '480,000']].map(([a, b]) => <tr key={a}><td>{a}</td><td>{b}</td></tr>)}
      </tbody></table><p>And a Remembrance you don’t want gives runes too. Sell it only after you copied it, because each one also buys a weapon. <L at="tools/puzzles#zmausoleums">Where to copy</L>.</p></> },
  { id: 'enough', icon: 162, title: 'How much is enough', body: <p>Stop when your level fits <L at="tools/areas#route">the area you are going to</L>. Far above it the bosses fall over before they do anything, and the game loses its best part.</p> },
];
export const FARM_SOURCES = [['PC Gamer: rune farms', 'https://www.pcgamer.com/uk/elden-ring-rune-farm-guide/'], ['Push Square: where to farm runes', 'https://www.pushsquare.com/guides/elden-ring-best-locations-to-farm-runes-to-level-up-fast'], ['Game8: rune farms', 'https://game8.co/games/Elden-Ring/archives/352143'], ['Windows Central: 10 things to know', 'https://www.windowscentral.com/10-things-every-elden-ring-player-should-know'], ['Push Square: Mohgwyn Palace', 'https://www.pushsquare.com/guides/elden-ring-how-to-reach-mohgwyn-palace']] as const;
/** The best places to farm runes, inside the Level Calculator. */
export const Farming = () => <Parts lead={LEAD} parts={PARTS.map(p => ({ ...p, icon: at(p.icon) }))} />;
