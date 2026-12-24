// Small pieces the Mobile Legends lobby is made of.
import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { gameNav } from '~/shell/nav';
import { withBase } from '~/shell/paths';
import { useHydrated } from '~/shell/useHydrated';
import { H, KINDS, rankName, RANKS, shortRank, slug, TAKEN, type By, type Rank } from './data';

export interface Tool { name: string; link?: string; icon?: string; sub: string; soon?: boolean } // an article has no icon
export interface Group { name: string; img: string; pages: Tool[] }
/** The lobby lists what the menu lists, so the two can't drift apart. */
export const GROUPS = (gameNav['mobile-legends'].groups as Group[]).filter(g => g.pages.length);

/** The address of a page of this section, opened on a hero when one is given. */
export const toolLink = (page: string, hero?: number) => withBase(`/mobile-legends/${page}`) + (hero == null ? '' : '?hero=' + slug(hero));

/** A hero's own page. */
export const heroLink = (i: number) => withBase('/mobile-legends/heroes/' + slug(i));

const art = import.meta.glob<string>('./art/{h,i,ranks,cut}/*', { eager: true, query: '?url', import: 'default' });
export const splash = (i: number) => art[`./art/h/${H[i].id}.webp`];
export const cutout = (n: string) => art[`./art/cut/${n}.webp`];
export const badge = (n: string) => art[`./art/ranks/${n}.webp`];
/** The badge of a rank by its full name: "Epic IV", "Mythical Glory". */
export const badgeOf = (name: string) => badge(name.replace('Mythical ', '').split(' ')[0].toLowerCase());

export const laneArt = (n: string) => art[`./art/i/${n.toLowerCase()}.svg`];

export const Arrow = () => <svg className="mb-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
export const Face = ({ i, s = 40 }: { i: number; s?: number }) => (
  <span className="mb-face" style={{ '--s': s + 'px', '--x': i % 12, '--y': Math.floor(i / 12) } as CSSProperties} aria-hidden="true" />
);
const Ico = ({ n }: { n: string }) => <i className="mb-ico" style={{ '--m': `url("${art['./art/i/' + n]}")` } as CSSProperties} aria-hidden="true" />;
export const LaneIco = ({ n }: { n: string }) => <Ico n={n.toLowerCase() + '.svg'} />;
export const KindIco = ({ n, by }: { n: string; by: By }) => <Ico n={n.toLowerCase() + (by === 'lane' ? '.svg' : '.png')} />;

/** Dori's line: her face and a speech box, as the Villager and Klee do it. */
export const Say = ({ children }: { children: ReactNode }) => (
  <div className="mb-say"><Face i={H.findIndex(h => h.n === 'Dori')} s={44} /><p><b>Dori</b>{children}</p></div>
);
export const Head = ({ id, title, sub, say, action }: { id: string; title: ReactNode; sub?: ReactNode; say?: ReactNode; action?: ReactNode }) => (
  <header className="mb-head"><div><h2 className="mb-h2" id={id}>{title}</h2>{sub && <p className="mb-sub">{sub}</p>}{say}</div>{action}</header>
);

export function Tabs<T extends string>({ label, items, value, on, className = '', names }: { label: string; items: [T, ReactNode][]; value: T; on: (v: T) => void; className?: string; names?: (v: T) => string }) {
  const box = useRef<HTMLDivElement>(null);
  const move = (e: React.KeyboardEvent) => {
    const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!k) return;
    e.preventDefault();
    const n = (items.findIndex(x => x[0] === value) + k + items.length) % items.length;
    on(items[n][0]); (box.current!.children[n] as HTMLElement).focus();
  };
  return (
    <div className={'mb-tabs ' + className} role="tablist" aria-label={label} ref={box} onKeyDown={move}>
      {items.map(([k, t]) => <button key={k} type="button" role="tab" className="mb-tab" aria-selected={k === value} aria-label={names?.(k)} title={names?.(k)} tabIndex={k === value ? 0 : -1} onClick={() => on(k)}>{t}</button>)}
    </div>
  );
}
const rankFace = (r: Rank): ReactNode => (r === 'all' ? <span className="mb-every">All</span>
  : <>{(r === 'glory' ? ['glory', 'immortal'] : [r]).map(n => <img key={n} src={badge(n)} alt="" width="96" height="96" />)}</>);
