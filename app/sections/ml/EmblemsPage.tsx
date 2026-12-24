// Emblems: the set Mythic players take on a hero, held in a stone shrine, and every emblem and talent beside it to swap in.
import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router';
import { useHydrated } from '~/shell/useHydrated';
import { BEST, H, LANES, pick, ranked, slug, type Lane } from './data';
import { common, effect, emblem, EMBLEMS, players, read, same, stat, talent, TALENTS, total, write, type Set4 } from './emblems';
import type { Taker } from './emblems.server';
import { calm, Face, Head, heroLink, LaneIco, Tabs } from './parts';
import { Chooser, Top } from './tools';
import shrine from './art/shrine/shrine.webp';
import { useLook } from './useLook';
import './emblems.css';

const art = import.meta.glob<string>('./art/b/{e,t}*.webp', { eager: true, query: '?url&no-inline', import: 'default' });
const light = import.meta.glob<string>('./art/shrine/light-*.webp', { eager: true, query: '?url&no-inline', import: 'default' });
const PART = ['Emblem', 'First', 'Second', 'Core'], TIER = ['First talent', 'Second talent', 'Core talent'], FIRST = ranked(pick, BEST)[0];
/** A talent has the colour of the emblem it came with: 531 is an Assassin's, 20005. */
const color = (id: number) => (emblem(id) ?? emblem(20000 + Math.floor(id / 100)))!.color;
const name = (id: number) => (emblem(id) ?? talent(id))!.n;
/** `named` where no word stands beside it. */
const Icon = ({ id, s, named }: { id: number; s: number; named?: boolean }) => <img src={art[`./art/b/${id > 2e4 ? 'e' : 't'}${id}.webp`]} alt={named ? name(id) : ''} title={named ? name(id) : undefined} width={s} height={s} decoding="async" />;

/** Everything the set adds up to. */
const Sum = ({ set, className }: { set: Set4; className?: string }) => <dl className={className}>{total(emblem(set[0])!, talent(set[1])!).map(([n, v, unit]) => <div key={n + unit}><dt>{n}</dt><dd className="mb-num">+{v}{unit}</dd></div>)}</dl>;

/** The set in the stone. Each part lights its place in its own colour, as in the game. */
const Shrine = ({ set }: { set: Set4 }) => (
  <div className="em-shrine">
    <img className="em-stone" src={shrine} alt="" width="800" height="1280" fetchPriority="high" />
    {set.map((id, k) => <i key={k} className="em-light" style={{ '--m': `url("${light[`./art/shrine/light-${k}.webp`]}")`, background: color(id) } as React.CSSProperties} aria-hidden="true" />)}
    <div className="em-mark" key={set[0]}><Icon id={set[0]} s={288} /></div>
    <h2>{name(set[0])}</h2>
    <ol>{set.slice(1).map((id, k) => <li key={k}><span key={id}><Icon id={id} s={144} /></span><b>{name(id)}</b></li>)}</ol>
    <Sum set={set} />
  </div>
);

