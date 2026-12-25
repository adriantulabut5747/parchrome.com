import type { ReactNode } from 'react';
import { Missable, useSpoilers, useTicks } from '~/sections/aaa';
import { Tick } from '../bits';
import { cover, GEAR } from '../gear';
import { MOMENT, QUESTS, stepId } from '../questList';
import { At, EldGuide, L, P, Pts } from './bits';

/** The quests that a moment ends, from the same list as the Quests page. A quest whose last step you ticked is crossed out. */
function Ends({ at }: { at: string }) {
  const t = useTicks(), hits = QUESTS.flatMap(q => { const s = q.s.flatMap((x, n) => (x.x?.includes(at) ? [stepId(q, n)] : [])); return s.length ? [{ q, done: s.every(id => t.has(id)) }] : []; });
  return <p className="eld-closing"><b>Finish these people first:</b> {hits.map(({ q, done }, i) => <span key={q.id} className={done ? 'is-done' : undefined}>{i > 0 && ', '}<L at={'tools/quests#' + q.id}>{q.n}</L></span>)}.</p>;
}
const Point = ({ at, title, children }: { at: string; title: string; children: ReactNode }) => <Missable title={title} before={'you ' + MOMENT.get(at)!.v}>{children}<Ends at={at} /></Missable>;
const Take = ({ names }: { names: readonly string[] }) => {
  const [open] = useSpoilers();
  return <ul className="aa-box aa-list eld-take">{names.map(n => { const g = GEAR.find(x => x.n === n)!; return <li key={n}><Tick id={g.id} name={n} say="Found" /><span><b>{n}</b><small>{cover(g.w, open).replace(/\. Take it before the capital burns/, '')}</small></span></li>; })}</ul>;
};
export const Missables = () => (
  <EldGuide slug="missables" next={['fastest-100', 'new-game-plus', 'coming-back']}
    intro="The game never warns you. This page does, in the order it happens."
    lead={<p><b>In short:</b> there are two big ones. Take everything out of the capital before you finish Crumbling Farum Azula. And finish everyone’s quest before you burn the tree in the expansion.</p>}
    parts={[
      { id: 'early', icon: 'stormveil', title: 'Before the capital', body: <>
        <Point at="godrick" title="Stormveil Castle"><p>Talk to everybody in the castle while its lord still sits there. Two of them have more to say.</p></Point>
        <Point at="radahn" title="The Radahn Festival"><p>The festival opens on its own once you reach Altus. Meet Blaidd before it, so he comes along.</p></Point>
        <Point at="blade" title="Ranni’s blade"><p>Two quests stop the moment she has it.</p></Point>
        <Point at="rykard" title="Volcano Manor"><p>When its lord is dead, everyone leaves the house. Finish the letters and the requests first.</p></Point>
      </> },
      { id: 'burn', icon: 'forge', title: 'Before you use the great forge', body: <Point at="burn" title="The forge on the mountaintop"><p>It is the big bowl behind the Fire Giant. After it, half of Roundtable Hold is empty. Roderika, the smith and the shop stay.</p></Point> },
      { id: 'maliketh', icon: 169, title: 'Before you finish Crumbling Farum Azula', body: <><Point at="maliketh" title="The royal capital"><p>This is the biggest one. The city you know is gone after this fight, with everything you left in it.</p></Point><h3>Take these out of the city first</h3><Take names={['Bolt of Gransax', 'Coded Sword', 'Ritual Shield Talisman', 'Blessing of the Erdtree', 'Gravel Stone Seal', 'Hammer', 'Black Bow', 'Star Fist']} /><Pts>
        <P i={3022}>The <At pin="ksacred-whetblade">Sanctified Whetblade</At>. Without it you can’t turn your weapons to holy or lightning.</P>
        <P i={3066}>The painting on the wall of the <L at="tools/puzzles#paintings">Fortified Manor</L>.</P>
        <P i={12402}>With the Tarnished Pack: the fight at the statue of Radagon, for the <L at="guides/tarnished-pack#invaders">Golden Order Flail</L> and the Broken Gold Mask.</P>
        <P i="lift">Everything under the city. You can still get down there later, but only from the Underground Roadside grace, so rest there once.</P>
      </Pts><p>Only one good thing waits for you afterwards: the talisman <At pin="it-erdtrees-favor-2">Erdtree’s Favor +2</At>.</p></> },
      { id: 'dlc', icon: 3824, title: 'In the expansion', body: <>
        <Point at="charm" title="The road to Shadow Keep"><p>A charm breaks when you come close to the keep, and people start to move. Talk to all of them at the crosses first.</p></Point>
        <Point at="messmer" title="The keep’s tower"><p>One man wants to be at your side in the last fight there. Let him.</p></Point>
      </> },
      { id: 'sealing-tree', icon: 'tree', title: 'Before you burn the Sealing Tree', body: <Point at="tree" title="The tree behind the Church of the Bud"><p>One press on the tree with the kindling ends nearly every quest in the expansion. Do all of them before that press. Only Queelign, Count Ymir and Igon still wait for you.</p></Point> },
      { id: 'anytime', icon: 'skull', title: 'Mistakes you can make any time', body: <Pts>
        <P i={1026}>Don’t hit a <L at="tools/quests#jarbairn">jar in Jarburg</L>. Not even one.</P>
        <P i={3097}>Don’t give <L at="tools/quests#boc">Boc</L> a Larval Tear.</P>
        <P i={3098}>Think twice about the potion from <L at="tools/quests#seluvis">Seluvis</L>. Nobody who drinks it is ever the same.</P>
        <P i={11249}>Don’t touch the door at the bottom of the <L at="tools/endings#undo">sewers under the capital</L> before you know what it does.</P>
        <P i={624}>Hit a friend by mistake? The Church of Vows in Liurnia can make them forget, for one Celestial Dew. The dead stay dead.</P>
      </Pts> },
      { id: 'safe', icon: 383, title: 'What you can’t miss', body: <p>Every Golden Seed and Sacred Tear, all Scadutree Fragments and nearly every boss stay where they are. So don’t play with a list in your hand. Look here when you are close to one of the moments above.</p> },
    ]}
    sources={[['ConsolePulse: points of no return', 'https://consolepulse.com/multiplatform/elden-ring/guides/elden-ring-point-of-no-return-missables-guide'], ['Game Rant: point of no return', 'https://gamerant.com/elden-ring-point-of-no-return'], ['Prima Games: point of no return', 'https://primagames.com/gaming/elden-ring-point-of-no-return'], ['timesaver: points of no return', 'https://timesaver.gg/blog/elden-ring-points-of-no-return'], ['PCGamesN: when people disappear', 'https://pcgamesn.com/elden-ring/dlc-npcs-disappear']]} />
);
