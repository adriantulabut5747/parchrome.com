// What every Triple A page is made of: the frame with its banner, sections, keys, tabs, search, steps, folds, sheets.
// Styles: aaa.css (every class starts with aa-). The recipes are the site's own: raised boxes and keys, sunken wells.
import './aaa.css';
import { cloneElement, isValidElement, useEffect, useRef, useState, type CSSProperties, type ImgHTMLAttributes, type ReactNode, type RefObject } from 'react';
import { normalizePage, stripBase, withBase } from '~/shell/paths';
import { useBackClose } from '~/shell/useBackClose';
import ART_AT from './art-at.json';
import { Checked } from './Checked';
import { SpoilerSwitch } from './Spoiler';
import { Game } from './store';
import { YourButtons } from './YourButtons';

// ---------- small things ----------

const D = {
  go: 'M5 12h14M13 6l6 6-6 6', ext: 'M14 4h6v6M20 4l-9 9M10 6H4v14h14v-6', copy: 'M9 9h11v11H9zM5 15H4V4h11v1',
  check: 'm5 12.5 4.5 4.5L19 7.5', x: 'M6 6l12 12M18 6 6 18', find: 'M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM16 16l4.5 4.5',
  warn: 'M12 4 2.8 19.5h18.4zM12 10v4.5M12 17v.01', eye: 'M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 9.2a2.8 2.8 0 1 0 0 5.6 2.8 2.8 0 0 0 0-5.6z',
  hide: 'M20.5 3.5l-17 17M14.5 5.9A9.3 9.3 0 0 0 12 5.5c-6 0-9.5 6.5-9.5 6.5a16 16 0 0 0 3 3.7M17.8 7.7A15.5 15.5 0 0 1 21.5 12S18 18.5 12 18.5a9 9 0 0 1-4-.9M9.6 13.5A2.8 2.8 0 0 1 12 9.2',
  clock: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM12 7.5V12l3 2', plus: 'M12 5v14M5 12h14', minus: 'M5 12h14', chev: 'M7 10l5 5 5-5',
  full: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5', fit: 'M12 3v4M12 17v4M3 12h4M17 12h4M12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z',
  pin: 'M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11zM12 7.7a2.3 2.3 0 1 0 0 4.6 2.3 2.3 0 0 0 0-4.6z', file: 'M7 3h7l4 4v14H7zM14 3v4h4', dice: 'M4 4h16v16H4zM8.5 8.5v.01M15.5 8.5v.01M12 12v.01M8.5 15.5v.01M15.5 15.5v.01',
  list: 'M9 6h11M9 12h11M9 18h11M4.5 6v.01M4.5 12v.01M4.5 18v.01', play: 'M8 5.5v13l10.5-6.500z', pause: 'M8 5v14M16 5v14', info: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17zM12 11v5M12 8v.01',
} as const;
export type IconName = keyof typeof D;
export const Icon = ({ n, className = '' }: { n: IconName; className?: string }) => <svg className={'aa-i ' + className} viewBox="0 0 24 24" aria-hidden="true"><path d={D[n]} /></svg>;
/** A page's icon from game-nav.json, by its address (public/aaa/nav). */
export const Mark = ({ src, className = 'aa-mark' }: { src?: string; className?: string }) => src && <img className={className} src={withBase(src)} alt="" loading="lazy" decoding="async" />;

/** Link attributes: other sites open in a new tab, our own get the base path. */
export const to = (href: string) => (/^https?:/.test(href) ? { href, target: '_blank', rel: 'noopener' } : { href: href.startsWith('#') ? href : withBase(href) });
/** On a PC the site opens a page where you left it. A link to one thing (?pin=, ?q=) has its own spot, so call this first in the effect that reads the address. */
export const forgetScroll = () => { try { for (const k of Object.keys(sessionStorage)) if (k.startsWith('scrollPos_') && normalizePage(k.slice(10)) === normalizePage(stripBase(location.pathname))) sessionStorage.removeItem(k); } catch { /* private mode */ } };
export const isCalm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const favicon = (href: string) => 'https://www.google.com/s2/favicons?sz=64&domain=' + new URL(href).hostname;
/** 125 -> "2:05" */
export const clock = (s: number) => (s >= 3600 ? Math.floor(s / 3600) + ':' : '') + String(Math.floor(s / 60) % 60).padStart(s >= 3600 ? 2 : 1, '0') + ':' + String(Math.floor(s) % 60).padStart(2, '0');

