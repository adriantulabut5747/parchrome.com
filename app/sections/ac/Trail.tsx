// Pick what you want and get the way to it: buttons with how far you are, then one step after the other with ticks, and the next step
// with its video beside the list, where it stays while you scroll. Used for the gear of Valhalla and Odyssey.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { withBase } from '~/shell/paths';
import { forgetScroll, Icon, isCalm, Key, Section, useStored, useTicks, VideoAt } from '~/sections/aaa';
import './ac.css';

export interface Leg { /** Kept with the visitor's ticks: never rename one. */ id: string; name: string; where: string; /** Power or level to have. */ power?: number; how?: string; at?: readonly [id: string, second: number, by: string] }
export interface Hunt { id: string; name: string; group: string; /** What it does, in one line. */ gives: string; /** When you can do it. */ when: string; tip?: string; /** Its picture on the button. */ pic?: string; /** What it is, on the button in place of `when`. */ what?: string; legs: readonly Leg[] }

export function Trail({ hunts, store, power, steps = 'steps', have: got = 'You have it', more, first, full }: { hunts: readonly Hunt[]; /** Where the pick is kept. */ store: string; /** The word before a leg's number. */ power: string; /** What the legs are: "pieces". */ steps?: string; have?: string; /** Something of its own under a leg. */ more?: (l: Leg) => ReactNode; /** The group with big pictures on top; every other one then goes under the steps. */ first?: string; /** A page of its own for one of them, in place of the plain steps. */ full?: (h: Hunt) => ReactNode }) {
  const [id, save] = useStored(store, hunts[0].id), [at, look] = useState(''), t = useTicks(), box = useRef<HTMLDivElement>(null), way = useRef<HTMLDivElement>(null), groups = [...new Set(hunts.map(h => h.group))];
  const h = hunts.find(x => x.id === id) ?? hunts[0], have = t.count(h.legs.map(l => l.id)), next = h.legs.find(l => !t.has(l.id)), on = h.legs.find(l => l.id === at) ?? next ?? h.legs[h.legs.length - 1];
  // a piece without a video of its own belongs to the one before it: the video shows the whole set
  const clip = on.at ?? h.legs.slice(0, h.legs.indexOf(on)).reverse().find(l => l.at)?.at ?? h.legs.find(l => l.at)?.at;
  const go = (e: HTMLElement | null) => { if (e && (e.getBoundingClientRect().top < 90 || e.getBoundingClientRect().top > innerHeight * 0.7)) e.scrollIntoView({ block: 'start', behavior: isCalm() ? 'auto' : 'smooth' }); };
  const pick = (x: string) => { save(x); look(''); requestAnimationFrame(() => go(way.current)); };
  // ?want=pirate opens the page on that one
  useEffect(() => { const want = new URLSearchParams(location.search).get('want'); if (hunts.some(x => x.id === want)) { forgetScroll(); pick(want!); } }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const list = (of: readonly Hunt[]) => <ul>{of.map(x => { const n = t.count(x.legs.map(l => l.id)); return (
          <li key={x.id}><button type="button" aria-pressed={x.id === h.id} onClick={() => pick(x.id)}>{x.pic && <img src={withBase(x.pic)} alt="" decoding="async" />}<b>{x.name}</b><small>{n === x.legs.length ? got : n ? `${n} of ${x.legs.length} ${steps}` : x.what ?? x.when}</small><i aria-hidden="true"><u style={{ transform: `scaleX(${n / x.legs.length})` }} /></i></button></li>); })}</ul>;
  const own = full?.(h);
  return (
    <>
      <Section id="want" title="What do you want?">
        {first ? <div className="ac-wants is-big">{list(hunts.filter(x => x.group === first))}</div> : groups.map(g => <div key={g} className="ac-wants"><h3>{g}</h3>{list(hunts.filter(x => x.group === g))}</div>)}
      </Section>
      {own ? <div ref={way} className="ac-own">{own}</div> : <Section id="way" title={h.name} sub={h.gives}>
        <div className="ac-trail" ref={way}>
          <div className="aa-box ac-trail-now" ref={box}>
            <div aria-live="polite"><small>{!next ? 'Done' : on === next ? 'Your next step' : 'You are looking at'}</small><h3>{next || on.id === at ? on.name : 'It is yours'}</h3><p>{next || on.id === at ? on.where : 'Every step is ticked.'}</p></div>
            {clip && <VideoAt key={clip[0] + clip[1]} id={clip[0]} at={clip[1]} by={clip[2]} title={on.at ? on.name : h.name} />}
            {h.tip && <p className="ac-trail-tip">{h.tip}</p>}
          </div>
          <div>
            <p className="ac-build-n"><b>{have} of {h.legs.length} {steps}</b><span>{h.when}</span></p>
            <ol className="ac-legs">{h.legs.map((l, i) => { const done = t.has(l.id); return (
              <li key={l.id} data-done={done || undefined} data-next={l === next || undefined}>
                <button type="button" className="ac-leg-n" aria-pressed={done} aria-label={`Done: ${l.name}`} onClick={() => { look(''); t.toggle(l.id); }}>{done ? <Icon n="check" /> : i + 1}</button>
                <div><h4>{l.name}{l.power && <em>{power} {l.power}</em>}</h4><p className="ac-leg-at">{l.where}</p>{l.how && <p>{l.how}</p>}{more?.(l)}</div>
                {l.at && <Key small icon="play" pressed={on === l} onClick={() => { look(l.id); go(box.current); }} label={`Show the video: ${l.name}`}>Show</Key>}
              </li>); })}
            </ol>
          </div>
        </div>
      </Section>}
      {first && <Section id="more" title="More weapons and armor"><div className="ac-wants is-pics">{list(hunts.filter(x => x.group !== first))}</div></Section>}
    </>
  );
}
