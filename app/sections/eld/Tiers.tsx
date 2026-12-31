// The boss tier list: the twenty big bosses hardest first, are you ready for one, how far other players got, the most fought ones and speedruns.
import { useRef, useState } from 'react';
import { withBase } from '~/shell/paths';
import { Icon, isCalm, Key, Page, Section, to, useSpoilers, useStored, useTicks, VideoAt } from '~/sections/aaa';
import { srcOf } from '~/sections/ac/Rows';
import { Hurts } from './bits';
import { BOSSES, KINDS } from './bossList';
import { ELD } from './data';
import { photoOf, STATUE } from './fightPics';
import { useLevel } from './Mine';
import { big, ENOUGH, FOUGHT, half, inTier, ready, ROAD, RUNS, SAY, sum, TIERS, tierOf, TRIES, type Big, type Votes } from './tierList';
import { OPEN, useVotes } from './tierVotes';

const SOURCES = [
  ['Steam: how many players have each achievement', 'https://steamcommunity.com/stats/1245620/achievements'], ['Game Informer: how often Malenia and Margit were fought', 'https://gameinformer.com/2023/03/20/elden-ring-players-have-attempted-to-beat-malenia-329-million-times'],
  ['Wccftech: the five most fought bosses', 'https://wccftech.com/elden-rings-malenia-boss-battle-was-attempted-over-300-million-new-infographic-reveals/'], ['GamerTweak: level for each area', 'https://gamertweak.com/recommended-level-elden-ring'],
  ['Prima Games: levels in the Land of Shadow', 'https://primagames.com/gaming/all-elden-ring-shadow-of-the-erdtree-recommended-level-guide-bosses-and-locations'],
] as const;
/** Where the face is, for pictures that get cropped. */
const FACE: Record<string, string> = { margit: '22% 40%', godrick: '60% 30%', radahn: '78% 50%', rykard: '60% 40%', maliketh: '72% 40%', malenia: '45% 25%', 'dancing-lion': '30% 35%', rellana: '55% 45%', messmer: '62% 15%', bayle: '45% 40%' };
const OWN: Record<string, string> = { margit: 'boss-margit2' }; // closer than the one on the Bosses page

const useName = () => { const [open] = useSpoilers(); return (b: Big) => (!open && b.veil) || b.n; };
/** A photo, or the boss's statue on its map. The two last bosses show a place until spoilers are on. */
function Face({ b }: { b: Big }) {
  const [open] = useSpoilers(), photo = photoOf(BOSSES.find(x => x.id === b.pin)!), cup = STATUE[b.slug], veiled = b.veil && (!open || !(photo || cup));
  const src = veiled ? `/aaa/elden-ring/photos/${b.dlc ? 'castle' : 'erdtree'}.webp` : srcOf(ELD, OWN[b.slug] ?? photo?.[0] ?? b.pin);
  return (
    <span className={'eld-tf' + (!veiled && !photo && cup ? ' is-cup' : '')}>
      <img src={withBase(src)} alt="" style={{ objectPosition: veiled ? undefined : FACE[b.slug] }} loading="lazy" decoding="async" />
      {!veiled && !photo && cup && <img src={withBase(srcOf(ELD, 'cup-' + cup))} alt="" width={64} height={64} loading="lazy" decoding="async" />}
    </span>
  );
}

/** Your level against the boss's, and against what others came with. */
function Ready({ b, all }: { b: Big; all: Votes | null }) {
  const [l, setL] = useLevel(), [bless, setBless] = useStored('pc-eld-blessing', 5), v = b.dlc ? bless : l.now, max = b.dlc ? 20 : 200, min = b.dlc ? 0 : 1;
  const set = (x: number) => { const n = Math.min(max, Math.max(min, x)); if (b.dlc) setBless(n); else setL(o => ({ ...o, now: n, want: Math.max(n + 1, o.want) })); };
  const what = b.dlc ? 'Your Scadutree blessing' : 'Your level', [say, why] = ready(b, v), said = all?.b[b.slug], won = Object.values(said?.lv ?? {});
  const step = b.dlc ? 1 : 10, keys = Object.keys(said?.lv ?? {}).map(Number), from = Math.min(...keys, Math.floor(b.lo / step)), bars = Array.from({ length: Math.max(...keys, Math.floor(b.hi / step)) - from + 1 }, (_, i) => said?.lv[from + i] ?? 0), top = Math.max(...bars);
  return (
    <>
      <div className="eld-ta">
        <h4>{what}</h4>
        <div className="eld-tl">
          <button type="button" aria-label="One less" disabled={v <= min} onClick={() => set(v - 1)}><Icon n="minus" /></button>
          <input type="range" aria-label={what} min={min} max={max} value={Math.min(v, max)} onChange={e => set(+e.target.value)} />
          <button type="button" aria-label="One more" disabled={v >= max} onClick={() => set(v + 1)}><Icon n="plus" /></button><output>{v}</output>
        </div>
        <div className="eld-say" role="status"><b>{say}</b><p>{why}</p></div>
      </div>
      {OPEN && <div className="eld-ta">
        <h4>What others needed</h4>
        {sum(won) < ENOUGH ? <small>Shown once {ENOUGH} people have answered.</small> : <>
          <small>{sum(said!.n) >= ENOUGH ? `Half of them needed ${half(said!.n) === '1' ? 'one try' : half(said!.n) === 'More' ? 'more than 40 tries' : `${half(said!.n).split(' ').pop()} tries or fewer`}` : 'Their level when they won'}</small>
          <div className="eld-hist" aria-hidden="true">{bars.map((n, i) => <i key={i} data-me={from + i === Math.floor(v / step) || undefined} style={{ height: `${6 + (94 * n) / top}%` }} />)}</div>
          <p className="eld-axis"><span>{b.dlc ? 'Blessing' : 'Level'} {from * step}</span><span>{(from + bars.length - 1) * step}</span></p>
        </>}
      </div>}
    </>
  );
}

