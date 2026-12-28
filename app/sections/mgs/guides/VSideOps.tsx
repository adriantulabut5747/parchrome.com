import { Missable } from '~/sections/aaa';
import { L, P, Pts, read } from './bits';
import { MgGuide } from './MgGuide';

const FIRST = [
  ['1', 'Extract Interpreter (Russian)', 'You understand the guards in Afghanistan. Do it before anything else.'], ['3', 'Extract Interpreter (Afrikaans)', 'The same for most guards in Africa.'], ['2 and 4', 'Interpreters (Pashto, Kikongo)', 'The last two languages. Do them when you pass by.'],
  ['11 to 26', 'Extract Highly-Skilled Soldier', 'Each one brings a man with top skills. The best use of ten minutes.'], ['107 to 109', 'The gunsmith', 'Opens weapon parts at Mother Base. 107 comes after Mission 13. Take the man alive.'], ['111', 'Visit Quiet', 'She joins as a buddy.'], ['48 to 50', 'The three legendary animals', 'The jackal opens the Wormhole Fulton.'],
];
const MONEY = [['101 to 106', 'Tank units', '200,000 to 300,000 GMP each'], ['107 to 109', 'The gunsmith', '80,000 GMP each'], ['3 and 4', 'Interpreters in Africa', '80,000 and 90,000 GMP']];
export const VSideOps = () => (
  <MgGuide title="The best Side Ops" only="v" art="v7" at="50% 40%" noButtons sources={read('gpSide', 'gosu', 'tgSide', 'gbSide', 'smith', 'smith2', 'gpTruth', 'twin')}
    intro="There are 157 of them, and most only pay a little. These are the ones that change your game, and when to do them."
    lead={<p><b>In short:</b> interpreters first, then skilled soldiers, then the gunsmith. Yellow ones move the story on. Leave the rest for later.</p>}
    parts={[
      { id: 'first', title: 'Do these first', body: <>
        <table><thead><tr><th>No.</th><th>Side Op</th><th>Why</th></tr></thead><tbody>{FIRST.map(([a, b, c]) => <tr key={a}><td className="mg-nb">{a}</td><td><b>{b}</b></td><td>{c}</td></tr>)}</tbody></table>
        <p>The skilled soldiers are all <L at="map?game=v&kind=soldier">on the map</L>, with where each one stands.</p>
      </> },
      { id: 'smith', title: 'The gunsmith, step by step', body: <ol>
        <li><b>107, Bwala ya Masa:</b> he fights you himself. Put him to sleep and send him home.</li>
        <li><b>108, Central Base Camp:</b> now he is a prisoner. Find him and carry him out.</li>
        <li><b>109, Yakho Oboo Supply Outpost:</b> he sits in the west building. You get to him through a hole in the roof.</li>
        <li>Then open Mother Base, Customize, Weapons in the helicopter. You can put a silencer or a better scope on nearly any gun.</li>
      </ol> },
      { id: 'money', title: 'For money', body: <>
        <table><thead><tr><th>No.</th><th>What</th><th>Pays</th></tr></thead><tbody>{MONEY.map(([a, b, c]) => <tr key={a}><td className="mg-nb">{a}</td><td><b>{b}</b></td><td>{c}</td></tr>)}</tbody></table>
        <p>Side Ops can be done again. The tank units pay twice: send the tanks home with a balloon and you can use or sell them.</p>
      </> },
      { id: 'story', title: 'The yellow ones', body: <>
        <p>Yellow means that the story waits for it. In Chapter 2 those are 143 and 145 to 149 for most people. <L at="tools/unlocks#truth">The way to the real ending</L></p>
        <Missable title="Quiet’s last Side Op" before="you start Side Op 150">It leads straight into her last mission, with no way to get ready in between. <L at="tools/gear#quiet">Read this first</L></Missable>
      </> },
      { id: 'fun', title: 'Just nice to have', body: <Pts i="photo blueprint hand people aim">
        <li><b>51 to 60, wandering soldiers:</b> each brings an old photo. Take them to <P id="v-mb-paz">the door with the blue light</P>.</li>
        <li><b>5 to 10:</b> blueprints for the Riot SMG, the Stun Arm, a sensor scope and more.</li>
        <li><b>113, Eli:</b> beat him with your hands only, and you get a key item.</li>
        <li><b>112:</b> an intel agent who has something to do with the man who made the game.</li>
        <li><b>151 to 157:</b> target practice at Mother Base. Night vision makes the targets glow.</li>
      </Pts> },
    ]} />
);
