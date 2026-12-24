// Every skin, newest first. Pick a tier or a series, or search a hero, and open one for the whole painting, how to get it and the hero's other skins.
// What you picked is kept in the address.
import { memo, useCallback, useDeferredValue, useMemo, useRef, useState, type CSSProperties } from 'react';
import { useSearchParams } from 'react-router';
import { closeAllOverlays } from '~/shell/useBackClose';
import { useHydrated } from '~/shell/useHydrated';
import { H } from './data';
import { calm, Field, Tabs } from './parts';
import { card, Meter, SkinLook } from './SkinLook';
import { byId, byYear, find, looks, SERIES, SKINS, soft, TIERS, type Skin } from './skins';
import { Sheet, Top } from './tools';
import { useBackUp, useLook } from './useLook';
import './skins.css';

const art = import.meta.glob<string>('./art/skins/*.webp', { eager: true, query: '?url&no-inline', import: 'default' });
const FOLD = 6;
/** `more` unfolds a year on phones, once its first cards are all that shows. */
const Year = memo(({ year, list, off, more }: { year: string | null; list: Skin[]; off?: boolean; more?: (y: string) => void }) => (
  <section className={'skn-y' + (year == null ? ' is-all' : '') + (off ? ' is-off' : '') + (more ? ' is-fold' : '')} style={{ '--count': list.length } as CSSProperties}>
    <h2>{year != null && (year || 'Date not known')}<small>{list.length} {list.length === 1 ? 'skin' : 'skins'}</small></h2>
    <ul>
      {list.map(s => (
        <li key={s.id}>
          <button type="button" data-skin={s.id}>
            <img src={card(s.id)} alt="" width="240" height="390" loading="lazy" decoding="async" />
            <span><b>{soft(s.name)}</b><small>{H[s.hero].n}</small><span className="skn-sr">{TIERS[s.tier][0]}</span></span><Meter tier={s.tier} />
          </button>
        </li>
      ))}
    </ul>
    {more && <button type="button" className="mb-key skn-more-y" onClick={() => more(year!)}>All {list.length} from {year || 'then'}</button>}
  </section>
));

const SeriesTiles = ({ title, list, value, on }: { title: string; list: typeof SERIES; value: string; on: (n: string) => void }) => (
  <><h3 className="sh-h">{title}</h3><ul className="skn-series">{list.map(x => (
    <li key={x.name}><button type="button" aria-pressed={x.name === value} onClick={() => on(x.name)}><img src={card(x.pic)} alt="" width="240" height="390" loading="lazy" decoding="async" /><span><b>{x.name}</b><small>{x.n} {x.n === 1 ? 'skin' : 'skins'}</small></span></button></li>
  ))}</ul></>
);

