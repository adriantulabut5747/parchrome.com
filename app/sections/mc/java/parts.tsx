// What the resource pages share (styles: java.css, the look of the tools' Bench.tsx): a search with one row of filters,
// the cards, small link rows, Modrinth's top ten and the steps at the foot.
import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react';
import { compact, favicon, modrinthTop, type Hit } from '../hub/parts';
import { reducedMotion, u } from '../core';
import { matches } from './find';

// ---------- files ----------

// Parts of a page read the same file, so it is asked for once and shared.
const files = new Map<string, Promise<unknown>>();
const ready = new Map<string, unknown>(); // answers already in, shown at once
function useFile<T>(key: string, ask: () => Promise<unknown>): T | null | false {
  const [d, setD] = useState<T | null | false>(() => (ready.get(key) as T) ?? null);
  useEffect(() => {
    let on = true;
    if (!files.has(key)) {
      const p = ask().then(v => { ready.set(key, v); return v; });
      p.catch(() => files.delete(key)); // a failed answer is asked again next time
      files.set(key, p);
    }
    (files.get(key) as Promise<T>).then(v => on && setD(v), () => on && setD(false));
    return () => { on = false; };
  }, [key]); // eslint-disable-line react-hooks/exhaustive-deps -- the key says what is asked
  return d;
}
/** Another site's JSON: null while it loads, false when it failed. */
export const useShared = <T,>(url: string) => useFile<T>(url, () => fetch(url).then(r => (r.ok ? r.json() : Promise.reject(r.status))));

const LISTS = import.meta.glob('../../../data/mc/*.json', { import: 'default' });
/** One of our own lists (app/data/mc): null while it loads, false when it failed. */
export const useList = <T,>(name: 'worlds' | 'seeds' | 'packs' | 'shaders' | 'modpacks' | 'datapacks' | 'commands' | 'recipes' | 'trades' | 'ores') => useFile<T>(name, LISTS[`../../../data/mc/${name}.json`]);

// ---------- icons ----------

export const EXT = <svg className="mr-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M10 6H4v14h14v-6" /></svg>;
export const ARROW = <svg className="mr-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
/** Link attributes: other sites open in a new tab. */
export const to = (href: string) => (/^https?:/.test(href) ? { href, target: '_blank', rel: 'noopener' } : { href: u(href) });

// ---------- search and filters ----------

/** A list (false = it didn't load) with a search and one filter on it. */
export function useFind<T>(list: T[] | null | false, text: (x: T) => string, tagsOf: (x: T) => string[]) {
  const [q, setQ] = useState('');
  const [tag, setTag] = useState('');
  const items = list || [];
  return {
    q, setQ, tag, setTag, total: items.length, failed: list === false,
    found: items.filter(x => (!tag || tagsOf(x).includes(tag)) && matches(text(x), q)),
    clear: () => { setQ(''); setTag(''); },
  };
}
type Finder = Omit<ReturnType<typeof useFind>, 'found'> & { found: unknown[] };

/** The search box and the filters. `children` = a key beside the search. */
export function Find({ find, what, tags, children }: { find: Finder; what: string; tags: [key: string, label: string][]; children?: ReactNode }) {
  if (find.failed) return null; // nothing to search
  return (
    <div className="mr-find">
      <label className="mr-search">
        <svg className="mr-i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></svg>
        <input type="search" aria-label={'Search ' + what} placeholder={'Search ' + (find.total || '') + ' ' + what} autoComplete="off" spellCheck="false" value={find.q} onChange={e => find.setQ(e.target.value)} />
      </label>
      {children}
      <Seg className="mr-tags" label={'Filter ' + what} items={[['', 'All'], ...tags]} value={find.tag} pick={find.setTag} />
      <p className="mr-sr" role="status">{find.total > 0 && (find.q || find.tag) ? find.found.length + ' of ' + find.total + ' ' + what : ''}</p>
    </div>
  );
}

