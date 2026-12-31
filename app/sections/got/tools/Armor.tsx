// Armor & charms: pick a set and see all of it, then which set fits how you fight, every charm with its place, and Baku's shop.
import { useEffect, useRef, useState } from 'react';
import { forgetScroll, Icon, isCalm, Key, matches, None, Search, Section, Seg, to, useStored, useTicks } from '~/sections/aaa';
import { withBase } from '~/shell/paths';
import '~/sections/ac/ac.css';
import { ART, GotPage, HOME, sources } from '../core';
import CHARMS from '../data/charms.json';
import { BAKU, COST, SETS, type Set } from '../data/sets';
import SRC from '../data/sources.json';

const g = (name: string) => withBase(`/aaa/ghost-of-tsushima/g/${name}.webp`);
const LEVELS = { 1: [''], 3: ['Level 1', 'Level 4', 'New Game+'] } as Record<number, readonly string[]>;

const STYLES: readonly { name: string; sets: readonly string[]; why: string; charms: readonly string[] }[] = [
  { name: 'You sneak', sets: ['ghost', 'ronin'], why: 'Ghost Armor, once the story gives it to you. Ronin Attire does the same job until then.', charms: ['Hoori-no-Mikoto', 'Silence', 'Shadows'] },
  { name: 'You fight with the sword', sets: ['gosaku', 'sakai'], why: 'Gosaku’s heals you as you break guards. Sakai Clan Armor is better if you start with a Standoff.', charms: ['Amaterasu', 'Inari’s Might', 'Ferocity'] },
  { name: 'You use the bow', sets: ['tadayori'], why: 'Aim for the head: slow motion fills up again and you never have to stop.', charms: ['Izanagi', 'Precision', 'Efficiency'] },
  { name: 'You play on Lethal', sets: ['samurai', 'gosaku'], why: 'Enemies hit much harder there, so wear what keeps you standing. This is our pick; the guides don’t agree on one set.', charms: ['Mizu-no-Kami', 'Izanami', 'Resistance III'] },
];

const KINDS = ['Melee', 'Defense', 'Ranged', 'Stealth', 'Utility'] as const;
type Charm = { n: string; k: string; d: string; f: string; major?: number; ng?: number; shrine?: string };
const charms = CHARMS as readonly Charm[];
function Charms() {
  const [q, setQ] = useState(''), [kind, setKind] = useState('');
  const show = charms.filter(c => (!kind || c.k === kind) && matches([c.n, c.d, c.f, c.k].join(' '), q));
  const pics = show.filter(c => c.shrine), lists = [['More big charms', show.filter(c => c.major && !c.ng && !c.shrine)], ['Small charms', show.filter(c => !c.major)], ['Only in New Game+', show.filter(c => c.ng)]] as const;
  return (
    <>
      <div className="aa-tools"><Search what={`${charms.length} charms`} value={q} set={setQ} /><Seg label="Kind of charm" items={[['', 'All'], ...KINDS.map(k => [k, k] as const)]} value={kind} pick={setKind} /></div>
      {pics.length > 0 && <><h3 className="got-h">Big charms from the shrines</h3><ul className="got-charms">{pics.map(c => <li key={c.n} className="aa-box"><img src={g(c.shrine!)} alt={c.f.split(',')[0]} loading="lazy" decoding="async" /><div><h4>Charm of {c.n}<em>{c.k}</em></h4><p>{c.d}</p><p className="got-from">{c.f}</p></div></li>)}</ul></>}
      {lists.map(([title, of]) => of.length > 0 && <div key={title}><h3 className="got-h">{title}</h3><ul className="got-minor aa-box">{of.map(c => <li key={c.n}><h4>{c.n}<em>{c.k}</em></h4><p>{c.d}</p><p className="got-from">{c.f}</p></li>)}</ul></div>)}
      {!show.length && <None clear={() => { setQ(''); setKind(''); }}>No charm fits that.</None>}
    </>
  );
}

