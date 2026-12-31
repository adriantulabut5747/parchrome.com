// Expansions: the two paid ones with how to start them, the twelve free Lost Tales, and Korfu with the small extras.
import { useState } from 'react';
import { withBase } from '~/shell/paths';
import { Key, Section, Steps, Tips, useTicks, Viewer, Watch } from '~/sections/aaa';
import { AcPage } from '../core';
import type { Pic } from '../Rows';
import { picsOf, Rows, src, type Row } from './Rows';

const O = '/assassins-creed/odyssey/', UBI = 'https://www.ubisoft.com/en-us/help/assassins-creed-odyssey/gameplay/article/', CP = 'https://consolepulse.com/multiplatform/assassins-creed/guides/ac-odyssey-', v = (id: string, by: string, title: string, at = 0) => ({ id, at, title, by });

/* ---------- the two you pay for ---------- */
const BIG = [
  { id: 'blade', name: 'Legacy of the First Blade', sub: 'A hooded stranger with a blade on his arm, and the people who hunt him. About 7 hours, 12 with everything in it.', at: v('96VKUFEP1U0', 'IGN', 'Legacy of the First Blade'),
    how: [['Be level 28', 'And have chapter 7 started, the one on Naxos and Paros. No marker yet? Finish the quests on Naxos.'], ['Take The Horsemen Cometh', 'It shows up in your quest list, with an orange marker.'], ['Sail to Potidaia', 'A small port in the west of Makedonia.']],
    facts: [['Level', '28 or more'], ['Order', 'One chapter after the other. The next letter comes when you finish the one before.'], ['Costs', 'Part of the Season Pass']],
    way: [['Where it starts', 'Talk to the people on the dock of Potidaia.'], ['Hunted', 'Makedonia. You learn Death Veil here: people you kill from hiding vanish.'], ['Shadow Heritage', 'Achaia. Starts with Stranger Tides. Many fights at sea, so improve your ship first. You learn Rapid Fire.'], ['Bloodline', 'Achaia and Messenia. Starts with The Simple Life, in the village of Dyme.']] },
  { id: 'atlantis', name: 'The Fate of Atlantis', sub: 'Three worlds of the gods, each with its own map. About 15 hours, 28 with everything in it.', at: v('4YmJuln7EOo', 'IGN', 'The Fate of Atlantis'),
    how: [['Be level 28', 'You need it for the quests on the way as well.'], ['Open the door on Thera', 'Four monsters hold the four keys to it. The chain is called Between Two Worlds.'], ['Do The Heir of Memories', 'One of the Lost Tales, free for everyone. After it the first chapter begins.']],
    facts: [['Level', '28 or more'], ['Shortcut', 'Main menu, The Fate of Atlantis. You get a ready hero of level 52. Nothing goes back to your own save, and no achievements.'], ['Costs', 'Part of the Season Pass']],
    way: [['Where it starts', 'At the door on Thera, for all three chapters.'], ['Fields of Elysium', 'Free the humans in all three regions before you start The Rebellion’s Uprising. After it you can’t.'], ['Torment of Hades', 'Wear all five pieces of the Armor of the Fallen to see hidden walls.'], ['Judgment of Atlantis', 'Collect knowledge. Many doors only open at a higher level of it.']] },
] as const;
const pic = (file: string): Pic => picsOf(file.replace(/-\d+$/, '')).find(p => p[0] === file)!;
const ALL = BIG.flatMap(b => [pic(`big-${b.id}-1`), ...b.way.map((_, i) => pic(`exp-${b.id}-${i + 1}`))]);