/** A row of keys, one pressed. */
export function Seg<T extends string>({ label, items, value, pick, className = '' }: { label: string; items: ReadonlyArray<readonly [T, string]>; value: T; pick: (v: T) => void; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  // on a phone the row scrolls: the picked key comes to its middle, whatever picked it
  useEffect(() => {
    const row = ref.current!, el = row.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (el) row.scrollTo({ left: el.offsetLeft - (row.clientWidth - el.offsetWidth) / 2, behavior: reducedMotion() ? 'auto' : 'smooth' });
  }, [value]);
  // more keys past the right edge: the row fades there (java.css)
  const more = () => { const r = ref.current; r?.toggleAttribute('data-more', r.scrollWidth - r.clientWidth - r.scrollLeft > 4); };
  useEffect(() => {
    const seen = new ResizeObserver(more);
    for (const el of [ref.current!, ...ref.current!.children]) seen.observe(el); // the keys too: they grow when the font arrives
    return () => seen.disconnect();
  }, []);
  return (
    <div className={('mr-seg ' + className).trim()} role="group" aria-label={label} ref={ref} onScroll={more}>
      {items.map(([k, text]) => <button key={k} type="button" aria-pressed={k === value} onClick={() => pick(k)}>{text}</button>)}
    </div>
  );
}

// ---------- cards ----------

// Pictures on other sites are full screenshots, up to 5 MB each. wsrv.nl sends them at a card's size (about 15 KB).
const small = (src: string) =>
  !/^https?:/.test(src) ? src : src.startsWith('https://wsrv.nl/') ? src + '&w=480&output=webp' : 'https://wsrv.nl/?w=480&output=webp&q=78&url=' + encodeURIComponent(src);

/** A card's picture: the small copy, else the original, else the grass block under it. */
export function Pic({ src, alt = '' }: { src: string; alt?: string }) {
  const tries = [...new Set([small(src), src])];
  const [n, setN] = useState(0);
  return <img src={tries[n] || src} alt={alt} loading="lazy" decoding="async" hidden={n >= tries.length} onError={() => setN(n + 1)} />;
}

/** A name written as one word may break where a new one starts: Builders|Community|Japan, Resource|Pack.net. */
const soft = (t: string) => t.split(/(?<=[a-z])(?=[A-Z])/).map((s, i) => <Fragment key={i}>{i > 0 && <wbr />}{s}</Fragment>);

export interface CardProps { href: string; img: string; name: string; by?: string; site: string; desc: string; meta?: ReactNode; badge?: ReactNode; id?: string; marked?: boolean }
/** One thing to download: opens its page. Always says who made it and which site it's on (Adrian wants both there). */
export function Card({ href, img, name, by, site, desc, meta, badge, id, marked }: CardProps) {
  return (
    <a className={'mr-card' + (marked ? ' is-marked' : '')} id={id} {...to(href)}>
      <span className="mr-pic"><Pic src={img} />{badge}</span>
      <span className="mr-body">
        <h3 className="mr-name">{name}</h3>
        {by && <span className="mr-by">by {soft(by)}</span>}
        <span className="mr-desc">{desc}</span>
        {meta && <span className="mr-meta">{meta}</span>}
        <span className="mr-site"><img src={favicon(new URL(href).hostname)} alt="" loading="lazy" onError={e => { e.currentTarget.hidden = true; }} /><span>{soft(site)}</span></span>
      </span>
    </a>
  );
}

/** The cards, all of them (Adrian, Dec 23 2026: no "Show all" to click). `big` = a tile over four places, put first.
 *  `list` = the file they come from (null while it loads), `more` = where to find others. */
export function Cards({ list, what, big, find, more, children }: {
  list: unknown; what: string; big?: ReactNode; find: Finder; more?: [name: string, href: string]; children: ReactNode[];
}) {
  if (list === false) return <p className="mr-none">The {what} did not load. Refresh the page to try again.</p>;
  if (list && !children.length) return <None what={what} find={find} />;
  return (
    <>
      <div className="mr-cards" aria-busy={!list}>
        {big}
        {list ? children : Array.from({ length: big ? 8 : 12 }, (_, i) => <span key={i} className="mr-card is-wait" />)}
      </div>
      {more && <p className="mr-foot"><a className="mr-link" {...to(more[1])}>More on {more[0]}{EXT}</a></p>}
    </>
  );
}

export const None = ({ what, find }: { what: string; find: Finder }) => (
  <div className="mr-none">
    <p>No {what} match {find.q.trim() ? <b>“{find.q.trim()}”</b> : 'this filter'}.</p>
    <button type="button" className="mr-key" onClick={find.clear}>Show all {what}</button>
  </div>
);

/** A link to one card (#world-12): that card is marked and brought to the middle of the screen. */
export function useMarked(prefix: string, loaded: boolean) {
  const [id, mark] = useState('');
  useEffect(() => { if (loaded && location.hash.startsWith('#' + prefix)) mark(location.hash.slice(1)); }, [loaded, prefix]);
  useEffect(() => { if (id) document.getElementById(id)?.scrollIntoView({ block: 'center', behavior: reducedMotion() ? 'auto' : 'smooth' }); }, [id]);
  return [id, mark] as const;
}

// ---------- the sections under the cards ----------

export const Section = ({ title, note, acts, children }: { title: string; note?: ReactNode; acts?: ReactNode; children: ReactNode }) => (
  <section className="mr-sec">
    <header className="mr-head"><div><h2>{title}</h2>{note && <p>{note}</p>}</div>{acts}</header>
    {children}
  </section>
);

export const Steps = ({ steps }: { steps: [title: string, text: ReactNode][] }) => (
  <ol className="mr-box mr-steps">{steps.map(([title, text]) => <li key={title}><b>{title}</b><div>{text}</div></li>)}</ol>
);

export interface Row { name: string; desc: string; icon: string; href: string; by?: string }
export const siteOf = (href: string) => (/modrinth\.com/.test(href) ? 'Modrinth' : 'CurseForge');
/** Small links with an icon and one line; a mod also says who made it and where it is. */
export const Rows = ({ rows }: { rows: Row[] }) => (
  <div className="mr-rows">
    {rows.map(r => <a key={r.name} className="mr-row" {...to(r.href)}><img src={r.icon} alt="" loading="lazy" /><span><b>{r.name}</b><small>{r.desc}</small>{r.by && <small className="mr-from">by {r.by} · {siteOf(r.href)}</small>}</span></a>)}
  </div>
);

/** Modrinth's ten most downloaded, live, read down two columns. `kinds` = Modrinth's project types with their names. */
export function Top({ kinds, skip = [] }: { kinds: [type: string, label: string][]; skip?: string[] }) {
  const [kind, setKind] = useState(kinds[0][0]);
  const res = useShared<{ hits: Hit[] }>(modrinthTop(kind, 'downloads', skip.length ? 25 : 10));
  const hits = res && res.hits.filter(h => !h.categories?.some(c => skip.includes(c))).slice(0, 10);
  return (
    <Section title="Most downloaded on Modrinth" acts={kinds.length > 1 && <Seg label="Kind" items={kinds} value={kind} pick={setKind} />}>
      {hits === false ? <p className="mr-none">Modrinth did not answer. The list will be back when it does.</p> : (
        <ol className="mr-box mr-top" aria-busy={!hits}>
          {(hits || Array.from({ length: 10 }, () => null)).map((h, i) => (
            <li key={h?.slug || i}>{h && (
              <a {...to('https://modrinth.com/' + kind + '/' + h.slug)}>
                <i>{i + 1}</i><img src={h.icon_url || u('/minecrafticons/items/grass_block.png')} alt="" loading="lazy" /><b>{h.title}</b><span>{compact.format(h.downloads)}<span className="mr-sr"> downloads</span></span>
              </a>
            )}</li>
          ))}
        </ol>
      )}
    </Section>
  );
}
