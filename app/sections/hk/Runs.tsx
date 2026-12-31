// Steel Soul and speedruns: the rules, the whole road with its maps and what lies within reach at each step, and what you can earn.
import { useMemo } from 'react';
import { Icon, Key, mapLink, Section, to } from '~/sections/aaa';
import { withBase } from '~/shell/paths';
import { HK, type Which } from './data';
import { Art, HkPage, useWhich } from './HkPage';
import { cup } from './cup';
import { pinArt, CODE, RUN_SOURCES, TIMES } from './more';
import open_ from './open.json';
import { isOpen, type Needs } from './open';
import { PINS } from './mapData';
import { ROAD, RULES } from './road';
import { pinOf, Spot, Way } from './Spot';

const NEEDS = open_ as unknown as Needs, ARROW = { up: 'M12 19V5M6 11l6-6 6 6', down: 'M12 5v14M6 13l6 6 6-6', left: 'M19 12H5M11 6l-6 6 6 6', right: 'M5 12h14M13 6l6 6-6 6' } as const;
const PICK: Record<Which, readonly string[]> = { hk: ['mask', 'vessel', 'ore', 'notch'], ss: ['mask', 'spool', 'oil', 'crest'] };
/** At each step: the shards, ore, notches and crests that were out of reach at the step before. */
function reach(which: Which) {
  const have = new Set<string>(), seen = new Set<string>(), all = PINS[which].filter(p => PICK[which].includes(p.kind));
  return ROAD[which].map(s => { s.gain.forEach(g => have.add(g)); const now = all.filter(p => !seen.has(p.id) && isOpen(NEEDS[p.id].n, x => have.has(x))); now.forEach(p => seen.add(p.id)); return now; });
}
function Road({ which }: { which: Which }) {
  const near = useMemo(() => reach(which), [which]);
  return (
    <ol className="hk-road">{ROAD[which].map((s, i) => <li key={s.title} className="aa-box">
      <div className="hk-road-m" data-n={s.at.length}>{s.at.map(id => <Spot key={id} id={id} />)}</div>
      <div className="hk-road-t">
        <h3><b>{i + 1}</b>{s.title}</h3><p>{s.text}</p>{s.at.length === 1 && <Way id={s.at[0]} />}
        {s.fights && <ul className="hk-road-f">{s.fights.map(([id, heal]) => <li key={id}><a {...to(`/hollow-knight/tools/bosses?game=${which === 'ss' ? 'silksong' : 'hollow-knight'}#${id}`)}><span className="hk-face is-round"><Art id={id} /></span><span><b>{pinOf(id).name}<Icon n="go" /></b><small>Heal {heal.charAt(0).toLowerCase() + heal.slice(1)}</small></span></a></li>)}</ul>}
        {near[i].length > 0 && <div className="hk-road-g"><h4>Now within reach</h4><ul>{near[i].map(p => { const art = pinArt(p); return <li key={p.id}><a {...to(mapLink(HK, p.id))}>{art ? <Art id={art} /> : <Art id={`item-${which === 'ss' ? 'ss-' : ''}${{ mask: 'mask-shard', vessel: 'vessel-fragment', ore: 'pale-ore', notch: 'charm-notch', spool: 'spool-fragment', oil: 'pale-oil' }[p.kind]}`} />}<span>{p.name.replace(/^Pale Oil, (.)/, (_, c: string) => c.toUpperCase())}{(NEEDS[p.id].also?.length ?? 99) < 24 && <small>{NEEDS[p.id].also}</small>}</span></a></li>; })}</ul></div>}
        {s.go && <Key small href={s.go[1]} end="go">{s.go[0]}</Key>}
      </div>
    </li>)}</ol>
  );
}

export function Runs() {
  const tabs = useWhich(), [which] = tabs, hk = which === 'hk';
  return (
    <HkPage tabs={tabs} checked="2026-12-30" title="Steel Soul and speedruns" intro="One life, or against the clock. The whole road step by step, with the map, the fights and what to pick up on the way." sources={RUN_SOURCES} noButtons noSpoilers>
      <Section id="steel" title="One life" sub={hk ? 'When you die, the save is gone. The mode opens after you finish the game once.' : 'When you die, the save is gone. The mode opens after you finish the game once, or right away with a code.'}>
        {!hk && <div className="aa-box hk-code"><h3>The code</h3><p>Open Extras in the main menu and press these. The screen flashes white. Then start a new game and choose Steel Soul.</p><ol aria-label={CODE.join(', ')}>{CODE.map((k, i) => <li key={i} title={k}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={ARROW[k]} /></svg></li>)}</ol></div>}
        <ul className="hk-cards" key={which}>{RULES[which].map(([art, name, text]) => <li key={name} className="aa-box"><span className="hk-face"><Art id={art} /></span><div><h3>{name}</h3><p>{text}</p></div></li>)}</ul>
      </Section>
      <Section id="plan" title="The road" sub="The shortest way to the end most first runs take. Against the clock? Then leave out what is only within reach."><Road key={which} which={which} /></Section>
      <Section id="fast" title="What you can earn" sub="The clock only runs while you play. Quit to the menu when you need a break."><ul className="hk-times">{TIMES[which].map(([name, title, text]) => { const c = cup(which, name); return <li key={name} className="aa-box">{c.pic}<div><h3>{title}</h3><p>{text}</p><small>{c.share}% of Steam players</small></div></li>; })}</ul></Section>
    </HkPage>
  );
}
