import type { ReactNode } from 'react';
import { Pic } from '../bits';
import { At, EldGuide, L, TABLES } from './bits';

type Best = readonly [icon: number, name: string, cost: string, body: ReactNode];
const Best = ({ list }: { list: readonly Best[] }) => <ul className="eld-best">{list.map(([i, n, c, b]) => <li key={n}><Pic i={i} size={56} /><div><b>{n}</b><small>{c}</small><p>{b}</p></div></li>)}</ul>;
export const SpiritAshes = () => (
  <EldGuide slug="spirit-ashes" next={['flasks', 'godrick', 'hidden-mechanics']} calm
    intro="A spirit pulls the boss off you. That is worth more than the damage it does."
    lead={<p><b>In short:</b> get the bell early, look for the small stone statue near a fight, and put your best stones for spirits into one or two of them.</p>}
    parts={[
      { id: 'bell', icon: 3092, title: 'Get the bell', body: <ol>
        <li>Get Torrent first. Melina gives him to you after a few graces outside.</li>
        <li>Rest at the <At pin="g76100">Church of Elleh</At> at night. A witch sits on the wall. Talk to her for the Spirit Calling Bell and the wolves.</li>
        <li>Too late, and she is gone? The <At pin="n11100700">Twin Maiden Husks</At> at Roundtable Hold sell both, 1,000 runes for the bell and 400 for the wolves.</li>
      </ol> },
      { id: 'how', icon: 'spirit', title: 'How to call one', body: <ul>
        <li>You can only do it near a small stone statue. When you are close enough, a little icon shows on the left of your screen.</li>
        <li>One call for each fight, and only one kind of spirit at a time.</li>
        <li>Put the ashes in your pouch, so one press is enough while the boss walks to you.</li>
        <li>It costs FP. Drink a blue flask right after, not before.</li>
        <li>Another player in your world means no spirits.</li>
      </ul> },
      { id: 'best', icon: 104, title: 'The best eight', body: <Best list={[
        [104, 'Lone Wolf Ashes', '55 FP', <>Three fast wolves. The best start there is, because the boss never knows where to look. From the witch at the Church of Elleh.</>],
        [111, 'Spirit Jellyfish Ashes', '31 FP', <>Slow, tough and cheap, with poison. It stands there and takes it. From Roderika at <At pin="g76102">Stormhill Shack</At>.</>],
        [475, 'Lhutel the Headless', '104 FP', <>A knight with a big shield who also throws a spear. From the boss of the <At pin="b30000800">Tombsward Catacombs</At>.</>],
        [471, 'Banished Knight Oleg', '100 FP', <>Two swords and no fear. Very strong for how early you can have him. From the boss of the <At pin="b18000800">Fringefolk Hero’s Grave</At>, behind a door that takes two Stonesword Keys.</>],
        [467, 'Greatshield Soldier Ashes', '74 FP', <>A wall of five shields. Bosses get stuck on it while you hit from behind. By the <At pin="is-greatshield-soldier-ashes">Siofra River</At>.</>],
        [117, 'Mimic Tear Ashes', '660 HP, no FP', <>A copy of you, with your weapons and your items. In <At pin="is-mimic-tear-ashes">Night’s Sacred Ground</At>, behind a wall that takes one Stonesword Key.</>],
        [113, 'Black Knife Tiche', '132 FP', <>She dodges almost everything, and her blade burns away part of the boss’s health. From <At pin="b1033420800">Ringleader’s Evergaol</At>, late in Ranni’s quest.</>],
        [912, 'Taylew the Golem Smith', '138 FP', <>For the expansion. A stone golem that shoots its own fists. At the end of <At pin="is-taylew-the-golem-smith">Taylew’s Ruined Forge</At>.</>],
      ]} /> },
      { id: 'stronger', icon: 2109, title: 'Make them stronger', body: <><p>Spirits don’t grow with your level. They grow with Gloveworts, pale flowers that grow in the old graves. For that you need Roderika at the Hold, and she needs a little help first: <L at="tools/quests#roderika">her quest</L> is short.</p><p>Grave Gloveworts are for normal spirits, and Ghost Gloveworts for the ones with a name. Bring the <L at="tools/areas#stones">bell bearings</L> you find to the Husks, and you can buy the flowers.</p><p>In the expansion, Revered Spirit Ashes do the same for all of them at once. <L at="guides/blessings">How they work</L>.</p></> },
    ]}
    sources={[['Windows Central: best spirits', 'https://windowscentral.com/elden-ring-best-spirit-summons'], ['PCGamesN: spirit ashes', 'https://www.pcgamesn.com/elden-ring/spirit-ash-summons'], ['PC Gamer: Elden Ring tips', 'https://pcgamer.com/elden-ring-tips-guide'], ['Gamer Tag Mythras: early route', 'https://gamertagmythras.com/blog/elden-ring/elden-ring-early-game-route'], TABLES]} />
);
