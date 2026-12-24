// The item shop in three views: every item, what to buy against a team, and a set of six that adds itself up.
// (Not Items.tsx: next to items.ts, Windows takes the two for one file.)
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useSearchParams } from 'react-router';
import { closeAllOverlays } from '~/shell/useBackClose';
import { useHydrated } from '~/shell/useHydrated';
import { BEST, H, pick, ranked } from './data';
import { against, bySlug, coreOf, EXAMPLE, fits, free, GROUPS, intoOf, item, ITEMS, itemSlug, ROLES, SAY, shelf, SHELVES, SLOTS, statIn, statOf, TAKEN, toggle, total, type Item, type Role } from './items';
import { Face, Field, heroLink, KindIco, splash, Tabs } from './parts';
import { Chooser, HeroGrid, Sheet, Top } from './tools';
import { useBackUp } from './useBackUp';
import { useLook } from './useLook';
import './items.css';

type View = 'shop' | 'team' | 'set';
/** set is null until it is touched: the page then shows an example. */
interface Kept { set: number[] | null; foes: (number | null)[]; role: Role }
const KEY = 'ml-items', FIRST = GROUPS[0].list.reduce((a, b) => ((b.use ?? 0) > (a.use ?? 0) ? b : a)).id, STAR = ranked(pick, BEST)[0], WHOLE = ITEMS.filter(fits).length;
const art = import.meta.glob<string>('./art/b/i*.webp', { eager: true, query: '?url&no-inline', import: 'default' }); // no-inline: 105 pictures as text would sit in the page's code
const gold = (n: number) => n.toLocaleString('en-US'), much = (v: string) => (v.endsWith('%') ? v : gold(+v));
const and = (l: string[]) => (l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1]);
/** Two of the same become one line that says so. */
const counted = (ids: number[]) => [...new Set(ids)].map(id => ({ x: item(id), n: ids.filter(y => y === id).length }));

const Pic = ({ x, s }: { x: Item; s: number }) => <img className="iq-pic" src={art[`./art/b/i${x.id}.webp`]} alt="" width={s} height={s} loading={s === 60 ? 'lazy' : undefined /* the shelf's size; a card's own pictures come at once */} decoding="async" />;
const Gold = ({ n }: { n: number }) => <span className="iq-gold mb-num"><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7" /><path d="M8 4.200 11.800 8 8 11.800 4.200 8z" /></svg>{gold(n)}<span className="sr"> gold</span></span>;
const Cross = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17" /></svg>;
const Plus = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" /></svg>;

/** Every item with a search and the shelves. `picked` are the ones marked, `only` leaves out what can't be chosen here. */
function Shelf({ on, picked, inSet, only, q, setQ, kind, setKind, main, say }: { on: (x: Item) => void; picked: (x: Item) => boolean; inSet?: number[]; only?: (x: Item) => boolean; q: string; setQ: (q: string) => void; kind: string; setKind: (k: string) => void; main?: boolean; say?: boolean }) {
  const kinds = only ? SHELVES.filter(k => k !== 'Parts') : SHELVES, stat = statOf(q);
  const groups = shelf(kinds.includes(kind) ? kind : 'All', q).map(g => ({ ...g, list: only ? g.list.filter(only) : g.list })).filter(g => g.list.length), H3 = main ? 'h2' : 'h3';
  return <>
    <div className="iq-bar">
      <Field label="Find an item or a stat" hint="Item or stat, like lifesteal" value={q} on={t => { setQ(t); if (t) setKind('All'); }} />
      <Tabs label="Shelf" items={kinds.map(k => [k, k])} value={kinds.includes(kind) ? kind : 'All'} on={setKind} />
    </div>
    {groups.map(g => (
      <div key={g.name} className={'iq-group' + (say && g.list.some(x => SAY[x.id]) ? ' is-say' : '')}><H3>{g.name}{g.note && <small>{g.note}</small>}</H3>
        <ul>{g.list.map(x => (
          <li key={x.id}><button type="button" aria-pressed={picked(x)} onClick={() => on(x)}>
            <span className="iq-ico"><Pic x={x} s={60} />{inSet?.includes(x.id) && <svg viewBox="0 0 24 24" role="img" aria-label="In your set"><path d="m6 12.500 4 4 8-9" /></svg>}</span>
            <b>{x.n}</b>{say && SAY[x.id] && <small className="ph-only">{SAY[x.id].match(/^.+?\.(?= |$)/)?.[0] ?? SAY[x.id]}</small>}{stat ? <em className="mb-num">{much(statIn(x, stat))}</em> : x.gold > 0 && <Gold n={x.gold} />}
          </button></li>
        ))}</ul>
      </div>
    ))}
    {!groups.length && <p className="tl-none">Nothing in the shop fits “{q.trim()}”. Try an item’s name, or a stat like HP or crit.</p>}
  </>;
}

