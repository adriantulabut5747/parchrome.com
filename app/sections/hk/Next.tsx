// Where to Go Next: the story step by step. The list shows what you have done, the big card beside it explains the one step you are on.
// Under it: what makes you stronger, the side doors, and the map of all that nothing stands in the way of.
// The ticks are the ones of the map, the Abilities page and Save Check, so a save fills them in.
import { useMemo, useRef, useState } from 'react';
import { Cover, GameMap, Icon, Key, mapLink, Section, to, useSpoilers } from '~/sections/aaa';
import { HK, type Which } from './data';
import { Art, HkPage, useWhich } from './HkPage';
import { useSheets, veil } from './Map';
import { KINDS, late, MAP_SOURCES, PINS } from './mapData';
import { pinArt } from './more';
import { GATES, GOALS, isOpen, least, missing, SIMPLE } from './open';
import { MAKERS, POWERS, POWER_SOURCES, type Power } from './powerData';
import { Card } from './PowersPage';
import { NAMES, NEEDS, PLACES, useHas } from './Reach';
import { pinOf } from './Spot';
import { SIDE_DOORS, STORY, STRONGER } from './story';

const full = (w: Which) => STORY[w].map(([part, steps]) => [part, steps.map(s => (typeof s === 'string' ? POWERS[w].main.find(p => p.id === s)! : s))] as const);
const PARTS = { hk: full('hk'), ss: full('ss') };
const PIN = new Map([...PINS.hk, ...PINS.ss].map(p => [p.id, p]));
const HOW: Record<string, string> = { 'dream-nail-2': 'mask-seer' }; // where it is, when it has no pin of its own