/** The game's own rank badges. The name of the one that is on stands outside the box, so no button moves. */
export function RankTabs({ value, on }: { value: Rank; on: (r: Rank) => void }) {
  const box = useRef<HTMLDivElement>(null);
  // One rank drives every section, and the tier list above can change height, so the page scrolls by the same amount.
  const set = (r: Rank) => {
    const el = box.current!, y = el.getBoundingClientRect().top;
    flushSync(() => on(r));
    const by = el.getBoundingClientRect().top - y, main = el.closest('.coc-main'); // the scroller on PC, the window is on phones
    if (by) (main && main.scrollHeight > main.clientHeight ? main : window).scrollBy({ top: by, behavior: 'instant' });
  };
  return (
  <div className="mb-rank" ref={box}>
    <b aria-hidden="true">{value === 'glory' ? 'Glory and Immortal' : value === 'all' ? 'All ranks' : shortRank(value)}</b>
    <Tabs label="Rank" items={RANKS.map(r => [r, rankFace(r)])} value={value} on={set} names={r => rankName(r)[0].toUpperCase() + rankName(r).slice(1)} className="mb-ranks" />
  </div>
  );
}
/** Text that differs per rank, in a space that fits the longest one, so nothing under it moves. */
export const PerRank = ({ rank, text }: { rank: Rank; text: (r: Rank) => ReactNode }) => (
  <span className="mb-per">{RANKS.map(r => <span key={r} className={r === rank ? 'is-on' : ''}>{text(r)}</span>)}</span>
);
/** The small switch between lanes and roles. It names what you get. */
export const Swap = ({ by, on }: { by: By; on: (b: By) => void }) => {
  const to = by === 'lane' ? 'role' : 'lane';
  return <button type="button" className="mb-swap" aria-label={`Filter by ${to} instead`} title={`Filter by ${to} instead`} onClick={() => on(to)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h14l-4-4M20 16H6l4 4" /></svg>{to}s</button>;
};
export const KindTabs = ({ by, setBy, value, on }: { by: By; setBy: (b: By) => void; value: string; on: (v: string) => void }) => (
  <div className={'mb-kind is-' + by}>
    <b aria-hidden="true">{value === 'All' ? `All ${by}s` : value}</b>
    <Swap by={by} on={b => { setBy(b); on('All'); }} />
    <Tabs label={by === 'lane' ? 'Lane' : 'Role'} items={[['All', 'All'], ...KINDS[by].map(x => [x.k, <><KindIco n={x.k} by={by} /><span>{x.k}</span></>] as [string, ReactNode])]} value={value} on={on} names={v => v} className="ht-lanes" />
  </div>
);

const Glass = () => <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></svg>;
/** A plain search field that narrows the list next to it. */
/** Phones: put it right after a long list and `phone.css` cuts that list short, until it is tapped. */
export function Rest({ children }: { children: ReactNode }) {
  const [all, setAll] = useState(false);
  return all ? null : <button type="button" className="mb-key ph-rest ph-only" onClick={() => setAll(true)}>{children}</button>;
}

export const Field = ({ label, hint, value, on }: { label: string; hint: string; value: string; on: (q: string) => void }) => (
  <div className="mb-field"><Glass /><input type="search" value={value} placeholder={hint} aria-label={label} autoComplete="off" spellCheck={false} onChange={e => on(e.target.value)} /></div>
);
/** Type a hero's name, pick from the list. Arrow keys, Enter and Escape work as in the site search. */
export function HeroFind({ label, hint, on }: { label: string; hint: string; on: (i: number) => void }) {
  const [q, setQ] = useState(''), [open, setOpen] = useState(false), [sel, setSel] = useState(0);
  const box = useRef<HTMLDivElement>(null), id = useId();
  const hits = useMemo(() => {
    const t = q.trim().toLowerCase(); if (!t) return [];
    return H.map((h, i) => [i, h.n.toLowerCase()] as const).filter(([, n]) => n.includes(t)).sort((a, b) => +b[1].startsWith(t) - +a[1].startsWith(t) || a[1].localeCompare(b[1])).slice(0, 6).map(x => x[0]);
  }, [q]);
  useEffect(() => {
    const out = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('pointerdown', out); return () => document.removeEventListener('pointerdown', out);
  }, []);
  const take = (i: number) => { on(i); setQ(''); setOpen(false); };
  const key = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); setSel(s => (s + (e.key === 'ArrowDown' ? 1 : hits.length - 1)) % Math.max(1, hits.length)); }
    else if (e.key === 'Enter' && hits[sel] != null) { e.preventDefault(); take(hits[sel]); }
    else if (e.key === 'Escape') setOpen(false);
  };
  const show = open && q.trim() !== '';
  return (
    <div className="mb-find" ref={box}>
      <label className="mb-field">
        <Glass />
        <input type="text" value={q} placeholder={hint} aria-label={label} autoComplete="off" spellCheck={false} role="combobox" aria-expanded={show} aria-controls={id}
          onChange={e => { if (!q && matchMedia('(max-width: 970px)').matches) box.current?.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth' }); setQ(e.target.value); setSel(0); setOpen(true); }} onFocus={() => setOpen(true)} onKeyDown={key} />
      </label>
      {show && (
        <ul className="mb-hits" id={id} role="listbox">
          {hits.map((i, k) => (
            <li key={i} role="option" aria-selected={k === sel} onPointerEnter={() => setSel(k)} onClick={() => take(i)}>
              <Face i={i} s={34} /><b>{H[i].n}</b><small>{H[i].r.join(', ')}</small>
            </li>
          ))}
          {!hits.length && <li className="is-none">No hero is called that. Check the spelling.</li>}
        </ul>
      )}
    </div>
  );
}

/** True while the element is on screen, so a banner's loops stop when it is scrolled away. */
export function useSeen<T extends Element>() {
  const ref = useRef<T>(null), [seen, set] = useState(true);
  useEffect(() => { const o = new IntersectionObserver(e => set(e[0].isIntersecting)); o.observe(ref.current!); return () => o.disconnect(); }, []);
  return [ref, seen] as const;
}
/** Today, once React has taken over the built page; the day of the numbers until then. */
export const useNow = () => (useHydrated() ? Date.now() : TAKEN);
/** The date on the visitor's own calendar, as that day's midnight UTC, for counting days: UTC itself is a day behind in Asia every morning. */
export const useToday = () => { const d = new Date(); return useHydrated() ? Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) : TAKEN; };
export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
