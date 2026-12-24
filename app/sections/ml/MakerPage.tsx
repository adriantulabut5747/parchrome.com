// The Tier List Maker: tap a hero into the tier that is on, or drag it. The lists stay in this browser, and go out as a link or a picture.
import { memo, useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as Press } from 'react';
import { flushSync } from 'react-dom';
import { copyText } from '~/sections/codm/util';
import { withBase } from '~/shell/paths';
import { BEST, few, H, plays, plural, SORTS, tiers, win, type By, type Sort } from './data';
import { COLOURS, fresh, MAX_ROWS, NAME_MAX, pack, placed, put, SETS, SIZES, swapRows, TITLE_MAX, unpack, type List, type Row } from './maker';
import { savePicture } from './makerPicture';
import { Face, Field, KindTabs, Say, Tabs } from './parts';
import { Sheet, Top } from './tools';
import { useLook } from './useLook';
import './maker.css';

const IDS = H.map(h => h.id), ABC = H.map((_, i) => i).sort((a, b) => H[a].n.localeCompare(H[b].n)), KEY = 'ml-tier-lists', OFF = -1;
interface Kept { id: string; at: number; q: string }
const kept = (): Kept[] => { try { const l: unknown = JSON.parse(localStorage.getItem(KEY) ?? '[]'); return Array.isArray(l) ? l.filter((x): x is Kept => typeof x?.id === 'string' && typeof x.at === 'number' && typeof x.q === 'string' && !!unpack(x.q, IDS)) : []; } catch { return []; } };
const newId = () => crypto.randomUUID?.() ?? String(Date.now());
const label = (r: Row, k: number) => r.name.trim() || `Tier ${k + 1}`;
const paint = (c: number) => ({ '--c': COLOURS[c][1] }) as CSSProperties;
/** Our own tier list by one of the three numbers, as a start. */
const live = (s: Sort): List => { const { rows } = tiers(s, BEST); return { ...fresh(), title: `My list from ${SORTS[s].tab.toLowerCase()}`, rows: rows.map((r, k) => ({ name: r.t, c: fresh('f').rows[k].c, h: [...r.list] })) }; };

const PATHS = { undo: 'M8 4 3.5 8.500 8 13M4 8.500h10a6 6 0 0 1 0 12H9', redo: 'M16 4l4.500 4.500L16 13M20 8.500H10a6 6 0 0 0 0 12h5', edit: 'M4 20l1-4.500L16.500 4l3.500 3.500L8.500 19z', plus: 'M12 5v14M5 12h14', bin: 'M4.500 7h15M9.500 7V4h5v3M6.500 7l1 13h9l1-13', up: 'M12 19V5M6 11l6-6 6 6', down: 'M12 5v14M6 13l6 6 6-6', off: 'M7 7l10 10M17 7 7 17' };
const I = ({ n }: { n: keyof typeof PATHS }) => <svg className="mk-i" viewBox="0 0 24 24" aria-hidden="true"><path d={PATHS[n]} /></svg>;

/** Every change can be taken back. What is typed in one box in one go counts as one change. */
function useHistory() {
  const [s, set] = useState({ past: [] as List[], now: fresh(), next: [] as List[], touched: false, box: '' });
  return {
    ...s,
    put: useCallback((f: (l: List) => List, box = '') => set(o => { const now = f(o.now); return now === o.now ? o : { past: box && o.box === box ? o.past : [...o.past, o.now].slice(-100), now, next: [], touched: true, box }; }), []),
    load: useCallback((now: List, touched = false) => set({ past: [], now, next: [], touched, box: '' }), []),
    undo: () => set(o => (o.past.length ? { past: o.past.slice(0, -1), now: o.past.at(-1)!, next: [o.now, ...o.next], touched: true, box: '' } : o)),
    redo: () => set(o => (o.next.length ? { past: [...o.past, o.now], now: o.next[0], next: o.next.slice(1), touched: true, box: '' } : o)),
  };
}

