// The boss guide: every boss of both games on cards, the ones of the story first. A card opens its own guide on the same page
// (#boss-hornet-1): the game's own picture, a plan, each attack with its answer, and a video of a creator who shows it.
import { useEffect, useRef, useState } from 'react';
import { clock, Icon, Key, mapLink, matches, None, Search, Section, Seg, useSpoilers, useTicks, VideoAt } from '~/sections/aaa';
import { withBase } from '~/shell/paths';
import { HK, type Which } from './data';
import { BOSS_SOURCES, FREE, MAIN } from './guides';
import { HK_GUIDES } from './guides-hk';
import { SS_GUIDES } from './guides-ss';
import { Art, HkPage, useWhich } from './HkPage';
import { act, late, PINS } from './mapData';
import { JUDGE_SOURCES } from './toolData';
import { VIDEOS } from './videos';

interface Boss { id: string; name: string; group: string; area: string; where: string; needs?: string; gets?: string; hush?: boolean; free?: boolean }
const GUIDES = { ...HK_GUIDES, ...SS_GUIDES };
const DREAMS = new Set('elder-hu xero gorb marmu no-eyes galien markoth failed-champion soul-tyrant lost-kin white-defender grey-prince-zote'.split(' ').map(x => 'boss-' + x));
const ORDER: Record<Which, readonly string[]> = { hk: ['Story', 'On the way', 'Dreams', 'Colosseum', 'Godhome', 'Small ones'], ss: ['Act 1', 'Act 2', 'Act 3', 'Sea of Sorrow'] };
const SMALL = new Set(['boss-massive-moss-charger', 'boss-vengefly-king', 'boss-soul-warrior', 'boss-soul-warrior-2', 'boss-pale-lurker']);
const lead = (id: string) => MAIN.indexOf(id) + 1 || 99;
const list = (w: Which): Boss[] => [
  ...PINS[w].filter(p => p.kind === 'boss').map(p => { const area = p.also!; return { id: p.id, name: p.name, area, where: String(p.how), needs: p.needs as string, gets: p.gets as string, hush: late(p) || p.id === 'ss-boss-lost-lace',
    group: w === 'ss' ? act(p) : MAIN.includes(p.id) ? 'Story' : DREAMS.has(p.id) ? 'Dreams' : area === 'Colosseum' ? 'Colosseum' : SMALL.has(p.id) ? 'Small ones' : 'On the way' }; }),
  ...FREE.filter(f => f.id.startsWith('ss-') === (w === 'ss')).map(f => ({ ...f, where: `${f.area}. ${f.how}`, free: true })),
].sort((a, b) => ORDER[w].indexOf(a.group) - ORDER[w].indexOf(b.group) || lead(a.id) - lead(b.id));
const ALL: Record<Which, Boss[]> = { hk: list('hk'), ss: list('ss') };

/** The boss in the address. The Last Judge used to have a part of its own here. */
function useHash() {
  const [id, set] = useState('');
  useEffect(() => { const go = () => set(location.hash.slice(1).replace(/^last-judge$/, 'ss-boss-last-judge')); go(); addEventListener('hashchange', go); return () => removeEventListener('hashchange', go); }, []);
  return id;
}

function Fight({ it, prev, next, shut, show, name }: { it: Boss; prev?: Boss; next?: Boss; shut: boolean; show: () => void; name: (b: Boss) => string }) {
  const g = GUIDES[it.id], videos = VIDEOS[it.id] ?? [], [clip, pick] = useState(0), v = videos[clip], t = useTicks();
  const facts = [['Where', it.where], ['You need', it.needs], ['You get', it.gets]].filter(x => x[1]), tips = [['When to heal', g.heal], ['What to bring', g.bring], ['Good to know', g.mind]].filter(x => x[1]);
  return (
    <>
      <nav className="hk-fnav" aria-label="Bosses"><a className="aa-key" href="#bosses"><Icon n="go" className="is-back" />All bosses</a><span>{prev && <a href={'#' + prev.id}><small>Before</small>{name(prev)}</a>}{next && <a href={'#' + next.id}><small>Next</small>{name(next)}</a>}</span></nav>
      {shut ? <div className="aa-box hk-tell is-shut"><span className="hk-face is-round"><b>?</b></span><h3>{it.group === 'Act 3' ? 'Only in Act 3' : 'From the end of the story'}</h3><p>Its name and its place give away part of the story.</p><Key icon="eye" onClick={show}>Show it</Key></div> : (
        <Section id={'guide-' + it.id} title={it.name}>
          <div className="hk-fight">
            <header className="aa-box hk-hero">
              <span className="hk-fig"><img src={withBase(`/aaa/hollow-knight/boss/${it.id}.webp`)} alt="" decoding="async" /></span>
              <div>
                <p className="hk-tags"><span className="aa-tag">{MAIN.includes(it.id) && it.group !== 'Story' ? it.group + ', story' : it.group}</span>{g.hp && <span className="aa-tag">Health: {g.hp}</span>}</p>
                <h3>How to win</h3><p>{g.plan}</p>
                <footer><Key className="hk-tick" icon="check" pressed={t.has(it.id)} onClick={() => t.toggle(it.id)}>Beaten</Key>{!it.free && <Key icon="pin" href={mapLink(HK, it.id)}>Map</Key>}</footer>
              </div>
            </header>
            <aside>
              {v && <div className="aa-box hk-watch"><VideoAt key={v[0]} id={v[0]} by={v[1]} title={`How to beat ${it.name}`} />{videos.length > 1 && <ul>{videos.map(([id, by, s], i) => <li key={id}><button type="button" aria-pressed={i === clip} onClick={() => pick(i)}><Icon n="play" /><b>{by}</b><span>{clock(s)}</span></button></li>)}</ul>}</div>}
              {[facts, tips].map((rows, i) => rows.length > 0 && <dl key={i} className="aa-box hk-facts">{rows.map(([k, x]) => <div key={k}><dt>{k}</dt><dd>{x}</dd></div>)}</dl>)}
            </aside>
            <div className="hk-know">
              <h3>What it does, and what you do</h3>
              <ol className="aa-box hk-moves">{g.moves.map(([n, looks, answer]) => <li key={n}><h4>{n}</h4><p>{looks}</p><p><Icon n="go" />{answer}</p></li>)}</ol>
            </div>
          </div>
        </Section>
      )}
    </>
  );
}