function View({ s }: { s: Set }) {
  const t = useTicks(), has = t.has(s.tick), cols = LEVELS[Math.max(...s.stats.map(x => x.length - 1))];
  return (
    <>
      <Section id="way" title={s.name} sub={s.iki ? 'You need the Iki Island expansion. The Director’s Cut has it.' : undefined}>
        <div className="aa-box got-set" data-wide={s.id === 'horse' || undefined}>
          <img src={g('set-' + s.id)} alt={`${s.name}, ${s.id === 'horse' ? 'on Jin’s horse' : 'worn by Jin'}`} decoding="async" />
          <div className="ac-weapon-t"><h3>What it does</h3><p>{s.does}</p>
            <table>{cols[0] && <thead><tr><td />{cols.map(c => <th key={c} scope="col">{c}</th>)}</tr></thead>}
              <tbody>{s.stats.map(([name, ...v]) => <tr key={name}><th scope="row">{name}</th>{v.map((x, i) => <td key={i}>{x}</td>)}</tr>)}</tbody></table>
            {s.stats.some(x => x.length === 4 && x[1] !== x[2]) && <p>All the way to level 4: {COST}. <a {...to(`${HOME}/tools/upgrades`)}>See each level</a></p>}
            {s.note && <p>{s.note}</p>}
            <Key icon={has ? 'check' : undefined} pressed={has} onClick={() => t.toggle(s.tick)}>{has ? 'You have it' : 'I have it'}</Key></div>
        </div>
      </Section>
      {s.steps.length > 0 && <Section id="steps" title="How to get it">
        <ol className="ac-maps">{s.steps.map((x, i) => (
          <li key={x.name} className="aa-box"><div className="ac-maps-pic"><img src={g(x.pic)} alt={x.alt} loading="lazy" decoding="async" /></div>
            <span className="got-n" aria-hidden="true">{s.steps.length > 1 && i + 1}</span>
            <div className="ac-maps-t"><h3>{x.name}</h3><p className="ac-maps-at">{x.where}</p><p>{x.how}</p>{s.tale && i === s.steps.length - 1 && <a {...to(`${HOME}/tools/mythic-tales#${s.tale}`)}>Every step of this tale<Icon n="go" /></a>}{s.id === 'fundoshi' && <a {...to(`${HOME}/map`)}>Open the map<Icon n="go" /></a>}</div></li>))}</ol>
      </Section>}
    </>
  );
}

/** The thirteen to pick from. Inside the page, so its ticks are this game's. */
function Sets({ at, pick }: { at: string; pick: (id: string) => void }) {
  const t = useTicks();
  return (
    <Section id="sets" title="Pick a set" sub={`You have ${t.count(SETS.map(x => x.tick))} of ${SETS.length}.`}>
      <ul className="got-sets">{SETS.map(x => <li key={x.id}><button type="button" aria-pressed={x.id === at} onClick={() => pick(x.id)}><img src={g('set-' + x.id)} alt="" decoding="async" /><b>{x.name}</b><small>{x.what}</small>{t.has(x.tick) && <Icon n="check" />}</button></li>)}</ul>
    </Section>
  );
}

export function Armor() {
  const [id, save] = useStored('pc-aaa-got-set', 'sakai'), way = useRef<HTMLDivElement>(null), s = SETS.find(x => x.id === id) ?? SETS[0];
  const pick = (x: string) => { save(x); requestAnimationFrame(() => way.current?.scrollIntoView({ block: 'start', behavior: isCalm() ? 'auto' : 'smooth' })); };
  // ?want=ghost opens the page on that one
  useEffect(() => { const want = new URLSearchParams(location.search).get('want'); if (SETS.some(x => x.id === want)) { forgetScroll(); pick(want!); } }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <GotPage title="Armor & charms" art={ART('armor')} checked="2026-12-30" noButtons noSpoilers intro="Every set with its numbers and the way to it, and every charm with where it comes from." sources={sources(SRC.armor.concat(SRC.charms))}>
      <Sets at={s.id} pick={pick} />
      <div ref={way} className="ac-own"><View s={s} /></div>
      <Section id="pick" title="Which set fits you?" sub="You can change sets at any time outside a duel, so keep two and swap.">
        <ul className="got-styles">{STYLES.map(x => (
          <li key={x.name} className="aa-box"><div>{x.sets.map(k => <img key={k} src={g('set-' + k)} alt={SETS.find(y => y.id === k)!.name} loading="lazy" decoding="async" />)}</div>
            <section><h3>{x.name}</h3><p>{x.why}</p><h4>Charms for it</h4><ul>{x.charms.map(c => { const e = charms.find(y => y.n === c)!; return <li key={c}><b>{c}</b> {e.d}</li>; })}</ul></section></li>))}</ul>
      </Section>
      <Section id="charms" title="Every charm" sub="You wear up to six: two big ones from the start, and four small ones as you follow foxes to their shrines.">
        <Charms />
      </Section>
      <Section id="baku" title="Baku’s shop in New Game+" sub="Ghost Flowers come from tales and places you have already done once.">
        <ul className="got-baku">{BAKU.map(b => <li key={b.name} className="aa-box"><img src={g(b.pic)} alt={b.alt} loading="lazy" decoding="async" /><div><h3>{b.name}</h3><p>{b.does}</p><p className="got-from">{b.price}</p></div></li>)}</ul>
        <p className="aa-note got-gap">Buying anything from him gives the trophy Grand Opening. You don’t need it for the platinum.</p>
      </Section>
    </GotPage>
  );
}