interface KeyProps { children: ReactNode; href?: string; onClick?: () => void; red?: boolean; small?: boolean; icon?: IconName; end?: IconName; pressed?: boolean; disabled?: boolean; label?: string; className?: string }
/** A raised key. `red` = the one main thing to do; a page has one red key per choice. */
export function Key({ children, href, onClick, red, small, icon, end, pressed, disabled, label, className = '' }: KeyProps) {
  const cls = ('aa-key' + (red ? ' is-red' : '') + (small ? ' is-small' : '') + ' ' + className).trim();
  const inner = <>{icon && <Icon n={icon} />}{children}{end && <Icon n={end} />}</>;
  return href && !disabled ? <a className={cls} {...to(href)} onClick={onClick} aria-label={label}>{inner}</a>
    : <button type="button" className={cls} onClick={onClick} aria-pressed={pressed} disabled={disabled} aria-label={label}>{inner}</button>;
}

/** Copies text; the key says so for a moment. */
export function CopyKey({ text, label = 'Copy', red, small, className }: { text: string; label?: string; red?: boolean; small?: boolean; className?: string }) {
  const [said, say] = useState(''), t = useRef(0);
  useEffect(() => () => clearTimeout(t.current), []);
  const copy = async () => {
    try {
      if (navigator.clipboard && isSecureContext) await navigator.clipboard.writeText(text);
      else { // http:// has no clipboard of its own
        const a = Object.assign(document.createElement('textarea'), { value: text, style: 'position:fixed;opacity:0' });
        document.body.append(a); a.select(); const ok = document.execCommand('copy'); a.remove(); if (!ok) throw 0;
      }
      say('Copied');
    } catch { say('Not copied'); }
    clearTimeout(t.current); t.current = window.setTimeout(() => say(''), 1600);
  };
  return <Key onClick={copy} icon={said === 'Copied' ? 'check' : 'copy'} red={red} small={small} className={(said === 'Copied' ? 'is-done ' : '') + (className ?? '')}><span aria-live="polite">{said || label}</span></Key>;
}

/** Something to paste, with Copy beside it. */
export const Paste = ({ text, tag }: { text: string; tag?: string }) => (
  <div className="aa-paste">{tag && <small className="aa-tag">{tag}</small>}<code>{text}</code><CopyKey text={text} small /></div>
);

/** A row that scrolls sideways fades on each side that holds more (the look: aaa.css, "a row that goes on"). */
export function useEdges(ref: RefObject<HTMLElement | null>, count: number) {
  useEffect(() => {
    const row = ref.current!;
    const look = () => { const x = row.scrollLeft; row.toggleAttribute('data-back', x > 4); row.toggleAttribute('data-more', row.scrollWidth - row.clientWidth - x > 4); };
    const seen = new ResizeObserver(look);
    for (const el of [row, ...row.children]) seen.observe(el); // the keys too: they grow when the font is in
    row.addEventListener('scroll', look, { passive: true });
    return () => { seen.disconnect(); row.removeEventListener('scroll', look); };
  }, [count]); // eslint-disable-line react-hooks/exhaustive-deps
}

