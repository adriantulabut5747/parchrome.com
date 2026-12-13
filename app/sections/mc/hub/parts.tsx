// Pieces the Minecraft content pages (Java pages, tools hub, lobby) share: their JSON lists,
// the search bar with filter chips, the pack cards, the Modrinth top 10, the command terminal
// rows and the window that shows one command whole.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useBackClose } from '~/shell/useBackClose';
import { copyText, reducedMotion, u } from '../core';
import { CopyBtn } from '../parts';

/** A JSON file: null while it loads, false when it failed. */
export function useJson<T>(url: string | null): T | null | false {
  const [d, setD] = useState<T | null | false>(null);
  useEffect(() => {
    if (!url) return;
    let on = true;
    fetch(url.startsWith('/') ? u(url) : url)
      .then(r => (r.ok ? r.json() : Promise.reject(r.status)))
      .then(v => on && setD(v as T), () => on && setD(false));
    return () => { on = false; };
  }, [url]);
  return d;
}

export const compact = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 1 });
/** A site's icon, from Google's favicon service. */
export const favicon = (site: string, size = 64) => 'https://www.google.com/s2/favicons?domain=' + encodeURIComponent(site) + '&sz=' + size;
/** "Today", "3 days ago", "2 months ago", "1 year ago". */
export function ago(iso: string) {
  const d = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 864e5));
  if (d < 1) return 'Today';
  if (d < 31) return d + (d === 1 ? ' day ago' : ' days ago');
  const m = Math.round(d / 30.4);
  if (m < 12) return m + (m === 1 ? ' month ago' : ' months ago');
  const y = Math.round(d / 365);
  return y + (y === 1 ? ' year ago' : ' years ago');
}
/** The text inside "No X match …": the search in quotes, or "this filter". */
export const emptyQ = (q: string) => (q.trim() ? '“' + q.trim() + '”' : 'this filter');
/** Items joined by the small dots the card tag lines use. */
export const dots = (list: ReactNode[]) => list.flatMap((t, i) => (i ? [<i key={'d' + i} aria-hidden="true" />, t] : [t]));
export const two = (i: number) => String(i + 1).padStart(2, '0');

// ---------- search, chips, empty ----------

/** The search box and the "N of M" line beside it. */
export function SearchBar({ id, label, placeholder, value, onChange, countId, count }: {
  id: string; label: string; placeholder: string; value: string; onChange: (v: string) => void; countId: string; count: ReactNode;
}) {
  return (
    <div className="mch-sbar">
      <label className="mch-sfind lb-search" htmlFor={id}>
        <span className="mch-visually-hidden">{label}</span>{' '}
        <input id={id} className="lb-search-input" type="search" placeholder={placeholder} autoComplete="off" spellCheck="false" value={value} onChange={e => onChange(e.target.value)} />{' '}
        <span className="lb-search-btn" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none">
            <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2.2" />
            <line x1="15.3" y1="15.3" x2="20.5" y2="20.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
        </span>
      </label>{' '}
      <p className="mch-scount" id={countId} role="status" aria-live="polite">{count}</p>
    </div>
  );
}

export interface Chip { key: string; label: ReactNode; n: number | string; disabled?: boolean; icon?: ReactNode }

/** The filter chips. `attr` is the data attribute each carries (data-cat or data-tag); `plainCount`
 *  drops the data-n marker from the count, as the seeds page has it. */
export function Chips({ id, label, chips, active, onPick, attr = 'tag', plainCount }: {
  id: string; label: string; chips: Chip[]; active: string; onPick: (k: string) => void; attr?: 'cat' | 'tag'; plainCount?: boolean;
}) {
  return (
    <div className="mch-chips" id={id} role="group" aria-label={label}>
      {chips.map(c => (
        <button key={c.key} type="button" className="mch-chip" {...{ ['data-' + attr]: c.key }} aria-pressed={c.key === active} disabled={c.disabled}
          onClick={() => !c.disabled && onPick(c.key)}>
          {c.icon}{c.label}{plainCount ? <span>{c.n}</span> : <span data-n="">{c.n}</span>}
        </button>
      ))}
    </div>
  );
}

/** "No X match …" with the key that clears the search and the chip. */
export function Empty({ id, noun, q, hidden, onReset, reset = 'Clear filters' }: { id: string; noun: string; q: string; hidden: boolean; onReset: () => void; reset?: string }) {
  return (
    <div className="mch-sempty" id={id + 'Empty'} hidden={hidden}>
      <p>No {noun} match{' '}<b id={id + 'EmptyQ'}>{emptyQ(q)}</b>.</p>
      <button type="button" className="mch-copy" id={id + 'Reset'} onClick={onReset}>{reset}</button>
    </div>
  );
}

/** What a list says when its JSON didn't load. */
export const Fail = ({ what }: { what: string }) => <p className="mch-sfail">The {what} did not load. Refresh the page to try again.</p>;

// ---------- cards ----------

