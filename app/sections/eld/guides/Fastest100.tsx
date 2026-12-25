import { Icon, Missable, to, useTicks } from '~/sections/aaa';
import { CUPS } from '../cups';
import { At, EldGuide, L, P, Pts } from './bits';

const BY = new Map(CUPS.map(c => [c.id, c]));
/** What a leg gives, with a check on what your ticks already cover. */
function Gives({ cups }: { cups: string }) {
  const t = useTicks();
  return <ul className="eld-gives">{cups.split(' ').map(id => { const c = BY.get('x' + id)!, done = !!c.of && c.of.filter(x => t.has(x)).length >= (c.any ?? c.of.length); return <li key={id} className={done ? 'is-done' : undefined}><a {...to(c.href && !c.href.startsWith('#') ? c.href : '/elden-ring/tools/checklist' + (c.href ?? ''))}>{done && <Icon n="check" />}{c.name}</a></li>; })}</ul>;
}
export const Fastest100 = () => (
  <EldGuide slug="fastest-100" next={['missables', 'hidden-places', 'new-game-plus']} calm
    intro="42 achievements, one character, one playthrough. The trick is a copy of your save right before the ending."
    lead={<p><b>In short:</b> clear the map in the order below, take the Bolt of Gransax out of the capital before it burns, and copy your save after the last boss. Then load that copy for each of the three endings, with the Frenzied Flame last. Most players need 60 to 100 hours.</p>}
    parts={[
      { id: 'miss', icon: 'missables', title: 'The things that can go wrong', body: <><Missable title="Bolt of Gransax" before="you beat Maliketh"><p>The big golden spear in the capital. It is one of the nine legendary weapons, and it is gone after that fight. <At pin="iw-bolt-of-gransax">Where it is</At>.</p></Missable><Pts>
        <P i={3050}><b>Ranni’s quest:</b> it gives you an ending, a legendary weapon, a legendary spell and a boss. Follow it from the start.</P>
        <P i={3117}><b>Fia:</b> never hit her. The dragon at the end of her quest is an achievement.</P>
        <P i={11249}><b>The Three Fingers:</b> don’t touch that door until the very end. It closes the other endings.</P>
        <P i={3824}><b>The expansion:</b> it adds no achievements, so you can leave it for later.</P>
      </Pts></> },
      { id: 'route', icon: 'map', title: 'The route', body: <ol className="eld-legs">
        <li><b>Limgrave and the Weeping Peninsula</b><p>Get your horse, your flask and Castle Morne. Then Stormveil, and light Godrick’s Great Rune in his tower.</p><Gives cups="hold b1043300800 b10000850 b10000800 rune" /></li>
        <li><b>Liurnia</b><p>The academy first, then Caria Manor. Meet Ranni in the tower behind it and say you will serve her.</p><Gives cups="b14000850 b14000800 b1035500800" /></li>
        <li><b>Caelid and Nokron</b><p>Go up to Altus once, so the festival opens. Beat Radahn, then climb into the hole he leaves. Take the blade for Ranni and the Mimic Tear.</p><Gives cups="b1252380800 b12020850 b12020800 b12090800 b12080800" /></li>
        <li><b>Down for Ranni</b><p>Ainsel, Nokstella and the Lake of Rot, up to the cathedral on the Moonlight Altar.</p><Gives cups="b12010800 b12040800" /></li>
        <li><b>Altus and Volcano Manor</b><p>The Ruin-Strewn Precipice, the Shaded Castle, and the manor with all its letters before you beat its lord.</p><Gives cups="b39200800 b1039540800 b16000850 b16000800" /></li>
        <li><b>The capital</b><p>Take everything. Go down into the sewers too, but stop at the last door.</p><Gives cups="b11000850 b11000800 b35000800" /></li>
        <li><b>The snow and the Haligtree</b><p>Castle Sol, both halves of the medallion, Mohg’s palace, and Malenia at the bottom of the tree.</p><Gives cups="b1051570800 b12050800 b15000850 b15000800" /></li>
        <li><b>The end of the road</b><p>The Fire Giant and the forge. Finish Fia’s quest before the forge. In Farum Azula find the hidden dragon before you beat Maliketh.</p><Gives cups="b1052520800 burn b12030850 b13000850 b13000830 b13000800 b11050800" /></li>
        <li><b>What is left</b><p>One weapon to its last level, and four sets of legendary things. The Erdtree’s Favor +2 only appears after the capital burned.</p><Gives cups="arm arms charms ashes magic" /></li>
      </ol> },
      { id: 'endings', icon: 'erdtree', title: 'Three endings with one save', body: <><ol>
        <li>Beat the last boss and rest at the grace. <b>Don’t touch the statue or a sign on the floor yet.</b></li>
        <li>Close the game and copy your save. On a PC that is the <L at="tools/save-files">EldenRing folder</L>. On PS5 switch off the automatic upload of saves first, then upload it by hand.</li>
        <li>Touch the statue for Elden Lord. Then put the copy back.</li>
        <li>Touch Ranni’s blue sign for Age of the Stars. Put the copy back again.</li>
        <li>Now go down to the <L at="tools/endings#flame">Three Fingers</L>, come back, and touch the statue for the last one.</li>
      </ol><Gives cups="lord stars flame all" /><p>No way to copy a save? Then it takes three journeys. <L at="guides/new-game-plus">New Game Plus</L> goes much faster, because you only need the main road.</p></> },
      { id: 'track', icon: 'checklist', title: 'Keep track', body: <p>The <L at="tools/checklist">100% page</L> has all 42 with your ticks, and the <L at="tools/save-check">save check</L> fills them in from your own file. A friend can drop you a legendary weapon or talisman you missed, but no spell and no spirit.</p> },
    ]}
    sources={[['PowerPyx: trophy guide', 'https://www.powerpyx.com/elden-ring-trophy-guide-roadmap/'], ['ConsolePulse: 100% roadmap', 'https://consolepulse.com/multiplatform/elden-ring/guides/elden-ring-100-percent-completion-checklist-roadmap'], ['Steam: achievements', 'https://steamcommunity.com/stats/1245620/achievements']]} />
);
