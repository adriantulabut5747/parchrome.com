// Shrine climbs. You see a gate in the game and open its map: find the same gate on ours, check the entrance, then follow the climb.
// The maps are the game's own (public/aaa/ghost-of-tsushima/shrines), `pin` and `near` say where the gate stands on them in %.
import { useEffect, useRef, useState } from 'react';
import { clock, forgetScroll, Icon, isCalm, Key, Seg, to, useTicks } from '~/sections/aaa';
import { withBase } from '~/shell/paths';
import { ART, GotPage, HOME, sources } from '../core';
import SHRINES from '../data/shrines.json';
import SRC from '../data/sources.json';

type Shrine = (typeof SHRINES)[number];
const REGIONS = ['Izuhara', 'Toyotama', 'Kamiagata', 'Iki Island'] as const;
type Region = (typeof REGIONS)[number];
const of = (r: Region) => SHRINES.filter(s => s.region === r), MAIN = SHRINES.filter(s => s.region !== 'Iki Island').map(s => s.id);
/** The entrances: Iki has only one, so it shares a row. */
const ROWS = [['Izuhara', of('Izuhara')], ['Toyotama', of('Toyotama')], ['Kamiagata and Iki Island', [...of('Kamiagata'), ...of('Iki Island')]]] as const;
const DIR = '/aaa/ghost-of-tsushima/', pic = (s: Shrine, what: 'gate' | 'map') => withBase(`${DIR}shrines/${s.id.replace('shinto-shrine-', '')}-${what}.webp`);
const PPX = { by: 'PowerPyx', id: 'u2ucCqsFlFY', href: 'https://www.youtube.com/@PowerPyx' }, ABYX = { by: 'Abyx Gaming', id: 'L0p5zkKpOuA', href: 'https://www.youtube.com/@AbyxGaming' };
const makerOf = (s: Shrine) => (s.region === 'Iki Island' ? ABYX : PPX);
/** A name goes above its gate where another gate stands right below it. */
const up = (x: Shrine) => SHRINES.some(y => y.region === x.region && y !== x && Math.abs(y.pin[0] - x.pin[0]) < 24 && y.pin[1] > x.pin[1] && y.pin[1] - x.pin[1] < 18);
const YOUTUBE = 'https://www.youtube-nocookie.com';
const Gate = () => <svg viewBox="0 0 48 48" aria-hidden="true"><path d="M2 4l10 3 12 1 12-1 10-3-2 7-7 2 3 32h-8l-2-25H18l-2 25H8l3-32-7-2z" /></svg>;

/** This shrine's part of the video. `from` is the second to jump to: a new one moves the clip that plays. */
function Climb({ s, from, now, done }: { s: Shrine; from: { t: number }; now: (t: number) => void; done: () => void }) {
  const [ready, setReady] = useState(false), frame = useRef<HTMLIFrameElement>(null), first = useRef(from), use = useRef({ now, done }), v = makerOf(s); use.current = { now, done };
  const say = (m: object) => frame.current?.contentWindow?.postMessage(JSON.stringify(m), YOUTUBE);
  useEffect(() => { if (from !== first.current) { say({ event: 'command', func: 'seekTo', args: [from.t, true] }); say({ event: 'command', func: 'playVideo', args: [] }); } }, [from]);
  useEffect(() => {
    const heard = (e: MessageEvent) => {
      if (e.origin !== YOUTUBE || e.source !== frame.current?.contentWindow || typeof e.data !== 'string') return;
      let d; try { d = JSON.parse(e.data); } catch { return; }
      const state = d.event === 'onStateChange' ? d.info : d.info?.playerState, t = d.info?.currentTime;
      if (state === 1) setReady(true);
      if (typeof t === 'number') use.current.now(t);
      if (state === 0 || t >= s.clip[1]) use.current.done(); // YouTube forgets its own end after a jump
    };
    const wait = setTimeout(() => setReady(true), 6000); // it may wait for a tap of its own, or say why it can't play
    addEventListener('message', heard); return () => { clearTimeout(wait); removeEventListener('message', heard); };
  }, [s]);
  return <><iframe ref={frame} className={ready ? 'is-on' : ''} title={`${s.name}, the whole climb, by ${v.by}`} onLoad={() => say({ event: 'listening' })} src={`${YOUTUBE}/embed/${v.id}?start=${first.current.t}&autoplay=1&rel=0&playsinline=1&enablejsapi=1`} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />{!ready && <i className="got-sh-wait" role="status" aria-label="The clip is loading" />}</>;
}

