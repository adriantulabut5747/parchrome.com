// A tier list of your own, for either game: tap a fighter into the tier that is on, or drag. It stays in this browser and goes out as a link or a picture.
import { memo, useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent as Press } from 'react';
import { flushSync } from 'react-dom';
import { COLOURS, fresh, MAX_ROWS, NAME_MAX, pack, placed, put, swapRows, TITLE_MAX, unpack, type List, type Row } from '~/sections/ml/maker';
import { OFF, useDrag, useHistory } from '~/sections/ml/makerHooks';
import { loadImage, savePicture, type Faces } from '~/sections/ml/makerPicture';
import { withBase } from '~/shell/paths';
import { CAST, type Game } from './data';
import { stats, useLive } from './live';
import { Face, Find, Page, Sheet, useGame } from './Page';
import { Copy, pic } from './parts';

/** A link keeps a fighter by the place in here, so a new fighter goes at the end. Tekken 7's cast is complete. */
export const ORDER: Record<Game, string[]> = {
  8: ['alisa', 'anna', 'armor-king', 'asuka', 'azucena', 'bob', 'bryan', 'claudio', 'clive', 'devil-jin', 'dragunov', 'eddy', 'fahkumram', 'feng', 'heihachi', 'hwoarang', 'jack-8', 'jin', 'jun', 'kazuya', 'king', 'kuma', 'kunimitsu', 'lars', 'law', 'lee', 'leo', 'leroy', 'lidia', 'lili', 'miary-zo', 'nina', 'panda', 'paul', 'raven', 'reina', 'roger-jr', 'shaheen', 'steve', 'victor', 'xiaoyu', 'yoshimitsu', 'zafina'],
  7: CAST['7'].map(f => f.id),
};
const KEY = 'pc-tekken-tiers-', label = (r: Row, k: number) => r.name.trim() || `Tier ${k + 1}`, paint = (c: number) => ({ '--c': COLOURS[c][1] }) as CSSProperties;
const PATHS = { undo: 'M8 4 3.5 8.500 8 13M4 8.500h10a6 6 0 0 1 0 12H9', redo: 'M16 4l4.500 4.500L16 13M20 8.500H10a6 6 0 0 0 0 12h5', edit: 'M4 20l1-4.500L16.500 4l3.500 3.500L8.500 19z', plus: 'M12 5v14M5 12h14', bin: 'M4.500 7h15M9.500 7V4h5v3M6.500 7l1 13h9l1-13', up: 'M12 19V5M6 11l6-6 6 6', down: 'M12 5v14M6 13l6 6 6-6' };
const I = ({ n }: { n: keyof typeof PATHS }) => <svg className="tm-i" viewBox="0 0 24 24" aria-hidden="true"><path d={PATHS[n]} /></svg>;
const start = (): List => ({ ...fresh('f'), title: 'My Tekken tier list' });

type Grab = (e: Press<HTMLElement>, i: number) => void;
const Tile = memo(({ game, i, on, dim, tap, grab }: { game: Game; i: number; on?: boolean; dim?: boolean; tap: (i: number) => void; grab: Grab }) => { const f = CAST[game][i]; return (
  <li className={dim ? 'is-dim' : undefined}><button type="button" data-h={i} aria-pressed={on} onPointerDown={e => grab(e, i)} onClick={() => tap(i)} onContextMenu={e => e.preventDefault()}><Face game={game} id={f.id} size={56} /><b>{f.name}</b></button></li>); });