export function SkinsPage() {
  const [p, setP] = useSearchParams(), on = useHydrated();
  const [open, setOpen] = useState(0), [picking, setPicking] = useState(false), last = useRef(SKINS[0]), top = useRef<HTMLElement>(null);
  const look = useLook(), [unfolded, unfold] = useState<string[]>([]), [picked, setYear] = useState<string | null>(null), strip = useRef<HTMLDivElement>(null);
  const get = (k: string) => (on && p.get(k)) || '', set = (k: string, v: string) => setP(o => { if (v) o.set(k, v); else o.delete(k); return o; }, { replace: true, preventScrollReset: true });
  const q = get('q'), tier = TIERS.findIndex(t => t[0].toLowerCase() === get('tier')), series = SERIES.find(x => x.name === get('series'))?.name ?? '', show = get('show') === 'shop' ? 'shop' : 'all';
  const slow = useDeferredValue(q);
  const list = useMemo(() => find({ q: slow, tier, series, show }), [slow, tier, series, show]);
  const years = useMemo(() => byYear(on ? list : list.slice(0, 60)), [list, on]); // the rest is drawn once the page runs
  const year = years.some(y => y[0] === picked) ? picked : years[0]?.[0] ?? null, more = useCallback((y: string) => unfold(l => [...l, y]), []);
  const body = useBackUp<HTMLDivElement>(look, year);
  /** One year at a time: the picked tab moves to the middle. */
  const toYear = (y: string, tab: HTMLElement) => { setYear(y); const s = strip.current!; s.scrollTo({ left: tab.offsetLeft - s.clientWidth / 2 + tab.offsetWidth / 2, behavior: calm() ? 'auto' : 'smooth' }); };
  const toSeries = (n: string) => closeAllOverlays().then(() => set('series', n === series ? '' : n));
  /** From an open skin: the whole series, whatever was filtered before. */
  const wholeSeries = (n: string) => closeAllOverlays().then(() => { setP({ series: n }, { replace: true, preventScrollReset: true }); requestAnimationFrame(() => top.current?.scrollIntoView()); });
  if (open) last.current = byId.get(open)!;
  const s = last.current, all = useMemo(() => looks(s.hero), [s.hero]);
  return (
    <div className="mb skn" data-look={look}>
      <Top title="Skins" pic={art['./art/skins/top.webp']} sub={`All ${SKINS.length} skins, newest first. Open one for the whole painting, its tier and how to get it.`}>
        <div className="skn-tiers" role="group" aria-label="Tier">
          {TIERS.map(([n], k) => (
            <button key={n} type="button" aria-pressed={k === tier} onClick={() => set('tier', k === tier ? '' : n.toLowerCase())}>
              <img src={art[`./art/skins/${n.toLowerCase()}.webp`]} alt="" width="400" height="200" /><b>{n}</b><Meter tier={k} />
            </button>
          ))}
        </div>
        <p className="skn-line mb-per">{['Six tiers, from Common to Supreme. Pick one to see what it adds and what it costs.', ...TIERS.map(t => t[1])].map((t, k) => <span key={k} className={k === tier + 1 ? 'is-on' : ''}>{t}</span>)}</p>
      </Top>
      <section className="skn-list" aria-label="Skins" ref={top}>
        <div className="skn-bar">
          <Field label="Find a skin" hint="Skin, hero or series" value={q} on={v => set('q', v)} />
          <Tabs label="Which skins" items={[['all', 'All'], ['shop', 'In the shop']]} value={show} on={v => set('show', v === 'all' ? '' : v)} />
          {series ? <button type="button" className="mb-key skn-s is-on" aria-label={`Series ${series}, show every series`} onClick={() => set('series', '')}>{series}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17" /></svg></button>
            : <button type="button" className="mb-key skn-s" onClick={() => setPicking(true)}>Series</button>}
          <p aria-live="polite">{list.length} {list.length === 1 ? 'skin' : 'skins'}</p>
        </div>
        {look === 'b' && years.length > 1 && <div className="skn-years"><div className="mb-tabs" role="group" aria-label="Year" ref={strip}>{years.map(([y]) => <button key={y} type="button" className="mb-tab" aria-pressed={y === year} onClick={e => toYear(y!, e.currentTarget)}>{y || 'No date'}</button>)}</div></div>}
        <div ref={body} className="skn-body" onClick={e => { const id = (e.target as Element).closest<HTMLElement>('[data-skin]')?.dataset.skin; if (id) setOpen(+id); }}>
          {years.map(([y, l]) => <Year key={y ?? 'all'} year={y} list={l} off={look === 'b' && y !== year} more={look === 'a' && y !== null && l.length > FOLD && !unfolded.includes(y) ? more : undefined} />)}
        </div>
        {!list.length && <div className="skn-none"><p>No skin fits all of that.</p><button type="button" className="mb-key" onClick={() => setP({}, { replace: true, preventScrollReset: true })}>Show every skin</button></div>}
      </section>
      <p className="tl-note tl-note--page">Names, tiers, dates and prices come from the <a href="https://mobile-legends.fandom.com/wiki/Skins" target="_blank" rel="noopener">Mobile Legends Wiki</a> (CC BY-SA), through the open data of <a href="https://github.com/achedon12/mlbb" target="_blank" rel="noopener">MLBBDex</a>. A limited skin can come back, so check the shop in the game before you plan for one. Pictures © Moonton.</p>
      <Sheet open={!!open} close={() => setOpen(0)} label={s.name}><SkinLook s={s} all={all} list={list} go={setOpen} toSeries={wholeSeries} /></Sheet>
      <Sheet open={picking} close={() => setPicking(false)} label="Series" wide><h2 className="sh-t">Series</h2>
        <SeriesTiles title="From other worlds" list={SERIES.filter(x => x.guest)} value={series} on={toSeries} /><SeriesTiles title="From Mobile Legends" list={SERIES.filter(x => !x.guest)} value={series} on={toSeries} /></Sheet>
    </div>
  );
}