type Aim = { hero: number; row: number | null; at: number };
/** A hero under the pointer. A mouse drags at once, a finger after a short hold, so a swipe still scrolls the page. */
function useDrag(list: List, drop: (a: Aim) => void) {
  const [aim, setAim] = useState<Aim | null>(null), ghost = useRef<HTMLDivElement>(null), was = useRef(false), now = useRef({ list, drop, aim }); now.current = { list, drop, aim };
  const box = useRef<HTMLDivElement>(null), on = useRef(false);
  const still = useCallback((e: TouchEvent) => { if (on.current && e.cancelable) e.preventDefault(); }, []);
  useEffect(() => { const b = box.current!; b.addEventListener('touchmove', still, { passive: false }); return () => b.removeEventListener('touchmove', still); }, [still]);
  const grab = useCallback((e: Press<HTMLElement>, hero: number) => {
    if (e.button || !e.isPrimary) return;
    const el = e.currentTarget, id = e.pointerId, touch = e.pointerType !== 'mouse', x0 = e.clientX, y0 = e.clientY; let x = x0, y = y0, frame = 0;
    const main = el.closest('.coc-main'), scroller = main && main.scrollHeight > main.clientHeight + 1 && getComputedStyle(main).overflowY !== 'visible' && innerWidth > 970 ? main : window;
    const see = () => {
      const under = document.elementFromPoint(x, y), row = under?.closest<HTMLElement>('[data-row]'), a = now.current.aim; if (!row) { if (a?.row !== null) setAim({ hero, row: null, at: 0 }); return; }
      const k = Number(row.dataset.row), tile = under!.closest<HTMLElement>('[data-h]'), t = tile ? Number(tile.dataset.h) : -1; if (t === hero && k !== OFF) return;
      const others = k === OFF ? [] : now.current.list.rows[k].h.filter(i => i !== hero), n = others.indexOf(t), r = tile?.getBoundingClientRect(), at = n < 0 || !r ? others.length : n + (x > r.left + r.width / 2 ? 1 : 0);
      if (!a || a.row !== k || a.at !== at) setAim({ hero, row: k, at });
    };
    const tick = () => {
      if (ghost.current) ghost.current.style.transform = `translate(${x}px, ${y}px)`;
      // only on the way to an edge: a hero picked up near one must not start the page moving
      const top = y < y0 - 16 ? 150 - y : 0, low = y > y0 + 16 ? y - (innerHeight - (innerWidth > 970 ? 70 : 190)) : 0, by = top > 0 ? -top : low > 0 ? low : 0; if (by) scroller.scrollBy({ top: Math.max(-16, Math.min(16, by / 5)), behavior: 'instant' });
      see(); frame = requestAnimationFrame(tick);
    };
    const start = () => { on.current = was.current = true; if (touch) navigator.vibrate?.(10); getSelection()?.removeAllRanges(); setAim({ hero, row: null, at: 0 }); frame = requestAnimationFrame(tick); };
    const timer = touch ? setTimeout(start, 220) : 0;
    const move = (v: PointerEvent) => { if (v.pointerId !== id) return; x = v.clientX; y = v.clientY; if (!on.current && Math.hypot(x - x0, y - y0) > 7) { if (touch) end(); else start(); } };
    const end = (v?: PointerEvent | KeyboardEvent) => {
      if (v instanceof KeyboardEvent ? v.key !== 'Escape' : v && v.pointerId !== id) return;
      clearTimeout(timer); cancelAnimationFrame(frame); el.removeEventListener('touchmove', still);
      document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', end); document.removeEventListener('pointercancel', end); document.removeEventListener('keydown', end);
      if (on.current) { on.current = false; const a = now.current.aim; if (v?.type === 'pointerup' && a && a.row !== null) now.current.drop(a); setAim(null); setTimeout(() => { was.current = false; }, 0); }
    };
    el.addEventListener('touchmove', still, { passive: false }); // the tile may leave the page while it is held, its own touches still come here
    document.addEventListener('pointermove', move); document.addEventListener('pointerup', end); document.addEventListener('pointercancel', end); document.addEventListener('keydown', end);
  }, [still]);
  return { aim, grab, ghost, box, /** true for the click a mouse sends after a drag */ dragged: () => was.current };
}