/** A row of keys with one pressed. On a phone it scrolls, and the pressed one comes to its middle. `link`: each leads to a page of its own. */
export function Seg<T extends string>({ label, items, value, pick, link, className = '' }: { label: string; items: ReadonlyArray<readonly [T, ReactNode]>; value: T; pick: (v: T) => void; link?: (v: T) => string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEdges(ref, items.length);
  useEffect(() => {
    const row = ref.current!, el = row.querySelector<HTMLElement>('[aria-pressed="true"], [aria-current]');
    if (el && row.scrollWidth > row.clientWidth) row.scrollTo({ left: el.offsetLeft - (row.clientWidth - el.offsetWidth) / 2, behavior: isCalm() ? 'auto' : 'smooth' });
  }, [value]);
  return (
    <div className={('aa-seg ' + className).trim()} role="group" aria-label={label} ref={ref}>
      {items.map(([k, text]) => (link ? <a key={k} {...to(link(k))} aria-current={k === value ? 'page' : undefined} onClick={() => pick(k)}>{text}</a>
        : <button key={k} type="button" aria-pressed={k === value} onClick={() => pick(k)}>{text}</button>))}
    </div>
  );
}

export const Search = ({ value, set, what }: { value: string; set: (v: string) => void; what: string }) => (
  <label className="aa-find">
    <Icon n="find" /><input type="search" aria-label={'Search ' + what} placeholder={'Search ' + what} autoComplete="off" spellCheck="false" enterKeyHint="search" value={value} onChange={e => set(e.target.value)} />
    {value && <button type="button" aria-label="Clear the search" onClick={() => set('')}><Icon n="x" /></button>}
  </label>
);
/** Every word typed must be somewhere in the text. */
/** Small letters, no accents, no apostrophes: "trevors" finds "Trevor’s". */
const plain = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’‘]/g, '');
export const matches = (text: string, q: string) => { const t = plain(text); return plain(q).split(/\s+/).every(w => t.includes(w)); };

export const None = ({ children, clear }: { children: ReactNode; clear?: () => void }) => <div className="aa-none"><p>{children}</p>{clear && <Key onClick={clear}>Show all</Key>}</div>;

/** A box that opens under its own title. `end` = what stands at the right of the title. */
export const Fold = ({ title, sub, end, open, id, onOpen, children }: { title: ReactNode; sub?: ReactNode; end?: ReactNode; open?: boolean; id?: string; /** Called each time it is opened. */ onOpen?: () => void; children: ReactNode }) => (
  <details className="aa-fold" open={open} id={id} onToggle={onOpen && (e => { if (e.currentTarget.open) onOpen(); })}>
    <summary><span className="aa-fold-t"><b>{title}</b>{sub && <small>{sub}</small>}</span>{end}<Icon n="chev" className="aa-chev" /></summary>
    <div className="aa-fold-in">{children}</div>
  </details>
);

export type Step = ReactNode | readonly [title: ReactNode, text: ReactNode];
/** Numbered steps. A step is one text, or [title, text]. */
export const Steps = ({ steps }: { steps: readonly Step[] }) => (
  <ol className="aa-steps">{steps.map((s, i) => <li key={i}>{Array.isArray(s) ? <><b>{s[0]}</b><div>{s[1]}</div></> : <div>{s as ReactNode}</div>}</li>)}</ol>
);

/** Slides up on a phone, opens in the middle on a PC. Escape, Back, the X and a tap outside close it. */
export function Sheet({ open, close, label, wide, children }: { open: boolean; close: () => void; label: string; wide?: boolean; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null), last = useRef<ReactNode>(null);
  if (open) last.current = children; // still there while it slides away
  useBackClose(open, close);
  useEffect(() => { const d = ref.current!; if (open && !d.open) d.showModal(); else if (!open && d.open) d.close(); }, [open]);
  return (
    <dialog className={'aa-sheet' + (wide ? ' is-wide' : '')} ref={ref} aria-label={label} onCancel={e => { e.preventDefault(); close(); }} onClick={e => { if (e.target === e.currentTarget) close(); }}>
      <div className="aa-sheet-in"><button type="button" className="aa-x" aria-label="Close" onClick={close}><Icon n="x" /></button>{last.current}</div>
    </dialog>
  );
}

// ---------- the frame ----------

/** A section with its title (it ends in a full stop), its one line, and what stands at the right of them. */
export const Section = ({ id, title, sub, all, act, children }: { id?: string; title: string; sub?: ReactNode; all?: readonly [name: string, href: string]; act?: ReactNode; children: ReactNode }) => (
  <section className="aa-sec" id={id}>
    <header className="aa-head"><div><h2>{title}{/[.?!]$/.test(title) ? '' : '.'}</h2>{sub && <p>{sub}</p>}</div>{act}{all && <a className="aa-all" {...to(all[1])}>{all[0]}<Icon n="go" /></a>}</header>
    {children}
  </section>
);

