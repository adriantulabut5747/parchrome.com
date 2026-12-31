// Endings: how they work, then each one under a cover that says when to do it, open step by step with its places; the herald's seven places; what can be lost. Words in endings.ts.
import { useState } from 'react';
import { Cover, Icon, Key, Missable, Section, Spoiler, useSpoilers, useTicks } from '~/sections/aaa';
import { cup } from './cup';
import type { Which } from './data';
import { ENDINGS, ENDING_SOURCES, HERALD, type End, type Step } from './endings';
import { LOSE } from './guide-texts';
import { Art, HkPage, useWhich } from './HkPage';
import { Spot, Way, wayOf, pinOf } from './Spot';

const Steps = ({ list, way = true }: { list: readonly Step[]; way?: boolean }) => <ol className="hk-trap is-steps">{list.map(([title, text, pin, art], i) => <li key={title}>{pin ? <Spot id={pin} art={art} solo={!way} /> : <div className="hk-ask"><Art id={art!} /></div>}<h4><b>{i + 1}</b>{title}</h4><p>{text}</p>{way && pin && wayOf(pinOf(pin)).bench && <Way id={pin} />}</li>)}</ol>;
const idOf = (w: Which, e: End) => `end-${w}-${e.name.toLowerCase().replace(/ /g, '-')}`;
function Ending({ which, n, e }: { which: Which; n: number; e: End }) {
  const [all] = useSpoilers(), [one, show] = useState(false), t = useTicks(), id = idOf(which, e), seen = t.has(id), c = cup(which, e.cup ?? e.name), share = !e.cup && <span>{c.share}% on Steam have seen it</span>;
  return all || one ? (
    <li className="aa-box is-open"><div className="hk-end">{c.pic}<div><small>Ending {n}</small><h3>{e.name}</h3><p>{e.how}</p></div></div>
      <div className="hk-end-s"><dl><div><dt>When</dt><dd>{e.when}</dd></div>{e.needs && <div><dt>You need</dt><dd>{e.needs}.</dd></div>}</dl>{e.lose && <Missable title="Watch out">{e.lose}</Missable>}<h4>How to get it</h4><Steps list={e.steps} />
        <footer>{e.link && <Key href={e.link[1]} end="go">{e.link[0]}</Key>}{!all && <Key icon="hide" onClick={() => show(false)}>Hide again</Key>}<Key pressed={seen} icon={seen ? 'check' : undefined} className="hk-find-got" onClick={() => t.toggle(id)} label={`${seen ? 'Seen' : 'Mark as seen'}: ${e.name}`}>{seen ? 'Seen' : 'Mark as seen'}</Key></footer></div></li>
  ) : <li><button type="button" className="aa-box hk-end is-shut" onClick={() => show(true)}><Cover /><span><b>Ending {n}{seen && <em><Icon n="check" />Seen</em>}</b><span>{e.when}</span><small><span>{e.steps.length} {e.steps.length === 1 ? 'step' : 'steps'}</span>{share}</small></span><span className="aa-key"><Icon n="eye" />Show it</span></button></li>;
}
const HOW: Record<Which, readonly (readonly [string, string])[]> = {
  hk: [['The last fight is not the end.', 'After an ending you wake up at your last bench. You keep everything and can go in again for the next one.'], ['What you bring decides.', 'It is always the same door. What you carry and what you do in the fight choose the ending you see.'], ['The order matters.', 'The first ending is gone once you carry a certain charm. Follow the list from the top and you see all six on one save.']],
  ss: [['The last fight is not the end.', 'After an ending your save goes on from just before the fight. You keep everything.'], ['What you do decides.', 'Three of the five come from the same boss at the end of Act 2. What you did before, and your last button press, choose the ending.'], ['The order matters.', 'One of them takes you into Act 3, and you can’t go back. Follow the list from the top and you see all five on one save.']],
};
// inside the page's frame: the marks are kept per game, and the frame says which one
function All({ which }: { which: Which }) {
  const t = useTicks(), list = ENDINGS[which], hk = which === 'hk';
  return <Section id="all" title={hk ? 'All six, in the best order' : 'All five, in the best order'} sub={`Start at the top. You have seen ${t.count(list.map(e => idOf(which, e)))} of ${list.length}.`}><ol className="hk-ends">{list.map((e, i) => <Ending key={e.name} which={which} n={i + 1} e={e} />)}</ol></Section>;
}
export function Endings() {
  const tabs = useWhich(), [which] = tabs, hk = which === 'hk', list = ENDINGS[which];
  return (
    <HkPage tabs={tabs} checked="2026-12-31" title="Endings" intro="How to get every ending, step by step. Everything that spoils the story is hidden until you tap it." sources={ENDING_SOURCES} noButtons>
      <section className="aa-box hk-prize hk-how"><h3>How endings work</h3><ol>{HOW[which].map(([title, text], i) => <li key={title}><b>{i + 1}</b><p><strong>{title}</strong> {text}</p></li>)}</ol></section>
      <All key={which} which={which} />
      <Section id="herald" title={`The seven places for ending ${list.length}`} sub="Someone waits in seven places. Visit them in this order, late in the game."><div key={which}><Spoiler what="Who you look for, and where">
        <div className="aa-box hk-herald"><p>{hk ? 'Wear Spore Shroom each time and talk to Mister Mushroom. Then he goes on to the next place.' : 'Play the Needolin each time. Blue mushrooms grow where he is.'} The marker is the closest bench or landmark to start from, not the spot itself.</p><Steps list={HERALD[which]} way={false} /></div>
      </Spoiler></div></Section>
      <Section id="lose" title="What you can lose" sub="Very little is ever gone. This is all of it. Charms, tools, crests, masks, grubs and fleas wait for you."><div className="hk-lose">{LOSE[which].map(([title, text, before]) => <Missable key={title} title={title} before={before}>{text}</Missable>)}</div></Section>
    </HkPage>
  );
}