const Tile = memo(({ i, s, name, on, dim, tap, grab }: { i: number; s: number; name: boolean; on?: boolean; dim?: boolean; tap: (i: number, el: HTMLElement) => void; grab: (e: Press<HTMLElement>, i: number) => void }) => (
  <li className={dim ? 'is-dim' : ''}><button type="button" data-h={i} title={name ? undefined : H[i].n} aria-label={H[i].n} aria-pressed={on} onPointerDown={e => grab(e, i)} onClick={e => tap(i, e.currentTarget)} onContextMenu={e => e.preventDefault()}><Face i={i} s={s} />{name && <b>{H[i].n.replace(/( \w+)-/, '$1-\u2060')}</b>}</button></li>
));
const TierRow = memo(({ r, k, open, on, held, dim, size, names, tap, grab, choose, edit }: { r: Row; k: number; /** the one tier phones show while heroes are added */ open: boolean; on: boolean; held: number | null; dim: number | null; size: number; names: boolean; tap: (i: number, el: HTMLElement) => void; grab: (e: Press<HTMLElement>, i: number) => void; choose: (k: number) => void; edit: (k: number) => void }) => {
  const long = Math.max(...label(r, k).split(' ').map(w => w.length));
  return (
    <section className={'mk-row' + (on ? ' is-on' : '') + (open ? ' is-open' : '') + (names ? ' has-names' : '')} data-row={k} style={{ ...paint(r.c), '--long': long, '--f': SIZES[size][1] + 'px' } as CSSProperties} aria-label={`${label(r, k)}, ${plural(r.h.length, 'hero').replace('heros', 'heroes')}`}>
      <div className="mk-tier">
        <button type="button" className={'mk-name' + (r.name.trim().length < 3 && r.name.trim() ? ' is-big' : '')} aria-pressed={on} title="Put the next heroes here" onClick={() => choose(k)}><span>{label(r, k)}</span></button>
        <button type="button" className="mk-edit" aria-label={`Change ${label(r, k)}`} title="Name, color and place" onClick={() => edit(k)}><I n="edit" /></button>
      </div>
      <ul>{r.h.map(i => <Tile key={i} i={i} s={SIZES[size][1]} name={names} on={held === i} dim={dim === i} tap={tap} grab={grab} />)}{!r.h.length && <li className="mk-none">{on ? 'The heroes you tap land here.' : 'Empty'}</li>}</ul>
    </section>
  );
});

/** What the numbers say about the list: the hero up top who wins least, and one far down who wins a lot. */
function verdict(l: List) {
  const known = (i: number) => !few(i, BEST), all = l.rows.flatMap(r => r.h); if (all.length < 5 || l.rows.length < 2) return null;
  const top = l.rows[0].h.filter(known).sort((a, b) => win(a) - win(b))[0], low = l.rows.slice(-2).flatMap(r => r.h).filter(known).sort((a, b) => win(b) - win(a))[0], where = (i: number) => label(l.rows.find(r => r.h.includes(i))!, l.rows.findIndex(r => r.h.includes(i)));
  if (top !== undefined && win(top) < 49) return `${H[top].n} is up in ${where(top)} and wins ${win(top).toFixed(1)}% right now. That is b-\u2060brave.`;
  if (low !== undefined && low !== top && win(low) > 52) return `${H[low].n} is down in ${where(low)} but wins ${win(low).toFixed(1)}% right now. Are you sure?`;
  return top !== undefined ? 'I checked your top row against the win rates. It holds up, r-\u2060really.' : null;
}