/** One item: what it does for you, its numbers, how to pay for it, and who buys it. */
function Card({ x, go, set, add }: { x: Item; go: (id: number) => void; set: number[]; add: (id: number) => void }) {
  const into = intoOf(x.id), parts = counted(x.made), rest = x.gold - x.made.reduce((n, id) => n + item(id).gold, 0), mine = set.includes(x.id);
  const swaps = x.kind === 'boots' && set.some(id => item(id).kind === 'boots'), full = !mine && !swaps && set.length >= SLOTS;
  return (
    <article className="iq-card" key={x.id} aria-label={x.n}>
      <header><img className="iq-glow" src={art[`./art/b/i${x.id}.webp`]} alt="" width="96" height="96" /><Pic x={x} s={76} /><div><h2>{x.n}</h2>{x.gold > 0 ? <Gold n={x.gold} /> : <span className="iq-free">Free</span>}</div></header>
      <div className="iq-in">
        {SAY[x.id] && <p className="iq-say">{SAY[x.id]}</p>}
        {free(x) && <p className="iq-how">{free(x)}</p>}
        {x.stats.length > 0 && <ul className="iq-stats">{x.stats.map(([n, v]) => <li key={n}><b className="mb-num">+{much(v)}</b>{n}</li>)}</ul>}
        {fits(x) && <button type="button" className={'mb-key' + (mine ? '' : ' mb-key--red')} disabled={full} onClick={() => add(x.id)}>{mine ? 'Take out of my set' : full ? 'My set is full' : swaps ? 'Swap into my set' : 'Add to my set'}</button>}
        {x.pass.length > 0 && <div className="iq-pass"><h3>In the game’s words</h3>{x.pass.map(([n, t]) => <p key={n}><b>{n}</b>{t}</p>)}</div>}
        {parts.length > 0 && (
          <div className="iq-bill"><h3>How you pay for it</h3>
            <ul>{parts.map(({ x: y, n }) => <li key={y.id}><button type="button" onClick={() => go(y.id)}><Pic x={y} s={40} /><span><b>{y.n}{n > 1 && ` ×${n}`}</b>{y.made.length > 0 && <small>{counted(y.made).map(z => z.x.n + (z.n > 1 ? ` ×${z.n}` : '')).join(', ')}</small>}</span><Gold n={y.gold * n} /></button></li>)}
              <li className="iq-rest"><span>Then, for the item itself</span><Gold n={rest} /></li></ul>
          </div>
        )}
        {into.length > 0 && <div className="iq-into"><h3>Part of</h3><ul>{into.map(y => <li key={y.id}><button type="button" onClick={() => go(y.id)}><Pic x={y} s={32} />{y.n}</button></li>)}</ul></div>}
        {!!x.by?.length && <div className="iq-by"><h3>Built most by</h3><ul>{x.by.map(i => <li key={i}><a href={heroLink(i)}><Face i={i} s={34} />{H[i].n}</a></li>)}</ul></div>}
      </div>
    </article>
  );
}

