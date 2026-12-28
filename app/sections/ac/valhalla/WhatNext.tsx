// What Next: set your power and see which regions fit, which wait, and what each one is worth going for.
import { Icon, Key, Section, Tips, useStored, useTicks } from '~/sections/aaa';
import { AcPage } from '../core';
import { plan, REGIONS, type Region } from './regions';

const MAX = 400;
export function WhatNext() {
  const [power, save] = useStored('pc-aaa-ac-va-power', 20), t = useTicks(), { now, later, over } = plan(power, t.has), top = now.find(r => r.power) ?? now[0];
  const set = (n: number) => save(Math.min(MAX, Math.max(1, Math.round(n) || 1)));
  const Row = ({ r, wait }: { r: Region; wait?: boolean }) => { const done = t.has(r.id); return (
    <li className="ac-reg" data-top={r === top || undefined} data-wait={wait || undefined} data-done={done || undefined}>
      <button type="button" className="aa-tick" aria-pressed={done} aria-label={`Finished: ${r.name}`} onClick={() => t.toggle(r.id)}><Icon n="check" /></button>
      <div><h3>{r.name}{r === top && <small>Go here next</small>}</h3><p>{r.what}</p>{r.note && <p className="ac-reg-n">{r.note}</p>}</div>
      <span><b>{r.power || 'Any'}</b><small>{wait ? `${r.power - power} above you` : 'power'}</small></span>
    </li>); };
  return (
    <AcPage game="valhalla" checked="2026-12-28" title="What next" art={4} at="50% 42%" noButtons noSpoilers intro="Set your power and see where to go now, what waits there for you, and what is still too hard."
      sources={[['gamepressure, the order of regions', 'https://www.gamepressure.com/assassins-creed-valhalla/in-wich-order-explore-regions/zfdbde'], ['PowerPyx, trophy guide', 'https://www.powerpyx.com/assassins-creed-valhalla-trophy-guide-roadmap/'], ['Legacy Gaming, level up fast', 'https://www.youtube.com/watch?v=V3NnXa9QxBA'], ['JorRaptor, what I wish I knew', 'https://www.youtube.com/watch?v=Atm03ARH6KU']]}>
      <Section id="power" title="What is your power?" sub="It stands at the bottom of the skills menu. Tick a region when its story is finished.">
        <div className="aa-box ac-power">
          <label htmlFor="power">Your power</label>
          <div><Key icon="minus" label="10 less" onClick={() => set(power - 10)}>10</Key><input id="power" inputMode="numeric" value={power} onChange={e => set(+e.target.value.replace(/\D/g, '').slice(0, 3))} /><Key icon="plus" label="10 more" onClick={() => set(power + 10)}>10</Key></div>
          <input type="range" min={1} max={MAX} value={power} aria-label="Your power" onChange={e => set(+e.target.value)} style={{ '--at': `${((power - 1) / (MAX - 1)) * 100}%` } as React.CSSProperties} />
          <p><b>{over.length}</b> of {REGIONS.length} regions finished</p>
        </div>
      </Section>
      <Section id="now" title={now.length ? 'You can go there now' : 'Nothing at your level is left'} sub={now.length ? 'Up to 30 above your power is fine. More than that and every hit hurts.' : 'Do mysteries and gather wealth until the next region comes within reach.'}>
        {now.length > 0 && <ul className="ac-regs">{now.map(r => <Row key={r.id} r={r} />)}</ul>}
      </Section>
      {later.length > 0 && <Section id="later" title="Still too hard"><ul className="ac-regs">{later.map(r => <Row key={r.id} r={r} wait />)}</ul></Section>}
      {over.length > 0 && <Section id="over" title="Finished"><ul className="ac-regs">{over.map(r => <Row key={r.id} r={r} />)}</ul></Section>}
      <Section id="fast" title="Level up faster">
        <Tips tips={[
          ['One skill point is one power', 'So every point you find makes you stronger, whichever skill you spend it on.'],
          ['Blue dots give points too', 'Most mysteries take a few minutes, and each one pays in XP or a skill point. Do those that are on your way.'],
          ['The story alone gives 180', 'For the next hundred you need mysteries, wealth and artifacts.'],
          ['Reda’s contracts', 'New ones every day in Ravensthorpe. Take those close to where you are going anyway.'],
          ['Train your horse', 'Stamina and swimming, at any stable. You save hours over the whole game.'],
          ['Points in the wrong place?', 'The skills menu lets you take them all back and start over.'],
        ]} />
      </Section>
    </AcPage>
  );
}