/* ---------- the Lost Tales ---------- */
const FIVE = 'From chapter 5', LATE = 'Later', first = (q: string, ...more: [string, string][]): Row['facts'] => [['First quest', q], ...more];
export const TALES: Row[] = [
  { id: 'tale-lalaia', name: 'The Daughters of Lalaia', group: FIVE, sub: 'Lalaia, Phokis', k: 'periktione village women', what: 'Talk to Periktione near the waterfall in the village. Only the women are left to defend it.', facts: first('A Gathering Storm', ['Level', '13 or more']) },
  { id: 'tale-brother', name: 'A Brother’s Seduction', group: FIVE, sub: 'Altar of the Cyclops, Korinthia', k: 'lykinos timotheos', what: 'Clear the bandit camp, free Lykinos and carry him home.', facts: first('Prodigal Son’s Return') },
  { id: 'tale-divine', name: 'A Divine Intervention', group: FIVE, sub: 'Port of Kechries, Korinthia', k: 'mysterious woman athena test', what: 'Talk to the mysterious woman by the temple of Aphrodite at the port.', facts: first('Test of Judgment') },
  { id: 'tale-poet', name: 'A Poet’s Legacy', group: FIVE, sub: 'Port of Kreusis, Boeotia', k: 'orchimedes alkibiades praxilla', what: 'Orchimedes and Alkibiades stand by the tents near the port.', facts: first('Praxilla’s Admirer') },
  { id: 'tale-sokrates', name: 'Sokrates’ Trial', group: FIVE, sub: 'Kirrha, Phokis', k: 'xanthippe socrates ianos hangout', what: 'Talk to Xanthippe in the Ianos Hangout.', facts: first('A Sokratic Mess', ['Needs', 'A Life’s Worth, a quest of Sokrates']) },
  { id: 'tale-bad', name: 'One Really, Really Bad Day', group: FIVE, sub: 'Alponos, Lokris', k: 'megakles pirates', what: 'Talk to Megakles in the village.', facts: first('Righting a Wrong'), warn: ['Over in a minute?', 'If you already sank the pirate ships he wants, the quest counts as done at once.'] },
  { id: 'tale-show', name: 'The Show Must Go On', group: FIVE, sub: 'The city of Elis', k: 'thespis rhodanthe theater actor', what: 'Talk to Thespis by the theater.', facts: first('Setting the Stage', ['Level', 'About 42']) },
  { id: 'tale-faith', name: 'The Image of Faith', group: FIVE, sub: 'South of the city of Elis', k: 'polykleitos statue sculptor', what: 'Polykleitos kneels at a fork in the road and calls for help.', facts: first('The Measure of a Man') },
  { id: 'tale-flames', name: 'Old Flames Burn Brighter', group: FIVE, sub: 'A farm in the west of Arkadia', k: 'anais farm soron', what: 'Anais waters her flowers on a small farm east of the Forest of Soron.', facts: first('Where We Left Off') },
  { id: 'tale-friend', name: 'A Friend Worth Dying For', group: FIVE, sub: 'Your ship, then Skyros', k: 'barnabas message board adrestia', what: 'Read the message board on your own ship, then sail to the Pirate Hideout on Skyros.', facts: first('Odyssey Into the Past') },
  { id: 'tale-heir', name: 'The Heir of Memories', group: LATE, sub: 'Island of Triton', k: 'atlantis theras tombs agamemnon eteokles orion three symbols entombed', what: 'Talk to the woman on the island. You need this one for The Fate of Atlantis.', steps: ['Open the door on Thera and finish The Gates of Atlantis.', 'Sail to the Island of Triton, north of Samos.', 'Find Theras on Seriphos for her.', 'Get the three symbols from the tombs of Agamemnon, Eteokles and Orion.'], facts: [['Level', 'About 25']], more: <Key href={O + 'riddles-and-tombs'} end="go">Where the tombs are</Key> },
  { id: 'tale-ending', name: 'Every Story Has an Ending', group: LATE, sub: 'Your ship, then Samos', k: 'herodotos homecoming moving forward', what: 'Talk to Herodotos on your ship. He wants to sail to Samos.', steps: ['Finish Homecoming in the main story.', 'Open the door on Thera and finish The Gates of Atlantis.', 'Talk to Herodotos and take Letter from Home.'], warn: ['The last quest is missing?', 'Players say Moving Forward only shows up after We Remember in Athens.'] },
];

/* ---------- Korfu and the small ones ---------- */
export const SMALL: Row[] = [
  { id: 'extra-korfu', name: 'Korfu', group: 'Extras', sub: 'Sami, Kephallonia', k: 'corfu those who are treasured crossover valhalla great escape', at: v('IyLUtWPc0ag', 'Gaming with Abyss', 'How to get to Korfu'), what: 'An island with its own map and six quests, called Those Who Are Treasured. Talk to the woman at the dock of Sami.', warn: ['It talks about the ending', 'Ubisoft says to finish the main story first. Go early only for the treasure.'], facts: [['Needs', 'Chapter 1 done and Megaris reached'], ['Costs', 'Nothing']], more: <Key href={O + 'stuck-quests#stuck-korfu'} end="go">The way, step by step</Key> },
  { id: 'extra-king', name: 'The Blind King', group: 'Extras', sub: 'Megara, Megaris', k: 'prince of persia pre-order artaxerxes', what: 'One quest, called Prince of Persia. Talk to the blind man near the temple of Apollo in Megara.', steps: ['Finish chapter 1.', 'Give him some money and he tells you more.'], facts: [['Level', 'About 15'], ['Costs', 'It came with early orders of the game. Look among your rewards in Ubisoft Connect']] },
  { id: 'extra-secrets', name: 'The Secrets of Greece', group: 'Extras', sub: 'Patrai, Achaia', k: 'demokritos theorem season pass mission', what: 'Talk to Demokritos next to the half-built ship in Patrai. He looks for three theorems.', steps: [['Alponos, Lokris', 'In a hut up the hill, west of the village.'], ['Argos', 'In a small barn north-east of the blacksmith.'], ['Palace of Amphitrite', 'Under water.']], facts: [['Level', 'About 18'], ['Costs', 'Part of the Season Pass']] },
  { id: 'extra-tour', name: 'Discovery Tour: Ancient Greece', group: 'Extras', sub: 'In the main menu', k: 'museum tour history education', what: 'The whole map without fights, with guided tours about real history. It never touches your save.', facts: [['Costs', 'Nothing when you own the game. On PC you can buy it on its own']] },
];

