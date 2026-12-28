import { useTicks } from '~/sections/aaa';
import { SHADOW } from '../areaList';
import { PINS } from '../mapData';
import { Tick } from '../bits';
import { At, EldGuide, L, P, Pts } from './bits';

const FRAGS = PINS.filter(p => p.kind === 'frag').map(p => ({ id: p.id, how: String(p.how) }));
/** Four of the spots hold two. */
const worth = (how: string) => (/Two here|gives two/.test(how) ? 2 : 1), ALL = 50;
/** Fragments for the next level: 1 for the first, 2 up to level 9, then 3. */
const cost = (n: number) => (n === 1 ? 1 : n < 10 ? 2 : 3);
const levelOf = (n: number) => { let level = 0; while (level < 20 && n >= cost(level + 1)) n -= cost(++level); return [level, level < 20 ? cost(level + 1) - n : 0] as const; };
/** Your own number, from the fragments you ticked on the map. */
function Mine() {
  const t = useTicks(), have = FRAGS.filter(p => t.has(p.id)).reduce((n, p) => n + worth(p.how), 0), [level, more] = levelOf(have);
  return <div className="aa-box eld-mine-bless"><p><small>Fragments you ticked</small><b>{have} of {ALL}</b></p><p><small>Your blessing</small><b>{level}</b></p><p><small>To the next level</small><b>{more ? more + ' more' : 'Done'}</b></p></div>;
}
/** The ones you can ride up to and take, in the order you pass them. */
const EASY = [['f2046427700', 'Three-Path Cross', 1], ['f2045427700', 'Main Gate Cross', 1], ['f2048437700', 'Pillar Path Cross', 1], ['f2048417700', 'Church of Consolation', 2], ['f2048447500', 'Highroad Cross', 1], ['f2049447530', 'Moorth Ruins', 1], ['f2047467500', 'Church of the Crusade', 2], ['f2048377050', 'Cerulean Coast Cross', 1]] as const;
const HOW = new Map(FRAGS.map(p => [p.id, p.how]));
export const Blessings = () => (
  <EldGuide slug="blessings" next={['tarnished-pack', 'missables', 'spirit-ashes']} calm
    intro="In the Land of Shadow your level hardly counts. This does."
    lead={<p><b>In short:</b> find Scadutree Fragments, then rest at any grace in the Land of Shadow and pick Shadow Realm Blessing. You hit harder and take less. If a boss there feels unfair, you are short of fragments, not of skill.</p>}
    parts={[
      { id: 'mine', icon: 'checklist', title: 'Where you are now', body: <><Mine /><p>It counts the fragments you ticked on the <L at="map?kind=frag">map</L>, or that the <L at="tools/save-check">save check</L> ticked for you.</p></> },
      { id: 'open', icon: 3824, title: 'How to get into the expansion', body: <><ol>
        <li>Own Shadow of the Erdtree. The Tarnished Edition has it inside.</li>
        <li>Beat <L at="tools/bosses#radahn">Starscourge Radahn</L> in Caelid.</li>
        <li>Beat <At pin="b12050800">Mohg, Lord of Blood</At> in <L at="tools/puzzles#mohgwyn">Mohgwyn Palace</L>.</li>
        <li>Walk up to the cocoon behind him and touch the arm. You land at the <At pin="g76800">Gravesite Plain</At>.</li>
      </ol><p>You can go back to the main game any time, from the map.</p></> },
      { id: 'mohg', icon: 168, title: 'Get past Mohg', body: <Pts>
        <P i={427}><b>His curse:</b> at half health he drains you three times, and no roll helps. Put the Purifying Crystal Tear in your Physick and drink it just before. It takes the damage away. You get it from Eleonora, who invades you at the Second Church of Marika in Altus.</P>
        <P i={598}><b>His chain:</b> Mohg’s Shackle holds him to the ground, twice, and only before half health. It lies at the bottom of the big room full of pipes in the <At pin="g73501">sewers under the capital</At>, with two giant crayfish next to it.</P>
        <P i={68}><b>His blood:</b> he bleeds too, and scarlet rot works on him.</P>
        <P i={18510}><b>His fire:</b> it stays on the ground. Fight with your back to clean floor.</P>
      </Pts> },
      { id: 'cost', icon: 'fragment', title: 'What each level costs', body: <><table><thead><tr><th scope="col">Level</th><th scope="col">Each one costs</th><th scope="col">All together</th></tr></thead><tbody><tr><td>1</td><td>1 fragment</td><td>1</td></tr><tr><td>2 to 9</td><td>2 fragments</td><td>17</td></tr><tr><td>10 to 20</td><td>3 fragments</td><td>50</td></tr></tbody></table><p>There are exactly 50, so level 20 takes every single one. The early levels are the cheap ones, so spend as you go.</p></> },
      { id: 'areas', icon: 3824, title: 'How many for each area', body: <><p>This follows the order most players go. You can win with fewer. It just hurts more.</p><table><thead><tr><th scope="col">Area</th><th scope="col">Blessing</th></tr></thead><tbody>{SHADOW.map(a => <tr key={a.id}><td><At pin={a.g}>{a.n}</At></td><td>{a.bless}</td></tr>)}</tbody></table></> },
      { id: 'easy', icon: 'church', title: 'Ten easy ones', body: <><p>Ride up and take them. You need no dungeon and no boss for these, and ten of them already make level 5.</p><ul className="aa-box aa-list eld-take">{EASY.map(([id, name, n]) => <li key={id}><Tick id={id} name={name} say="Found" /><span><b><At pin={id}>{name}</At>{n > 1 && ' (two)'}</b><small>{HOW.get(id)?.replace(/ \d+ m .*/, '')}</small></span></li>)}</ul></> },
      { id: 'find', icon: 'areas', title: 'Where the rest hide', body: <Pts>
        <P i="fragment"><b>At crosses:</b> twelve of the golden crosses have one right next to them. So when you see a new cross, ride there first.</P>
        <P i="stake"><b>At statues without a head:</b> in churches and in the middle of big camps.</P>
        <P i="pot"><b>On shiny shadows with a pot on their head:</b> five of them carry one. They run away, so hit fast.</P>
        <P i="animal"><b>In hippos:</b> four of the ones that sleep in ponds, and the golden one at the front gate of Shadow Keep, who gives two.</P>
        <P i="erdtree"><b>All at once:</b> five lie side by side in front of the <At pin="f2049497500">Scadutree Chalice</At>, behind Shadow Keep.</P>
      </Pts> },
      { id: 'spirit', icon: 3817, title: 'The other one: Revered Spirit Ash', body: <p>These make your spirits and your horse stronger, in the Land of Shadow only. There are 25 of them, and they go up to level 10. If you don’t call spirits, your horse still thanks you. <L at="map?kind=ash">All 25 on the map</L>.</p> },
      { id: 'boss', icon: 'skull', title: 'Before you blame yourself', body: <><p>Stuck on a boss in the expansion? Look at the table above first, then go and find what you are short of. The boss waits for you.</p><p>The blessing counts only in the Land of Shadow. Back in the main game it does nothing.</p></> },
    ]}
    sources={[['PC Gamer: how to start the expansion', 'https://pcgamer.com/games/rpg/elden-ring-how-to-start-shadow-of-the-erdtree-dlc'], ['Windows Central: Mohg', 'https://www.windowscentral.com/elden-ring-how-beat-mohg-lord-blood'], ['Elden Ring Wiki: Mohg’s Shackle', 'https://eldenring.wiki.gg/wiki/Mohg%27s_Shackle'], ['Game8: Scadutree Blessing', 'https://game8.co/games/Elden-Ring/archives/458513'], ['Prima Games: levels for each boss', 'https://primagames.com/gaming/all-elden-ring-shadow-of-the-erdtree-recommended-level-guide-bosses-and-locations'], ['GamesRadar: tips', 'https://gamesradar.com/games/action-rpg/shadow-of-the-erdtree-tips'], ['PC Gamer: tips', 'https://www.pcgamer.com/elden-ring-shadow-of-the-erdtree-tips']]} />
);