function Vote({ b, v }: { b: Big; v: ReturnType<typeof useVotes> }) {
  const mine = v.of(b.slug), [l] = useLevel(), n = sum(v.all?.b[b.slug]?.t ?? []);
  return (
    <div className="eld-ta">
      <h4>How hard was it for you?</h4><small>{OPEN ? `S is the hardest. ${n ? `${n.toLocaleString('en-US')} ${n > 1 ? 'votes' : 'vote'} so far` : 'No votes yet'}` : 'S is the hardest. Voting opens soon, and yours is kept on this device until then.'}</small>
      <div className="eld-tv" role="group" aria-label="How hard was it for you?">{TIERS.map(t => <button key={t} type="button" data-t={t} aria-pressed={mine.t === t} aria-label={`${t}, ${SAY[t]}`} onClick={() => v.vote(b.slug, mine.t === t ? { t: undefined, lv: undefined, n: undefined } : { t })}>{t}</button>)}</div>
      {mine.t && <>
        <p className="eld-tq"><span>Your {b.dlc ? 'blessing' : 'level'} when you won</span><input type="number" inputMode="numeric" aria-label={`Your ${b.dlc ? 'blessing' : 'level'} when you won`} placeholder={String(b.dlc ? b.lo : l.now)} min={b.dlc ? 0 : 1} max={b.dlc ? 20 : 713} value={mine.lv ?? ''} onChange={e => v.vote(b.slug, { lv: e.target.value === '' ? undefined : Math.min(b.dlc ? 20 : 713, Math.max(0, Math.round(+e.target.value))) })} /></p>
        <p className="eld-tq"><span>How many tries?</span></p>
        <div className="eld-tv is-words" role="group" aria-label="How many tries?">{TRIES.map((t, i) => <button key={t} type="button" aria-pressed={mine.n === i} onClick={() => v.vote(b.slug, { n: mine.n === i ? undefined : i })}>{t}</button>)}</div>
      </>}
      <button type="button" className="eld-love" aria-pressed={v.fav === b.slug} onClick={() => v.love(b.slug)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7.500-4.600-7.500-10A4.300 4.300 0 0 1 12 7.300 4.300 4.300 0 0 1 19.500 10c0 5.400-7.500 10-7.500 10z" /></svg>{v.fav === b.slug ? 'Your favorite fight' : 'Make it my favorite fight'}</button>
    </div>
  );
}

/** How many players on Steam beat each one. Most beaten first; what you have behind you is lit. */
function Road({ v, go }: { v: Votes | null; go: (slug: string) => void }) {
  const name = useName(), t = useTicks(), [tap, setTap] = useStored('pc-eld-boss-far', ''), far = ROAD.findIndex(b => b.slug === tap), at = far >= 0 ? far : ROAD.findLastIndex(b => t.has(b.pin)), on = ROAD[at], next = ROAD[at + 1];
  return (
    <div className="aa-box eld-road">
      <div className="eld-cols">{ROAD.map((b, i) => (
        <button key={b.slug} type="button" data-t={tierOf(b, v)} data-off={(at >= 0 && i > at) || undefined} aria-pressed={i === at} style={{ '--w': b.pct } as React.CSSProperties} onClick={() => setTap(b.slug)}><span>{b.pct}%</span><Face b={b} /><b>{name(b)}</b></button>
      ))}</div>
      <div className="eld-told">
        <p role="status">{on ? <><b>{(100 - on.pct!).toFixed(1).replace('.0', '')}% of players on Steam have not beaten {name(on)}</b>{next ? `Next: ${name(next)}, beaten by ${next.pct}%` : 'No boss in this chart is beaten by fewer players'}</> : <><b>{(100 - ROAD[0].pct!).toFixed(1)}% of players on Steam never beat {name(ROAD[0])}, the first big boss</b></>}</p>
        {on && next && <Key onClick={() => go(next.slug)}>Am I ready for {name(next)}?</Key>}
      </div>
    </div>
  );
}

export function Tiers() {
  const v = useVotes(), name = useName(), [at, setAt] = useState('malenia'), box = useRef<HTMLDivElement>(null), b = big(at), k = KINDS[b.k];
  const go = (slug: string) => { setAt(slug); requestAnimationFrame(() => box.current?.scrollIntoView({ block: 'start', behavior: isCalm() ? 'auto' : 'smooth' })); };
  const moved = (b: Big) => { const now = tierOf(b, v.all), n = sum(v.all?.b[b.slug]?.t ?? []); return now !== b.ours ? `${TIERS.indexOf(now) < TIERS.indexOf(b.ours) ? 'Up' : 'Down'} from ${b.ours}` : n >= ENOUGH ? `${n.toLocaleString('en-US')} votes` : b.area; };
  const favs = Object.entries(v.all?.fav ?? {}).sort((a, b) => b[1] - a[1]).slice(0, 5), loved = sum(Object.values(v.all?.fav ?? {}));
  return (
    <Page game={ELD} className="eld-page" checked="2026-12-31" title="Boss tier list" art="/aaa/elden-ring/photos/night-dragon.webp" intro="The twenty big bosses, hardest first. See if you are ready for one, and how far other players got." sources={SOURCES} noButtons>
      <Section id="tiers" title="The hardest bosses" sub={OPEN ? `Tap one to check your level against it. The order is ours until ${ENOUGH} people have voted on a boss, then it is theirs.` : 'Tap one to check your level against it. This order is our own.'}>
        <div className="eld-tiers">{TIERS.map(t => { const list = inTier(t, v.all); return list.length > 0 && (
          <div key={t} data-t={t}><h3>{t}<small>{SAY[t]}</small></h3>
            <ul>{list.map(b => <li key={b.slug}><button type="button" aria-pressed={b.slug === at} onClick={() => go(b.slug)}><Face b={b} /><span><b>{name(b)}</b><small>{moved(b)}</small></span></button></li>)}</ul></div>
        ); })}</div>
      </Section>
      <div ref={box} className="eld-fight-at"><Section id="ready" title={'Are you ready for ' + (b.veil && name(b) !== b.n ? 'the' + name(b).slice(3) : name(b)) + '?'}>
        <div className="aa-box eld-ready">
          <Face b={b} />
          <div>
            <p className="eld-win"><b>How to win.</b> {k.win}</p>
            <p className="eld-win"><b>Watch for.</b> {k.watch}</p>
            {k.weak && <p className="eld-win"><b>Weak to</b><Hurts list={k.weak} /></p>}
            <a className="aa-link" {...to('/elden-ring/tools/bosses#' + b.slug)}>The whole fight, move by move<Icon n="go" /></a>
          </div>
          <div><Ready b={b} all={v.all} /></div>
          <div><Vote key={b.slug} b={b} v={v} /></div>
        </div>
      </Section></div>
      <Section id="far" title="How far did you get?" sub="Tap the last boss you beat. A low number can also mean that the boss is hidden or can be skipped. Steam doesn’t count the expansion’s bosses."><Road v={v.all} go={go} /></Section>
      <Section id="fought" title="Most fought bosses" sub="How often players tried, in the first year of the game. Counted by its publisher in March 2023, before the expansion.">
        <ol className="eld-most">{FOUGHT.map(([slug, n], i) => { const b = slug && big(slug); return (
          <li key={i} className="aa-box">{b ? <Face b={b} /> : <span className="eld-tf"><img src={withBase(srcOf(ELD, 'b1042360800'))} alt="" loading="lazy" decoding="async" /></span>}<p><strong>{n} million</strong><b>{b ? name(b) : 'Tree Sentinel'}</b></p></li>
        ); })}</ol>
      </Section>
      {loved >= ENOUGH && <Section id="favorites" title="Players’ favorites" sub="The fights our visitors like the most.">
        <ol className="eld-most">{favs.map(([slug, n]) => <li key={slug} className="aa-box"><Face b={big(slug)} /><p><strong>{Math.round((100 * n) / loved)}%</strong><b>{name(big(slug))}</b></p></li>)}</ol>
      </Section>}
      <Section id="speedruns" title="Speedruns" sub="The fastest players, in their own videos. The times are from the videos’ titles, so newer runs may be faster." all={['Today’s records on Speedrun.com', 'https://www.speedrun.com/eldenring']}>
        <ul className="eld-fast">{RUNS.map(r => <li key={r.id}><VideoAt id={r.id} by={r.by} title={`${r.time}: ${r.title}`} /></li>)}</ul>
      </Section>
    </Page>
  );
}
