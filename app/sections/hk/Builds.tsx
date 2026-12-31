// Charms and builds, from the short answer to the long one: a tier list, which ones go well together, whole sets for a moment in the game,
// for Hollow Knight a set of your own on the game's notches, and last all of them with where they are. A tap on any charm or tool opens
// everything about it on top of the page. Ranks and pairs in ranks.ts, sets in sets.ts, words in charms.ts, places from the map.
import { createContext, useContext, useState, type ReactNode } from 'react';
import { clock, Cover, Icon, Key, mapLink, Section, Sheet, Still, to, useSpoilers, useStored, useTicks } from '~/sections/aaa';
import { CHARMS, TOOLS } from './charms';
import { HK, type Which } from './data';
import { Clip } from './FindsPage';
import { FREE } from './guides';
import { Art, HkPage, useWhich } from './HkPage';
import { act, late, MAP_SOURCES, PINS } from './mapData';
import { PAIRS, pinOfPart, RANK_SOURCES, TIERS } from './ranks';
import { BUILDS, BUILD_SOURCES, type Build } from './sets';
import { Wall, type Thing } from './Wall';

const notches = (n: number) => `${n} ${n === 1 ? 'notch' : 'notches'}`, cost = (list: readonly number[]) => list.reduce((s, n) => s + CHARMS[n - 1][0], 0);
const pin = (id: string) => PINS.hk.find(p => p.id === id) ?? PINS.ss.find(p => p.id === id), late_ = (id = '') => { const p = pin(id); return !!p && late(p); };
const set = (b: Build) => b.on.map(x => x[0]) as number[], FIRST = set(BUILDS.hk[0]), crestArt = (id: string) => (id.includes('-tool-') ? id : id.slice(3).replace('eva', 'hunter'));

const nameOf = (id: string) => (id === 'charm-36' ? 'Kingsoul' : pin(id)!.name);
/** Everything there is to say about one: what it does, how good it is, and what goes with it. */
function about(which: Which, id: string, does: string): ReactNode {
  const at = TIERS[which].find(t => t.list.some(x => pinOfPart(x[0]) === id))!, why = at.list.find(x => pinOfPart(x[0]) === id)![1];
  const mates = [...new Set(PAIRS[which].filter(p => p.on.some(x => pinOfPart(x) === id)).flatMap(p => p.on.map(pinOfPart)))].filter(x => x !== id).map(nameOf);
  return <><p>{does}</p><p><b>{at.tier === 'New' ? 'Not ranked yet' : at.tier + ' tier'}:</b> {why}</p>{mates.length > 0 && <p><b>Goes well with:</b> {mates.join(', ')}.</p>}</>;
}
const CHARM: Thing[] = CHARMS.map(([n, does, kind], i) => {
  const id = `charm-${i + 1}`, own = i === 35 ? 'white-king' : id, p = pin(own)!;
  return { id, pin: own, name: nameOf(id), group: kind, tags: [`Takes ${notches(n)}`], text: about('hk', id, does), needs: p.needs, where: i === 35 ? 'Two halves: one from the White Lady in Queen’s Gardens, one at the end of the White Palace.' : p.how, href: i === 35 ? ['The other half', '/hollow-knight/map?pin=white-queen'] : undefined };
});
const TOOL: Thing[] = PINS.ss.filter(p => p.kind === 'tool').map(p => { const [group, does] = TOOLS[p.id.slice(8)]; return { id: p.id, name: p.name, group, text: about('ss', p.id, does), tags: [act(p)], hush: late(p), where: p.how, needs: p.needs }; });
const COLORS = ['Red', 'Blue', 'Yellow']; TOOL.sort((a, b) => COLORS.indexOf(a.group) - COLORS.indexOf(b.group));
const THING = new Map([...CHARM, ...TOOL].map(c => [c.id, c]));

/** Opens the sheet of a charm or tool. */
const Open = createContext<(id: string) => void>(() => {});
/** The word that says you have it: a key that keeps its size. */
function Have({ c }: { c: Thing }) {
  const t = useTicks(), has = t.has(c.id);
  return <Key small icon={has ? 'check' : undefined} className={'hk-find-got' + (has ? ' is-done' : '')} pressed={has} onClick={() => t.toggle(c.id)} label={`${has ? 'I have it' : 'Mark as found'}: ${c.name}`}>{has ? 'I have it' : 'Mark as found'}</Key>;
}
const One = ({ c }: { c: Thing }) => (
  <div className="hk-tell hk-one" key={c.id} data-g={c.group}>
    <span className="hk-face is-round"><Art id={c.id} /></span><h3>{c.name}</h3><p className="hk-tags">{[...(c.id.startsWith('charm-') ? [] : [`${c.group} tool`]), ...(c.tags ?? [])].map(x => <span key={x} className="aa-tag">{x}</span>)}</p>
    <div className="hk-say">{c.text}<p><b>Where:</b> {c.where}</p>{c.needs && <p><b>You need:</b> {c.needs}</p>}</div>
    <footer><Key small icon="pin" href={mapLink(HK, c.pin ?? c.id)}>Map</Key><Have c={c} />{c.href && <a className="aa-link" {...to(c.href[1])}>{c.href[0]}<Icon n="go" /></a>}</footer>
  </div>
);

