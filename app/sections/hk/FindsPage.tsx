// The 46 grubs and the 30 lost fleas: a still of each spot, how to get there, and its part of the video, played in the card. Words in findData.ts, places from the map.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { withBase } from '~/shell/paths';
import { clock, Icon, Key, mapLink, None, Seg, useTicks } from '~/sections/aaa';
import { HK, type Which } from './data';
import { FIND_SOURCES, FINDS, groupsOf, PICKS, REWARDS, SIDE, WAYS, type Find } from './findData';
import { Art, HkPage, useWhich } from './HkPage';
import { PINS } from './mapData';
import { pinOf } from './Spot';

const SAY = { hk: { one: 'grub', many: 'grubs', by: 'Pargoat', video: 'x_Gj8pYRRbA' }, ss: { one: 'flea', many: 'fleas', by: 'HarryNinetyFour', video: '_2_5HuGc0TM' } } as const;
const FACE = new Map([['Simple Key', 'item-simple-key'], ...[...PINS.hk, ...PINS.ss].filter(p => p.kind === 'ability' || p.kind === 'key').map(p => [p.name, p.pic?.match(/([^/]+)\.webp$/)?.[1]] as const)]);

/** One ability with its picture. "Act 2" has none. */
const Power = ({ name }: { name: string }) => <span>{FACE.get(name) && <Art id={FACE.get(name)!} />}{name}</span>;

/** What you need for a card, each with its picture. `children`: said when that is nothing. */
export const NeedList = ({ needs, easier, children }: { needs: readonly (readonly string[])[]; easier?: string; children: ReactNode }) => (
  <div className="hk-find-n">{needs.length ? <><b>You need</b><ul>{needs.map(g => <li key={g.join()}>{g.map((n, i) => <span key={n}>{i > 0 && <em>or</em>}<Power name={n} /></span>)}</li>)}</ul></> : <b>{children}</b>}{easier && <p>Easier with <Power name={easier} /></p>}</div>
);