export function ExtrasPage() {
  const [at, open] = useState(-1), t = useTicks();
  const shot = (file: string) => { const p = pic(file); return <button type="button" className="ac-maps-pic" aria-label={'Open picture: ' + p[1]} onClick={() => open(ALL.indexOf(p))}><img src={withBase(src(file))} alt="" loading="lazy" decoding="async" /></button>; };
  return (
    <AcPage game="odyssey" checked="2026-12-30" title="Expansions" art="expansions-and-extras" at="50% 40%" noButtons noSpoilers intro="How to start Legacy of the First Blade, The Fate of Atlantis, all twelve Lost Tales and Korfu, and what level you need."
      sources={[['Ubisoft, starting Legacy of the First Blade', UBI + 'accessing-legacy-of-the-first-blade-in-assassin-s-creed-odyssey/000064649'], ['Ubisoft, starting The Fate of Atlantis', UBI + 'accessing-the-fate-of-atlantis-in-assassin-s-creed-odyssey/000062786'], ['ConsolePulse, Legacy of the First Blade', CP + 'legacy-first-blade-complete-guide'], ['ConsolePulse, The Fate of Atlantis', CP + 'fate-atlantis-complete-guide'], ['Hold to Reset, how to start Korfu', 'https://holdtoreset.com/assassins-creed-odyssey-those-who-are-treasured-guide'], ['Assassin’s Creed Wiki, quests and pictures', 'https://assassinscreedwiki.accesstheanimus.com/']]}>
      <Section id="order" title="The best order" sub="A tip, not a rule. In this order nothing is given away too early."><Steps steps={[
        ['Your family’s story', 'Play the main story to its end. The Lost Tales fit in between, from chapter 5 on.'], ['Legacy of the First Blade', 'You can start it at level 28, but it mentions how the story goes on.'], ['The door on Thera, then The Heir of Memories', 'Together they open Atlantis.'], ['The Fate of Atlantis', 'Twice as long as the first expansion.'], ['Korfu', 'It looks back at everything, so keep it for last.'],
      ]} /></Section>
      <div className="ac-od-beasts">{BIG.map(b => { const id = 'exp-' + b.id, has = t.has(id); return (
        <Section key={b.id} id={b.id} title={b.name} sub={b.sub} act={<Key small icon="check" pressed={has} onClick={() => t.toggle(id)} label={`Finished: ${b.name}`}>{has ? 'Finished' : 'Mark as finished'}</Key>}>
          <div className="aa-box ac-od-beast ac-od-exp">
            {shot(`big-${b.id}-1`)}
            <div className="ac-od-win"><h3>How to start it</h3>
              <ul>{b.how.map(([a, c]) => <li key={a}><b>{a}</b><p>{c}</p></li>)}</ul>
              <dl>{b.facts.map(([a, c]) => <div key={a}><dt>{a}</dt><dd>{c}</dd></div>)}</dl>
              <Watch clip={b.at}>Watch the trailer</Watch></div>
            <ol>{b.way.map(([name, text], i) => <li key={name}>{shot(`exp-${b.id}-${i + 1}`)}<h4>{i > 0 && <span>{i}</span>}{name}</h4><p>{text}</p></li>)}</ol>
          </div>
        </Section>); })}</div>
      <Section id="tales" title="The Lost Tales of Greece" sub="Twelve small stories, free for everyone. The blue markers with a “!” on your map show where they start. Play them in any order."><Rows list={TALES} what="tales: Sokrates, Samos, Elis" tick="Finished" lines={{ [FIVE]: 'All ten open when you start chapter 5.', [LATE]: 'Both need the door on Thera first.' }} /></Section>
      <Section id="small" title="Korfu and the small extras"><Rows list={SMALL} what="extras" tick="Finished" /></Section>
      <Section id="missing" title="It doesn’t show up?"><Tips tips={[
        ['Is every chapter installed?', 'Each chapter is a download of its own. On a console, open the game in your library and look at its add-ons. On PC, look at the DLC list in Ubisoft Connect or Steam.'],
        ['Is the game up to date?', 'The Lost Tales and Korfu came with updates. Without the update they aren’t there.'],
        ['Look in the right place', 'Paid ones stand in your quest list. The Lost Tales only show on the map, so sail closer or look from a viewpoint.'],
        ['When is chapter 5?', 'It starts after the evening at Perikles’s house in Athens, when you go looking in other cities. Chapter 7 is the one on Naxos and Paros.'],
      ]} /><div className="ac-gap"><Key href={O + 'fix'} end="go">Fix my game</Key></div></Section>
      <Viewer pics={ALL.map(p => ({ src: src(p[0]), alt: p[1] }))} at={at} set={open} />
    </AcPage>
  );
}
