// The Hero Roulette: one hero, a team of five or both teams of a custom match. It stands in the war room, where a lamp goes on for every hero that lands.
import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import builds from '~/data/ml-builds.json';
import { useHydrated } from '~/shell/useHydrated';
import { ban, BEST, few, H, ix, KINDS, LANES, pick, plays, plural, ranked, win, type By, type Lane } from './data';
import { emblem } from './emblems';
import { calm, Face, Field, Head, heroLink, KindIco, KindTabs, LaneIco, Say, splash, Swap, Tabs } from './parts';
import { WarRoom } from './WarRoom';
import './roulette.css';

type Row = [items: number[], emblem: number, talents: number[], spell: number, wins: number, picks: number];
const BUILD = builds.heroes as unknown as Partial<Record<Lane, Row[]>>[], NAME = builds.names as unknown as { item: Record<number, string>; spell: Record<number, [string, string]> };
const art = import.meta.glob<string>('./art/b/*.webp', { eager: true, query: '?url&no-inline', import: 'default' });
const ALL = H.map((_, i) => i), ABC = [...ALL].sort((a, b) => H[a].n.localeCompare(H[b].n));
const STRONG = new Set(ranked(win, BEST).filter(i => !few(i, BEST)).slice(0, 40)), RARE = new Set(ranked(pick, BEST).slice(-40));

type Size = 'one' | 'team' | 'both'; type Mood = 'all' | 'strong' | 'rare';
const COUNT: Record<Size, number> = { one: 1, team: 5, both: 10 };
export interface Card { hero: number; lane: Lane; build?: Row; spin: boolean }
export const any = <T,>(l: T[]) => l[Math.floor(Math.random() * l.length)];
/** One of the builds people really play with that hero in that lane. Under 40% wins is a player in the wrong lane, not a build. */
const buildOf = (hero: number, lane: Lane) => (BUILD[hero][lane] ?? []).filter(b => b[4] >= 40);
export const card = (hero: number, lane: Lane, spin = false): Card => ({ hero, lane, build: spin ? any(buildOf(hero, lane)) : buildOf(hero, lane)[0], spin });
export const laneName = (l: Lane) => LANES.find(x => x.k === l)!.name;

const Icons = ({ row }: { row: Row }) => (
  <span className="hr-build">{[...row[0].map(x => ['i' + x, NAME.item[x]]), ['s' + row[3], NAME.spell[row[3]][0]], ['e' + row[1], emblem(row[1])!.n + ' emblem']].map(([f, n]) => <img key={f} src={art[`./art/b/${f}.webp`]} alt={n} title={n} width="40" height="40" />)}</span>
);