const YOUTUBE = 'https://www.youtube-nocookie.com';
/** One part of the video in the place of the picture. The picture stays until it plays, and `done` brings it back at the end. */
export function Clip({ id, f, title, done }: { id: string; f: { at: number; end: number }; title: string; done: () => void }) {
  const [ready, setReady] = useState(false), frame = useRef<HTMLIFrameElement>(null), end = useRef(done); end.current = done;
  useEffect(() => {
    const heard = (e: MessageEvent) => {
      if (e.origin !== YOUTUBE || e.source !== frame.current?.contentWindow || typeof e.data !== 'string') return;
      let state: unknown; try { const d = JSON.parse(e.data); state = d.event === 'onStateChange' ? d.info : d.info?.playerState; } catch { return; }
      if (state === 1) setReady(true); else if (state === 0) end.current();
    };
    const t = setTimeout(() => setReady(true), 6000); // it may wait for a tap of its own, or say why it can't play
    addEventListener('message', heard); return () => { clearTimeout(t); removeEventListener('message', heard); };
  }, []);
  return <><iframe ref={frame} className={ready ? 'is-on' : ''} title={title} onLoad={() => frame.current?.contentWindow?.postMessage('{"event":"listening"}', YOUTUBE)} src={`${YOUTUBE}/embed/${id}?start=${f.at}&end=${f.end}&autoplay=1&rel=0&playsinline=1&enablejsapi=1`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />{!ready && <i className="hk-find-w" role="status" aria-label="The clip is loading" />}</>;
}

function Row({ f, which, on, play }: { f: Find; which: Which; /** Its clip is the one that plays. */ on: boolean; play: (id: string) => void }) {
  const t = useTicks(), p = pinOf(f.id), has = t.has(f.id), say = SAY[which], needs = groupsOf(f.needs ?? String(p.needs ?? '')), easier = f.easier ?? String(p.how).match(/Easier with ([^.]+)\./)?.[1];
  const pic = <img src={withBase(`/aaa/hollow-knight/finds/${f.id}.webp`)} alt="" loading="lazy" decoding="async" width="1120" height="560" style={{ objectPosition: SIDE[f.id] }} />, no = <b className="hk-find-no">{say.one} {f.n}/{FINDS[which].length}</b>;
  return (
    <li id={f.id} className={'aa-box' + (has ? ' is-done' : '')}>
      {on ? <div className="hk-find-p is-on">{pic}<Clip id={say.video} f={f} title={`${f.name}, ${f.area}, by ${say.by}`} done={() => play('')} /></div>
        : <button type="button" className="hk-find-p" onClick={() => play(f.id)} aria-label={`Play the clip here, ${clock(f.end - f.at)}: ${say.one} ${f.n}, ${f.name}, ${f.area}`}>{pic}{no}<i className="hk-find-go"><Icon n="play" /></i><em>{clock(f.end - f.at)}</em></button>}
      <div>
        <header><h4>{f.name}</h4><small>{f.ways.map((w, i) => (i ? WAYS[w].toLowerCase() : WAYS[w])).join(', ')}</small></header>
        <p>{f.how}</p>
        <NeedList needs={needs} easier={easier}>You need no ability for this one.</NeedList>
        <footer><Key small className="hk-find-play" icon={on ? 'x' : 'play'} onClick={() => play(on ? '' : f.id)}>{on ? 'Stop' : 'Play'}</Key><Key small icon="pin" href={mapLink(HK, f.id)}>Map</Key><Key small icon={has ? 'check' : undefined} className={'hk-find-got' + (has ? ' is-done' : '')} pressed={has} onClick={() => t.toggle(f.id)} label={`${has ? 'Done' : 'Mark as done'}: ${f.name}, ${f.area}`}>{has ? 'Done' : 'Mark as done'}</Key></footer>
      </div>
    </li>
  );
}

function Book({ which }: { which: Which }) {
  const t = useTicks(), all = FINDS[which], n = t.count(all.map(f => f.id)), say = SAY[which], gifts = REWARDS[which], next = gifts.find(g => g[0] > n);
  const [way, setWay] = useState<'' | keyof typeof PICKS>(''), [area, setArea] = useState(''), [left, setLeft] = useState(false), [on, play] = useState(''), top = useRef<HTMLDivElement>(null), was = useRef('');
  const areas = [...new Set(all.map(f => f.area))], ways = (Object.keys(PICKS) as (keyof typeof PICKS)[]).filter(k => all.some(f => f.ways.some(w => (PICKS[k] as readonly string[]).includes(w))));
  const shown = all.filter(f => (!way || f.ways.some(w => (PICKS[way] as readonly string[]).includes(w))) && (!area || f.area === area) && (!left || !t.has(f.id)));
  // the row of keys stays on screen on PC: a new pick far down the list starts at its top
  useEffect(() => { const now = way + area + left; if (was.current && was.current !== now && top.current!.getBoundingClientRect().top < 0) top.current!.scrollIntoView(); was.current = now; }, [way, area, left]);
  return (
    <div className="hk-finds">
      <section className="aa-box hk-prize">
        <h3>{which === 'hk' ? 'What you get for saving grubs' : 'What you get for saving fleas'}</h3>
        <p>{which === 'hk' ? 'These are your rewards. Free enough grubs, then visit the Grubfather in the Forgotten Crossroads, and he gives you the next one.' : 'These are your rewards. Free enough fleas, and the flea caravan gives you something or travels on to a new place.'}</p>
        <header><p><b>{n}</b> of {all.length} {say.many} done</p><p>{next ? <>Next reward in {next[0] - n} {next[0] - n === 1 ? say.one : say.many}: <strong>{next[1]}</strong></> : `You have every reward`}</p></header>
        <ol>{gifts.map(([at, what, art], i) => { const from = gifts[i - 1]?.[0] ?? 0; return <li key={at} className={n >= at ? 'is-in' : ''}><i><u style={{ transform: `scaleX(${Math.min(1, Math.max(0, (n - from) / (at - from)))})` }} /></i><Art id={art} /><p><b>{at}<em> {say.many}</em></b><span>{what}</span></p></li>; })}</ol>
      </section>
      <aside className="aa-box hk-find-by">
        <i><Icon n="play" /></i>
        <p><b>All videos and their pictures are by {say.by}</b><span>If a clip helped you, subscribe to say thanks. <a href={`https://www.youtube.com/watch?v=${say.video}`} target="_blank" rel="noopener">Watch the full video</a></span></p>
        <Key small end="ext" href={`https://www.youtube.com/@${say.by}`} label={`${say.by} on YouTube, opens a new tab`}>Visit the channel</Key>
      </aside>
      <div ref={top} className="hk-find-top" />
      <div className="hk-find-bar">
        <Seg label={`How you get the ${say.one}`} items={[['', 'All'], ...ways.map(w => [w, WAYS[w]] as const)]} value={way} pick={setWay} />
        <label><select aria-label="Area" value={area} onChange={e => setArea(e.target.value)}><option value="">All areas</option>{areas.map(a => <option key={a}>{a}</option>)}</select><Icon n="chev" /></label>
        <Key pressed={left} onClick={() => setLeft(!left)}>Hide done</Key>
      </div>
      {shown.length ? areas.filter(a => shown.some(f => f.area === a)).map(a => { const of = all.filter(f => f.area === a).map(f => f.id); return (
        <section key={a} className="hk-board"><h3>{a}<small>{t.count(of)} of {of.length}</small></h3><ul className="hk-find">{shown.filter(f => f.area === a).map(f => <Row key={f.id} f={f} which={which} on={on === f.id} play={play} />)}</ul></section>
      ); }) : <None clear={() => { setWay(''); setArea(''); setLeft(false); }}>{left ? `No ${say.one} left here.` : 'Nothing fits that.'}</None>}
    </div>
  );
}

export function Finds() {
  const tabs = useWhich(), [which] = tabs;
  return (
    <HkPage tabs={tabs} checked="2026-12-30" title={which === 'hk' ? 'All 46 grubs' : 'All 30 lost fleas'} intro={which === 'hk' ? 'Find each jar, break it, and the grub goes home to the Grubfather. He pays you for them. Each clip plays right in its card, and only the part you need.' : 'Find each flea, hit it free, and it goes back to the caravan. The caravan rewards you. Each clip plays right in its card, and only the part you need.'} sources={FIND_SOURCES[which]} noButtons noSpoilers>
      <Book key={which} which={which} />
    </HkPage>
  );
}