/** The pack card (Worlds, seeds aside, packs, shaders, mods, data packs): picture with its rank,
 *  name, author, text, a tag line and where it's from. */
export function ModCard({ href, img, rank, name, by, desc, tags, site, source, className = '', id, media, mr, hidden }: {
  href: string; img: string; rank: string; name: string; by?: string; desc: string; tags: ReactNode; site: string; source: string;
  className?: string; id?: string; media?: ReactNode; mr?: string; hidden?: boolean;
}) {
  return (
    <a className={'mch-mod' + (className ? ' ' + className : '')} id={id} href={href} target="_blank" rel="noopener" data-mr={mr} hidden={hidden}>
      <div className="mch-mod-media"><img src={img} alt="" loading="lazy" decoding="async" /><span className="mch-mod-rank">{rank}</span>{media}</div>
      <h3 className="mch-mod-name">{name}</h3>
      {by && <span className="mch-mod-author">by {by}</span>}
      <p className="mch-mod-desc">{desc}</p>
      <p className="mch-scard-tags">{tags}</p>
      <span className="mch-src"><img src={site} alt="" loading="lazy" /><b>{source}</b></span>
    </a>
  );
}

// ---------- the Modrinth top 10 ----------

export interface Hit { slug: string; title: string; description: string; author: string; icon_url?: string; downloads: number; follows: number; date_modified: string; categories?: string[]; display_categories?: string[] }

/** One row of a Modrinth top 10 (the home's server standings rows). */
export function StRow({ h, i, type, sub, mode, metric = 'downloads', max }: { h: Hit; i: number; type: string; sub: string; mode: ReactNode; metric?: 'downloads' | 'follows'; max: number }) {
  const [gone, setGone] = useState(false);
  return (
    <a className="mch-st-row" role="row" href={'https://modrinth.com/' + type + '/' + h.slug} target="_blank" rel="noopener">
      <span className="mch-st-rank" role="cell">{two(i)}</span>
      <span className="mch-st-server" role="cell">
        {/* a project with no icon keeps an empty picture, hidden once it fails, as before */}
        <img src={h.icon_url || undefined} ref={el => { if (el && !h.icon_url && !el.hasAttribute('src')) el.setAttribute('src', ''); }} alt="" loading="lazy"
          style={gone ? { visibility: 'hidden' } : undefined} onError={() => setGone(true)} />
        <span><b>{h.title}</b><small>{sub}</small></span>
      </span>
      <span className="mch-st-mode" role="cell">{mode}</span>
      <span className="mch-st-players" role="cell">
        <span className="mch-st-count"><b>{compact.format(h[metric])}</b> {metric}</span>
        <span className="mch-st-bar"><i style={{ width: Math.max(2, Math.round(h[metric] / max * 100)) + '%' }} /></span>
      </span>
      <span className="mch-st-when" role="cell">{ago(h.date_modified)}</span>
    </a>
  );
}

/** The board's body while it loads, when Modrinth fails, or its rows. */
export function BoardBody({ hits, labelledBy, role, children }: { hits: Hit[] | null | false; labelledBy?: string; role?: string; children: (hits: Hit[]) => ReactNode }) {
  return (
    <div className="mch-st-body" id="mrBoard" role={role} aria-busy={hits === null ? 'true' : undefined} aria-labelledby={labelledBy}>
      {hits === null ? <div className="mch-st-loading">Loading the Modrinth top 10…</div>
        : hits === false ? <div className="mch-st-loading">Modrinth did not answer. The list will be back when it does.</div>
          : children(hits)}
    </div>
  );
}

/** Modrinth's search: the most downloaded (or followed) projects of one type. */
export const modrinthTop = (type: string, index = 'downloads', limit = 10) =>
  'https://api.modrinth.com/v2/search?limit=' + limit + '&index=' + index + '&facets=' + encodeURIComponent('[["project_type:' + type + '"]]');

// ---------- commands ----------