function Tiers({ which }: { which: Which }) {
  const open = useContext(Open), [all] = useSpoilers();
  return (
    <div className="aa-box hk-tiers">{TIERS[which].map(t => (
      <section key={t.tier} className={'is-' + t.tier}>
        <header><h3 className={t.tier.length > 1 ? 'is-word' : undefined}>{t.tier}</h3><p>{t.say}</p></header>
        <ul>{t.list.map(([x, why]) => { const c = THING.get(pinOfPart(x))!; return <li key={c.id} data-g={c.group}>{c.hush && !all ? <div><i><Cover /></i><span><b>Hidden</b><small>Only in Act 3. Show spoilers at the top to see it.</small></span></div>
          : <button type="button" onClick={() => open(c.id)}><Art id={c.id} /><span><b>{c.name}</b><small>{why}</small></span></button>}</li>; })}</ul>
      </section>
    ))}</div>
  );
}

const Pairs = ({ which }: { which: Which }) => {
  const open = useContext(Open);
  return (
    <ul className="hk-pairs">{PAIRS[which].map(p => { const list = p.on.map(x => THING.get(pinOfPart(x))!); return (
      <li key={p.on.join()} className="aa-box">
        <div>{list.map((c, i) => <span key={c.id} data-g={c.group}>{i > 0 && <i>+</i>}<button type="button" onClick={() => open(c.id)}><Art id={c.id} /><b>{c.name}</b></button></span>)}</div>
        <p><b>Good when {p.when}.</b> {p.why}{which === 'hk' && <small>Takes {notches(cost(p.on as number[]))} together</small>}</p>
      </li>); })}</ul>
  );
};

