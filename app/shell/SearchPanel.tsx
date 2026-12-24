// Site search. Opens from the key beside the bottom bar (phones), the desktop bar's box,
// or "/" anywhere you aren't typing. Arrows move the highlight, Enter opens
// it, Escape, Back or a click outside closes. On PCs the panel hangs from the
// desktop bar's search box, right edges lined up.
// Ported from 11layout.js openSearch / closeSearch / searchItems.

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { withBase } from './paths';
import { runSearch, searchSuggest } from './search';
import { useShell } from './ShellContext';
import { useBackClose } from './useBackClose';

export function SearchPanel() {
  const { searchOpen, setSearchOpen } = useShell();
  const [query, setQuery] = useState('');
  const [sel, setSel] = useState(0);
  const [place, setPlace] = useState<{ right: number; width: number } | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const hits = useMemo(() => runSearch(query), [query]);
  const close = () => setSearchOpen(false);

  // "/" opens it; Escape closes it.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setSearchOpen(false); return; }
      if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && !searchOpen) {
        const t = e.target as HTMLElement;
        if (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [searchOpen, setSearchOpen]);

  useLayoutEffect(() => {
    document.body.classList.toggle('search-modal-open', searchOpen);
    if (!searchOpen) { setQuery(''); return; }
    const box = document.querySelector<HTMLElement>('.stb-search');
    const r = box && box.offsetWidth ? box.getBoundingClientRect() : null;
    setPlace(r ? { right: Math.max(16, window.innerWidth - r.right), width: Math.max(560, r.width) } : null);
    inputRef.current?.focus();
  }, [searchOpen]);

  useBackClose(searchOpen, close);
  useEffect(() => setSel(0), [query]);
  useEffect(() => {
    resultsRef.current?.querySelectorAll('.sr-row')[sel]?.scrollIntoView({ block: 'nearest' });
  }, [sel, hits]);

  const q = query.trim();
  return (
    <div id="search-overlay" style={{ display: searchOpen ? 'block' : 'none' }}
      onClick={e => { if (e.target === e.currentTarget) close(); }}>
      <div id="search-panel" style={place ? { '--sp-right': place.right + 'px', '--sp-w': place.width + 'px' } as React.CSSProperties : undefined}>
        <button type="button" className="sp-x" aria-label="Close search" onClick={close}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
        </button>
        <div id="search-input-wrap">
          <input ref={inputRef} type="search" id="search-input" placeholder="Search Parchrome"
            autoComplete="off" autoCorrect="off" autoCapitalize="none" spellCheck={false}
            value={query} onChange={e => setQuery(e.target.value)}
            onKeyDown={e => {
              if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && hits.length) {
                e.preventDefault();
                setSel(s => (s + (e.key === 'ArrowDown' ? 1 : -1) + hits.length) % hits.length);
              } else if (e.key === 'Enter' && hits[sel]) {
                location.href = withBase(hits[sel].link);
              }
            }} />
          <button type="button" id="search-input-clear" aria-label="Clear search" style={{ display: q ? 'flex' : 'none' }}
            onClick={() => { setQuery(''); inputRef.current?.focus(); }}>✖</button>
        </div>
        <div id="search-results" ref={resultsRef}>
          {!q ? (searchSuggest.length > 0 && (
            <div className="sr-suggest">
              <p className="sr-label">Try searching</p>
              <div className="sr-chips">
                {searchSuggest.map(s => (
                  <button key={s} type="button" className="sr-chip" onClick={() => { setQuery(s); inputRef.current?.focus(); }}>{s}</button>
                ))}
              </div>
            </div>
          )) : hits.length === 0 ? (
            <p className="sr-empty">Nothing matches "{q}".</p>
          ) : hits.map((it, i) => (
            <a key={it.link + i} className={'sr-row' + (i === sel ? ' is-sel' : '')} href={withBase(it.link)}>
              <img className="sr-icon" src={withBase(it.icon)} alt="" loading="lazy" />
              <span className="sr-text"><span className="sr-name">{it.name}</span><span className="sr-tags">{it.tags}</span></span>
              {it.article && <img className="sr-badge" src={withBase('/icons/articles.svg')} alt="Article" title="Article" />}
            </a>
          ))}
        </div>
        <div id="search-view-more" className="search-viewmore-sentinel" style={{ display: 'none' }}>Loading more…</div>
      </div>
    </div>
  );
}
