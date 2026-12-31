// The three endings side by side: what each one costs. What happens in them stays covered until it is wanted.
import { Missable, Section, Spoiler, Watch } from '~/sections/aaa';
import { goldClip } from '../clips';
import { GtaPage } from '../GtaPage';
import { g } from '../Place';
import { L } from './bits';

const LOOK = [
  ['a', 'Option A', 'Something Sensible', 'gm-081-something-sensible', 'fina', <><p>Franklin meets Trevor in the desert and chases him to a fuel station. The truck crashes, the fuel burns, and Trevor dies in it. If Franklin waits too long, Michael shoots.</p><ul><li>His share of the last heist is split between the other two.</li><li>You can’t play Trevor any more, and missions he had left are gone.</li><li>Michael keeps his distance from Franklin. Lamar only has time at night.</li></ul></>],
  ['b', 'Option B', 'The Time’s Come', 'gm-082-the-time-s-come', 'finb', <><p>Franklin calls Michael to a meeting and chases him up a tower at the power station. Michael falls, whether you pull him up or let go.</p><ul><li>His share goes to his family. The house gets a for sale sign.</li><li>You can’t play Michael any more, and missions he had left are gone.</li><li>Trevor wants nothing to do with Franklin after this, and Amanda writes to him.</li></ul></>],
  ['c', 'Option C', 'The Third Way', 'gm-083-the-third-way', 'fin', <><p>Franklin says no and asks Lester for help. The three fight side by side at the foundry against the FIB and Merryweather. Then each of them goes after one enemy: Haines, Stretch and Wei Cheng. Trevor brings Devin Weston to the cliff in the trunk of his own car.</p><ul><li>All three live and stay playable.</li><li>Each one keeps his full share of the last heist.</li><li>They stay friends, and you can still do everything that is left.</li></ul></>],
] as const;

export const Endings = () => (
  <GtaPage pic="endings" at="50% 40%" checked="2026-12-30" title="The three endings" noButtons intro="Take option C if you want to keep everything. What happens in each one stays covered until you open it."
    sources={[['GTA Wiki: endings', 'https://www.gta.wiki/wiki/Endings_in_GTA_V'], ['GTABase: the last missions', 'https://www.gtabase.com/grand-theft-auto-v/missions/'], ['Gamepressure: endings', 'https://www.gamepressure.com/gtav/endings/z255bf'], ['GTA Intel: the three endings', 'https://gtaintel.com/news/gta-5-three-endings-explained'], ['PowerPyx: what you can miss', 'https://www.powerpyx.com/gta-v-trophy-guide-roadmap/']]}>
    <Section id="before" title="Before you choose">
      <Missable title="Two of the three choices take something away for good">Save in a free slot when the phone asks you to decide. Then you can see all three and keep the one you like.</Missable>
      <ul className="g5p-ends">
        <li className="aa-box g5-pad"><h3>Option A</h3><p>You lose one of the three, and everything that is left for him.</p><Spoiler what="Who, and what goes with him"><p><b>Trevor.</b> With him go the rampages, the arms flights, the bail bonds and the cult. That is four achievements: Red Mist, TP Industries Arms Race, Wanted: Alive or Alive and Altruist Acolyte.</p></Spoiler></li>
        <li className="aa-box g5-pad"><h3>Option B</h3><p>You lose one of the three, and everything that is left for him.</p><Spoiler what="Who, and what goes with him"><p><b>Michael.</b> With him go the Epsilon Program with its achievement Kifflom!, and the Murder Mystery.</p></Spoiler></li>
        <li className="aa-box g5-pad" data-best><h3>Option C, called Deathwish</h3><p>You lose nothing. It is also the longest mission of the three.</p></li>
      </ul>
    </Section>
    <Section id="look" title="What happens in each one" sub="Everything below gives the end of the story away.">
      <div className="g5p-ends3">{LOOK.map(([id, opt, name, pic, clip, body]) => <Spoiler key={id} what={`${opt}: ${name}`}><article id={id} className="aa-box g5p-end"><img src={g(pic)} alt="" loading="lazy" decoding="async" /><div><h3>{opt}: {name}</h3>{body}<p className="g5p-keys"><Watch clip={goldClip(clip, opt)!}>Watch the mission</Watch></p></div></article></Spoiler>)}</div>
    </Section>
    <Section id="after" title="What to do after it">
      <div className="g5-two"><div className="aa-box g5-pad"><h3>The best money is still waiting</h3><p>Do Lester’s last four targets now, with everything you own in the right stock. <L at="tools/stocks">The stock market</L> has the order.</p></div><div className="aa-box g5-pad"><h3>See what is left</h3><p><L at="tools/save-check">The save check</L> tells you what you still miss for 100%.</p></div></div>
    </Section>
  </GtaPage>
);