function Book() {
  const t = useTicks(), [id, setId] = useState(''), [from, setFrom] = useState<{ t: number } | null>(null), [at, setAt] = useState(0), gate = useRef<HTMLDivElement>(null), top = useRef<HTMLDivElement>(null);
  const s = SHRINES.find(x => x.id === id) ?? SHRINES.find(x => !t.has(x.id)) ?? SHRINES[0], region = s.region as Region, n = SHRINES.indexOf(s), next = SHRINES[n + 1], prev = SHRINES[n - 1], has = t.has(s.id), maker = makerOf(s), main = t.count(MAIN);
  const step = from ? s.steps.findLastIndex(x => at >= Number(x[0])) : -1;
  const show = (x: Shrine, go?: 'gate' | 'top') => {
    setId(x.id); setFrom(null); history.replaceState(history.state, '', '#' + x.id);
    if (go) requestAnimationFrame(() => (go === 'gate' ? gate : top).current?.scrollIntoView({ block: go === 'gate' ? 'nearest' : 'start', behavior: isCalm() ? 'auto' : 'smooth' }));
  };
  const play = (sec: number) => { setFrom({ t: sec }); setAt(sec); };
  useEffect(() => { // #shinto-shrine-iki-1 from another page
    const go = () => { const x = SHRINES.find(y => '#' + y.id === location.hash); if (x) { forgetScroll(); setId(x.id); setFrom(null); t = window.setTimeout(() => top.current?.scrollIntoView(), 300); } }; // once the page has settled
    let t = 0; go(); addEventListener('hashchange', go); return () => { clearTimeout(t); removeEventListener('hashchange', go); };
  }, []);
  return (
    <div className="got-sh">
      <p className="got-sh-what">A shrine is a short climb to a gate on a hilltop. Pray there and you get a strong charm and 1 wax wood. <b>{main < 16 ? `${main} of 16 done. All 16 give the trophy Favor of the Kami.` : 'All 16 done. The trophy Favor of the Kami is yours.'}</b></p>

      <div ref={top} className="got-sh-find">
        <section className="aa-box got-sh-map" aria-label="Find it on the map">
          <h2><i>1</i>Find the gate on your map</h2>
          <Seg label="Region" items={REGIONS.map(r => [r, <>{r === 'Iki Island' ? 'Iki' : r}<small>{t.count(of(r).map(x => x.id))}/{of(r).length}</small></>] as const)} value={region} pick={r => show(of(r).find(x => !t.has(x.id)) ?? of(r)[0])} />
          <div className="got-sh-land">
            <img src={withBase(`${DIR}shrines/map-${region.split(' ')[0].toLowerCase()}.webp`)} alt={`${region} on the game’s own map`} width="900" height="845" decoding="async" />
            {of(region).map(x => <button key={x.id} type="button" aria-pressed={x === s} aria-label={x.name + (t.has(x.id) ? ', done' : '')} data-done={t.has(x.id) || undefined} data-up={up(x) || undefined} data-side={x.pin[0] > 66 ? 'left' : x.pin[0] < 30 ? 'right' : undefined} style={{ left: x.pin[0] + '%', top: x.pin[1] + '%' }} onClick={() => show(x, 'gate')}>{t.has(x.id) ? <Icon n="check" /> : <Gate />}<span>{x.name.replace(' Shrine', '')}</span></button>)}
          </div>
          <p>This is the game’s own map, north at the top. Tap a gate.</p>
        </section>

        <section className="aa-box got-sh-gate" aria-label="Check the entrance" aria-live="polite">
          <h2><i>2</i>Is this the entrance?</h2>
          <div ref={gate} className="got-sh-pic"><img key={s.id} src={pic(s, 'gate')} alt={s.look} width="1120" height="560" decoding="async" /></div>
          <h3>{s.name}{has && <em><Icon n="check" />Done</em>}</h3>
          <p>{s.look}</p>
          <div className="got-sh-near">
            <div><img key={s.id} src={pic(s, 'map')} alt={`Up close on the game’s map: ${s.at}`} width="640" height="400" decoding="async" /><i style={{ left: s.near[0] + '%', top: s.near[1] + '%' }} /></div>
            <dl>
              <div><dt>Where</dt><dd>{s.at}</dd></div>
              <div><dt>You need</dt><dd>{!s.hook ? 'Nothing. You can climb it from the start.' : region === 'Izuhara' ? <>The grapple, from the story tale <b>The Iron Hook</b>.</> : 'The grapple. The story gives it to you before you get here.'}{region === 'Iki Island' && ' And the Iki Island expansion.'}</dd></div>
            </dl>
          </div>
        </section>
      </div>

      <section className="aa-box got-sh-climb" aria-label="The climb">
        <h2><i>3</i>Climb it</h2>
        <div className="got-sh-clip">
          <div className="got-sh-pic is-wide"><img key={s.id} src={withBase(`${DIR}g/${s.id}.webp`)} alt={`${s.name} at the top`} width="1100" height="619" loading="lazy" decoding="async" />
            {from ? <Climb key={'clip-' + s.id} s={s} from={from} now={setAt} done={() => setFrom(null)} /> : <button type="button" onClick={() => play(s.clip[0])} aria-label={`Play the climb of ${s.name} here, ${clock(s.clip[1] - s.clip[0])}`}><i><Icon n="play" /></i><em>{clock(s.clip[1] - s.clip[0])}</em></button>}
          </div>
          <p>Video by <a {...to(maker.href)}>{maker.by}</a></p>
          <div className="got-sh-get"><b>At the top you get</b><p><strong>{s.charm}</strong> <small>{s.kind} charm</small></p><p>{s.effect}</p></div>
        </div>
        <div className="got-sh-way">
          <p>Stuck? Tap a step and the clip jumps there.</p>
          <ol>{s.steps.map(([sec, what], i) => <li key={sec}><button type="button" aria-current={i === step ? 'step' : undefined} onClick={() => play(Number(sec))}><b>{i + 1}</b><span>{what}</span><small><Icon n="play" />{clock(Number(sec) - s.clip[0])}</small></button></li>)}</ol>
        </div>
        <footer>
          <Key small onClick={() => prev && show(prev, 'top')} disabled={!prev}>Back</Key>
          <Key small icon={has ? 'check' : undefined} className={'got-sh-done' + (has ? ' is-done' : '')} pressed={has} onClick={() => { setId(s.id); t.toggle(s.id); }} label={`${has ? 'Done' : 'Mark as done'}: ${s.name}`}>{has ? 'Done' : 'Mark as done'}</Key>
          <Key small end="go" onClick={() => next && show(next, 'top')} disabled={!next} label={next ? `Next: ${next.name}` : 'Next'}>Next</Key>
        </footer>
      </section>

      <section className="got-sh-all" aria-label="Every entrance">
        <h2>Not on your map yet? Find it by its entrance</h2>
        <p>All 17 entrances. Tap the one you are standing at.</p>
        {ROWS.map(([name, list]) => <div key={name}><h3>{name}<small>{t.count(list.map(x => x.id))} of {list.length}</small></h3>
          <ul>{list.map(x => <li key={x.id}><button type="button" className="aa-box" aria-pressed={x === s} data-done={t.has(x.id) || undefined} onClick={() => show(x, 'top')}><img src={pic(x, 'gate')} alt="" width="1120" height="560" loading="lazy" decoding="async" /><b>{x.name}{t.has(x.id) && <Icon n="check" />}</b><span>{x.look}</span></button></li>)}</ul></div>)}
      </section>

      <aside className="aa-box got-sh-by">
        <p><b>The videos, maps and entrance pictures are by PowerPyx, and by Abyx Gaming for Iki</b><span>If a clip helped you, subscribe to say thanks. Every charm is also on <a {...to(`${HOME}/tools/armor#charms`)}>Armor &amp; Charms</a>.</span></p>
        <div><Key small end="ext" href={PPX.href} label="PowerPyx on YouTube, opens a new tab">PowerPyx</Key><Key small end="ext" href={ABYX.href} label="Abyx Gaming on YouTube, opens a new tab">Abyx Gaming</Key></div>
      </aside>
    </div>
  );
}

export const Shrines = () => (
  <GotPage noButtons noSpoilers title="Shrine climbs" art={ART('shrines')} checked="2026-12-31" intro="Found a gate and don’t know its name? Match it on the map, and get the way up and the charm at the top." sources={sources(SRC.shrines)}>
    <Book />
  </GotPage>
);
