// Get these early: what to fetch in Act 1, which techniques to take first and what each ghost weapon does.
import { Btn, Icon, Section, to } from '~/sections/aaa';
import { ART, GotPage, HOME, sources } from '../core';
import SRC from '../data/sources.json';
import { Rows, type Row } from '../Rows';

const go = (href: string, text: string) => <p className="got-links"><a {...to(`${HOME}/${href}`)}>{text}<Icon n="go" /></a></p>;
const FIRST: readonly Row[] = [
  { id: 'early-traveler', group: '', name: 'Traveler’s Attire', sub: 'Any merchant in Izuhara, right after the opening', what: 'It is free, and the wind then leads you to everything you can collect.', steps: ['Talk to the first merchant you meet. He gives it to you.', 'Wear it while you explore. Change before a fight.'], more: go('tools/armor?want=traveler', 'What it does on each level') },
  { id: 'early-inari', group: '', name: 'Charm of Inari', sub: 'Arrow Peak Shrine, in the south of Izuhara', what: 'You get more supplies, hides, bamboo and yew wood from everything you pick up, for the rest of the game.', steps: ['Follow the path of red gates up the mountain. You don’t need the grapple.', 'Put the charm in one of your two big slots and leave it there until your gear is upgraded.'], more: go('tools/shrines#shinto-shrine-izuhara-1', 'The climb, step by step') },
  { id: 'early-samurai', group: '', name: 'Samurai Clan Armor', sub: 'The Golden Temple, in The Tale of Lady Masako', what: 'The first real armor. Free, and you take a lot less damage.', steps: ['Play Lady Masako’s first tale until you reach the Golden Temple.', 'After you talk to Sogen, speak to the armorer there.'], more: go('tools/armor?want=samurai', 'What it does on each level') },
  { id: 'early-leaders', group: '', name: 'New stances', sub: 'Every Mongol camp with a leader', what: 'Each leader you watch or kill brings the next stance closer. Watch first, then kill, and the camp counts twice.', steps: [<>Sneak in and hide in the tall grass near the leader. He is often training with his sword.</>, <>Look at him and hold <Btn ps="R2" pc="Shown_in_game" /> until the ring is full.</>, 'Then attack him. A stab from behind doesn’t kill him, but it takes a big part of his health.'], more: go('tools/stances', 'Which stance beats whom') },
  { id: 'early-heavenly', group: '', name: 'Heavenly Strike', sub: 'Mythic Tale. Starts south of River Falls Bridge in Komatsu', what: 'A fast slash nobody can block. It breaks every guard for 1 Resolve, and the tale is one of the easy ones.', more: go('tools/mythic-tales#mythic-the-heavenly-strike', 'The whole tale, step by step') },
  { id: 'early-hook', group: '', name: 'Grapple', sub: 'The Iron Hook, a story tale of Yuna in Act 1', what: 'Many shrines, chests and shortcuts need it. White and red cloth on a branch shows where it holds.', steps: ['Play Yuna’s tales in this order: The Tale of Yuna, The Broken Blacksmith, Hammer and Forge, The Iron Hook.', 'You get it right at the start of the last one.'] },
  { id: 'early-springs', group: '', name: 'More health', sub: 'Hot springs, 18 on Tsushima', what: 'Every few springs make your health bar longer.', steps: ['Take the technique Wind of Health for 1 point. Then set the wind to hot springs on the map.', 'Look for steam from far away.'], more: go('map?kind=hot-spring', 'All springs on our map') },
  { id: 'early-bamboo', group: '', name: 'More Resolve', sub: 'Bamboo strikes, 16 on Tsushima', what: 'More Resolve means more heals and more special moves.', steps: ['Take Wind of Resolve for 1 point and let the wind lead you.', 'Press the buttons in the order you see. You can try again as often as you like.'], more: go('map?kind=bamboo-strike', 'All strikes on our map') },
  { id: 'early-foxes', group: '', name: 'More charms', sub: 'Fox dens, 49 on Tsushima', what: 'Each fox leads you to a small shrine. After every few shrines you can wear one more charm.', steps: ['Take Wind of Inari for 1 point and follow the wind to a den.', 'Follow the fox and pray at its shrine. It waits when you fall behind.'], more: go('map?kind=fox-den', 'All dens on our map') },
];
const SKILLS: readonly Row[] = [
  { id: 'skill-parry', group: '', name: 'Deflection first', sub: 'Samurai, Deflection. 1 point each', what: 'This row makes every fight easier. Take them in this order:', steps: [<><b>Unyielding Sword Parry.</b> You can parry sword hits nobody could block before. The red flash turns blue.</>, <><b>Perfect Parry Healing.</b> A parry at the last moment gives you a little health.</>, <><b>Deflect Arrows.</b> You knock arrows away while you block.</>, <><b>Unyielding Spear Parry.</b> The same as the first, for spears.</>, <><b>Resolved Parry.</b> Every parry fills your Resolve.</>] },
  { id: 'skill-dodge', group: '', name: 'Can’t get the parry right?', sub: 'Samurai, Evasion. 1 point each', what: 'Then dodge instead. It works against everything.', steps: [<><b>Roll.</b> Press <Btn ps="circle circle" pc="Left_Alt" />. It gets you out of any attack and puts out fire on you.</>, <><b>Dodging Slash.</b> A quick hit out of a dodge, good against slow and big enemies.</>, <><b>Perfect Dodge.</b> A dodge at the last moment opens them for a deadly hit. It costs 2 points.</>] },
  { id: 'skill-standoff', group: '', name: 'Standoff Streak', sub: 'Ghost, Evolving Tactics', what: 'Kill up to three enemies in a row in a Standoff, more with the Sakai Clan Armor. A small patrol is gone before the fight starts, and your Resolve is full.', steps: [<>Hold <Btn ps="triangle" pc="Right_Mouse" /> and wait. They try to trick you.</>, 'Let go when one of them really swings.', 'For the next one, hold it again at once.'] },
  { id: 'skill-chain', group: '', name: 'Assassination', sub: 'Ghost, Evolving Tactics', what: 'The first level saves your life: a roll when you land takes the damage out of a fall. The next ones let you kill two and then three enemies who stand close together.' },
  { id: 'skill-stance', group: '', name: 'The first level of each stance', sub: 'Stances', what: 'It makes your heavy hits break a guard faster, and a broken guard is what wins fights. Take the first level of all four before you fill one of them.' },
  { id: 'skill-ghost', group: '', name: 'Iron Will and Ghost Stance', sub: 'Ghost, Evolving Tactics. For the middle of the game', what: 'Iron Will gets you up again after a deadly hit for 2 Resolve. The better Ghost Stance fills with kills, as long as nobody hits you, and then every hit kills.' },
];
const WEAPONS: readonly Row[] = [
  { id: 'weapon-kunai', group: '', name: 'Kunai', tag: 'The best one', sub: 'Your first ghost weapon', what: 'Breaks the guard of everyone it hits. Upgraded you throw three at once, and wounded enemies die from it. Most guides rate it first.' },
  { id: 'weapon-smoke', group: '', name: 'Smoke bomb', what: 'Nobody around you can see. Stab them one after the other, or run. Fully upgraded it also heals you.' },
  { id: 'weapon-chime', group: '', name: 'Wind chime', what: 'One guard walks to where it hangs. Good to pull him away from his friends. You need it before the firecracker.' },
  { id: 'weapon-cracker', group: '', name: 'Firecracker', what: 'Everyone who hears it comes. Throw it next to a red barrel or where you wait for a chain assassination.' },
  { id: 'weapon-powder', group: '', name: 'Black powder bomb', what: 'You throw it into a group. It knocks them down, and the upgrades make the blast bigger.' },
  { id: 'weapon-sticky', group: '', name: 'Sticky bomb', what: 'It sticks to an enemy and then explodes. Good against one big enemy with others around him.' },
];
export const Early = () => (
  <GotPage title="Get these early" art={ART('early')} checked="2026-12-30" noSpoilers intro="What to fetch in Act 1, which techniques to take first, and what each ghost weapon is good for." sources={sources(SRC.early)}>
    <Section id="first" title="In Act 1" sub="Nine things that help you for the rest of the game. Nothing here can be missed.">
      <Rows list={FIRST} what="things" tick="Got it" />
    </Section>
    <Section id="skills" title="Your first technique points" sub="You get one each time your legend grows, and for a few tales.">
      <Rows list={SKILLS} what="techniques" />
    </Section>
    <Section id="weapons" title="The ghost weapons" sub="Each time you reach a new legend rank you may choose one more. Craft or buy new ones when you run out.">
      <Rows list={WEAPONS} what="ghost weapons" />
    </Section>
  </GotPage>
);