// The game's own command colours: selectors aqua, ids green, strings gold, numbers light purple.
const TOKENS = /("(?:[^"\\]|\\.)*")|(@[parens](?:\[[^\]]*\])?)|([a-z_]+:[a-z0-9_./]+)|(-?\b\d+(?:\.\d+)?\b)|([{}[\],=])/g;
/** A command as coloured pieces. */
export function paint(code: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0, m: RegExpExecArray | null;
  const head = /^\/?[a-z_]+/.exec(code);
  if (head) { out.push(<span key="c" className="tk-cmd">{head[0]}</span>); last = head[0].length; }
  const re = new RegExp(TOKENS);
  re.lastIndex = last;
  while ((m = re.exec(code))) {
    if (m.index > last) out.push(code.slice(last, m.index));
    const cls = m[1] ? 'tk-str' : m[2] ? 'tk-sel' : m[3] ? 'tk-id' : m[4] ? 'tk-num' : 'tk-p';
    out.push(<span key={m.index} className={cls}>{m[0]}</span>);
    last = re.lastIndex;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}

export interface Cmd { name: string; tag: string; note: string; cmd: string; icon?: string; untested?: boolean }

const CHAT_LIMIT = 256; // longer than this and chat cuts it off: command block only

/** One terminal row: icon, the name (opens the whole command), flags, the command, Copy.
 *  `painted` colours the command, as the pages did where it was in the markup from the start. */
export function TermRow({ c, onOpen, painted, ...rest }: { c: Cmd; onOpen: (c: { name: string; sub: string; cmd: string }) => void; painted?: boolean } & React.LiHTMLAttributes<HTMLLIElement>) {
  const long = c.cmd.length > CHAT_LIMIT;
  const name = <button type="button" className="mch-term-name" data-name={c.name} data-sub={c.note} data-cmd={c.cmd} onClick={() => onOpen({ name: c.name, sub: c.note, cmd: c.cmd })}>{c.name}<span>{c.tag}</span></button>;
  return (
    <li className="mch-term-row" {...rest}>
      {c.icon ? <img className="mch-term-ico" src={u(c.icon)} alt="" loading="lazy" /> : <span className="mch-term-ico mch-term-slash" aria-hidden="true">/</span>}
      <div className="mch-term-main">
        {/* rows written into the page (painted) never had the top line with its flags */}
        {painted ? name : <div className="mch-term-top">
          {name}
          {(long || c.untested) && (
            <span className="mch-term-flags">
              {long && <em className="is-block" title={c.cmd.length + ' characters. Chat stops at 256.'}>Command block</em>}
              {c.untested && <em className="is-new" title="Written for this page, not tested in-game yet.">Untested</em>}
            </span>
          )}
        </div>}
        <code className="mch-term-code">{painted ? paint(c.cmd) : c.cmd}</code>
      </div>
      <CopyBtn text={c.cmd} aria-label={'Copy the ' + c.name + ' command'} />
    </li>
  );
}

/** The window that shows one command whole, with its own Copy. Back or a tap outside closes it. */
export function useCmdModal() {
  const [cmd, setCmd] = useState<{ name: string; sub: string; cmd: string } | null>(null);
  const [said, setSaid] = useState('');
  const [mounted, setMounted] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => { setMounted(true); return () => clearTimeout(timer.current); }, []);
  const open = !!cmd;
  const close = useState(() => () => setCmd(null))[0];
  useBackClose(open, close);
  const [last, setLast] = useState({ name: '', sub: 'Command', cmd: '' });
  const show = (c: { name: string; sub: string; cmd: string }) => { setLast(c); setCmd(c); setSaid(''); };
  const done = () => {
    setSaid('✓ Copied to clipboard!');
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setSaid(''), 2500);
  };
  const modal = mounted && createPortal(
    <div className={'cmd-modal-backdrop' + (open ? ' open' : '')} id="cmdModal" onClick={e => e.target === e.currentTarget && close()}>
      <div className="cmd-modal">
        <button className="cmd-modal-close" onClick={close}>✕</button>
        <div className="cmd-modal-title" id="cmdModalTitle">{last.name}</div>
        <div className="cmd-modal-sub" id="cmdModalSub">{last.sub}</div>
        <div className="cmd-code-box" id="cmdModalCode">{last.cmd}</div>
        <button className="cmd-copy-btn" onClick={() => copyText(last.cmd).then(done, done)}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="#aaa"><path d="M16 1H4a2 2 0 00-2 2v14h2V3h12V1zm3 4H8a2 2 0 00-2 2v14a2 2 0 002 2h11a2 2 0 002-2V7a2 2 0 00-2-2zm0 16H8V7h11v14z" /></svg>
          Copy Command
        </button>
        <div className="cmd-copy-feedback" id="cmdFeedback">{said}</div>
      </div>
    </div>,
    document.body,
  );
  return { show, modal };
}

// ---------- reveals ----------

/** The block-break picture reveals (.mch-reveal): pictures that start below the fold are hidden,
 *  then uncovered in stepped block wipes as they scroll in. Nothing moves under reduced motion. */
export function useReveals(box: React.RefObject<HTMLElement | null>, deps: unknown[] = []) {
  useEffect(() => {
    const items = box.current?.querySelectorAll<HTMLElement & { _seen?: boolean }>('.mch-reveal');
    if (!items?.length || !('IntersectionObserver' in window) || reducedMotion()) return;
    const io = new IntersectionObserver(entries => entries.forEach(en => {
      const el = en.target as HTMLElement & { _seen?: boolean };
      if (!el._seen) {
        el._seen = true;
        if (!en.isIntersecting) { el.classList.add('is-pending'); return; }
        io.unobserve(el);
        return;
      }
      if (en.isIntersecting) {
        el.classList.add('is-in');
        el.classList.remove('is-pending');
        io.unobserve(el);
      }
    }), { rootMargin: '0px 0px -8% 0px' });
    items.forEach(el => { if (!el._seen) io.observe(el); });
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