function Total({ set, clear }: { set: number[]; clear: () => void }) {
  const [said, setSaid] = useState(false), t = total(set);
  useEffect(() => { if (!said) return; const w = setTimeout(() => setSaid(false), 2000); return () => clearTimeout(w); }, [said]);
  const copy = () => navigator.clipboard.writeText(`${location.origin}${location.pathname}?view=set&set=${set.map(id => itemSlug(item(id))).join(',')}`).then(() => setSaid(true), () => {});
  return (
    <div className="iq-sum">
      <h2>The whole set</h2><Gold n={t.gold} />
      {t.stats.length ? <dl>{t.stats.map(([n, v]) => <div key={n}><dt>{n}</dt><dd className="mb-num">{v}</dd></div>)}</dl> : <p>Choose an item and its numbers add up here.</p>}
      {t.over > 0 && <p className="iq-warn">Cooldown Reduction stops counting at {t.over}%.</p>}
      {t.twice.map(({ n, l }) => <p key={n} className="iq-warn">{and(l.map(x => x.n))} share the effect {n}. It works once.</p>)}
      <div className="iq-go"><button type="button" className="mb-key" disabled={!set.length} onClick={copy}><span aria-live="polite">{said ? 'Link copied' : 'Copy link'}</span></button><button type="button" className="mb-key" disabled={!set.length} onClick={clear}>Empty it</button></div>
    </div>
  );
}

const known = (s: string | null) => (s ?? '').split(',').map(w => bySlug(w)).filter((x): x is Item => !!x && fits(x)).reduce<number[]>((l, x) => (l.includes(x.id) ? l : toggle(l, x.id)), []);

