import type { ReactNode } from 'react';
import { RuneCount, Weight } from '../Mine';
import { At, EldGuide, L } from './bits';
import { FARM_SOURCES, Farming } from './Farming';

const STATS: readonly (readonly [string, string, ReactNode])[] = [
  ['Vigor', 'Health', <>40 is good, 60 is the end. From 40 to 41 you already get only half of what the level before gave you.</>],
  ['Mind', 'FP, for spells, skills and spirits', <>15 to 25 for a fighter, 50 to 60 for a caster.</>],
  ['Endurance', 'Stamina and how much you can carry', <>15 to 30 for most people. More only to wear heavier armor: the stamina slows down at 50 and the carry weight at 60.</>],
  ['Strength', 'Big, slow weapons', <>Slows down at 20, 60 and 80. Hold the weapon in both hands and it counts one and a half times.</>],
  ['Dexterity', 'Fast weapons, and quicker casting', <>Slows down at 20, 60 and 80.</>],
  ['Intelligence', 'Sorceries, and weapons that hurt with magic', <>50, then 80. For weapons, the first 20 count the most.</>],
  ['Faith', 'Incantations, and weapons that hurt with holy or fire', <>50, then 80. For weapons, the first 20 count the most.</>],
  ['Arcane', 'Faster bleed, better drops, dragon and blood spells', <>45 for a bleed weapon, up to 80 for blood and dragon spells.</>],
];
const PLAN: readonly (readonly [string, string])[] = [
  ['Level 1 to 30', 'Vigor to 20 or 25, and exactly what your weapon asks for. Nothing else yet.'],
  ['Level 30 to 60', 'Vigor to 30, then your damage stat to 30 or 40.'],
  ['Level 60 to 100', 'Vigor to 40 before the capital. Then your damage stat to 50 or 60.'],
  ['Level 100 to 150', 'Vigor to 60, and your damage stat to 80. That is a finished build.'],
];
export const Levels = () => (
  <EldGuide slug="levels" next={['flasks', 'status-effects', 'spirit-ashes']} calm
    intro="Every stat has a point where a level gives you much less than the one before."
    lead={<p><b>In short:</b> Vigor first, then only what your weapon asks for, then one damage stat. Weapon upgrades matter more than levels until about +20.</p>}
    parts={[
      { id: 'runes', icon: 162, title: 'How many runes you need', body: <><p>Each level costs a little more than the one before. Put in where you are and where you want to be.</p><RuneCount /><p>Die twice without picking them up and your runes are gone, so spend them before a boss. Short of runes? These are <L at="#farm">the best places to get them</L>.</p></> },
      { id: 'weight', icon: 'classes', title: 'How heavy you can go', body: <><p>Stay under 70% of what you can carry and your roll stays good. At 70% and more it gets slow and short, your stamina comes back later and falls hurt more. Under 30% you roll the farthest.</p><Weight /><p>The Equipment screen shows the weight of all you have on, your weapons too, next to your limit. The <L at="tools/items?kind=armor">item list</L> has the weight of every armor set. An Arsenal Charm raises that limit, so with one you can wear a bit more than this.</p></> },
      { id: 'stats', icon: 'checklist', title: 'Every stat', body: <><table><thead><tr><th scope="col">Stat</th><th scope="col">What it is for</th><th scope="col">Where it slows down</th></tr></thead><tbody>{STATS.map(([a, b, c]) => <tr key={a}><td><b>{a}</b></td><td>{b}</td><td>{c}</td></tr>)}</tbody></table><p>The damage points come from the game’s own tables. The same ones drive our <L at="tools/weapons">weapon calculator</L>, so you can see what the next level really gives you.</p></> },
      { id: 'vigor', icon: 18000, title: 'Why Vigor comes first', body: <><p>At 15 Vigor you have about 520 health. At 30 it is about 990, at 40 about 1,450, and at 60 about 1,900. Late bosses take big pieces of that with one hit, so at 40 you live through a mistake that ends you at 25.</p><p>A few more points in Strength add a small percent to a hit. The same points in Vigor add a whole second try.</p></> },
      { id: 'plan', icon: 'areas', title: 'A plan that always works', body: <ul>{PLAN.map(([a, b]) => <li key={a}><b>{a}:</b> {b}</li>)}</ul> },
      { id: 'weapon', icon: 'stone', title: 'Your weapon before your level', body: <p>Look at two numbers before you grind runes: your level and your weapon’s plus. If the plus is lower than the <L at="tools/areas#route">list for the area</L>, find stones first. A level costs more every time. A stone in a tunnel costs you ten minutes. Here is <L at="tools/areas#stones">where every stone is</L>.</p> },
      { id: 'farm', icon: 'farming', title: 'The best places to farm runes', body: <Farming /> },
      { id: 'again', icon: 3864, title: 'Respec: change it all', body: <p>After you beat Rennala, she can reset your levels as often as you like, for one Larval Tear each time. <L at="map?kind=larval">All 27 are on the map</L>. She waits at the <At pin="rgreat-rune-of-the-unborn">Raya Lucaria Grand Library</At>. So play with whatever looks fun, and change your mind later. Ready mixes are on the <L at="tools/builds">builds page</L>.</p> },
    ]}
    sources={[...FARM_SOURCES, ['Maxroll: attributes', 'https://maxroll.gg/elden-ring/guides/elden-ring-attributes-guide'], ['VideoGamer: soft caps', 'https://www.videogamer.com/guides/elden-ring-soft-caps'], ['Gamer Tag Mythras: status and health', 'https://gamertagmythras.com/blog/elden-ring/elden-ring-status-effects-guide'], ['Prima Games: soft caps', 'https://primagames.com/gaming/soft-caps-for-each-stat-and-attribute-in-elden-ring'], ['Bandai Namco: advanced stats', 'https://www.bandainamcoent.com/news/elden-ring-introduction-part-2-advanced-stats'], ['Eldenpedia: runes for each level', 'https://eldenring.wiki.gg/wiki/Level'], ['Fextralife: runes for each level', 'https://eldenring.wiki.fextralife.com/Level'], ['Eldenpedia: equip load', 'https://eldenring.wiki.gg/wiki/Equipment_Load'], ['Fextralife: equip load', 'https://eldenring.wiki.fextralife.com/Equip+Load'], ['Game Rant: equip load', 'https://gamerant.com/elden-ring-equip-load-rolling-explained']]} />
);