export function EmblemsPage({ takers, taken }: { takers: Taker[]; taken: string }) {
  const { look, root } = useLook('mb em'), [part, setPart] = useState(0);
  const [q, setQ] = useSearchParams(), on = useHydrated(), ask = (k: string) => (on ? q.get(k) : null);
  const found = H.findIndex((_, k) => slug(k) === ask('hero')), i = found < 0 ? FIRST : found, { l: lanes, n } = H[i], lane = lanes.find(l => l.toLowerCase() === ask('lane')) ?? lanes[0];
  const sets = takers.find(t => t[0] === i && t[1] === lane)![2], set = read(ask('set')) ?? sets[0][0], most = Math.max(...sets.map(s => s[1]));
  // everything is in the address, so a set can be shared; the first of its hero's needs no words there
  const go = (hero: number, l: Lane, s?: Set4) => setQ({ hero: slug(hero), ...(l !== H[hero].l[0] && { lane: l.toLowerCase() }), ...(s && { set: write(s) }) }, { replace: true, preventScrollReset: true });
  const show = (hero: number, l: Lane, s: Set4) => { go(hero, l, s); document.getElementById('set')!.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' }); };
  const who = players(takers, set), byLane = useMemo(() => LANES.map(l => common(takers, l.k)), [takers]);
  const swap = (k: number, id: number) => go(i, lane, set.map((x, j) => (j === k ? id : x)) as Set4);
  return (
    <div {...root}>
      <Top title="Emblems" art="Gusion" sub="Pick your hero and get the emblem and talents Mythic players use. Swap any part to make your own set.">
        <Chooser label="Your hero" hint="Your hero" value={i} on={h => go(h, H[h].l[0])} />
      </Top>

      <section className="em-bench" id="set" aria-label="Your set">
        <div className="em-side">
          <Shrine set={set} />
          {look === 'a' && <Sum set={set} className="em-sum ph-only" />}
          <h3 id="emBy">Who plays this set</h3>
          {who.length > 0 ? <ul className="em-faces" aria-labelledby="emBy">{who.map(p => <li key={p.i}><button type="button" title={H[p.i].n} aria-pressed={p.i === i} onClick={() => show(p.i, p.l, set)}><Face i={p.i} s={44} /><span>{H[p.i].n.replace(/( \w+-)/, '$1\u2060') /* keeps the "Sun-shin" of Yi Sun-shin on one line */}</span></button></li>)}</ul>
            : <p className="em-faces">No hero at Mythic plays exactly these four.</p>}
        </div>
        <div className="em-hero">
          <header><Face i={i} s={52} /><div><h2>{n}</h2><p><a href={heroLink(i)}>See the whole guide</a></p></div>
            {lanes.length > 1 && <Tabs label="Lane" items={lanes.map(l => [l, <><LaneIco n={l} /><span>{l}</span></>])} value={lane} on={l => go(i, l)} />}</header>
          <div className="em-sets" role="group" aria-label={`${n}’s sets`} style={{ '--n': sets.length } as React.CSSProperties}>
            {sets.map(([s, wins, picks], k) => (
              <button key={k} type="button" aria-pressed={same(s, set) === 4} onClick={() => go(i, lane, s)}>
                <b>{!k ? 'Most used' : wins === most ? 'Wins the most' : 'Also played'}</b><span>{s.map(id => <Icon key={id} id={id} s={id > 2e4 ? 36 : 27} named />)}</span>
                <small><em><i className="mb-num">{wins.toFixed(1)}%</i> wins</em><em><i className="mb-num">{picks.toFixed(1)}%</i> use it</em></small>
              </button>
            ))}
          </div>
        </div>
        {look === 'b' && <div className="em-parts4 ph-only" role="group" aria-label="Part to change">{PART.map((p, k) => <button key={p} type="button" aria-pressed={k === part} onClick={() => setPart(k)}><Icon id={set[k]} s={34} /><b>{p}</b></button>)}</div>}
        <div className="em-all" data-part={part}>
          <h3 id="em0">Emblem<b aria-hidden="true">{name(set[0])}</b></h3>
          <div className="em-seven" role="group" aria-labelledby="em0">{EMBLEMS.map(e => <button key={e.id} type="button" aria-pressed={e.id === set[0]} title={effect(e)} onClick={() => swap(0, e.id)}><Icon id={e.id} s={52} /><b>{e.n}</b>{look === 'b' && <small className="ph-only">{effect(e)}</small>}</button>)}</div>
          {TIER.map((t, k) => (
            <div key={t}>
              <h3 id={`em${k + 1}`}>{t}</h3>
              <div className={'em-list is-' + k} role="group" aria-labelledby={`em${k + 1}`}>
                {TALENTS.filter(x => x.tier === k).map(x => (
                  <button key={x.id} type="button" aria-pressed={x.id === set[k + 1]} onClick={() => swap(k + 1, x.id)}>
                    <Icon id={x.id} s={44} /><span><b>{x.n}{x.cd && <small>Every <i className="mb-num">{x.cd} s</i></small>}</b><span className="em-does">{x.t?.replace(/(\d) (?=second)/g, '$1\u00a0') ?? x.stats!.map(s => <i key={s[0]}>{stat(s)}</i>)}</span></span>
                  </button>
                ))}
              </div>
              {look === 'a' && <p className="em-told ph-only" aria-live="polite"><b>{name(set[k + 1])}</b>{effect(talent(set[k + 1])!)}</p>}
              {!k && <p className="tl-note">Adaptive becomes Physical or Magic, whichever your hero has more of. Hybrid counts for both.</p>}
            </div>
          ))}
        </div>
      </section>

      <section className="mb-sec" aria-labelledby="emLane">
        <Head id="emLane" title="Most used in each lane." sub="A safe start when your hero is new to you. Tap a set to put it in the shrine." />
        <ul className="em-lanes">{LANES.map((l, k) => (
          <li key={l.k}><h3><LaneIco n={l.k} />{l.name}</h3><div>{byLane[k].map(c => { const by = c.by.map(p => H[p.i].n).join(', '); return (
            <button key={write(c.set)} type="button" aria-pressed={same(c.set, set) === 4} onClick={() => show(i, lane, c.set)}>
              <span className="em-parts">{c.set.map(id => <Icon key={id} id={id} s={id > 2e4 ? 44 : 32} />)}</span><b>{name(c.set[0])}</b><em>{c.set.slice(1).map(name).join(', ')}</em><span className="em-by" role="img" aria-label={`Played by ${by}`} title={by}>{c.by.map(p => <Face key={p.i} i={p.i} s={26} />)}</span>
            </button>
          ); })}</div></li>
        ))}</ul>
      </section>

      <p className="tl-note tl-note--page">Numbers are for an emblem at its highest level. Sets were checked on {new Date(taken).toLocaleDateString('en-US', { month: 'long', day: 'numeric', timeZone: 'UTC' })}. Set data from <a href="https://arena.rone.dev" target="_blank" rel="noopener">Rone Arena API</a>, effects from <a href="https://liquipedia.net/mobilelegends/Portal:Emblems" target="_blank" rel="noopener">Liquipedia</a>. Game data © Moonton.</p>
    </div>
  );
}