/** The cards, or the one guide that is open. Inside the page, since the ticks belong to its game. */
function Book({ which, hash }: { which: Which; hash: string }) {
  const hk = which === 'hk', things = ALL[which], t = useTicks(), [all] = useSpoilers();
  const [shown, show] = useState<readonly string[]>([]), [q, setQ] = useState(''), [group, setGroup] = useState(''), [left, setLeft] = useState(false), top = useRef<HTMLDivElement>(null), last = useRef('');
  const at = things.findIndex(b => b.id === hash), it = things[at], shut = (b: Boss) => !!b.hush && !all && !shown.includes(b.id), name = (b: Boss) => (shut(b) ? 'Hidden' : b.name);
  useEffect(() => { // a guide starts at its top, and the way back ends at its card
    if (it) top.current!.scrollIntoView(); else if (last.current) document.getElementById(last.current)?.scrollIntoView({ block: 'center' });
    last.current = it?.id ?? '';
  }, [it]);
  const found = things.filter(b => (!group || b.group === group) && (!left || !t.has(b.id)) && matches((shut(b) ? [b.group] : [b.name, b.group, b.where, b.gets]).join(' '), q));
  return (
    <div className="hk-guide" ref={top}>
      {it ? <Fight key={it.id} it={it} prev={things[at - 1]} next={things[at + 1]} shut={shut(it)} show={() => show(s => [...s, it.id])} name={name} /> : (
        <Section id="bosses" title="Pick your fight" sub={hk ? 'The big cards are the ones between you and the end of the game. All others are up to you.' : 'The big cards are the ones between you and the end of the game. Later ones stay hidden until you show them.'}>
          <div className="hk-wall">
            <div className="aa-tools"><Search what={`${things.length} bosses`} value={q} set={setQ} /><Seg label="Which ones" items={[['', 'All'], ...ORDER[which].map(g => [g, g] as const)]} value={group} pick={setGroup} /><Key pressed={left} onClick={() => setLeft(!left)}>{left ? 'Show all' : 'Only what is left'}<b className="hk-n">{things.filter(b => t.has(b.id)).length}/{things.length}</b></Key></div>
            {found.length ? <div className="hk-groups">{ORDER[which].map(g => { const mine = found.filter(b => b.group === g); return mine.length > 0 && <section key={g}><h3>{g}</h3>
              {mine.length > 1 && mine.every(shut) ? <div className="aa-box hk-shut"><span className="hk-face is-round"><b>?</b></span><div><h4>{mine.length} more bosses</h4><p>Their names and places give away part of the story.</p></div><Key icon="eye" onClick={() => show(s => [...s, ...mine.map(b => b.id)])}>Show them</Key></div> : [true, false].map(big => { const some = mine.filter(b => MAIN.includes(b.id) === big); return some.length > 0 && (
                <ul key={String(big)} className={'hk-bosses' + (big ? ' is-big' : '')}>{some.map(b => { const x = shut(b), done = t.has(b.id); return (
                  <li key={b.id} id={b.id} className={'aa-box' + (done ? ' is-done' : '')}>
                    <a href={'#' + b.id}>{x ? <span className="hk-face is-round"><b>?</b></span> : big ? <span className="hk-fig"><img src={withBase(`/aaa/hollow-knight/boss/${b.id}.webp`)} alt="" loading="lazy" decoding="async" /></span> : <span className="hk-face is-round"><Art id={b.id} /></span>}
                      <span><b>{name(b)}</b>{!x && <small>{b.area}</small>}{!x && b.gets && <em>{b.gets}</em>}</span></a>
                    <button type="button" className="aa-tick" aria-pressed={done} aria-label={`Beaten: ${name(b)}`} onClick={() => t.toggle(b.id)}><Icon n="check" /></button>
                  </li>); })}</ul>); })}
            </section>; })}</div> : <None clear={() => { setQ(''); setGroup(''); setLeft(false); }}>{left && !q && !group ? 'Nothing left. You beat all of them.' : 'Nothing fits that.'}</None>}
          </div>
        </Section>
      )}
    </div>
  );
}

export function Bosses() {
  const tabs = useWhich(), [which, setWhich] = tabs, hk = which === 'hk', hash = useHash();
  useEffect(() => { // a link to a boss of the other game
    const w = (['hk', 'ss'] as const).find(w => ALL[w].some(b => b.id === hash)); if (w && w !== which) setWhich(w);
  }, [hash]); // eslint-disable-line react-hooks/exhaustive-deps
  const pickGame = (w: Which) => { if (ALL[which].some(b => b.id === hash)) history.replaceState(history.state, '', '#bosses'), dispatchEvent(new HashChangeEvent('hashchange')); setWhich(w); };
  return (
    <HkPage checked="2026-12-28" tabs={[which, pickGame]} title="Bosses" intro={`All ${ALL[which].length}, big and small. How to beat each one, what it gives you, and a video that shows it.`} sources={hk ? BOSS_SOURCES : [...BOSS_SOURCES, ...JUDGE_SOURCES]} noButtons noSpoilers={hk}>
      <Book key={which} which={which} hash={hash} />
    </HkPage>
  );
}