function Board({ game }: { game: Game }) {
  const live = useLive(), cast = CAST[game], ids = cast.map(f => ORDER[game].indexOf(f.id));
  const { now: list, past, next, touched, put: change, load, undo, redo } = useHistory(start), [to, setTo] = useState(0), [held, setHeld] = useState<number | null>(null), [sheet, setSheet] = useState<number | null>(null), [q, setQ] = useState(''), [busy, setBusy] = useState<'' | 'busy' | 'fail'>('');
  const target = Math.min(to, list.rows.length - 1), used = placed(list), pool = useRef<HTMLDivElement>(null), close = useCallback(() => setSheet(null), []);
  useEffect(() => {
    let kept: string | null = null; try { kept = localStorage.getItem(KEY + game); } catch { /* nothing kept */ }
    const l = (location.search.includes('r=') ? unpack(location.search, ids) : null) ?? (kept ? unpack(kept, ids) : null); if (l) load(l);
  }, [load, game]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { if (!touched) return; try { localStorage.setItem(KEY + game, pack(list, ids)); } catch { /* private window: it lasts until the page closes */ } if (location.search.includes('r=')) history.replaceState(history.state, '', location.pathname + (game === '7' ? '?game=7' : '')); }, [list, touched]); // eslint-disable-line react-hooks/exhaustive-deps
  /** The board above the faces grows and shrinks. The faces stay where they are on the screen. */
  const hold = (f: () => void) => { const p = pool.current!, y = p.getBoundingClientRect().top; flushSync(f); const by = p.getBoundingClientRect().top - y, main = p.closest('.coc-main'); if (by) (innerWidth > 970 && main ? main : window).scrollBy({ top: by, behavior: 'instant' }); };
  const drag = useDrag(list, a => { setHeld(null); change(l => put(l, a.hero, a.row!, a.at)); }), now = useRef({ target, dragged: drag.dragged }); now.current = { target, dragged: drag.dragged };
  const add = useCallback((i: number) => { if (now.current.dragged()) return; setHeld(null); hold(() => change(l => put(l, i, now.current.target))); }, [change]);
  const take = useCallback((i: number) => { if (!now.current.dragged()) setHeld(h => (h === i ? null : i)); }, []);
  const choose = (k: number) => { if (held === null) setTo(k); else { change(l => put(l, held, k)); setHeld(null); } };
  const fromLive = () => { const all = stats(live, 'all').sort((a, b) => b.rate - a.rate), n = all.length, cuts = [0.08, 0.24, 0.5, 0.74, 0.9, 0.97, 1], f = start(); change(() => ({ ...f, title: 'Tekken 8 by win rate', rows: f.rows.map((r, k) => ({ ...r, h: all.slice(Math.round((cuts[k - 1] ?? 0) * n), Math.round(cuts[k] * n)).map(s => cast.findIndex(c => c.id === s.id)) })) })); setHeld(null); };
  const faces = async (): Promise<Faces> => { const need = [...used], imgs = await Promise.all(need.map(i => loadImage(pic('face', cast[i].id, game)))), at = new Map(need.map((i, k) => [i, imgs[k]])); return i => [at.get(i)!, 0, 0, at.get(i)!.naturalWidth]; };
  const save = async () => { setBusy('busy'); try { await savePicture(list, cast.map(f => f.name), faces); setBusy(''); } catch (e) { setBusy((e as Error).name === 'AbortError' ? '' : 'fail'); } };
  const { aim } = drag, shown = aim && aim.row !== null ? put(list, aim.hero, aim.row, aim.at) : list, row = sheet === null ? undefined : list.rows[sheet];
  const free = cast.map((_, i) => i).filter(i => !used.has(i) && cast[i].name.toLowerCase().includes(q.trim().toLowerCase())), setRow = (k: number, r: Partial<Row>, box?: string) => change(l => ({ ...l, rows: l.rows.map((x, n) => (n === k ? { ...x, ...r } : x)) }), box);
  const link = () => location.origin + withBase('/tekken/tier-list') + '?' + pack(list, ids) + (game === '7' ? '&game=7' : '');
  return (
    <div className={'tm' + (aim ? ' is-dragging' : '') + (held === null ? '' : ' has-held')} ref={drag.box}>
      <div className="tm-board tk-box">
        <div className="tm-head">
          <input type="text" value={list.title} maxLength={TITLE_MAX} placeholder="Name your list" aria-label="Name of the list" autoComplete="off" spellCheck={false} onChange={e => change(l => ({ ...l, title: e.target.value }), 'title')} />
          <Copy text={link}>Copy link</Copy>
          <button type="button" className="tk-key is-red" disabled={busy === 'busy' || !used.size} onClick={save}>{busy === 'busy' ? 'Drawing' : 'Save picture'}</button>
        </div>
        {busy === 'fail' && <p className="tm-fail" role="alert">The picture could not be made. Try again, or take a screenshot.</p>}
        {shown.rows.map((r, k) => (
          <section key={k} className={'tm-row' + (held === null && !aim && k === target ? ' is-on' : '')} data-row={k} style={{ ...paint(r.c), '--long': Math.max(...label(r, k).split(' ').map(w => w.length)) } as CSSProperties} aria-label={`${label(r, k)}, ${r.h.length} ${r.h.length === 1 ? 'fighter' : 'fighters'}`}>
            <div className="tm-tier"><button type="button" className={r.name.trim().length < 3 && r.name.trim() ? 'is-big' : undefined} aria-pressed={k === target} title="Put the next fighters here" onClick={() => choose(k)}>{label(r, k)}</button><button type="button" className="tm-edit" aria-label={`Change ${label(r, k)}`} title="Name, color and place" onClick={() => setSheet(k)}><I n="edit" /></button></div>
            <ul>{r.h.map(i => <Tile key={i} game={game} i={i} on={held === i} dim={aim?.hero === i} tap={take} grab={drag.grab} />)}{!r.h.length && <li className="tm-none">{k === target ? 'The fighters you tap land here.' : 'Empty'}</li>}</ul>
          </section>
        ))}
        <div className="tm-foot">
          <button type="button" className="tk-key" disabled={list.rows.length >= MAX_ROWS} onClick={() => { change(l => ({ ...l, rows: [...l.rows, { name: '', c: 3, h: [] }] })); setSheet(list.rows.length); }}><I n="plus" />Add tier</button>
          <button type="button" className="tk-key" disabled={!past.length} onClick={undo}><I n="undo" />Undo</button>
          <button type="button" className="tk-key" disabled={!next.length} onClick={redo}><I n="redo" />Redo</button>
          {game === '8' && !used.size ? <button type="button" className="tk-key" onClick={fromLive}>Fill by win rate</button>
            : <button type="button" className="tk-key" disabled={!used.size} onClick={() => change(l => ({ ...l, rows: l.rows.map(r => ({ ...r, h: [] })) }))}>Clear</button>}
        </div>
      </div>
      <div className="tm-pool tk-box" data-row={OFF} ref={pool}>
        <div className="tm-dock" role="group" aria-label={held === null ? 'Tier the fighters go to' : `Move ${cast[held].name}`}>
          <p>{held === null ? 'Tapped fighters go to' : <span>Move <b>{cast[held].name}</b> to</span>}{held !== null && <button type="button" onClick={() => { const h = held; setHeld(null); hold(() => change(l => put(l, h, OFF))); }}>Take off</button>}</p>
          <div>{list.rows.map((r, k) => <button key={k} type="button" style={paint(r.c)} aria-pressed={held === null && k === target} onClick={() => choose(k)}>{label(r, k)}<small>{r.h.length}</small></button>)}</div>
        </div>
        <Find q={q} setQ={setQ} label="Find a fighter" hint="Find a fighter" />
        <p className="tm-left">{cast.length - used.size ? `${cast.length - used.size} of ${cast.length} not placed yet` : 'Everybody has a tier.'}</p>
        <ul>{free.map(i => <Tile key={i} game={game} i={i} dim={aim?.hero === i} tap={add} grab={drag.grab} />)}{!free.length && used.size < cast.length && <li className="tm-none">Nobody left is called that.</li>}</ul>
      </div>
      <div className={'tm-ghost' + (aim ? ' is-on' : '')} ref={drag.ghost} aria-hidden="true">{aim && <Face game={game} id={cast[aim.hero].id} size={64} />}</div>
      <Sheet open={!!row} close={close} label="Change this tier">
        {row && sheet !== null && <form className="tm-form" onSubmit={e => { e.preventDefault(); close(); }}>
          <label htmlFor="tmName">Name</label><input id="tmName" type="text" value={row.name} maxLength={NAME_MAX} placeholder={`Tier ${sheet + 1}`} autoComplete="off" spellCheck={false} onChange={e => setRow(sheet, { name: e.target.value }, `name${sheet}`)} />
          <span id="tmColour">Color</span><div className="tm-colours" role="group" aria-labelledby="tmColour">{COLOURS.map(([n], c) => <button key={n} type="button" style={paint(c)} aria-label={n} title={n} aria-pressed={c === row.c} onClick={() => setRow(sheet, { c })} />)}</div>
          <div className="tm-two">
            <button type="button" className="tk-key" disabled={!sheet} onClick={() => { change(l => swapRows(l, sheet, -1)); setSheet(sheet - 1); }}><I n="up" />Move up</button>
            <button type="button" className="tk-key" disabled={sheet === list.rows.length - 1} onClick={() => { change(l => swapRows(l, sheet, 1)); setSheet(sheet + 1); }}><I n="down" />Move down</button>
            <button type="button" className="tk-key" disabled={list.rows.length < 2} onClick={() => { close(); change(l => ({ ...l, rows: l.rows.filter((_, n) => n !== sheet) })); }}><I n="bin" />Delete tier</button>
            <button type="submit" className="tk-key is-red">Done</button>
          </div>
        </form>}
      </Sheet>
    </div>
  );
}
export function TierMaker() {
  const game = useGame();
  return <Page id="tier-list" both line="Tap a tier, then the fighters who belong in it. You can drag them too."><Board key={game} game={game} /></Page>;
}
