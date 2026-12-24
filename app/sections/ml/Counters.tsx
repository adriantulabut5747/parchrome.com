// Pick the hero you are facing and see who beats them, by how much, and why.
import { useState } from 'react';
import { BEST, H, pick, plays, ranked, type By } from './data';
import { beats, losesTo, tips } from './pairs';
import { Arrow, Face, heroLink, KindTabs, splash, Tabs } from './parts';
import { useBackUp, useLook } from './useLook';
import { Chooser, Lanes, plus, Top, useHero } from './tools';

const FIRST = ranked(pick, BEST)[0], ROWS = 8;
export function Counters() {
  const [foe, setFoe] = useHero(FIRST), [by, setBy] = useState<By>('lane'), [kind, setKind] = useState('All');
  const look = useLook(), up = useBackUp<HTMLDivElement>(look, kind), [side, setSide] = useState<'up' | 'down'>('up');
  const good = losesTo(foe), bad = beats(foe), n = H[foe].n, top = good[0];
  const max = Math.max(good[0]?.[1] ?? 1, bad[0]?.[1] ?? 1);
  // the chosen lane comes first and the rest stay below it, dimmed, so the list never changes its height
  const List = ({ list, up }: { list: [number, number][]; up?: boolean }) => {
    const mine = list.filter(x => plays(x[0], kind)), rows = [...mine, ...list.filter(x => !plays(x[0], kind))].slice(0, mine.length ? ROWS : ROWS - 1);
    return <ol className={'cp-list' + (up ? ' is-up' : '')} key={kind}>{!mine.length && <li className="cp-none">Nobody in this {by} stands out.</li>}{rows.map(([i, v]) => (
      <li key={i} className={plays(i, kind) ? '' : 'is-off'}><a href={heroLink(i)}><Face i={i} s={52} /><span><b>{H[i].n}</b><small><Lanes i={i} /></small></span><u aria-hidden="true"><i style={{ width: (v / max) * 100 + '%' }} /></u><em className="mb-num">{plus(up ? v : -v)}</em></a></li>
    ))}</ol>;
  };
  return (
    <div className="mb" data-look={look}>
      <Top title="Counter picks" art="Khufra" sub="Choose the enemy hero. You get the heroes that beat them and the ones to leave at home."
        say={top ? <span key={foe}>Bring {H[top[0]].n}. That is {top[1].toFixed(1)} more wins in every 100 when {n} is on the other side.</span> : 'Nobody stands out against this one.'}>
        <Chooser label="Enemy hero" hint="Enemy hero" value={foe} on={setFoe} />
      </Top>
      <section className="cp" aria-label={`Counters to ${n}`}>
        <div className="cp-foe mb-box" aria-live="polite"><div className="hc-pic"><img key={foe} src={splash(foe)} alt="" width="460" height="460" /><h2>{n}</h2><p>{H[foe].r.join(', ')}<Lanes i={foe} /></p></div><h3>How to beat {n}</h3><p>{tips[foe][0]}</p><a className="mb-key" href={heroLink(foe)}>See their guide<Arrow /></a></div>
        <div className="cp-main" ref={up}>
          <div className="cp-bar">{look === 'a' && <Tabs label="Which list" items={[['up', 'Pick these'], ['down', 'Leave at home']]} value={side} on={setSide} className="cp-side" />}<KindTabs by={by} setBy={setBy} value={kind} on={setKind} /></div>
          <div className="cp-two" data-side={side}>
            <div><h2>Pick one of these</h2><List list={good} up /></div>
            <div><h2>Leave these at home</h2><List list={bad} /></div>
          </div>
          <p className="tl-note">The number is how many more or fewer of 100 matches the hero wins against {n} than it usually does. From Moonton’s last 30 days, all ranks. Tap a hero for its guide.</p>
        </div>
      </section>
    </div>
  );
}
