import { Missable, Spoiler, VideoAt, type GuidePart } from '~/sections/aaa';
import { goldClip } from '../clips';
import { GtaGuide } from '../GtaPage';
import { L } from './bits';

const PARTS: GuidePart[] = [
  { id: 'before', title: 'Before you choose', body: <>
    <Missable title="Two of the three choices take something away for good">Make your own save in a free slot when the phone asks you to decide. Then you can see all three and keep the one you like.</Missable>
    <p>If you want to lose nothing, take option C, the one called Deathwish. It is also the longest mission of the three.</p>
    <p>These things are gone after the wrong choice, so do them first if you pick A or B:</p>
    <Spoiler what="What each choice can cost you"><ul><li><b>Option A takes Trevor.</b> With him go the rampages, the arms flights, the bail bonds and the cult: the achievements Red Mist, TP Industries Arms Race, Wanted: Alive or Alive and Altruist Acolyte.</li><li><b>Option B takes Michael.</b> With him go the Epsilon Program, its achievement Kifflom!, and the Murder Mystery.</li></ul></Spoiler>
  </> },
  { id: 'a', title: 'Option A', body: <Spoiler what="Something Sensible: what happens"><VideoAt {...goldClip('fina', 'Option A')!} wide /><p>Franklin meets Trevor in the desert and chases him to a fuel station. The truck crashes, the fuel burns, and Trevor dies in it. If Franklin waits too long, Michael shoots.</p><ul><li>His share of the last heist is split between the other two.</li><li>You can’t play Trevor any more, and missions he had left are gone.</li><li>Michael keeps his distance from Franklin. Lamar only has time at night.</li></ul></Spoiler> },
  { id: 'b', title: 'Option B', body: <Spoiler what="The Time’s Come: what happens"><VideoAt {...goldClip('finb', 'Option B')!} wide /><p>Franklin calls Michael to a meeting and chases him up a tower at the power station. Michael falls, whether you pull him up or let go.</p><ul><li>His share goes to his family. The house gets a for sale sign.</li><li>You can’t play Michael any more, and missions he had left are gone.</li><li>Trevor wants nothing to do with Franklin after this, and Amanda writes to him.</li></ul></Spoiler> },
  { id: 'c', title: 'Option C', body: <Spoiler what="The Third Way: what happens"><VideoAt {...goldClip('fin', 'Option C')!} wide /><p>Franklin says no and asks Lester for help. The three fight side by side at the foundry against the FIB and Merryweather. Then each of them goes after one enemy: Haines, Stretch and Wei Cheng. Trevor brings Devin Weston to the cliff in the trunk of his own car.</p><ul><li>All three live and stay playable.</li><li>Each one keeps his full share of the last heist.</li><li>They stay friends, and you can still do everything that is left.</li></ul></Spoiler> },
  { id: 'after', title: 'What to do after it', body: <><p>The story is over, but the best money is still waiting. Do Lester’s last four targets now, with everything you own in the right stock. <L at="tools/stocks">The stock page</L> has the order.</p><p>Then see what is left with <L at="tools/save-check">the save check</L>.</p></> },
];
export const Endings = () => (
  <GtaGuide pic="endings" by="Franklin" at="50% 40%" title="The three endings" intro="Which one to pick, and what each of them costs. Everything about the story stays hidden until you open it." parts={PARTS}
    lead={<p>Take option C if you want to keep everything. Save first and you can watch the other two as well.</p>}
    sources={[['GTA Wiki: endings', 'https://www.gta.wiki/wiki/Endings_in_GTA_V'], ['Gamepressure: endings', 'https://www.gamepressure.com/gtav/endings/z255bf'], ['GTA Intel: the three endings', 'https://gtaintel.com/news/gta-5-three-endings-explained'], ['PowerPyx: what you can miss', 'https://www.powerpyx.com/gta-v-trophy-guide-roadmap/']]} />
);