/** A strip of faces that rolls to `to` and then calls `done`: along the board for one hero, down the card for a team. It holds the face a little longer when the big picture is still on its way. */
function Reel({ to, pool, ms, wide, done }: { to: number; pool: number[]; ms: number; wide?: boolean; done: () => void }) {
  const strip = useRef<HTMLSpanElement>(null), list = useMemo(() => [...Array.from({ length: wide ? 24 : 8 + Math.round(ms / 160) }, () => any(pool)), to, ...(wide ? [any(pool), any(pool), any(pool)] : [])], []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const end = `translate${wide ? 'X' : 'Y'}(${-100 * list.indexOf(to, wide ? 24 : list.length - 1)}%)`;
    const run = strip.current!.animate([{ transform: 'none' }, { transform: end }], { duration: ms, easing: 'cubic-bezier(0.12, 0.7, 0.12, 1)', fill: 'forwards' });
    const pic = new Image(); let on = true; pic.src = splash(to);
    run.onfinish = () => void Promise.race([pic.decode().catch(() => {}), new Promise(r => setTimeout(r, 2000))]).then(() => on && done());
    return () => { on = false; run.cancel(); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return <span className={'hr-reel' + (wide ? ' is-wide' : '')} aria-hidden="true"><span ref={strip}>{list.map((i, k) => <Face key={k} i={i} />)}</span></span>;
}

/** One hero on the board, or the strip that rolls to them. */
export const One = ({ c, pool, done }: { c: Card; pool: number[]; done: () => void }) => (c.spin ? <div className="hr-one"><Reel key={c.hero} to={c.hero} pool={pool} ms={2600} wide done={done} /></div> : (
  <div className="hr-one"><a className="hr-pic" href={heroLink(c.hero)} aria-label={`${H[c.hero].n}, open the guide`}><img src={splash(c.hero)} alt="" width="460" height="460" /></a>
    <p><b>{H[c.hero].n}</b><span><LaneIco n={c.lane} />{laneName(c.lane)}<i className="mb-num">{win(c.hero).toFixed(1)}% win rate</i></span>{c.build && <Icons row={c.build} />}</p></div>
));
/** The ten lamps: all lit, but while one hero rolls a single light runs along them, slower and slower. */
export function useChase(on: boolean): number[] {
  const [step, setStep] = useState(0);
  useEffect(() => { if (!on) return setStep(0); const t = setTimeout(() => setStep(s => s + 1), 45 + step * 5); return () => clearTimeout(t); }, [on, step]);
  return Array.from({ length: 10 }, (_, i) => (!on ? 1 : i === step % 10 ? 0.9 : i === (step + 9) % 10 ? 0.35 : -1));
}

const KEY = 'ml-roulette-out';
const kept = (): number[] => { try { const l = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(l) ? l.filter(x => typeof x === 'number') : []; } catch { return []; } };
/** The heroes left out, by the game's own number, kept in this browser. */
function useOut() {
  const on = useHydrated(), first = useMemo(() => new Set(on ? kept() : []), [on]), [now, set] = useState<Set<number>>();
  return [now ?? first, useCallback((l: Iterable<number>) => { const s = new Set(l); set(s); try { localStorage.setItem(KEY, JSON.stringify([...s])); } catch { /* private window: it lasts until the page closes */ } }, [])] as const;
}

/** Every hero, to leave out or put back. On its own, so the lamps of a roll don't redraw it. */
const Wheel = memo(function Wheel({ out, setOut }: { out: Set<number>; setOut: (l: Iterable<number>) => void }) {
  const [q, setQ] = useState(''), [by, setBy] = useState<By>('lane'), [kind, setKind] = useState('Roam'), t = q.trim().toLowerCase(), list = ABC.filter(i => H[i].n.toLowerCase().includes(t));
  const flip = (id: number) => { const s = new Set(out); if (!s.delete(id)) s.add(id); setOut(s); };
  return (
    <section className="mb-sec" id="wheel" aria-labelledby="hrW">
      <Head id="hrW" title="Heroes in the wheel" sub="Tap a hero you do not own to leave them out."
        action={<div className="lw-set"><button type="button" className="mb-key" disabled={!out.size} onClick={() => setOut([])}>All in</button><button type="button" className="mb-key" disabled={out.size === H.length} onClick={() => setOut(H.map(x => x.id))}>All out</button></div>} />
      <div className="hr-wheel mb-box"><Field label="Find a hero" hint="Find a hero" value={q} on={setQ} />
        <div className="ph-only"><KindTabs by={by} setBy={setBy} value={t ? 'All' : kind} on={k => { setKind(k); setQ(''); }} /></div>
        <ul>{list.map(i => <li key={i} className={t || plays(i, kind) ? undefined : 'is-else' /* phones show one lane at a time */}><button type="button" aria-pressed={!out.has(H[i].id)} onClick={() => flip(H[i].id)}><Face i={i} s={52} /><span>{H[i].n}</span></button></li>)}
          {!list.length && <li className="hg-none">No hero is called that. Check the spelling.</li>}</ul></div>
    </section>
  );
});

/** Dori on who came up. */
export function word(c: Card): string {
  const n = H[c.hero].n, w = win(c.hero);
  return n === 'Dori' ? 'M-me? Are you sure?' : ban(c.hero) >= 30 ? `${n} gets banned a lot. H-hurry.` : RARE.has(c.hero) ? `Almost nobody plays ${n}. They will not know what to do.`
    : w >= 52 ? `${n} has a ${w.toFixed(1)}% win rate right now. That is a good one.` : w < 48 ? `${n} only has a ${w.toFixed(1)}% win rate right now. You can d-do it anyway.` : `${n}. I think that suits you.`;
}

export function RoulettePage() {
  const [size, setSize] = useState<Size>('one'), [by, setBy] = useState<By>('lane'), [want, setWant] = useState('All'), [each, setEach] = useState<'each' | 'any'>('each');
  const [mood, setMood] = useState<Mood>('all'), [again, setAgain] = useState<'yes' | 'no'>('yes'), [used, setUsed] = useState<number[]>([]), [out, setOut] = useOut();
  const [cards, setCards] = useState<Card[]>(() => { const i = ranked(win, BEST).find(x => !few(x, BEST) && x !== ix('Dori'))!; return [card(i, H[i].l[0])]; });
  const spin = cards.some(c => c.spin), one = size === 'one', chase = useChase(spin && one);

  const fits = (i: number) => !out.has(H[i].id) && (mood === 'all' || (mood === 'strong' ? STRONG : RARE).has(i));
  const wheel = ALL.filter(i => fits(i) && (!one || plays(i, want)));
  /** Fills the places `at`, and leaves the other heroes where they are. Null when not enough heroes fit. */
  const draw = (at: number[], stay: Card[]): Card[] | null => {
    for (let go = 0; go < 60; go++) {
      const next = [...stay]; let ok = true;
      for (const k of at) {
        const lane = one || each === 'any' ? null : LANES[k % 5].k, here = next.filter((_, j) => !at.includes(j) || j < k).map(c => c?.hero), before = stay[k]?.hero;
        const can = wheel.filter(i => (!lane || H[i].l.includes(lane)) && !here.includes(i)), fresh = again === 'yes' ? can : can.filter(i => !used.includes(i)), pool = fresh.length ? fresh : can, other = pool.filter(i => i !== before);
        if (!pool.length) { ok = false; break; }
        const hero = any(other.length ? other : pool);
        next[k] = card(hero, lane ?? (H[hero].l as string[]).includes(want) ? lane ?? (want as Lane) : H[hero].l[0], true);
      }
      if (ok) return next;
    }
    return null;
  };
  const places = [...Array(COUNT[size]).keys()], enough = useMemo(() => !!draw(places, []), [size, by, want, each, mood, out]); // eslint-disable-line react-hooks/exhaustive-deps
  const roll = (at = places) => {
    if (spin) return;
    const next = draw(at, at.length === places.length ? [] : cards); if (!next) return;
    setUsed(u => [...new Set([...at.map(k => next[k].hero), ...u])]);
    setCards(calm() ? next.map(c => ({ ...c, spin: false })) : next);
  };
  const land = (k: number) => setCards(cs => cs.map((c, j) => (j === k ? { ...c, spin: false } : c)));
  const change = (s: Size) => { if (spin || s === size) return; setSize(s); if (s === 'one') setCards(cs => cs.slice(0, 1)); else setCards([]); };
  const lamps = one ? chase : chase.map((_, i) => {
    const c = cards[size === 'team' ? i >> 1 : i]; return c && !c.spin ? 1 : -1;
  });
  const first = cards[0], h = first && H[first.hero], rolled = used.length > 0;
  const face = (c: Card | undefined, k: number) => (
    <li key={k} className={size === 'both' ? (k < 5 ? 'is-blue' : 'is-red') : undefined}>
      {!c ? <LaneIco n={LANES[k % 5].k} /> : c.spin ? <Reel key={c.hero} to={c.hero} pool={wheel} ms={900 + k * (size === 'team' ? 380 : 210)} done={() => land(k)} />
        : <><img src={splash(c.hero)} alt="" width="460" height="460" /><span><LaneIco n={c.lane} /><b>{H[c.hero].n}</b></span></>}
    </li>
  );
  const say = !rolled ? (one ? `${h.n} just happens to stand here. Roll for your own.` : 'The board is ready. I w-will not look.') : spin ? 'Wait for it...'
    : one ? word(first) : cards.length ? (cards.some(c => H[c.hero].n === 'Dori') ? 'I am on the list? N-nobody told me.' : size === 'team' ? 'That is your team. Tap the arrows if someone does not fit.' : 'Blue on top, red below. Please be n-nice to each other.') : 'The board is ready. I w-will not look.';
  return (
    <div className="mb lw hr ph">
      <WarRoom title="Hero roulette" sub="Let it pick a hero, a team, or a whole 5 v 5." lamps={lamps} board={<>
        {one ? <One c={first} pool={wheel} done={() => land(0)} /> : <ol className={'hr-many is-' + size}>{places.map(k => face(cards[k], k))}</ol>}
        <p className="sr" aria-live="polite">{!rolled || spin ? '' : cards.map(c => `${H[c.hero].n}, ${laneName(c.lane)}`).join('. ')}</p>
      </>}>
        <form className="lw-form mb-box" aria-label="What to roll" onSubmit={e => { e.preventDefault(); roll(); }}>
          <Tabs label="How many heroes" items={[['one', 'One hero'], ['team', 'Team'], ['both', '5 v 5']]} value={size} on={change} />
          <button type="submit" className="mb-key mb-key--red" aria-disabled={spin || !enough}>{spin ? 'Rolling' : one ? 'Roll a hero' : size === 'team' ? 'Roll a team' : 'Roll both teams'}</button>
          {one ? <div className="hr-set"><span>{by === 'lane' ? 'Lane' : 'Role'}<i>{want === 'All' ? 'Any' : KINDS[by].find(x => x.k === want)!.name}</i><Swap by={by} on={b => { setBy(b); setWant('All'); }} /></span>
            <div className={'cx-roles is-' + by} role="group" aria-label={by === 'lane' ? 'Lane' : 'Role'}>{[{ k: 'All', name: 'All' }, ...KINDS[by]].map(({ k, name }) => <button key={k} type="button" aria-pressed={k === want} aria-label={name} title={name} onClick={() => setWant(k)}>{k === 'All' ? k : <KindIco n={k} by={by} />}</button>)}</div></div>
            : <div className="hr-set"><span>Lanes</span><Tabs label="Lanes" items={[['each', 'One of each'], ['any', 'Any']]} value={each} on={setEach} /></div>}
          <div className="hr-set"><span>Which heroes</span><Tabs label="Which heroes" items={[['all', 'All'], ['strong', 'Strong'], ['rare', 'Rare']]} value={mood} on={setMood} /></div>
          <div className="hr-set"><span>The same hero twice</span><Tabs label="The same hero twice" items={[['yes', 'Can happen'], ['no', 'Never']]} value={again} on={setAgain} /></div>
          <p className="hr-left">{enough ? <>{plural(wheel.length, 'hero').replace('heros', 'heroes')} in the wheel. <a href="#wheel">Choose them</a></> : <>Not enough heroes fit. <a href="#wheel">Put some back</a></>}</p>
        </form>
        <Say>{say}</Say>
      </WarRoom>

      {!one && cards.length > 0 && (
        <section className="mb-sec" aria-labelledby="hrT">
          <Head id="hrT" title={size === 'team' ? 'Your team' : 'Both teams'} sub="Each with a build that wins in its lane. Tap a name for the guide." />
          <div className={'hr-teams is-' + size}>{(size === 'team' ? [[0, '']] as const : [[0, 'Blue team'], [5, 'Red team']] as const).map(([from, name]) => (
            <div key={from} className={'mb-box' + (name ? (from ? ' is-red' : ' is-blue') : '')}>{name && <h3>{name}</h3>}
              <ol>{cards.slice(from, from + 5).map((c, j) => { const k = from + j; return (
                <li key={k} className={c.spin ? 'is-spin' : undefined}>{c.spin ? <span className="hr-wait">Rolling</span> : <>
                  <a href={heroLink(c.hero)}><Face i={c.hero} s={48} /><span><b>{H[c.hero].n}</b><small><LaneIco n={c.lane} />{laneName(c.lane)}</small></span></a>{c.build && <Icons row={c.build} />}
                  <button type="button" className="mb-key" aria-label={`Roll someone else for ${H[c.hero].n}`} title="Roll someone else" aria-disabled={spin} onClick={() => roll([k])}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11a8 8 0 1 0-2.3 6.2M20 5v6h-6" /></svg></button></>}</li>
              ); })}</ol></div>
          ))}</div>
        </section>
      )}

      <Wheel out={out} setOut={setOut} />
    </div>
  );
}
