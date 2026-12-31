// Challenge Roulette: a boss, a set to beat it with and a rule for the fight. A reel you keep stays where it is when you spin again.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Icon, Key, Section, Seg, to, useSpoilers, useStored } from '~/sections/aaa';
import { ALL, ORDER } from './bossList';
import { FIGHT, RUN } from './dares';
import type { Which } from './data';
import { Art, HkPage, useWhich } from './HkPage';
import { late, PINS } from './mapData';
import { BUILDS, type Build } from './sets';

const crestArt = (id: string) => (id.includes('-tool-') ? id : id.slice(3).replace('eva', 'hunter')), partArt = (x: number | string) => (typeof x === 'number' ? `charm-${x}` : x);
const lateCrest = (b: Build) => { const p = PINS.ss.find(p => p.id === b.crest?.[0]); return !!p && late(p); };
const REELS = ['boss', 'set', 'rule'] as const, STOP = { boss: 7, set: 12, rule: 17 }; // turns of 70 ms before each one stands still
type Reel = (typeof REELS)[number]; type Picked = Record<Reel, string>;
const any = (list: readonly { id: string }[], not?: string) => { const l = list.length > 1 ? list.filter(x => x.id !== not) : list; return l[Math.floor(Math.random() * l.length)].id; };

function Wheel({ which: w }: { which: Which }) {
  const [all] = useSpoilers(), [group, setGroup] = useState(''), [kept, keep] = useState<readonly Reel[]>([]), [now, setNow] = useStored<Picked>('pc-hk-spin-' + w, { boss: ALL[w][0].id, set: BUILDS[w][0].id, rule: FIGHT[w][0].id }), [turn, setTurn] = useState<Picked | null>(null), timer = useRef(0);
  useEffect(() => () => clearInterval(timer.current), []);
  const bosses = ALL[w].filter(b => all || !b.hush), sets = BUILDS[w].filter(b => b.good && (all || !lateCrest(b))), groups = ORDER[w].filter(g => bosses.some(b => b.group === g));
  const roll = (from: Picked, reels: readonly Reel[]): Picked => {
    const has = (r: Reel) => reels.includes(r), rule = FIGHT[w].find(r => r.id === from.rule);
    const boss = has('boss') ? any(bosses.filter(b => !group || b.group === group), from.boss) : from.boss, set = has('set') ? any(has('rule') ? sets : sets.filter(s => !rule?.not?.includes(s.id)), from.set) : from.set;
    return { boss, set, rule: has('rule') ? any(FIGHT[w].filter(r => !r.not?.includes(set)), from.rule) : from.rule };
  };
  const spin = () => {
    const reels = REELS.filter(r => !kept.includes(r)), end = roll(now, reels); clearInterval(timer.current);
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return setNow(end);
    let n = 0; setTurn(roll(now, reels));
    timer.current = window.setInterval(() => {
      n++; const still = reels.filter(r => n < STOP[r]);
      if (still.length) setTurn(roll(end, still)); else { clearInterval(timer.current); setTurn(null); setNow(end); }
    }, 70);
  };
  // what stood here before spoilers were turned off again is not shown
  const at = turn ?? now, boss = bosses.find(b => b.id === at.boss) ?? bosses[0], set = sets.find(b => b.id === at.set) ?? sets[0], rule = FIGHT[w].find(r => r.id === at.rule) ?? FIGHT[w][0], game = w === 'ss' ? 'silksong' : 'hollow-knight';
  const reel = (id: Reel, title: string, art: string, name: string, body: ReactNode, link?: readonly [string, string]) => { const on = kept.includes(id); return (
    <li className={turn && !on ? 'is-turning' : ''}><h3>{title}</h3><span className="hk-face is-round"><Art id={art} /></span><h4>{name}</h4><div>{body}</div>
      <footer><Key small pressed={on} icon={on ? 'check' : undefined} onClick={() => keep(on ? kept.filter(x => x !== id) : [...kept, id])}>{on ? 'Kept' : 'Keep it'}</Key>{link && <a className="aa-link" {...to(link[1])}>{link[0]}<Icon n="go" /></a>}</footer></li>
  ); };
  return (
    <div className="aa-box hk-spin">
      <div className="hk-spin-g"><Seg label="Bosses from" items={[['', 'Any boss'], ...groups.map(g => [g, g] as const)]} value={group} pick={setGroup} /></div>
      <ul aria-live={turn ? 'off' : 'polite'}>
        {reel('boss', 'Fight', boss.id, boss.name, <p>{boss.area}</p>, ['How to beat it', `/hollow-knight/tools/bosses?game=${game}#${boss.id}`])}
        {reel('set', 'Wear', set.crest ? crestArt(set.crest[0]) : partArt(set.on[0][0]), set.name, <span className="hk-spin-p">{set.on.map(([x]) => <Art key={x} id={partArt(x)} />)}</span>, ['The whole set', `/hollow-knight/tools/builds?game=${game}#set-${set.id}`])}
        {reel('rule', 'Rule', rule.art, rule.name, <p>{rule.text}</p>)}
      </ul>
      <Key red icon="dice" disabled={!!turn || kept.length === 3} onClick={spin}>{kept.length === 3 ? 'All three are kept' : 'Spin'}</Key>
    </div>
  );
}
export function Roulette() {
  const tabs = useWhich(), [w] = tabs, hk = w === 'hk';
  return (
    <HkPage tabs={tabs} checked="2026-12-30" title="Challenge roulette" intro="Too easy by now? Spin for a boss, a set to beat it with and a rule. Or take one rule through a whole run." noButtons noSpoilers={hk}>
      <Section id="spin" title="One fight" sub={hk ? 'Keep what you like and spin the rest again, also when a rule does not suit the boss. In the Hall of Gods in Godhome you can fight a boss as often as you want.' : <>Keep what you like and spin the rest again, also when a rule does not suit the boss. Beaten that boss already? <a {...to('/hollow-knight/tools/save-files?game=silksong')}>Save Files</a> has a save in front of every one.</>}><Wheel key={w} which={w} /></Section>
      <Section id="run" title="A whole run" sub="Start a new game and hold on to one of these until the end. How hard they are is our own guess.">
        <ul className="hk-bag is-short" key={w}>{RUN[w].map(r => <li key={r.id} className="aa-box"><span className="hk-face"><Art id={r.art} /></span><div><h4>{r.name}<i>{r.hard}</i></h4><p>{r.text}</p></div></li>)}</ul>
      </Section>
    </HkPage>
  );
}
