// What every Tekken tool page starts with: the shared banner, then one bar with the game, the fighter and the buttons.
import './lobby.css';
import './fighter.css';
import './pages.css';
import './phone.css';
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { useLocation } from 'react-router';
import { saveQuery } from '~/sections/codm/util';
import { PageBanner } from '~/shell/PageBanner';
import { useBackClose } from '~/shell/useBackClose';
import { CAST, iconFor, TOOLS, who, type Game } from './data';
import { GAME, PAD, type Pad } from './kept';
import type { Fighter } from './moves';
import { pic } from './parts';

/** The game picked last. ?game=7 in a link wins, and the address keeps saying 7 while it is on, so a copied link opens the same page. */
export function useGame(): Game {
  const game = GAME.use(), { search, pathname } = useLocation();
  useEffect(() => { const g = new URLSearchParams(search).get('game'); if ((g === '8' || g === '7') && g !== GAME.get()) GAME.set(g); }, [search]);
  useEffect(() => saveQuery({ game: GAME.get() === '7' ? '7' : null }), [game, pathname]);
  return game;
}
/** A value the address keeps (?vs=king). `ok` turns away what we don't know. */
export function useParam(key: string, first: string, ok: (v: string) => boolean): [string, (v: string) => void] {
  const [v, setV] = useState(first), fits = useRef(ok); fits.current = ok;
  useEffect(() => { const q = new URLSearchParams(location.search).get(key); if (q && fits.current(q)) setV(q); }, [key]);
  return [v, x => { setV(x); saveQuery({ [key]: x }); }];
}

const Seg = <T extends string>({ label, all, on, set }: { label: string; all: [T, ReactNode][]; on: T; set: (v: T) => void }) => (
  <div className="tk-seg" role="group" aria-label={label}>{all.map(([v, name]) => <button key={v} type="button" aria-pressed={v === on} onClick={() => set(v)}>{name}</button>)}</div>
);
export { Seg };
export const GameSwitch = () => <Seg label="Which Tekken" all={[['8', 'Tekken 8'], ['7', 'Tekken 7']]} on={GAME.use()} set={GAME.set} />;
const PADS: [Pad, string][] = [['game', '1 2 3 4'], ['ps', 'PlayStation'], ['xbox', 'Xbox']];
/** Draws every button on every Tekken page as the visitor's own controller has it. */
export const PadSwitch = () => <div className="tp-pad"><span>Buttons</span><Seg label="Draw the buttons as" all={PADS} on={PAD.use()} set={PAD.set} /></div>;

/** id: the page's address and its banner picture. `line`: the one line under the title. `both`: it works for both games. `pad`: it draws commands. */
export function Page({ id, line, both, pad, bar, children }: { id: string; line: ReactNode; both?: boolean; pad?: boolean; bar?: ReactNode; children: ReactNode }) {
  const row = TOOLS.find(t => t.link.replace(/\/$/, '') === '/tekken/' + id)!, game = GAME.use();
  useEffect(() => { if (row.only) GAME.set(row.only); }, [row]); // the next page opens on the game this one is about
  return (
    <div className={'tk ph tp tp-' + id}>
      <PageBanner title={row.name} icon={iconFor(row.only ?? game, row.icon)} art={<img className="pb-art" src={pic('ban', id)} alt="" decoding="async" fetchPriority="high" />}>{line}</PageBanner>
      {(both || pad || bar) && <div className="tp-bar">{both && <GameSwitch />}{bar}{pad && <PadSwitch />}</div>}
      <div className="tp-in">{children}</div>
    </div>
  );
}

/** A panel over the page: Back, Escape, the X and a tap beside it all close it. */
export function Sheet({ open, close, label, children }: { open: boolean; close: () => void; label: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null), last = useRef<ReactNode>(null);
  if (open) last.current = children; // still there while it slides away
  useBackClose(open, close);
  useEffect(() => { const d = ref.current!; if (open && !d.open) { d.showModal(); if (matchMedia('(hover: hover)').matches) d.querySelector('input')?.focus(); } else if (!open && d.open) d.close(); }, [open]);
  return (
    <dialog className="tp-sh" ref={ref} aria-label={label} onCancel={e => { e.preventDefault(); close(); }} onClick={e => { if (e.target === e.currentTarget) close(); }}>
      <div className="tp-sh-in">
        <header><h2>{label}</h2><button type="button" aria-label="Close" onClick={close}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg></button></header>
        {last.current}
      </div>
    </dialog>
  );
}

export const Face = ({ game, id, size = 44 }: { game: Game; id: string; size?: number }) => <img className="tp-face" src={pic('face', id, game)} alt="" width={size} height={size} loading="lazy" style={{ '--ac': who(game, id)?.ac, '--s': size + 'px' } as CSSProperties} />;

const Find = ({ q, setQ, label, hint }: { q: string; setQ: (q: string) => void; label: string; hint: string }) => (
  <div className="tk-find">
    <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></svg>
    <input type="search" value={q} onChange={e => setQ(e.target.value)} aria-label={label} placeholder={hint} autoComplete="off" spellCheck={false} />
  </div>
);
export { Find };

/** The cast as faces. `on`: the picked ones. */
export const Cast = ({ game, on, tap, list = CAST[game], note }: { game: Game; on?: (id: string) => boolean; tap: (id: string) => void; list?: Fighter[]; note?: (id: string) => ReactNode }) => (
  <div className="tk-cast tp-cast">
    {list.map(f => <button key={f.id} type="button" aria-pressed={on?.(f.id)} onClick={() => tap(f.id)} style={{ '--ac': f.ac } as CSSProperties}><img src={pic('face', f.id, game)} alt="" width="256" height="256" loading="lazy" /><b className={f.name.length > 9 ? 'is-long' : undefined}>{f.name}{note?.(f.id)}</b></button>)}
  </div>
);

/** One key with the picked fighter on it. Tapped, it opens the whole cast. */
export function Picker({ game, id, set, label }: { game: Game; id: string; set: (id: string) => void; label: string }) {
  const [open, setOpen] = useState(false), [q, setQ] = useState(''), f = who(game, id)!, shut = () => { setOpen(false); setQ(''); };
  const list = CAST[game].filter(x => x.name.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <>
      <button type="button" className="tp-pick" aria-haspopup="dialog" onClick={() => setOpen(true)}><Face game={game} id={id} size={48} /><span><small>{label}</small><b>{f.name}</b></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m7 10 5 5 5-5" /></svg></button>
      <Sheet open={open} close={shut} label={label}>
        <Find q={q} setQ={setQ} label="Find a fighter" hint="Find a fighter" />
        <Cast game={game} list={list} on={x => x === id} tap={x => { set(x); shut(); }} />
        {!list.length && <p className="tk-note">Nobody in Tekken {game} is called that.</p>}
      </Sheet>
    </>
  );
}