function Board({ which: w }: { which: Which }) {
  const { t, has, second, third, setKey, own } = useHas(w), [all] = useSpoilers(), hk = w === 'hk', sheets = useSheets(w);
  const [at, pick] = useState(''), [on, play] = useState(''), [shown, show] = useState<readonly string[]>([]), [said, say] = useState<{ text: string; ids: string[] } | null>(null);
  const had = (p: Power) => p.id === 'act-2' && second;
  const steps = PARTS[w].flatMap(x => x[1]), did = (p: Power) => had(p) || t.has(p.id), next = steps.find(p => !did(p)), it = steps.find(p => p.id === at) ?? next ?? steps.at(-1)!, n = steps.indexOf(it), before = steps.slice(0, n).filter(p => !did(p));
  // the card comes into sight when a tap further down changes it
  const go = useRef<HTMLDivElement>(null), bring = () => { if (go.current!.getBoundingClientRect().top < 60) go.current!.scrollIntoView(); };
  const name = (p: Power) => p.name ?? pinOf(p.id).name, shut = (p: Power) => !p.pin && late(pinOf(p.id)) && !all && !third && !shown.includes(p.id);
  const choose = (id: string) => { pick(id); play(''); say(null); bring(); };
  const catchUp = () => { const ids = [...before, ...(did(it) ? [] : [it])].map(p => p.id); t.add(ids); pick(''); say({ text: `${ids.length} steps marked as done.`, ids }); bring(); };

  const gate = (id: string) => NAMES[id] ?? GATES[w].find(g => g.id === id)?.name ?? PIN.get(id)?.name ?? id, order = steps.map(p => p.id);
  // of several ways the one you meet first in the story: one plain name each
  const rank = (a: string, b: string) => (order.indexOf(a) + 1 || 99) - (order.indexOf(b) + 1 || 99);
  const first = (id: string) => [...new Set(least(missing(NEEDS[id].n, has)).map(c => [...c].sort(rank)[0]))].sort(rank).map(gate);
  const doors = SIDE_DOORS[w].map(([id, text]) => { const pin = id === 'simple' ? SIMPLE.find(k => !t.has(k) && isOpen(NEEDS[k].n, has)) ?? SIMPLE[1] : id, p = PIN.get(HOW[id] ?? pin)!; return { id, text, pin: p.id, area: String(p.also), art: GATES[w].find(g => g.id === id)?.art ?? pinArt(p) ?? id, done: !!has(id), first: has(id) ? [] : first(pin), also: NEEDS[pin].also }; }).sort((a, b) => +a.done - +b.done || +!!a.first.length - +!!b.first.length);
  const open = useMemo(() => PLACES[w].filter(p => isOpen(NEEDS[p.id].n, has)).map(p => (all ? p : veil(p))), [w, all, own]); // eslint-disable-line react-hooks/exhaustive-deps
  const kinds = useMemo(() => KINDS[w].filter(k => GOALS[w].includes(k.id)).map(k => ({ ...k, on: true })), [w]), left = open.filter(p => !t.has(p.id)).length;
  const makers = [...new Set(steps.flatMap(p => p.clip?.by ?? []))].map(m => MAKERS[m]);
  return (
    <>
      <section className="aa-box hk-prize hk-how">
        <h3>How this page works</h3>
        <ol>
          <li><b>1</b><p><strong>Show where you are.</strong> Tap the last thing you got in <a href="#steps">the list of steps</a>, then “I have all of it up to here”.</p></li>
          <li><b>2</b><p><strong>Do the step on the card.</strong> It says what you go for, why, and how to walk there.</p></li>
          <li><b>3</b><p><strong>Mark it as done.</strong> The next step comes up by itself.</p></li>
        </ol>
        <p>On PC, <a {...to('/hollow-knight/tools/save-check')}>Save Check</a> can fill this in from your save file.</p>
      </section>
      <Section id="story" title="1. Your next step" sub={`The way through the story in ${steps.length} steps, up to ${hk ? 'your first ending' : 'the real ending'}.`}>
        <div className="hk-go" ref={go}>
          <nav id="steps" className="aa-box hk-go-l" aria-label="All steps">
            <p><b>{steps.filter(did).length}</b> of {steps.length} done</p>
            {PARTS[w].map(([part, list]) => <div key={part}><h3>{part}</h3><ol>{list.map(p => { const done = did(p), x = shut(p); return <li key={p.id}><button type="button" className={(done ? 'is-in ' : '') + (p === next ? 'is-next' : '')} aria-pressed={p === it} onClick={() => choose(p.id)}><i>{steps.indexOf(p) + 1}</i>{x ? <Cover /> : <Art id={p.art ?? p.id} />}<span>{x ? 'Hidden' : name(p)}{p === next && <small>You are here</small>}</span>{done && <Icon n="check" />}</button></li>; })}</ol></div>)}
          </nav>
          <div className="hk-go-c" key={it.id}>
            <div className="hk-go-s" aria-live="polite">
              <p>{said && <span>{said.text} </span>}{did(it) ? (next ? 'You have done this one.' : 'You reached the end of the story. Well done!') : it === next ? <b>{said ? 'This comes next.' : 'Do this now.'}</b> : <>This comes later. First: <b>{shut(before[0]) ? 'a step you have not seen' : name(before[0])}</b></>}</p>
              {said ? <button type="button" onClick={() => { t.remove(said.ids); pick(said.ids.at(-1)!); say(null); }}>Undo</button> : it !== next && next && <button type="button" onClick={() => choose('')}>Back to your step</button>}
            </div>
            {shut(it) ? <button type="button" className="aa-spoil hk-go-x" onClick={() => show(s => [...s, it.id])}><Cover /><span><b>Step {n + 1} is hidden</b>It gives away part of the story.</span><span className="aa-key"><Icon n="eye" />Show it</span></button>
              : <ul className="hk-find hk-pow"><Card p={it} no={`Step ${n + 1}`} on={on === it.id} play={play} had={had(it)} done={now => { if (now) { say({ text: `${name(it)} is done.`, ids: [it.id] }); pick(''); play(''); bring(); } }} /></ul>}
            {before.length > 0 && !shut(it) && <div className="hk-go-u"><p>Already have {name(it)} and all the steps before it?</p><Key icon="check" onClick={catchUp}>I have all of it up to here</Key></div>}
            <p className="hk-go-by">The clips are by {makers.map((m, i) => <span key={m.at}>{i > 0 && (i === makers.length - 1 ? ' and ' : ', ')}<a {...to(`https://www.youtube.com/@${m.at}`)}>{m.name}</a></span>)}. Subscribe to them if one helped you.</p>
          </div>
        </div>
      </Section>
      <Section id="stronger" title="2. Stuck? Get stronger first" sub="These lie where you can already go. Tap one to see it on the map, and tick it when you have it.">
        <ul className="hk-more">{STRONGER[w].map(([kind, title, art, text]) => { const mine = PLACES[w].filter(p => p.kind === kind), here = mine.filter(p => !t.has(p.id) && isOpen(NEEDS[p.id].n, has) && (all || third || !late(p))); return (
          <li key={kind} className="aa-box"><header><Art id={art} /><div><h3>{title}</h3><p>{text}</p></div></header>
            {here.length ? <ul>{here.map(p => { const what = p.name.replace(/^(?:Pale Oil|Pale Ore|Memory Locket), (.)/, (_, c: string) => c.toUpperCase()); return <li key={p.id}><button type="button" className="aa-tick" aria-pressed={false} aria-label={`I have it: ${title}, ${what}`} onClick={() => t.toggle(p.id)}><Icon n="check" /></button><a {...to(mapLink(HK, p.id))}>{what}{(NEEDS[p.id].also?.length ?? 99) < 34 ? <small>You need {NEEDS[p.id].also}</small> : p.also && p.also !== what && <small>{p.also}</small>}</a></li>; })}</ul>
              : <p className="hk-more-0">{mine.every(p => t.has(p.id)) ? 'You have all of them.' : 'None within reach right now. The next steps of the story open some.'}</p>}
            <footer>{t.count(mine.map(p => p.id))} of {mine.length} found</footer></li>); })}</ul>
      </Section>
      <Section id="doors" title={`3. ${hk ? 'Keys and extras' : 'Keys'} for the side roads`} sub="You don’t need any of these to finish the story. Each one opens something extra.">
        <ul className="hk-doorlist">{doors.map(d => <li key={d.id} className={'aa-box' + (d.done ? ' is-done' : '')}><Art id={d.art} /><div><h3>{gate(d.id)}</h3><p>{d.text}</p>
          <p className="hk-door-s">{d.done ? 'You have it.' : d.first.length ? <>First you need <b>{d.first.join(', ').replace(/, ([^,]+)$/, ' and $1')}</b></> : <><b className="is-now">You can get it now</b>{d.also && `, for ${d.also.charAt(0).toLowerCase() + d.also.slice(1)}`}</>}</p>{!d.done && <a className="aa-link" {...to(mapLink(HK, d.pin))}><Icon n="pin" />{d.area}</a>}</div>
          <button type="button" className="aa-tick" aria-pressed={d.done} aria-label={`I have it: ${gate(d.id)}`} onClick={() => (d.id === 'simple' ? setKey(!d.done) : t.toggle(d.id))}><Icon n="check" /></button></li>)}</ul>
      </Section>
      <Section id="open" title="4. Everything you can reach now" sub={`This map only shows places you can get into with what you have. ${left} of them you have not ticked yet. More appear with every step you finish. Some are still far away or hard.`}>
        <GameMap key={w} sheets={sheets} kinds={kinds} pins={open} />
      </Section>
    </>
  );
}

export function Next() {
  const tabs = useWhich(), [which] = tabs, hk = which === 'hk';
  return (
    <HkPage className="is-next" checked="2026-12-31" tabs={tabs} title="Where to go next" intro="Lost? This page tells you the one thing to do next, why, and how to get there." sources={[...POWER_SOURCES[which], ...MAP_SOURCES]} noButtons noSpoilers={hk}>
      <Board key={which} which={which} />
    </HkPage>
  );
}