/** A set's video, played in its own box. One plays at a time; at its end the picture is back. */
function Watch({ it, on, play }: { it: Build; on: boolean; play: (id: string) => void }) {
  const [n, pick] = useState(0), [id, by, at, end, what] = it.videos[n], title = `${it.name}: ${what ?? 'a set like this one'}`, long = clock(end - at), pic = <Still key={'still-' + id} id={id} />;
  return (
    <div className="aa-box hk-watch hk-seen">
      {on ? <div className="hk-find-p is-on">{pic}<Clip key={id} id={id} f={{ at, end }} title={`${title}, by ${by}`} done={() => play('')} /></div>
        : <button type="button" className="hk-find-p" onClick={() => play(it.id)} aria-label={`Play the clip here, ${long}: ${title}`}>{pic}<i className="hk-find-go"><Icon n="play" /></i><em>{long}</em></button>}
      <div><p><b>Watch the set in a fight</b><a href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noopener">Video by {by}</a></p><Key small className="hk-find-play" icon={on ? 'x' : 'play'} onClick={() => play(on ? '' : it.id)}>{on ? 'Stop' : 'Play'}</Key></div>
      {it.videos.length > 1 && <ul>{it.videos.map((x, i) => <li key={x[0]}><button type="button" aria-pressed={i === n} onClick={() => { pick(i); play(it.id); }}><Icon n="play" /><b>{x[1]}{x[4] && `: ${x[4]}`}</b><span>{clock(x[3] - x[2])}</span></button></li>)}</ul>}
    </div>
  );
}
/** One set, all of it open: what you wear and why, its video, its bosses and its tips. #set-nail leads here, from the boss guides. */
function Kit({ it, which, on, play }: { it: Build; which: Which; on: boolean; play: (id: string) => void }) {
  const open = useContext(Open), [all] = useSpoilers(), [shown, show] = useState(false), game = which === 'ss' ? 'silksong' : 'hollow-knight', hidden = late_(it.crest?.[0]), at = it.crest && pin(it.crest[0]);
  if (hidden && !all && !shown) return <article id={'set-' + it.id} className="hk-set"><div className="aa-box hk-shut"><Cover /><div><h4>A crest of Act 3</h4><p>Its name gives away part of the story.</p></div><Key icon="eye" onClick={() => show(true)}>Show it</Key></div></article>;
  const tips = [['Where the crest is', at?.kind === 'crest' && <>{at.how}{at.needs && ` You need: ${at.needs}`} <a {...to(mapLink(HK, at.id))}>See it on the map</a></>], ['Missing one, or want to change it?', it.swap], ['Good to know', it.mind]].filter(x => x[1]);
  const best = <div className="aa-box hk-against"><h3>Good for</h3><p>{it.best}</p>{it.good && <ul>{it.good.map(id => {
    const hide = late_(id) && !all && !hidden, p = pin(id) ?? FREE.find(f => f.id === id)!;
    return <li key={id}><a {...to(`/hollow-knight/tools/bosses?game=${game}#${id}`)}><span className="hk-face is-round">{hide ? <Cover /> : <Art id={id} />}</span><b>{hide ? 'A boss of Act\u00a03' : p.name}</b></a></li>;
  })}</ul>}</div>, facts = tips.length > 0 && <dl className="aa-box hk-facts">{tips.map(([k, x]) => <div key={String(k)}><dt>{k}</dt><dd>{x}</dd></div>)}</dl>, under = it.on.length < 6 && facts; // the tips go to the side that would be the shorter one
  return (
    <article id={'set-' + it.id} className="hk-set hk-fight">
      <div className={'aa-box hk-kit' + (under ? '' : ' is-full')}>
        <header className={it.crest && 'is-crest'}>{it.crest && <Art id={crestArt(it.crest[0])} />}<div><h3>{it.name}</h3><p>{it.say}</p>{it.crest ? <p><b>{it.crest[1]}.</b> {it.crest[2]}</p> : <p className="hk-room">Wear these {it.on.length}. They take {notches(cost(set(it)))}.</p>}</div></header>
        <ul className="hk-parts">{it.on.map(([x, brings]) => { const id = typeof x === 'number' ? pinOfPart(x) : x, c = THING.get(id); return <li key={id} data-g={c?.group ?? 'Skill'}>
          <Art id={id} />
          <div><h4>{c ? <button type="button" onClick={() => open(id)}>{c.name}</button> : <a {...to(`/hollow-knight/tools/abilities?game=silksong#${id}`)}>{nameOf(id)}</a>}<small>{which === 'hk' ? notches(CHARMS[+x - 1][0]) : c ? `${c.group} tool` : 'Silk skill'}</small></h4><p>{brings}</p></div>
        </li>; })}</ul>
      </div>
      <aside>
        <Watch it={it} on={on} play={play} />
        {best}
        {!under && facts}
      </aside>
      {under}
    </article>
  );
}
function Sets({ which }: { which: Which }) {
  const [on, play] = useState(''), [all] = useSpoilers();
  return (
    <>
      <ul className="hk-picks">{BUILDS[which].map(b => { const shut = late_(b.crest?.[0]) && !all; return <li key={b.id}><button type="button" onClick={() => document.getElementById('set-' + b.id)?.scrollIntoView()}>
        {shut ? <><i><Cover /></i><span><b>Hidden</b><small>Act 3</small></span></> : <><Art id={b.crest ? crestArt(b.crest[0]) : `charm-${b.on[0][0]}`} /><span><b>{b.name}</b>{!b.crest && <small>{notches(cost(set(b)))}</small>}</span></>}
      </button></li>; })}</ul>
      <div className="hk-sets">{BUILDS[which].map(b => <Kit key={b.id} it={b} which={which} on={on === b.id} play={play} />)}</div>
    </>
  );
}

