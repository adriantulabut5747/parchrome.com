// Spirit Ashes: the bell, how to call one, the best eight with their maps, and how to make them stronger.
import { Page, Section, Steps } from '~/sections/aaa';
import { ELD } from '../data';
import { Item, PinRows, type Want } from '../pinRows';
import { At, L, TABLES } from './bits';

const SOURCES = [['Windows Central: best spirits', 'https://windowscentral.com/elden-ring-best-spirit-summons'], ['PCGamesN: spirit ashes', 'https://www.pcgamesn.com/elden-ring/spirit-ash-summons'], ['PC Gamer: Elden Ring tips', 'https://pcgamer.com/elden-ring-tips-guide'], ['Gamer Tag Mythras: early route', 'https://gamertagmythras.com/blog/elden-ring/elden-ring-early-game-route'], TABLES] as const;
const LIST: readonly Want[] = [
  { id: 'is-lone-wolf-ashes', pin: 'g76100', i: 104, name: 'Lone Wolf Ashes', sub: 'From the first hour', note: 'Costs 55 FP', what: 'Three fast wolves. The best start there is, because the boss never knows where to look.', steps: ['Get your horse first. Melina gives him to you after a few graces outside.', 'Go to the Church of Elleh at night and talk to the witch on the wall.', 'Too late, and she is gone? The Twin Maiden Husks at Roundtable Hold sell them for 400 runes.'] },
  { id: 'is-spirit-jellyfish-ashes', pin: 'g76102', i: 111, name: 'Spirit Jellyfish Ashes', sub: 'From the first hours', note: 'Costs 31 FP', what: 'Slow, tough and cheap, with poison. It stands there and takes it.', steps: ['Ride to Stormhill Shack, on the road to the castle.', 'Talk to Roderika until she hands it over.'] },
  { id: 'is-lhutel-the-headless', pin: 'b30000800', i: 475, name: 'Lhutel the Headless', sub: 'Early, in the Weeping Peninsula', note: 'Costs 104 FP', what: 'A knight with a big shield who also throws a spear.', steps: ['Go into the Tombsward Catacombs.', 'Beat the boss at the bottom, a Cemetery Shade.'] },
  { id: 'is-banished-knight-oleg', pin: 'b18000800', i: 471, name: 'Banished Knight Oleg', sub: 'Early, with two Stonesword Keys', note: 'Costs 100 FP', what: 'Two swords and no fear. Very strong for how early you can have him.', steps: ['Open the fog door by the very first grace with two Stonesword Keys.', 'Run past the chariots of the Fringefolk Hero’s Grave.', 'Beat the Ulcerated Tree Spirit at the far end.'] },
  { id: 'is-greatshield-soldier-ashes', i: 467, name: 'Greatshield Soldier Ashes', sub: 'Siofra River', note: 'Costs 74 FP', what: 'A wall of five shields. Bosses get stuck on it while you hit from behind.', steps: ['Ride the lift down the well in the Mistwood.', 'It is on a body, 110 m northeast of the first grace down there.'] },
  { id: 'is-mimic-tear-ashes', i: 117, name: 'Mimic Tear Ashes', sub: 'Nokron, after Radahn', note: 'Costs 660 HP and no FP', what: 'A copy of you, with your weapons and your items. The one most players keep to the end.', steps: ['Beat Radahn. A star falls and opens the way into Nokron, south of Fort Haight.', 'Go through the city to Night’s Sacred Ground.', 'Use a Stonesword Key on the imp statue and open the chest behind it.'] },
  { id: 'is-black-knife-tiche', pin: 'b1033420800', i: 113, name: 'Black Knife Tiche', sub: 'Late in Ranni’s quest', note: 'Costs 132 FP', what: 'She dodges almost everything, and her blade burns away part of the boss’s health.', steps: ['Follow Ranni’s quest until you reach the Moonlight Altar.', 'Touch the stone circle of the Ringleader’s Evergaol.', 'Beat Alecto.'], more: <p className="eld-more"><L at="tools/quests#ranni">Ranni’s quest, step by step</L></p> },
  { id: 'is-taylew-the-golem-smith', i: 912, name: 'Taylew the Golem Smith', sub: 'In the expansion', note: 'Costs 138 FP', what: 'A stone golem that shoots its own fists.', steps: ['Find Taylew’s Ruined Forge in the Land of Shadow.', 'It waits at the forge altar at the end.'] },
];
export const SpiritAshes = () => (
  <Page game={ELD} className="eld-page" checked="2026-12-30" title="Spirit ashes" art="/aaa/elden-ring/photos/fire-spirit.webp" noButtons noSpoilers intro="A spirit pulls the boss off you. That is worth more than the damage it does. The eight best, and how to call them." sources={SOURCES}>
    <Section id="best" title="The best eight" sub="In the order you can get them. All 84 are on the Items page."><PinRows list={LIST} what="spirits" tick="Owned" /></Section>
    <Section id="how" title="How to call one">
      <div className="aa-box va-pad"><Steps steps={[
        ['Get the Spirit Calling Bell', <>From the witch at the <At pin="g76100">Church of Elleh</At>, together with the wolves. Later the <At pin="n11100700">Twin Maiden Husks</At> sell it for 1,000 runes.</>],
        ['Look for a small stone statue', 'You can only call near one. When you are close enough, an icon shows on the left of your screen.'],
        ['Use the ashes', 'Keep them in your pouch, so one press is enough while the boss walks to you. One call for each fight, one kind at a time.'],
        ['Drink a blue flask', 'Right after, not before. Most spirits cost FP.'],
      ]} /></div>
      <p className="aa-note eld-foot">Another player in your world means no spirits.</p>
    </Section>
    <Section id="stronger" title="Make them stronger" sub="Spirits don’t grow with your level. They grow with flowers.">
      <ul className="eld-cards">
        <li className="aa-box"><Item i={2100} name="Grave Glovewort">For normal spirits. It grows in the old graves.</Item></li>
        <li className="aa-box"><Item i={2109} name="Ghost Glovewort">For the ones with a name, like Tiche and Oleg.</Item></li>
        <li className="aa-box"><Item i="spirit" name="Roderika does the work">At Roundtable Hold. She needs a little help first: <L at="tools/quests#roderika">her quest</L> is short.</Item></li>
        <li className="aa-box"><Item i="bell" name="Buy the flowers">Bring the <L at="tools/areas#bells">bell bearings</L> you find to the Twin Maiden Husks.</Item></li>
        <li className="aa-box"><Item i={3817} name="Revered Spirit Ash">In the expansion these do it for all of them at once. <L at="guides/blessings#spirit">All 25</L></Item></li>
        <li className="aa-box"><Item i={117} name="Pick one or two">The best stones are rare. Put them into the spirits you really use.</Item></li>
      </ul>
    </Section>
  </Page>
);
