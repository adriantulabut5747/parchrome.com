// Legendary Gear: pick what you want and get the way to it, one step after the other. The next step and its video stay beside the list.
import { useRef, useState } from 'react';
import { Icon, isCalm, Key, Section, to, useStored, useTicks, VideoAt } from '~/sections/aaa';
import { AcPage } from '../core';
import { HUNTS } from './hunts';
import { ORDER } from './order';

const yt = (id: string) => 'https://www.youtube.com/watch?v=' + id, PP = 'https://www.powerpyx.com/assassins-creed-valhalla-', GROUPS = [...new Set(HUNTS.map(h => h.group))];
export function Gear() {
  const [id, save] = useStored('pc-aaa-ac-va-hunt', HUNTS[0].id), [at, look] = useState(''), t = useTicks(), box = useRef<HTMLDivElement>(null), way = useRef<HTMLDivElement>(null);
  const h = HUNTS.find(x => x.id === id) ?? HUNTS[0], have = t.count(h.legs.map(l => l.id)), next = h.legs.find(l => !t.has(l.id)), on = h.legs.find(l => l.id === at) ?? next ?? h.legs[h.legs.length - 1];
  // a piece without a video of its own belongs to the one before it: the video shows the whole set
  const clip = on.at ?? h.legs.slice(0, h.legs.indexOf(on)).reverse().find(l => l.at)?.at ?? h.legs.find(l => l.at)?.at, killed = t.count(ORDER.map(o => o.id));
  const go = (e: HTMLElement | null) => { if (e && (e.getBoundingClientRect().top < 90 || e.getBoundingClientRect().top > innerHeight * 0.7)) e.scrollIntoView({ block: 'start', behavior: isCalm() ? 'auto' : 'smooth' }); };
  const pick = (x: string) => { save(x); look(''); requestAnimationFrame(() => go(way.current)); };
  return (
    <AcPage game="valhalla" checked="2026-12-28" title="Legendary gear" art={5} at="50% 38%" noButtons noSpoilers intro="Pick what you want to own. You get every step in order, the power you need, the video of each place, and what comes next."
      sources={[['PowerPyx, all gear', PP + 'all-gear-locations-weapons-armor/'], ['PowerPyx, Mjolnir', PP + 'how-to-get-mjolnir-thors-hammer/'], ['PowerPyx, Excalibur', PP + 'how-to-get-excalibur/'], ['JorRaptor, all armor sets', yt('M8j_vI5qSJo')], ['HarryNinetyFour, Excalibur', yt('6T-QBG1Z6Ec')], ['Arekkz Gaming, Mjolnir', yt('fDq_Kif0kek')], ['Legacy Gaming, Gungnir', yt('E8A8qzCsA9Q')], ['pulpytonight, Noden’s Arc', yt('UqCyJ7EjmTs')], ['PowerPyx, Dublin Champion', PP + 'how-to-get-dublin-champion-armor-set/'], ['PowerPyx, Reaper', PP + 'how-to-get-reaper-armor-set/']]}>
      <Section id="want" title="What do you want?">
        {GROUPS.map(g => <div key={g} className="ac-wants"><h3>{g}</h3><ul>{HUNTS.filter(x => x.group === g).map(x => { const n = t.count(x.legs.map(l => l.id)); return (
          <li key={x.id}><button type="button" aria-pressed={x.id === h.id} onClick={() => pick(x.id)}><b>{x.name}</b><small>{n === x.legs.length ? 'You have it' : n ? `${n} of ${x.legs.length} steps` : x.when}</small><i aria-hidden="true"><u style={{ transform: `scaleX(${n / x.legs.length})` }} /></i></button></li>); })}</ul></div>)}
      </Section>
      <Section id="way" title={h.name} sub={h.gives}>
        <div className="ac-trail" ref={way}>
          <div className="aa-box ac-trail-now" ref={box}>
            <div aria-live="polite"><small>{!next ? 'Done' : on === next ? 'Your next step' : 'You are looking at'}</small><h3>{next || on.id === at ? on.name : 'It is yours'}</h3><p>{next || on.id === at ? on.where : 'Every step is ticked.'}</p></div>
            {clip && <VideoAt key={clip[0] + clip[1]} id={clip[0]} at={clip[1]} by={clip[2]} title={on.at ? on.name : h.name} />}
            {h.tip && <p className="ac-trail-tip">{h.tip}</p>}
          </div>
          <div>
            <p className="ac-build-n"><b>{have} of {h.legs.length} steps</b><span>{h.when}</span></p>
            <ol className="ac-legs">{h.legs.map((l, i) => { const done = t.has(l.id); return (
              <li key={l.id} data-done={done || undefined} data-next={l === next || undefined}>
                <button type="button" className="ac-leg-n" aria-pressed={done} aria-label={`Done: ${l.name}`} onClick={() => { look(''); t.toggle(l.id); }}>{done ? <Icon n="check" /> : i + 1}</button>
                <div><h4>{l.name}{l.power && <em>Power {l.power}</em>}</h4><p className="ac-leg-at">{l.where}</p>{l.how && <p>{l.how}</p>}
                  {l.id === 'gear-thor-cloak' && <a {...to('/assassins-creed/valhalla/the-order')}>{killed} of {ORDER.length} killed. Open the list<Icon n="go" /></a>}</div>
                {l.at && <Key small icon="play" pressed={on === l} onClick={() => { look(l.id); go(box.current); }} label={`Show the video: ${l.name}`}>Show</Key>}
              </li>); })}
            </ol>
          </div>
        </div>
      </Section>
    </AcPage>
  );
}