export function MakerPage() {
  const { look, root } = useLook('mb'), [part, setPart] = useState('Add heroes');
  const { now: list, past, next, touched, put: change, load, undo, redo } = useHistory(), id = useRef(''), [mine, setMine] = useState<Kept[]>([]);
  const [to, setTo] = useState(0), [held, setHeld] = useState<number | null>(null), [sheet, setSheet] = useState<'lists' | number | null>(null), [said, setSaid] = useState<'link' | 'busy' | 'fail' | ''>('');
  const [q, setQ] = useState(''), [by, setBy] = useState<By>('lane'), [kind, setKind] = useState('All'), pool = useRef<HTMLDivElement>(null), [near, setNear] = useState(false);
  const target = Math.min(to, list.rows.length - 1), used = placed(list), left = H.length - used.size, close = useCallback(() => setSheet(null), []);

  // the list in the address, or the one worked on last
  useEffect(() => {
    const all = kept(), linked = location.search.length > 1 ? unpack(location.search, IDS) : null, same = linked && all.find(x => x.q === pack(linked, IDS)); setMine(all);
    if (linked && !same) return load(linked);
    const last = same || all[0]; if (last) { id.current = last.id; load(unpack(last.q, IDS)!); }
  }, [load]);
  useEffect(() => {
    if (!touched || (!id.current && !placed(list).size)) return; // nothing worth keeping yet
    if (!id.current) { id.current = newId(); if (location.search) history.replaceState(history.state, '', location.pathname); } // a list from a link is kept as a copy once it is changed
    const all = [{ id: id.current, at: Date.now(), q: pack(list, IDS) }, ...kept().filter(x => x.id !== id.current)]; setMine(all);
    try { localStorage.setItem(KEY, JSON.stringify(all)); } catch { /* private window: the list lasts until the page closes */ }
  }, [list, touched]);
  useEffect(() => { if (look === 'b') setKind('Roam'); }, [look]); // one lane is short enough to see whole
  useEffect(() => { const o = new IntersectionObserver(e => setNear(e[0].isIntersecting), { rootMargin: '0px 0px -35%' }); o.observe(pool.current!); return () => o.disconnect(); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  /** The board above the list of heroes grows and shrinks. The hero list stays where it is on the screen. */
  const hold = (f: () => void) => {
    const p = pool.current!, y = p.getBoundingClientRect().top; flushSync(f);
    const by = p.getBoundingClientRect().top - y, main = p.closest('.coc-main'); if (by) (innerWidth > 970 && main ? main : window).scrollBy({ top: by, behavior: 'instant' });
  };
  const drag = useDrag(list, a => { setHeld(null); change(l => put(l, a.hero, a.row!, a.at)); });
  const live$ = useRef({ target, held, dragged: drag.dragged }); live$.current = { target, held, dragged: drag.dragged };
  const add = useCallback((i: number) => { if (live$.current.dragged()) return; setHeld(null); hold(() => change(l => put(l, i, live$.current.target))); }, [change]);
  const take = useCallback((i: number) => { if (!live$.current.dragged()) setHeld(h => (h === i ? null : i)); }, []);
  const choose = useCallback((k: number) => { const h = live$.current.held; if (h === null) setTo(k); else { change(l => put(l, h, k)); setHeld(null); } }, [change]);
  const edit = useCallback((k: number) => setSheet(k), []);
  const open = (l: List, i = '', isNew = false) => { id.current = i; load(l, isNew); setTo(0); setHeld(null); close(); if (location.search) history.replaceState(history.state, '', location.pathname); };
  const copy = () => copyText(location.origin + withBase('/mobile-legends/tier-list-maker') + '?' + pack(list, IDS), () => { setSaid('link'); setTimeout(() => setSaid(''), 1800); });
  const save = async () => { setSaid('busy'); try { await savePicture(list); setSaid(''); } catch (e) { setSaid((e as Error).name === 'AbortError' ? '' : 'fail'); } };

  const { aim } = drag, shown = aim && aim.row !== null ? put(list, aim.hero, aim.row, aim.at) : list, row = typeof sheet === 'number' ? list.rows[sheet] : undefined;
  const heroes = ABC.filter(i => !used.has(i) && plays(i, kind) && H[i].n.toLowerCase().includes(q.trim().toLowerCase())), line = verdict(list);
  const setRow = (k: number, r: Partial<Row>, box?: string) => change(l => ({ ...l, rows: l.rows.map((x, n) => (n === k ? { ...x, ...r } : x)) }), box);
  return (
    <div {...root} data-part={part}>
      <Top title="Tier list maker" art="Kagura" sub="Put heroes in your own order. Then send it as a link or a picture." say="Tap a tier, then the heroes who belong in it. You can drag them too.">
        <div className="mk-start"><button type="button" className="mb-key" onClick={() => open(live('win'), '', true)}>Start from our list</button><button type="button" className="mb-key" onClick={() => setSheet('lists')}>More lists</button></div>
      </Top>
      <div className={'mk' + (aim ? ' is-dragging' : '')} ref={drag.box}>
        <div className="mk-board mb-box">
          <div className="mk-head">
            <input className="mk-title" type="text" value={list.title} maxLength={TITLE_MAX} placeholder="Name your list" aria-label="Name of the list" autoComplete="off" spellCheck={false} onChange={e => change(l => ({ ...l, title: e.target.value }), 'title')} />
            <button type="button" className="mb-key" onClick={copy}><span aria-live="polite">{said === 'link' ? 'Copied' : 'Copy link'}</span></button>
            <button type="button" className="mb-key mb-key--red" disabled={said === 'busy'} onClick={save}>Save picture</button>
          </div>
          {said === 'fail' && <p className="mk-fail" role="alert">The picture could not be made. Try again, or take a screenshot.</p>}
          {look === 'b' && <><div className="lo-keys mk-parts ph-only" role="group" aria-label="What to show">{['Add heroes', 'Whole list'].map(n => <button key={n} type="button" aria-pressed={n === part} onClick={() => setPart(n)}>{n}</button>)}</div>
            <div className="mk-keys mk-tiers ph-only" role="group" aria-label="Tier the heroes go to">{list.rows.map((r, k) => <button key={k} type="button" style={paint(r.c)} aria-pressed={k === target} onClick={() => { setHeld(null); setTo(k); }}>{label(r, k)}<small className="mb-num">{r.h.length}</small></button>)}</div></>}
          {shown.rows.map((r, k) => <TierRow key={k} r={r} k={k} open={k === target} on={held === null && !aim && k === target} held={held} dim={aim?.hero ?? null} size={list.size} names={list.names} tap={take} grab={drag.grab} choose={choose} edit={edit} />)}
          <div className="mk-foot">
            <div className="mk-steps">
              <button type="button" className="mb-key" disabled={list.rows.length >= MAX_ROWS} onClick={() => { change(l => ({ ...l, rows: [...l.rows, { name: '', c: 3, h: [] }] })); setSheet(list.rows.length); }}><I n="plus" />Add tier</button>
              <button type="button" className="mb-key mk-sq" aria-label="Undo" title="Undo" disabled={!past.length} onClick={undo}><I n="undo" /></button>
              <button type="button" className="mb-key mk-sq" aria-label="Redo" title="Redo" disabled={!next.length} onClick={redo}><I n="redo" /></button>
              <button type="button" className="mb-key" disabled={!used.size} onClick={() => change(l => ({ ...l, rows: l.rows.map(r => ({ ...r, h: [] })) }))}>Clear</button>
            </div>
            <div className="mk-look">
              <Tabs label="Size of the heroes" items={SIZES.map(([n]) => [n, n[0]])} value={SIZES[list.size][0]} names={n => n} on={n => change(l => ({ ...l, size: SIZES.findIndex(x => x[0] === n) }))} />
              <Tabs label="Names under the heroes" items={[['on', 'Names'], ['off', 'Faces']]} value={list.names ? 'on' : 'off'} on={v => change(l => ({ ...l, names: v === 'on' }))} />
            </div>
          </div>
          {line && <Say>{line}</Say>}
        </div>
        <div className="mk-pool mb-box" data-row={OFF} ref={pool}>
          <div className={'mk-dock' + (near || held !== null ? ' is-near' : '')} role="group" aria-label={held === null ? 'Tier the heroes go to' : `Move ${H[held].n}`}>
            <p>{held === null ? 'Tapped heroes go to' : <>Move <b>{H[held].n}</b> to</>}{held !== null && <button type="button" onClick={() => { const h = held; setHeld(null); hold(() => change(l => put(l, h, OFF))); }}><I n="off" />Take off</button>}</p>
            <div className="mk-keys">{list.rows.map((r, k) => <button key={k} type="button" style={paint(r.c)} aria-pressed={held === null && k === target} onClick={() => choose(k)}>{label(r, k)}<small className="mb-num">{r.h.length}</small></button>)}</div>
          </div>
          <Field label="Find a hero" hint="Find a hero" value={q} on={t => { setQ(t); setKind('All'); }} />
          <KindTabs by={by} setBy={setBy} value={kind} on={setKind} />
          <p className="mk-left">{left ? `${left} of ${H.length} not placed yet` : 'Every hero has a tier. Nice.'}</p>
          <ul>
            {heroes.map(i => <Tile key={i} i={i} s={52} name dim={aim?.hero === i} tap={add} grab={drag.grab} />)}
            {!heroes.length && left > 0 && <li className="mk-none">{q ? 'No free hero is called that.' : `Every ${kind} hero is placed.`}</li>}
          </ul>
        </div>
      </div>
      <div className={'mk-ghost' + (aim ? ' is-on' : '')} ref={drag.ghost} aria-hidden="true">{aim && <Face i={aim.hero} s={64} />}</div>

      <Sheet open={sheet === 'lists'} close={close} label="Lists" wide>
        <h2 className="sh-t">Start a list</h2>
        <ul className="mk-sets">
          {SETS.map(s => <li key={s.key}><button type="button" onClick={() => open(fresh(s.key), '', true)}><b>{s.name}</b><small>{s.sub}</small><i aria-hidden="true">{s.rows.map((r, n) => <u key={n} style={paint(r.c)} />)}</i></button></li>)}
          {(['win', 'pick', 'ban'] as Sort[]).map(s => <li key={s}><button type="button" onClick={() => open(live(s), '', true)}><b>{SORTS[s].tab}</b><small>Our list from Glory and Immortal, yours to change</small><i aria-hidden="true">{tiers(s, BEST).rows[0].list.slice(0, 5).map(i => <Face key={i} i={i} s={26} />)}</i></button></li>)}
        </ul>
        {mine.length > 0 && <><h3 className="mk-h">Kept in this browser</h3><ul className="mk-mine">{mine.map(x => { const l = unpack(x.q, IDS)!, on = x.id === id.current, all = l.rows.flatMap(r => r.h); return (
          <li key={x.id}><button type="button" aria-current={on || undefined} onClick={() => open(l, x.id)}><span><b>{l.title.trim() || 'No name'}</b><small>{on ? 'Open now' : new Date(x.at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}, {all.length} {all.length === 1 ? 'hero' : 'heroes'}</small></span><i aria-hidden="true">{all.slice(0, 5).map(i => <Face key={i} i={i} s={30} />)}</i></button>
            <button type="button" className="mk-bin" aria-label={`Delete ${l.title}`} title="Delete" onClick={() => { const rest = kept().filter(y => y.id !== x.id); try { localStorage.setItem(KEY, JSON.stringify(rest)); } catch { /* it was never kept */ } setMine(rest); if (on) { id.current = ''; load(fresh()); } }}><I n="bin" /></button></li>); })}</ul></>}
      </Sheet>
      <Sheet open={!!row} close={close} label="Change a tier">
        {row && typeof sheet === 'number' && <form className="mk-form" onSubmit={e => { e.preventDefault(); close(); }}>
          <h2 className="sh-t">Change this tier</h2>
          <label htmlFor="mkName">Name</label>
          <input id="mkName" type="text" value={row.name} maxLength={NAME_MAX} placeholder={`Tier ${sheet + 1}`} autoComplete="off" spellCheck={false} onChange={e => setRow(sheet, { name: e.target.value }, `name${sheet}`)} />
          <span id="mkColour">Color</span>
          <div className="mk-colours" role="group" aria-labelledby="mkColour">{COLOURS.map(([n], c) => <button key={n} type="button" style={paint(c)} aria-label={n} title={n} aria-pressed={c === row.c} onClick={() => setRow(sheet, { c })} />)}</div>
          <div className="mk-two">
            <button type="button" className="mb-key" disabled={!sheet} onClick={() => { change(l => swapRows(l, sheet, -1)); setSheet(sheet - 1); }}><I n="up" />Move up</button>
            <button type="button" className="mb-key" disabled={sheet === list.rows.length - 1} onClick={() => { change(l => swapRows(l, sheet, 1)); setSheet(sheet + 1); }}><I n="down" />Move down</button>
            <button type="button" className="mb-key" disabled={list.rows.length < 2} onClick={() => { close(); change(l => ({ ...l, rows: l.rows.filter((_, n) => n !== sheet) })); }}><I n="bin" />Delete tier</button>
            <button type="submit" className="mb-key mb-key--red">Done</button>
          </div>
        </form>}
      </Sheet>
    </div>
  );
}
