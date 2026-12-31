// Wishes: one card each, with the place to go or what the wish asks, then the way to Act 3 step by step. Words in wishes.ts, places from the map.
import { useState, type ReactNode } from 'react';
import { Cover, Icon, Key, matches, Missable, None, Search, Section, Seg, useSpoilers, useTicks, type MapPin } from '~/sections/aaa';
import { Art, HkPage } from './HkPage';
import { act, late, MAP_SOURCES, PINS } from './mapData';
import { WISH_KIND } from './more';
import { pinOf, Spot, Way } from './Spot';
import { BOARDS, LOADS, MAYBE, TRAP, WISHES, WISH_SOURCES, type Wish } from './wishes';

const PLACES = [['Bone Bottom', /Bone Bottom wish/], ['Bellhart', /Bellhart|any wishwall|Plinney/], ['Songclave', /Songclave|Sherma/], ['Pharloom Bay', /Pharloom Bay|Scratch|Peep/]] as const, PEOPLE = 'From people';
const ALL = PINS.ss.filter(p => p.kind === 'wish').map(p => {
  const id = p.id.slice(8), how = String(p.how), who = how.match(/Take it from ([^.]+)\./)?.[1] ?? '';
  return { p, w: WISHES[id], place: p.sheet === 'ss-sea' ? 'Pharloom Bay' : PLACES.find(([, x]) => x.test(who))?.[0] ?? PEOPLE, act: act(p), who, kind: WISH_KIND[id] ?? 'wayfarer' };
});
/** Cards of one height stand together: pay, look, go to a place, and last the ones with a list. */
const rank = ({ w, kind }: (typeof ALL)[number]) => (w.steps ? 3 : w.spot !== '' ? 2 : kind === 'donate' ? 0 : 1);
ALL.sort((a, b) => rank(a) - rank(b));
type Row = (typeof ALL)[number];
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** What fills the top of a card without a place of its own: what the wish asks for. */
const Ask = ({ w, kind }: { w: Wish; kind: string }) => <div className="hk-ask"><Art id={w.ask?.[2] ?? 'quest-' + kind} />{w.ask && <p><b>{w.ask[0]}</b>{w.ask[1]}</p>}</div>;
function Card({ p, w, place, act: a, who, kind }: Row) {
  const t = useTicks(), has = t.has(p.id), at = w.spot ?? p.id;
  return (
    <li id={p.id} className={'aa-box' + (has ? ' is-done' : '')}>
      <div className="hk-wish-t">{at ? <><Spot id={at} art={at === p.id ? 'quest-' + kind : undefined} />{w.ask && <p><b>{w.ask[0]}</b> {w.ask[1]}</p>}</> : <Ask w={w} kind={kind} />}</div>
      <header><Art id={'quest-' + kind} /><div><h3>{p.name}</h3><small>{cap(kind.replace('-', ' '))}{a !== 'Sea of Sorrow' && ', ' + a}</small></div><button type="button" className="aa-tick" aria-pressed={has} aria-label={`Done: ${p.name}`} onClick={() => t.toggle(p.id)}><Icon n="check" /></button></header>
      <p>{w.say}</p>
      {w.steps && <ol className={/^\d/.test(w.steps[0][0]) ? 'is-n' : ''}>{w.steps.map(([title, text]) => <li key={title}><b>{title}.</b> {text}</li>)}</ol>}
      {w.tip && <p className="hk-way">{w.tip}</p>}
      {(w.when || (place !== who && !/wishwall$/.test(who))) && <p className="hk-way">{!/wishwall$/.test(who) && <><b>From:</b> {cap(who.replace(/^the /, ''))}. </>}{w.when && <><b>Shows up</b> {w.when}.</>}</p>}
      {at && <Way id={at} />}
      {(w.get.length > 0 || w.link) && <footer>{w.get.length > 0 && <ul aria-label="You get">{w.get.map(([text, art]) => <li key={text}>{art && <Art id={art} />}{text}</li>)}</ul>}{w.link && <Key small href={w.link[1]} end="go">{w.link[0]}</Key>}</footer>}
    </li>
  );
}
function Board() {
  const t = useTicks(), [all] = useSpoilers(), [shown, show] = useState<readonly string[]>([]), [q, setQ] = useState(''), [place, setPlace] = useState(''), [left, setLeft] = useState(false), places = [...PLACES.map(x => x[0]), PEOPLE];
  const shut = (p: MapPin) => late(p) && !all && !shown.includes(p.id), n = ALL.filter(w => t.has(w.p.id)).length;
  const list = ALL.filter(x => (!place || x.place === place) && (!left || !t.has(x.p.id)) && matches(shut(x.p) ? x.act : [x.p.name, x.w.say, x.w.ask?.[1], x.w.steps?.flat().join(' '), x.w.get.flat().join(' '), x.place, x.act, x.who].join(' '), q));
  return (
    <div className="hk-wishes">
      <div className="aa-tools"><Search what={`${ALL.length} wishes`} value={q} set={setQ} /><Seg label="Which board" items={[['', 'All'], ...places.map(x => [x, x] as const)]} value={place} pick={setPlace} /><Key pressed={left} onClick={() => setLeft(!left)}>Only what is left<b className="hk-n">{n}/{ALL.length}</b></Key></div>
      {list.length ? places.map(g => { const mine = list.filter(x => x.place === g && !shut(x.p)), hidden = list.filter(x => x.place === g && shut(x.p)); return mine.length + hidden.length > 0 && <section key={g} className="hk-board"><h3>{g}</h3><ul className="hk-powers is-wishes">{mine.map(x => <Card key={x.p.id} {...x} />)}
        {hidden.length > 0 && <li className="aa-box is-shut"><Cover /><h3>{hidden.length} more in Act 3</h3><p>Their names give away part of the story.</p><Key small icon="eye" onClick={() => show(s => [...s, ...hidden.map(x => x.p.id)])}>Show them</Key></li>}</ul></section>; }) : <None clear={() => { setQ(''); setPlace(''); setLeft(false); }}>{left && !q && !place ? 'Nothing left. You finished them all.' : 'Nothing fits that.'}</None>}
    </div>
  );
}
/** The wishes of the three towns with their ticks: the same ticks as on the cards. */
function Need() {
  const t = useTicks();
  return <div className="hk-need">{BOARDS.map(([town, ids]) => { const list = ids.split(' ').map(x => pinOf('ss-wish-' + x)), n = list.filter(p => t.has(p.id)).length; return (
    <section key={town}><h4>{town}<small>{n}/{list.length}</small></h4><ul>{list.map(p => { const has = t.has(p.id); return <li key={p.id} className={has ? 'is-done' : ''}><button type="button" className="aa-tick" aria-pressed={has} aria-label={`Done: ${p.name}`} onClick={() => t.toggle(p.id)}><Icon n="check" /></button><a href={'#' + p.id}>{p.name}{MAYBE.includes(p.id.slice(8)) && <small>Maybe not needed</small>}</a></li>; })}</ul></section>
  ); })}</div>;
}
const Step = ({ n, title, at, children }: { n: number; title: string; at?: string; children: ReactNode }) => <li className={'aa-box' + (at ? '' : ' is-wide')}>{at && <div className="hk-road-m"><Spot id={at} /></div>}<div className="hk-road-t"><h3><b>{n}</b>{title}</h3>{children}</div></li>;
const Act3 = () => (
  <ol className="hk-road">
    <Step n={1} title="Clear the boards of three towns"><p>Do every wish on them. Some only show up after others, so look again when you come by.</p><Need /></Step>
    <Step n={2} title="Bring the caravan to Fleatopia" at="ss-bench-fleatopia"><p>Send home 25 fleas to be safe, and find Vog in the Putrified Ducts. Go to the pale lake yourself, then talk to Fleamaster Mooshka until the caravan moves there.</p><Key small href="/hollow-knight/map?game=silksong&kind=flea" end="go">All 30 fleas</Key></Step>
    <Step n={3} title="Play the Threefold Melody and beat Lace" at="ss-boss-lace-2"><p>The three melodies open the lift to the Cradle. Lace waits on the way up. Beat her, but leave the last boss alone for now.</p><Key small href="/hollow-knight/tools/songs#songs" end="go">The three melodies</Key></Step>
    <Step n={4} title="Take the wish Silk and Soul" at="ss-wish-silk-soul"><p>Talk to the Caretaker in Songclave. Is there no wish? Then one of the boards still has something on it, or your Bellhome is not open yet.</p></Step>
    <Step n={5} title="Fetch the four parts of the trap"><ul className="hk-trap">{TRAP.map(([name, at, text]) => <li key={name}><Spot id={at} /><h4>{name}</h4><p>{text}</p><Way id={at} /></li>)}</ul></Step>
    <Step n={6} title="Spring the trap" at="ss-boss-silk"><p>Give all four to the Caretaker and climb the Cradle. Beat the last boss. At the end <b>play the Needolin. Don’t Bind.</b> Binding ends the game as if you had no trap.</p><p>After the credits, pick the same save again. Act 3 begins.</p></Step>
  </ol>
);
export const Wishes = () => (
  <HkPage only="ss" checked="2026-12-30" title="Wishes" intro="Every wish: what to do, where to go and what you get for it. And the way to Act 3, step by step." sources={[...WISH_SOURCES, ...MAP_SOURCES]} noButtons>
    <Section id="all" title="Every wish" sub="By the board it hangs on. The sign says what kind it is, as in the game."><Board /></Section>
    <Section id="loads" title="Deliveries" sub="After My Missing Brother the couriers in Bellhart give you loads to carry. A hit or a fall damages them. You can take each one again and again."><ul className="hk-loads">{LOADS.map(([to, who, pay]) => <li key={to} className="aa-box"><Art id="quest-delivery" /><div><h3>{to}</h3>{who && <p>{who}.</p>}{pay && <small>{pay}</small>}</div></li>)}</ul></Section>
    <Section id="act-3" title="How to get to Act 3" sub="The wish Silk and Soul opens the last third of the game. You need it before you beat the last boss for good."><Act3 /><div className="hk-gone"><Missable title="Look at this before you start Act 3">The cursed ending is only in Act 2, and so is the friendly fight with Garmond and Zaza. The goods of Pebb and Mort move to Grindle.</Missable></div></Section>
  </HkPage>
);