export function ItemsPage() {
  const { look: choice, root } = useLook('mb iq');
  const [p, setP] = useSearchParams(), on = useHydrated(), get = (k: string) => (on && p.get(k)) || '';
  const put = (o: Record<string, string>) => setP(was => { for (const [k, v] of Object.entries(o)) if (v) was.set(k, v); else was.delete(k); return was; }, { replace: true, preventScrollReset: true });
  const [kept, setKept] = useState<Kept>({ set: null, foes: EXAMPLE, role: 'Marksman' }), [id, setId] = useState(FIRST), [at, setAt] = useState(0), [open, setOpen] = useState<'' | 'card' | 'foe' | 'pick'>('');
  const [q, setQ] = useState(''), [kind, setKind] = useState('All'), side = useRef<HTMLElement>(null), list = useBackUp<HTMLDivElement>(kind);
  const view: View = get('view') === 'team' ? 'team' : get('view') === 'set' ? 'set' : 'shop', wanted = get('item'), linked = get('set');
  const keep = (o: Partial<Kept>) => { const n = { ...kept, ...o }; setKept(n); try { sessionStorage.setItem(KEY, JSON.stringify(n)); } catch { /* storage is off */ } };
  // a look at a hero's page and back must not empty the set
  useEffect(() => {
    try {
      const s = JSON.parse(sessionStorage.getItem(KEY) ?? '') as Kept;
      if ((!s.set || s.set.every(x => bySlugId(x))) && s.foes.length === 5 && s.foes.every(i => i === null || H[i]) && ROLES.includes(s.role)) setKept(s);
    } catch { /* nothing kept */ }
  }, []);
  useEffect(() => { if (linked) setKept(k => ({ ...k, set: known(linked) })); }, [linked]);
  useEffect(() => { const x = bySlug(wanted); if (!x) return; setId(x.id); if (!side.current?.offsetParent) setOpen('card'); }, [wanted]);

  const { foes, role } = kept, set = kept.set ?? [], shown = kept.set ?? coreOf(STAR), team = foes.filter(i => i !== null), answers = against(team, role);
  const seen = view === 'team' && !answers.some(a => a.x.id === id) ? answers[0]?.x.id ?? id : id;
  // on a phone the item opens in a sheet, and the address stays as it is: changing it under an open sheet leaves a stray Back step
  const look = (n: number) => { setId(n); if (side.current?.offsetParent) { if (view === 'shop') put({ item: itemSlug(item(n)) }); } else setOpen('card'); };
  const change = (l: number[]) => { keep({ set: l }); if (linked && !open) put({ set: '' }); };
  const show = (v: View) => put({ view: v === 'shop' ? '' : v, item: '' });
  const card = <Card x={item(seen)} go={look} set={set} add={n => change(toggle(set, n))} />;
  const slots = (tap?: () => void) => (
    <ol className="iq-six">{Array.from({ length: SLOTS }, (_, k) => shown[k]).map((n, k) => (
      <li key={k}>{n === undefined ? <button type="button" className="iq-empty" aria-label={`Place ${k + 1}, empty`} disabled={!tap} onClick={tap}><span className="iq-ico"><Plus /></span><small>Empty</small></button>
        : <button type="button" aria-label={`Take out ${item(n).n}`} title={`Take out ${item(n).n}`} onClick={() => change(toggle(shown, n))}><span className="iq-ico"><Pic x={item(n)} s={60} /><Cross /></span><b>{item(n).n}</b><Gold n={item(n).gold} /></button>}</li>
    ))}</ol>
  );
  const tabs: [View, ReactNode][] = [['shop', 'All items'], ['team', 'Enemy team'], ['set', <>My set{set.length > 0 && <i className="iq-n mb-num">{set.length}</i>}</>]];

  return (
    <div {...root}>
      <Top title="Items" art="Terizla" sub={`What all ${WHOLE} items and boots do, in plain words. See what to buy against the team you are facing, and add up a set of six.`}>
        <Tabs label="Items" className="iq-views" items={tabs} value={view} on={show} />
      </Top>

      {view === 'shop' && (
        <section className="iq-two iq-shop" aria-label="All items">
          <div ref={list}><Shelf main say={choice === 'b'} on={x => look(x.id)} picked={x => x.id === id} inSet={set} q={q} setQ={setQ} kind={kind} setKind={setKind} /></div>
          <aside className="iq-side mb-box" ref={side}>{card}</aside>
        </section>
      )}

      {view === 'team' && (
        <section className="iq-two" aria-label="What to buy against a team">
          <div>
            <div className="iq-h"><h2>Their team</h2><p>{foes === EXAMPLE || foes.every((i, k) => i === EXAMPLE[k]) ? 'An example, with the most played hero of each lane. Tap one to change it.' : 'Tap a hero to change it.'}</p></div>
            <ul className="iq-foes">{foes.map((i, k) => (
              <li key={k}><button type="button" aria-label={i === null ? `Enemy ${k + 1}, empty` : `Change ${H[i].n}`} onClick={() => { setAt(k); setOpen('foe'); }}>{i === null ? <span className="iq-plus"><Plus /></span> : <img key={i} src={splash(i)} alt="" width="460" height="460" />}<b>{i === null ? `Enemy ${k + 1}` : H[i].n}</b></button></li>
            ))}</ul>
            <div className="iq-h iq-role"><h2>You play</h2><Tabs label="Your role" className="is-role" items={ROLES.map(r => [r, <><KindIco n={r} by="role" /><span>{r}</span></>])} value={role} on={r => keep({ role: r })} names={r => r} /><b aria-hidden="true">{role}</b></div>
            <div className="iq-h"><h2>Buy these</h2><p>{answers.length ? 'The one that answers most of them comes first.' : team.length ? 'Nothing special needed against them. Build your usual items.' : 'Add the heroes you are facing and the answers show up here.'}</p></div>
            {answers.length > 0 && <>
              <ol className="iq-ans">{answers.map(({ x, why }) => (
                <li key={x.id}><button type="button" aria-pressed={x.id === seen} onClick={() => look(x.id)}><Pic x={x} s={60} /><span><b>{x.n}</b>{why.map(w => <small key={w.say}><span>{w.who.map(i => <Face key={i} i={i} s={26} />)}</span>{and(w.who.map(i => H[i].n))} {w.say}.</small>)}</span><Gold n={x.gold} /></button></li>
              ))}</ol>
              <button type="button" className="mb-key" onClick={() => { keep({ set: answers.map(a => a.x.id).slice(0, SLOTS) }); show('set'); }}>Start a set with these</button>
            </>}
          </div>
          <aside className="iq-side mb-box" ref={side}>{card}</aside>
        </section>
      )}

      {view === 'set' && (
        <section className="iq-two iq-two--set" aria-label="My set">
          <div className="iq-top">
            <div className="iq-h"><h2>Your six</h2><p>{kept.set ? (set.length ? 'Tap an item to take it out.' : 'Choose your items, or start from a hero.') : `An example, with ${H[STAR].n}’s core items. Change anything.`}</p></div>
            {slots(() => { if (!document.querySelector<HTMLElement>('.iq-all')?.offsetParent) setOpen('pick'); else document.querySelector<HTMLElement>('.iq-all input')?.focus(); })}
            <button type="button" className="mb-key iq-choose" onClick={() => setOpen('pick')}>Choose items</button>
            <Chooser label="Start from a hero" hint="Start from a hero" value={-1} on={i => { change(coreOf(i)); }} />
          </div>
          <aside className="iq-side mb-box"><Total set={shown} clear={() => change([])} /></aside>
          <div className="iq-all"><Shelf main only={fits} on={x => change(toggle(shown, x.id))} picked={x => shown.includes(x.id)} q={q} setQ={setQ} kind={kind} setKind={setKind} /></div>
        </section>
      )}
      <p className="tl-note tl-note--page">Checked on {new Date(TAKEN).toLocaleDateString('en-US', { month: 'long', day: 'numeric', timeZone: 'UTC' })} for patch 2.2.38. Stats and effects from Moonton, prices and recipes from <a href="https://liquipedia.net/mobilelegends/Portal:Equipment" target="_blank" rel="noopener">Liquipedia</a> and <a href="https://mlbbhub.com/items" target="_blank" rel="noopener">MLBB Hub</a>, who builds what from <a href="https://arena.rone.dev" target="_blank" rel="noopener">Rone Arena API</a>. The plain words and the answers to a team are ours. Game data © Moonton.</p>

      <Sheet open={open === 'card'} close={() => setOpen('')} label={item(seen).n}>{card}</Sheet>
      <Sheet open={open === 'foe'} close={() => setOpen('')} label="Choose an enemy hero" wide><div className="iq-foe"><h2 className="sh-t">Enemy {at + 1}</h2><HeroGrid key={at} on={i => { setOpen(''); keep({ foes: foes.map((x, k) => (k === at ? i : x)) }); }} off={new Set(team)} />{foes[at] !== null && <button type="button" className="mb-key iq-none" onClick={() => { setOpen(''); keep({ foes: foes.map((x, k) => (k === at ? null : x)) }); }}>Leave this place empty</button>}</div></Sheet>
      <Sheet open={open === 'pick'} close={() => setOpen('')} label="Choose items" wide><h2 className="sh-t">Your six</h2><div className="iq-mini">{slots()}</div><Shelf only={fits} on={x => change(toggle(shown, x.id))} picked={x => shown.includes(x.id)} q={q} setQ={setQ} kind={kind} setKind={setKind} /><button type="button" className="mb-key mb-key--red iq-done" onClick={() => void closeAllOverlays()}>Done</button></Sheet>
    </div>
  );
}
const bySlugId = (id: number) => ITEMS.some(x => x.id === id && fits(x));
