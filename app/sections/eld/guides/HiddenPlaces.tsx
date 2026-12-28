import type { ReactNode } from 'react';
import { Parts } from '~/sections/aaa';
import { at } from '../bits';
import { At, Hush, L, Way, type Part } from './bits';

const Need = ({ level, need }: { level: string; need: ReactNode }) => <p className="eld-need"><span><small>Come at</small><b>{level}</b></span><span><small>You need</small><b>{need}</b></span></p>;
const LEAD = <p><b>In short:</b> beat Radahn for the first, follow Ranni for the second and third, find a medallion in two halves for the fourth and fifth, and hit a wall for the last.</p>;
const PARTS: Part[] = [
  { id: 'nokron', icon: 3093, title: 'Nokron, Eternal City', body: <><Need level="Level 70 to 80" need="Starscourge Radahn beaten" /><ol>
        <li>Beat <L at="tools/bosses#radahn">Radahn</L>. A star falls from the sky.</li>
        <li>Ride to the south of the Mistwood in Limgrave, near Fort Haight. The star made a big hole.</li>
        <li>Climb down along the broken buildings and walk in. You find the <At pin="g71271">first grace</At> there.</li>
      </ol><Way n="nokron-goal" name="Night’s Sacred Ground" pin="is-mimic-tear-ashes" graces={2} /><p>Go for the <At pin="is-mimic-tear-ashes">Mimic Tear Ashes</At> and the blade that Ranni wants. Both lie in <At pin="g71226">Night’s Sacred Ground</At>.</p></> },
  { id: 'deeproot', icon: 3117, title: 'Deeproot Depths', body: <><Need level="Level 70 to 90" need="Two gargoyles beaten in Nokron" /><Way n="deeproot" name="The Siofra Aqueduct" pin="b12020800" /><ol>
        <li>In Nokron go on to the Siofra Aqueduct.</li>
        <li>Beat the <At pin="b12020800">Valiant Gargoyles</At> at the end. Bring a friend or a strong spirit, because there are two.</li>
        <li>Lie down in the coffin by the waterfall behind them.</li>
      </ol><p><L at="tools/quests#fia">Fia’s quest</L> ends down here, with a dragon most players never see.</p></> },
  { id: 'moonlight', icon: 18150, title: 'The Moonlight Altar', body: <><Need level="Level 80 to 100" need="Ranni’s quest, nearly to the end" /><Way n="moonlight" name="The Moonlight Altar" pin="g76251" /><p>You see it from the very first hour in Liurnia: a high piece of land in the southwest with no road up. You reach it from below.</p><ol>
        <li>Follow <L at="tools/quests#ranni">Ranni’s quest</L> down to the Lake of Rot.</li>
        <li>Cross the lake, lie down in the coffin at its end, and beat <At pin="b12040800">Astel</At>.</li>
        <li>Take the lift behind it. You come out on top.</li>
      </ol><p>One of the best swords in the game waits in the <At pin="g76251">cathedral</At>, and <L at="guides/spirit-ashes">Black Knife Tiche</L> in the prison next to it.</p></> },
  { id: 'mohgwyn', icon: 'palace', title: 'Mohgwyn Palace', body: <><Need level="Level 110 to 140, earlier for the runes" need="Varré’s medal, or the portal in the snow" /><Way n="mohgwyn" name="Mohgwyn Palace" pin="b12050800" /><h3>The early way</h3><p>Do <L at="tools/quests#varre">Varré’s quest</L>. It works as soon as you have one Great Rune, and ends with a medal that takes you there from anywhere.</p><h3>The late way</h3><ol>
        <li>Get to the Consecrated Snowfield, as in the next part.</li>
        <li>Go north, then west to the Yelough Anix Ruins, close to the edge of the map.</li>
        <li>A little further north, at the cliff, a red portal stands below you.</li>
      </ol><p>This is where <L at="guides/levels#farm">runes come fastest</L>, and the door to <L at="guides/blessings#open">the expansion</L>.</p></> },
  { id: 'haligtree', icon: 'hidden-places', title: 'The snowfield and the Haligtree', body: <><Need level="Level 120 to 150" need="Both halves of the Haligtree Secret Medallion" /><Way n="haligtree" name="The way to the Haligtree" pin="khaligtree-right" tall /><ol>
        <li><b>The right half:</b> in the <At pin="khaligtree-right">Village of the Albinaurics</At>, under the cliffs in the southwest of Liurnia. One of the big pots there is an old man in hiding. Hit it and he gives you his half.</li>
        <li><b>The left half:</b> on the roof of <At pin="khaligtree-left">Castle Sol</At>, behind Commander Niall.</li>
        <li><b>The lift:</b> stand on the <At pin="g76502">Grand Lift of Rold</At> and switch the action until it says to hoist the secret medallion.</li>
        <li><b>The storm:</b> follow the lights through the white-out, north and east, to the town of Ordina.</li>
        <li><b>The town:</b> touch the seal at the back and light four figures. <L at="#zordina">Where they stand</L>.</li>
      </ol><p>At the very bottom of the tree waits <L at="tools/bosses#malenia">Malenia</L>.</p></> },
  { id: 'woods', icon: 637, title: 'The Abyssal Woods', body: <><Need level="Blessing 14 or more" need={<>The expansion, and a wall in Shadow Keep</>} /><Way n="woods" name="The Darklight Catacombs" pin="g74002" /><ol>
        <li>In Shadow Keep, go to the courtyard with the burning boats and climb down the ladder on its east side.</li>
        <li>Walk through the waterfall and down one more ladder, into a room with a painting.</li>
        <li>Hit the wall on the right, between two torches. It fades. Lie down in the coffin behind it.</li>
        <li>Follow the river south past the <At pin="g76916">Castle Watering Hole</At> and the big stone altar, down to the <At pin="g74002">Darklight Catacombs</At>.</li>
        <li>Beat Jori at the end, and the woods open.</li>
      </ol><p>You can’t ride here, and <Hush>the things with the burning heads kill you in one grab until you parry them</Hush>. Crouch from bush to bush, and don’t run.</p></> },
];
export const HIDDEN_SOURCES = [['Push Square: the Haligtree', 'https://pushsquare.com/guides/elden-ring-how-to-reach-miquellas-haligtree-using-the-grand-lift-of-rold'], ['PC Gamer: the Haligtree medallion', 'https://www.pcgamer.com/elden-ring-haligtree-medallion-left-right'], ['Push Square: Mohgwyn Palace', 'https://www.pushsquare.com/guides/elden-ring-how-to-reach-mohgwyn-palace'], ['PC Gamer: Abyssal Woods', 'https://pcgamer.com/games/rpg/elden-ring-abyssal-woods-location'], ['Gamer Guides: Ordina', 'https://www.gamerguides.com/elden-ring/guide/mountaintops-of-the-giants/locations/how-to-complete-the-ordina-liturgical-town-puzzle'], ['MapGenie: Elden Ring', 'https://mapgenie.io/elden-ring']] as const;
/** Six areas you can miss, inside Puzzles and secrets. */
export const HiddenPlaces = () => <Parts lead={LEAD} parts={PARTS.map(p => ({ ...p, icon: at(p.icon) }))} />;
