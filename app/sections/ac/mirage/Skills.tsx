// Skills & Tools: every skill with its sign, which ones first, and the five tools with their three levels.
import { withBase } from '~/shell/paths';
import { Section, Tips } from '~/sections/aaa';
import { AcPage } from '../core';
import { Rows, type Row } from './Rows';
import './mirage.css';

/** picture, name, points (0: not known), what it does, take it early */
type Skill = readonly [pic: string, name: string, points: number, what: string, early?: 1];
export const TREES: readonly (readonly [id: string, name: string, line: string, skills: readonly Skill[]])[] = [
  ['phantom', 'Phantom', 'For fights and for kills from hiding.', [
    ['kickback', 'Kick Back', 0, 'After a parry, kick the enemy away. Point the stick to choose where.'],
    ['focuscapacity1', 'Assassin’s Focus Capacity 1', 0, 'One more bar of Focus, so you can strike one more person.'],
    ['breakfall', 'Breakfall', 2, 'Basim rolls when he lands from high up and loses less health.'],
    ['chainassassination', 'Chain Assassination', 3, 'After one kill, kill a second person nearby, or throw a knife at one farther away.', 1],
    ['airstrike', 'Air Strike', 0, 'Time slows down while you aim a knife in the air.'],
    ['focuscapacity2', 'Assassin’s Focus Capacity 2', 0, 'Two more bars of Focus.'],
    ['counterroll', 'Counter Roll', 0, 'Dodge toward an attack you can’t block and you end up behind the enemy. Good against heavy armor.'],
    ['focusboost', 'Focus Boost', 0, 'Kills from hiding fill your Focus faster.'],
  ]],
  ['trickster', 'Trickster', 'For your tools and your pockets.', [
    ['auto-collect', 'Auto-Collect', 1, 'After a kill from hiding you take everything from the body by itself.', 1],
    ['extratool1', 'Extra Tool Capacity 1', 2, 'Room for one more kind of tool. Then get the tool from the Banu Musa in a bureau.', 1],
    ['extratool2', 'Extra Tool Capacity 2', 2, 'The next kind of tool.', 1],
    ['extratool3', 'Extra Tool Capacity 3', 2, 'The last one. Now you have all five.', 1],
    ['elixirpocket', 'Elixir Pocket', 2, 'Carry one more elixir.'],
    ['kniferecovery', 'Knife Recovery', 3, 'Take back every knife that hit somebody, from the body.', 1],
    ['pickpocketmaster', 'Pickpocket Master', 4, 'Easy pockets by themselves, and the hard ones get much easier.'],
    ['engineer', 'Engineer 1', 0, 'Use two of the first upgrades on each tool at the same time.'],
    ['engineer', 'Engineer 2', 0, 'Use all of the first upgrades at the same time. It came with Valley of Memory.'],
  ]],
  ['predator', 'Predator', 'For your eagle and for seeing more.', [
    ['pathfinder', 'Pathfinder', 1, 'Your eagle sees keys, chests and secret ways in. The best first point.', 1],
    ['enkiduacuity1', 'Enkidu Acuity 1', 0, 'Your eagle marks enemies more easily.'],
    ['enkiduacuity2', 'Enkidu Acuity 2', 0, 'And more easily again.'],
    ['eaglesense', 'Eagle Sense', 0, 'You see where a marked guard will walk.'],
    ['emergencyaim', 'Emergency Aim', 0, 'The moment somebody sees you, hold aim and it jumps to them. Kill them in time and nobody knows.'],
    ['visionboost', 'Vision Boost', 0, 'Eagle Vision reaches farther.'],
    ['stealthrecon', 'Stealth Recon', 5, 'Crouch unseen and enemies nearby light up on their own.'],
  ]],
];
const tool = (id: string, name: string, sub: string, what: string, max: string): Row => ({ id: 'tool-' + id, group: 'Tools', name, sub, what, facts: [['Third level', max]] });
export const TOOLS: readonly Row[] = [
  tool('knife', 'Throwing knives', 'You have them from the start', 'Kills from far away. Aim for the head, or for a lock, a rope or a red jar.', 'The knife explodes where it lands'),
  tool('smoke', 'Smoke bombs', 'The best way out of a fight', 'Nobody inside the smoke can see you. Run, or strike from behind.', 'The smoke makes dead bodies disappear'),
  tool('dart', 'Blowdart', 'Quiet', 'Puts a guard to sleep from far away.', 'It goes through heavy armor'),
  tool('noise', 'Noisemaker', 'To bring them to you', 'Guards walk to the sound. Upgraded, it can break weak walls too.', 'Everybody close to it falls asleep'),
  tool('trap', 'Trap', 'For a path they walk', 'Put it on the ground. It goes off when somebody comes near.', 'Whoever it hits attacks the other guards'),
];
export const Skills = () => (
  <AcPage game="mirage" checked="2026-12-30" title="Skills and tools" art="skills-and-tools" at="50% 40%" noButtons noSpoilers intro="What every skill does, which ones to take first, and what your tools can become."
    sources={[['Assassin’s Creed Wiki, all skills and their signs', 'https://assassinscreedwiki.accesstheanimus.com/wiki/Skill_Tree_(Assassin%27s_Creed:_Mirage)'], ['Assassin’s Creed Wiki, what upgrades cost', 'https://assassinscreedwiki.accesstheanimus.com/wiki/Crafting_(Assassin%27s_Creed:_Mirage)'], ['GamesRadar, best skills', 'https://www.gamesradar.com/assassins-creed-mirage-best-skills/'], ['The Nerd Stash, all tools', 'https://thenerdstash.com/how-to-get-upgrade-all-tools-in-assassins-creed-mirage/'], ['Ubisoft, title update 1.1.0', 'https://www.ubisoft.com/en-us/game/assassins-creed/news/1MJugDnnhNpzaXZBkAQbXt/ac-mirage-title-update-110-release-notes']]}>
    <Section id="skills" title="Every skill" sub="Points come from story missions, a few contracts and the lost books. Take the marked ones first. That order is our own pick.">
      <div className="ac-mi-trees">{TREES.map(([id, name, line, skills]) => <section key={id} className="aa-box" aria-label={name}>
        <header><img src={withBase(`/aaa/ac/mirage/skills/${id}.webp`)} alt="" decoding="async" /><h3>{name}</h3><p>{line}</p></header>
        <ul>{skills.map(([pic, n, points, what, early]) => <li key={n} data-early={early}><img src={withBase(`/aaa/ac/mirage/skills/${pic}.webp`)} alt="" loading="lazy" decoding="async" /><div><b>{n}</b>{(early || points > 0) && <small>{early ? 'Take it early' : ''}{early && points > 0 ? ', ' : ''}{points > 0 ? `${points} ${points === 1 ? 'point' : 'points'}` : ''}</small>}<p>{what}</p></div></li>)}</ul>
      </section>)}</div>
    </Section>
    <Section id="tools" title="The five tools" sub="Your first tool comes with the story. For each one after that, take Extra Tool Capacity and visit the Banu Musa in a bureau. They upgrade your tools too."><Rows list={TOOLS} what="tools" /></Section>
    <Section id="know" title="Good to know"><Tips tips={[
      ['You can take points back', 'Hold the reset button in the skills menu. It is free, as often as you like. Only Extra Tool Capacity stays.'],
      ['Changed your mind on a tool?', 'The Banu Musa switch an upgrade for free.'],
      ['Reset with care', 'If you take back Engineer, your tools lose those first upgrades. Visit the Banu Musa to put them on again.'],
      ['Save components early', 'The second level of a tool costs 90 components and the third 150, plus steel and leather. Pay a trader one merchant token first and everything costs less.'],
      ['Which level first?', 'More knives and longer smoke help in every mission. The third levels were made for Valley of Memory.'],
    ]} /></Section>
  </AcPage>
);
