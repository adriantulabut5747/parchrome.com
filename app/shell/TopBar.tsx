// The phone top bar: hamburger, Parchrome, search. On PCs it is hidden by the
// stylesheet and the desktop bar takes over ("ONE DESKTOP BAR").

import { withBase } from './paths';
import { useShell } from './ShellContext';

export function SearchIcons() {
  return <>
    <svg id="search-icon" className="sb-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5 20 20" /></svg>
    <svg id="close-icon" className="sb-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
  </>;
}

export function TopBar() {
  const { sidebarOpen, setSidebarOpen, searchOpen, setSearchOpen } = useShell();
  return (
    <div className="top-bar">
      <div className="top-bar-left-avatar" />
      <div className={'hamburger' + (sidebarOpen ? ' active' : '')} id="hamburger" role="button" tabIndex={0}
        aria-controls="sidebar" aria-expanded={sidebarOpen} aria-label={sidebarOpen ? 'Close navigation' : 'Open navigation'}
        onClick={() => setSidebarOpen(!sidebarOpen)}
        onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSidebarOpen(!sidebarOpen); } }}>
        <span /><span /><span />
      </div>
      <div className="top-bar-title">
        <div className="topbar-logo"><img src={withBase('/icons/parchrome-logo.svg')} alt="" decoding="async" /></div>
        Parchrome
      </div>
      <button type="button" id="search-btn" className={'sb-ready' + (searchOpen ? ' active' : '')}
        aria-label={searchOpen ? 'Close search' : 'Search Parchrome'} aria-expanded={searchOpen} aria-controls="search-overlay"
        onClick={() => setSearchOpen(!searchOpen)}>
        <SearchIcons />
        <span className="sb-label">Search Parchrome</span><kbd className="sb-key">/</kbd>
      </button>
    </div>
  );
}
