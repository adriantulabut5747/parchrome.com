// Animus Sequences: play old missions again with challenges. What you win, and every mission with the second of the video, shortest first.
import { useState } from 'react';
import { withBase } from '~/shell/paths';
import { clock, Icon, Section, Seg, Steps, Tips, useTicks, Watch } from '~/sections/aaa';
import { AcPage } from '../core';
import { GEAR, pic } from './gear';
import './mirage.css';

const by = 'Assassin’s Creed Series', CONTRACTS = 'b1_b4uEJDfE', QUESTS = 'Z0fxQLR-9mk';
/** Chapters of the two videos: name and first second. A mission is over where the next one starts. */
const chapters = (id: string, kind: 'Story' | 'Contract' | 'AlUla', end: number, list: readonly (readonly [string, number])[]) => list.map(([name, at], i) => ({ id: 'run-' + name.toLowerCase().replace(/[^a-z]+/g, '-'), name, kind, clip: { id, at, title: name, by }, long: (list[i + 1]?.[1] ?? end) - at }));
export const RUNS = [
  ...chapters(CONTRACTS, 'Contract', 3567, [['The Informant', 0], ['The Slave Merchant', 162], ['The State Official', 226], ['The Boat Heist', 456], ['The Satiric Poet', 624], ['The Marked Coins', 823], ['The Traitor', 914], ['The Kidnapped Scholar', 1038], ['The Bronze Mirror Heist', 1181], ['The Botanist', 1360], ['The Fake Message', 1494], ['The Carolingian Coin Heist', 1781], ['The Perfume Trader', 1970], ['Orion’s Belt', 2125], ['The Concubine', 2309], ['The Slave Trapper', 2362], ['The Trade Delegate', 2753], ['The Weapons Dealer', 2997], ['The Dancer', 3235]]),
  ...chapters(CONTRACTS, 'AlUla', 4561, [['Managed Misfortunes', 3567], ['My Beautiful Bahja', 3795], ['Player of Games', 3889], ['To Save a Wedding', 4014], ['Precious Bundle', 4216], ['Free the Animals', 4360]]),
  ...chapters(QUESTS, 'Story', 4941, [['Jailbreak', 0], ['First Order', 448], ['The Great Symposium', 914], ['Den of the Beast', 1542], ['Gilded Butterflies', 2697], ['The Serpent’s Nest', 4113]]),
  ...chapters(QUESTS, 'AlUla', 6145, [['The Heart of Corruption', 4941], ['The Roman fort', 5297]]),
].sort((a, b) => a.long - b.long);
/** Challenges you need in all, and what you get. The ids are also steps of the set on Weapons & Outfits. */
export const PRIZES = [['wander-d', 'Dagger', [3, 24, 51]], ['wander-s', 'Sword', [18, 39, 66]], ['wander-o', 'Outfit', [33, 45, 78]]] as const;
const KINDS = [['', 'All'], ['Contract', 'Contracts'], ['Story', 'Story'], ['AlUla', 'AlUla']] as const;

export function Sequences() {
  const t = useTicks(), [kind, pick] = useState<(typeof KINDS)[number][0]>(''), show = RUNS.filter(r => !kind || r.kind === kind), done = t.count(RUNS.map(r => r.id));
  return (
    <AcPage game="mirage" checked="2026-12-30" title="Animus Sequences" art="animus-sequences" at="50% 30%" noButtons noSpoilers intro="Play finished missions again with new challenges, and win a set of gear you can’t get anywhere else."
      sources={[['Ubisoft, title update 1.1.0', 'https://www.ubisoft.com/en-us/game/assassins-creed/news/1MJugDnnhNpzaXZBkAQbXt/ac-mirage-title-update-110-release-notes'], ['Assassin’s Creed Wiki, the gear and how many challenges it takes', 'https://assassinscreedwiki.accesstheanimus.com/wiki/Wardrobe_of_Basim_ibn_Ishaq'], [`${by}, every contract`, 'https://www.youtube.com/watch?v=' + CONTRACTS], [`${by}, every quest`, 'https://www.youtube.com/watch?v=' + QUESTS], ['UntilTammaro, all challenges', 'https://www.youtube.com/watch?v=zcuwwF_QZ0A']]}>
      <Section id="how" title="How it works"><div className="aa-box ac-mi-how"><Steps steps={['Finish a mission or a contract once. They opened with the free update 1.1.0.', 'Go to the investigation board and open Animus Sequences, or use an Animus sign in the world.', 'Pick a mission. It shows its challenges, for example not to be seen, or to use only the hidden blade.', 'Every challenge counts for good. You don’t need all of them in one go.']} /></div></Section>
      <Section id="win" title="What you win" sub="The numbers are challenges in all, from any mission.">
        <div className="ac-set ac-mi-set ac-mi-win">{PRIZES.map(([id, name, at]) => { const g = GEAR.find(x => x.id === id)!; return (
          <section key={id} className="aa-box" aria-label={name}>
            <header><img src={withBase(pic(id))} alt="" loading="lazy" decoding="async" /><h3>{g.name}</h3><p>{g.perk}</p>{g.hits && <p className="ac-mi-hits">Fully upgraded: damage {g.hits[0]}, defense damage {g.hits[1]}</p>}</header>
            <ul>{at.map((n, i) => { const on = t.has('seq-' + n); return <li key={n}><button type="button" aria-pressed={on} onClick={() => t.toggle('seq-' + n)}><em>{on ? <Icon n="check" /> : n}</em><span><b>{i ? `Upgrade plan ${i}` : `The ${name.toLowerCase()}`}</b><small>{on && n} challenges</small></span></button></li>; })}</ul>
          </section>); })}
        </div>
      </Section>
      <Section id="missions" title="Every mission, shortest first" sub="The time is how long it takes in the video, with all challenges in one run and on the hardest setting. Yours will take longer.">
        <div className="aa-tools"><Seg label="Kind" items={KINDS} value={kind} pick={pick} /></div>
        <div className="ac-count"><b>{done}</b><span>of {RUNS.length} missions done</span><i aria-hidden="true"><u style={{ transform: `scaleX(${done / RUNS.length})` }} /></i></div>
        <ul className="ac-mi-runs">{show.map(r => <li key={r.id} id={r.id} className="aa-box" data-done={t.has(r.id) || undefined}><button type="button" className="aa-tick" aria-pressed={t.has(r.id)} aria-label={`Done: ${r.name}`} onClick={() => t.toggle(r.id)}><Icon n="check" /></button><div><b>{r.name}</b><small>{r.kind}, {clock(r.long)}</small></div><Watch clip={r.clip}>Watch</Watch></li>)}</ul>
      </Section>
      <Section id="know" title="Good to know"><Tips tips={[
        ['Animus mods', 'Some challenges give mods that fill your tools or your Focus by themselves. They only work in the sequences and in New Game Plus.'],
        ['Three achievements', 'If I Recall Correctly for playing one again, Perfect Memory for all challenges of one mission, and Playback for every reward.'],
        ['Perfect Memory fast', 'Take one of the short contracts on top of the list.'],
        ['Bring the right gear', 'Rostam Outfit when nobody may hear you, smoke bombs for a way out, and the blowdart when you may not kill.'],
      ]} /></Section>
    </AcPage>
  );
}
