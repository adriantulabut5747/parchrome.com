// Builds: your level and how you fight decide which one you see. What to wear and put on it, what to learn, how to fight. Pieces share
// their ticks with Weapons and Armor.
import { useState } from 'react';
import { Icon, Key, Section, Seg, Steps, to, useStored, useTicks, VideoAt } from '~/sections/aaa';
import { withBase } from '~/shell/paths';
import { AcPage } from '../core';
import { BUILDS, buildFor, picsOfPart, setOf, STAGES, stageOf, type Part, type Style } from './builds';
import { Ico } from './Ico';
import { Level, useLevel } from './Level';
import './odyssey.css';

const STYLES = [['Warrior', 8, '50% 30%', 'Swords, kicks and noise'], ['Hunter', 7, '88% 45%', 'The bow, from far away'], ['Assassin', 5, '82% 30%', 'From the dark, one strike']] as const, at = '/assassins-creed/odyssey/', yt = (id: string) => 'https://www.youtube.com/watch?v=' + id, WIKI = ['Assassin’s Creed Wiki, pictures', 'https://assassinscreedwiki.accesstheanimus.com/'] as const;
function Row({ p }: { p: Part }) {
  const t = useTicks(), set = p.set ? setOf(p.set) : undefined, n = set ? t.count(set.legs.map(l => l.id)) : 0, on = set ? n === set.legs.length : !!p.id && t.has(p.id), href = set ? `${at}weapons-and-armor?want=${set.id}` : p.href && at + p.href, pics = picsOfPart(p), many = pics.length > 2;
  return (
    <li data-done={on || undefined} data-many={many || undefined}>
      {set ? <span className="ac-piece-n">{n}/{set.legs.length}</span> : p.id ? <button type="button" className="aa-tick" aria-pressed={on} aria-label={`Got it: ${p.name}`} onClick={() => t.toggle(p.id!)}><Icon n="check" /></button> : <span />}
      {!many && <span className="ac-od-pic" data-two={pics.length === 2 || undefined}>{pics.map(x => <Ico key={x} id={x} />)}</span>}
      <div><small>{p.slot}</small><h3>{p.name}</h3><p>{p.perk}</p>{p.engrave && <p className="ac-engrave"><b>Engrave</b> {p.engrave}</p>}{p.or && <p className="ac-engrave"><b>Or</b> {p.or}</p>}</div>
      {href ? <a {...to(href)}>{p.from ?? 'Where'}<Icon n="go" /></a> : p.from && <span className="ac-piece-from">{p.from}</span>}
      {many && <ul className="ac-od-five" aria-label={p.each ? 'What to engrave on each piece' : 'The five pieces'}>{pics.map((x, i) => <li key={x}><Ico id={x} /><b>{p.each ? p.each[i][0] : set!.legs[i].name}</b>{p.each && <small>{p.each[i][1]}</small>}</li>)}</ul>}
    </li>
  );
}
export function Builds() {
  const [level] = useLevel(), [style, save] = useStored<Style>('pc-aaa-ac-od-style', 'Warrior'), [ahead, look] = useState<{ level: number; from: number }>(), stage = ahead && ahead.level === level ? ahead.from : stageOf(level).from, b = buildFor(style, stage), mine = stage === stageOf(level).from;
  // beside a long list, under a short one, so neither column ends in a hole
  const long = b.parts.length > 5 || b.parts.some(p => picsOfPart(p).length > 2), fight = <div className="aa-box ac-skills"><h3>How to fight</h3><Steps steps={b.fight} /></div>;
  return (
    <AcPage game="odyssey" checked="2026-12-30" title="Builds" art="builds" at="50% 16%" noButtons noSpoilers intro="Set your level and how you like to fight. You see the build that fits: what to wear, what to put on it, what to learn, and where every piece is."
      sources={[...new Map(BUILDS.map(x => [x.clip.id, [`${x.clip.by}, ${x.name}`, yt(x.clip.id)] as const])).values(), ['T7 PDM, the best engravings', yt('4jIFC8kSj5M')], ['IGN, legendary weapons', 'https://www.ign.com/wikis/assassins-creed-odyssey/Weapons'], ['guides4gamers, Dressing Up for Charon', 'https://guides4gamers.com/assassins-creed-odyssey/quests/dressing-up-for-charon/'], WIKI]}>
      <Section id="you" title="Your level and style">
        <Level><div className="ac-styles" role="group" aria-label="How do you fight?">{STYLES.map(([s, pic, pos, line]) => (
          <button key={s} type="button" aria-pressed={s === style} onClick={() => save(s)}><img src={withBase(`/aaa/home/odyssey/${pic}-s.webp`)} alt="" decoding="async" style={{ objectPosition: pos }} /><b>{s}</b><small>{line}</small></button>))}</div></Level>
      </Section>
      <Section id="build" title={b.name} sub={b.style ? b.why : `${b.why} It is the same for every style.`}>
        <div className="aa-tools ac-stage"><Seg label="Stage" items={STAGES.map(s => [String(s.from), <><b>{s.name}</b> {s.to.toLowerCase()}</>] as const)} value={String(stage)} pick={from => look({ level, from: +from })} />{!mine && <p>You are looking ahead. <button type="button" onClick={() => look(undefined)}>Back to level {level}</button></p>}</div>
        <div className="ac-build" aria-live="polite">
          <ul className="ac-pieces ac-od-pieces">{b.parts.map(p => <Row key={b.id + p.slot + p.name} p={p} />)}</ul>
          <div className="ac-build-side">
            <div className="aa-box"><VideoAt key={b.id} {...b.clip} /></div>
            <div className="aa-box ac-skills"><h3>What to learn</h3><dl>{b.skills.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>
            {long && fight}
          </div>
        </div>
        {(!long || b.before) && <div className="ac-build-foot">{!long && fight}{b.before && <div className="aa-box ac-skills"><h3>What it takes</h3><dl>{b.before.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>}</div>}
        <p className="aa-note ac-note">The numbers behind an effect grow with your level and with every stone riddle you solve. The game adds up all your bonuses of one kind, so critical damage needs critical chance first.</p>
        <div className="ac-gap"><Key href={at + 'riddles-and-tombs'} end="go">All 60 stone riddles, solved</Key></div>
      </Section>
    </AcPage>
  );
}