const JOB: Record<string, string> = { Nail: 'For your nail', Spells: 'For spells', Soul: 'For more soul', Health: 'For staying alive', Helpers: 'Helpers that fight', Moving: 'For moving', Exploring: 'For exploring' };
/** A set of your own. It stays on screen while you pick, and says what each tap did. */
function Own() {
  const [worn, wear] = useStored<readonly number[]>('pc-hk-charms', FIRST), [own, setOwn] = useStored('pc-hk-notches', 3), [said, say] = useState<readonly [string, string, no?: boolean]>(['Nothing changed yet', 'Tap a charm to put it on, and you read here what it does.']), used = cost(worn), free = own - used;
  const turn = (n: number) => {
    const [takes, does] = CHARMS[n - 1], name = CHARM[n - 1].name;
    if (worn.includes(n)) { wear(worn.filter(x => x !== n)); say([`${name} is off`, `That gives you back ${notches(takes)}.`]); }
    else if (free <= 0) say([`No room for ${name}`, 'All your notches are used. Take a charm off first.', true]);
    else { wear([...worn, n]); say([`${name} is on`, does]); } // the game lets the last charm go over, as long as one notch is free
  };
  return (
    <div className="hk-own">
      <div className="aa-box hk-mine">
        <h3>Your set</h3>
        <ul>{worn.map(n => <li key={n}><button type="button" onClick={() => turn(n)} aria-label={`Take off ${CHARM[n - 1].name}`}><Art id={`charm-${n}`} /></button></li>)}{!worn.length && <li>No charm on yet</li>}</ul>
        <p className="hk-dots"><span aria-hidden="true">{Array.from({ length: Math.max(own, used) }, (_, i) => <i key={i} className={i < used ? (i < own ? 'is-used' : 'is-over') : ''} />)}</span><b>{free > 0 ? `${free} of ${notches(own)} free` : free === 0 ? 'Your notches are full' : 'Too many: every hit costs you double'}</b></p>
        <div className="hk-notch"><span>Notches I have</span><Key small disabled={own <= 3} onClick={() => setOwn(own - 1)} label="One notch less"><Icon n="minus" /></Key><b>{own}</b><Key small disabled={own >= 11} onClick={() => setOwn(own + 1)} label="One notch more"><Icon n="plus" /></Key></div>
        <p className={'hk-said' + (said[2] ? ' is-no' : '')} role="status"><b>{said[0]}</b>{said[1]}</p>
      </div>
      <div className="hk-tray">{Object.keys(JOB).map(k => <section key={k}><h3>{JOB[k]}</h3><ul>{CHARM.map((c, i) => { const on = worn.includes(i + 1); return c.group === k && <li key={c.id}>
        <button type="button" className={!on && free <= 0 ? 'is-full' : undefined} aria-pressed={on} onClick={() => turn(i + 1)}><Art id={c.id} /><b>{c.name}</b><small>{on ? 'You wear it' : notches(CHARMS[i][0])}</small></button>
      </li>; })}</ul></section>)}</div>
    </div>
  );
}

function Book({ which }: { which: Which }) {
  const hk = which === 'hk', [id, open] = useState(''), it = THING.get(id);
  return (
    <Open.Provider value={open}>
      <Section id="tiers" title={hk ? 'The best charms' : 'The best tools'} sub={`S is the best, C is only for special jobs. Tap a ${hk ? 'charm' : 'tool'} to see what it does and where you find it.`}><Tiers which={which} /></Section>
      <Section id="partners" title="Good partners" sub={hk ? 'Charms that make each other stronger, and when to wear them. Each charm takes up notches: you start with 3 and can get 11.' : 'Tools that make each other stronger, and when to use them. A red tool goes in a red slot, a blue one in a blue slot, a yellow one in a yellow slot.'}><Pairs which={which} /></Section>
      <Section id="sets" title={hk ? 'Whole sets' : 'A whole set for every crest'} sub={hk ? 'What to wear for what you want to do, why each charm is in it, and which bosses it is good for.' : 'A crest changes how you fight. Pick yours, and see what goes with it and which bosses it is good for. Leave out what has no slot yet: Memory Lockets open more.'}><Sets which={which} /></Section>
      {hk && <Section id="own" title="Make your own set" sub="Try out what fits. Tap a charm to put it on, tap it again to take it off. Your set is saved on this device."><Own /></Section>}
      <Section id="all" title={hk ? 'All 40 charms' : `All ${TOOL.length} tools`} sub={hk ? 'What each one does, how good it is, and how to get it. Mark the ones you have.' : 'What each one does, how good it is, and how to get it. Red ones attack, blue ones protect you or help your silk, yellow ones are for the road. Mark the ones you have.'}><Wall things={hk ? CHARM : TOOL} what={hk ? 'charms' : 'tools'} done="I have it" round open extra={c => <Have c={c} />} /></Section>
      <Sheet open={!!it} close={() => open('')} label={it?.name ?? ''}>{it && <One c={it} />}</Sheet>
    </Open.Provider>
  );
}
export function Builds() {
  const tabs = useWhich(), [which] = tabs, hk = which === 'hk';
  return (
    <HkPage checked="2026-12-31" tabs={tabs} title={hk ? 'Charms and builds' : 'Tools and builds'} intro={hk ? 'Which charms are the best, which ones go well together, and how to get all 40.' : 'Which tools are the best, which ones go well together, and how to get all of them.'} sources={[...RANK_SOURCES[which], ...BUILD_SOURCES[which], ...MAP_SOURCES]} noButtons noSpoilers={hk}>
      <Book key={which} which={which} />
    </HkPage>
  );
}