export type Source = readonly [name: string, href: string];
/** Where a page's facts come from, folded away at its foot. */
export const Sources = ({ list }: { list: readonly Source[] }) => list.length > 0 && (
  <details className="aa-src"><summary>Sources<span>{list.length}</span><Icon n="chev" className="aa-chev" /></summary>
    <ul>{list.map(([name, href]) => <li key={href}><a {...to(href)}>{name}<Icon n="ext" /></a></li>)}</ul>
  </details>
);
export interface PageProps {
  /** The game's address and key in game-nav.json: "gta-5". */ game: string;
  /** The day the facts on this page were last checked: "2026-12-24". */ checked: string;
  /** Where they come from, listed at the foot. */ sources?: readonly Source[];
  title: ReactNode; /** The one line under it. */ intro?: ReactNode; /** The picture behind it: its address, or an <img className="pb-art">. */ art?: ReactNode;
  /** Leave out the buttons or the spoiler switch where a page has neither. */ noButtons?: boolean; noSpoilers?: boolean;
  /** The middle key's name where the game is not on Xbox: "Xbox controller on PC". */ xboxName?: string;
  /** For a game's own styles. */ className?: string; children: ReactNode;
}
/** An address that names a closed part (#farm) opens it and what it sits in. The old guide addresses on Netlify bring the name
 *  as ?go=farm, because a redirect there can't hold a hash. */
function useOpenPart() {
  useEffect(() => {
    const u = new URL(location.href), go = u.searchParams.get('go');
    if (go) { u.searchParams.delete('go'); u.hash = go; history.replaceState(history.state, '', u); }
    const open = (late?: unknown) => {
      const id = decodeURIComponent(location.hash.slice(1)), el = document.getElementById(id); let shut = false;
      if (id && !el && late !== true) t = window.setTimeout(open, 250, true); // the other game of the page comes a moment later
      for (let d = el?.closest('details'); d; d = d.parentElement?.closest('details')) if (!d.open) shut = d.open = true;
      if (el && (shut || go || late === true)) el.scrollIntoView({ block: 'start' });
    };
    let t = 0; open(); addEventListener('hashchange', open);
    return () => { clearTimeout(t); removeEventListener('hashchange', open); };
  }, []);
}
// The banner is a wide strip, so art-at.json says which part of each picture has the face. A picture that is not listed keeps its own position.
function aimed(art: ReactNode) {
  const img = typeof art === 'string' ? <img className="pb-art" src={withBase(art)} alt="" decoding="async" fetchPriority="high" /> : art;
  if (!isValidElement<ImgHTMLAttributes<HTMLImageElement>>(img)) return img;
  const at = (ART_AT as Record<string, string>)[stripBase(img.props.src ?? '')];
  return at ? cloneElement(img, { style: { ...img.props.style, objectPosition: at } }) : img;
}

/** Every Triple A page: the title and your buttons on its picture, then the page, the sources and the date. */
export function Page({ game, checked, sources = [], title, intro, art, noButtons, noSpoilers, xboxName, className = '', children }: PageProps) {
  useOpenPart();
  return (
    <Game.Provider value={game}>
      <div className="coc-content">
        <div className={('aa ' + className).trim()}>
          {/* --n: the longer the title, the smaller. */}
          <header className="aa-top" style={{ '--n': typeof title === 'string' ? Math.max(title.length, 9) : 16 } as CSSProperties}>
            {aimed(art)}
            <h1>{title}</h1>{intro && <p>{intro}</p>}
            {!(noButtons && noSpoilers) && <div className="aa-bar">{!noButtons && <YourButtons xbox={xboxName} />}{!noSpoilers && <SpoilerSwitch />}</div>}
          </header>
          <div className="aa-body">
            {children}
            <Sources list={sources} />
            <Checked date={checked} />
          </div>
        </div>
      </div>
    </Game.Provider>
  );
}
