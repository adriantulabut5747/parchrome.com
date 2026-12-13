// /minecraft/java/hcpc: our Hardcore world, Parcrop Village, on the older Java page layout (photo
// banner, a strip of category slots, the world's slider card, and a side column with the live
// versions, the other categories and Mojang's news).
import { Fragment, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { copyText, manifest, u, type Manifest } from '../core';
import { useJson } from '../hub/parts';
import { List, NewsModal, useNews } from '../hub/News';
import { Gallery, openGallery } from '../hub/Gallery';
import { normalizePage } from '~/shell/paths';

const PATH = '/minecraft/java/hcpc';

// ── versions (one manifest download feeds the banner and the side column) ──

type Ver = { id: string; days: number | null };
type Vers = { release: Ver; snapshot: Ver } | false | null;

function useVersions(): Vers {
  const [v, setV] = useState<Vers>(null);
  useEffect(() => {
    let on = true;
    const days = (m: Manifest, id: string) => {
      const e = m.versions.find(x => x.id === id);
      const d = e ? new Date(e.releaseTime) : null;
      return d && !isNaN(+d) ? Math.floor((Date.now() - d.getTime()) / 86400000) : null;
    };
    manifest().then(
      m => on && setV({
        release: { id: m.latest.release, days: days(m, m.latest.release) },
        snapshot: { id: m.latest.snapshot, days: days(m, m.latest.snapshot) },
      }),
      () => on && setV(false),
    );
    return () => { on = false; };
  }, []);
  return v;
}

const longAgo = (d: number) => (d <= 0 ? 'today' : d === 1 ? '1 day ago' : d + ' days ago');
const shortAgo = (d: number) => (d <= 0 ? 'today' : d === 1 ? '1d' : d + 'd');

// ── banner ──

/** On phones the tagline keeps to two lines: it starts at 13px and steps down to 9.5px, then clips. */
function useTaglineFit(ref: React.RefObject<HTMLParagraphElement | null>) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => {
      if (innerWidth > 970) { el.style.fontSize = ''; el.style.maxHeight = ''; return; }
      let size = 13;
      el.style.maxHeight = '';
      el.style.fontSize = size + 'px';
      while (size > 9.5) {
        const lh = parseFloat(getComputedStyle(el).lineHeight);
        if (!lh || el.scrollHeight <= lh * 2 + 1) break;
        size -= 0.25;
        el.style.fontSize = size + 'px';
      }
      const lh = parseFloat(getComputedStyle(el).lineHeight);
      if (lh) el.style.maxHeight = lh * 2 + 'px';
      el.style.overflow = 'hidden';
    };
    fit();
    let on = true;
    document.fonts?.ready.then(() => on && fit());
    let t = 0;
    const resize = () => { clearTimeout(t); t = window.setTimeout(fit, 120); };
    const turn = () => setTimeout(fit, 160);
    addEventListener('resize', resize);
    addEventListener('orientationchange', turn);
    return () => { on = false; clearTimeout(t); removeEventListener('resize', resize); removeEventListener('orientationchange', turn); };
  }, [ref]);
}

function HeroLive({ label, which, v }: { label: string; which: 'release' | 'snapshot'; v: Vers }) {
  const ver = v && v[which];
  return (
    <span className="hero-live-item">
      <span className="hero-live-dot" />
      {' '}
      <span className="hero-live-label">{label}</span>
      {' '}
      <span className="hero-live-version" id={`hvs-${which}-version`}>{v === null ? '—' : ver ? ver.id : 'N/A'}</span>
      {' '}
      <span className="hero-live-updated" id={`hvs-${which}-updated`}>
        {v === null ? 'loading…' : ver && ver.days !== null && <><span className="hlu-long">updated {longAgo(ver.days)}</span><span className="hlu-short">{shortAgo(ver.days)}</span></>}
      </span>
    </span>
  );
}

function Hero({ v }: { v: Vers }) {
  const tag = useRef<HTMLParagraphElement>(null);
  useTaglineFit(tag);
  return (
    <div className="hero-section hero-v2">
      <img className="hero-video" src="/minecrafticons/minecraft-hcpc/hcpc3-compresso.jpg" alt="" fetchPriority="high" decoding="async" />
      {' '}
      <div className="hero-overlay">
        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-lead">Play more</span>
            <span className="hero-eyebrow-sep">·</span>
            <span className="hero-eyebrow-em">Search less</span>
          </div>
          <h1 className="hero-title">
            <img src="/minecrafticons/Minecraft-Vanilla-Logo-removebg-preview.png" className="hero-minecraft" alt="Minecraft" />
          </h1>
          <p className="hero-tagline" ref={tag}>3,000 days. One life. Zero deaths. Walk through the world that survived it.</p>
          <div className="hero-live" id="hero-version-strip">
            <HeroLive label="Release" which="release" v={v} />
            {' '}
            <HeroLive label="Snapshot" which="snapshot" v={v} />
          </div>
        </div>
      </div>
    </div>
  );
}

// ── the strip of category slots (phones) ──

interface NavPage { name: string; tab?: string; link?: string; icon?: string; soon?: boolean }
interface GameNav { minecraft?: { groups?: { name: string; pages?: NavPage[] }[] } }

function MobileNav() {
  const nav = useJson<GameNav>('/game-nav.json');
  const box = useRef<HTMLDivElement>(null);
  const pages = (nav && nav.minecraft?.groups?.find(g => g.name === 'Resources')?.pages) || [];
  useLayoutEffect(() => {
    const el = box.current, on = el?.querySelector<HTMLElement>('.mc-mobile-nav-item.active');
    if (el && on) el.scrollLeft += on.getBoundingClientRect().left - el.getBoundingClientRect().left - (el.clientWidth - on.offsetWidth) / 2;
  }, [pages.length]);
  return (
    <div className="mc-mobile-nav" ref={box}>
      <div className="mc-mobile-nav-header">
        <div className="mc-mobile-nav-line" />
        <div className="mc-mobile-nav-title">Discover Categories</div>
        <div className="mc-mobile-nav-line" />
      </div>
      {pages.map((p, i) => {
        const src = p.icon || '';
        const inner = <>
          <span className="mc-slot-ico" style={{ '--icon': `url('${u(src)}')` } as CSSProperties}><img src={src} alt="" /></span>
          <span className="mc-slot-name">{p.tab || p.name}</span>
        </>;
        if (p.soon || !p.link || p.link === '#') return <span key={i} className="mc-mobile-nav-item is-soon" aria-disabled="true" title="Coming soon">{inner}</span>;
        const on = !p.link.includes('#') && normalizePage(p.link) === PATH;
        return <a key={i} href={p.link} className={'mc-mobile-nav-item' + (on ? ' active' : '')}>{inner}</a>;
      })}
    </div>
  );
}

// ── the world card ──

const SLIDES = [1, 2, 3, 4, 5].map(n => ({ src: `/minecrafticons/minecraft-hcpc/hcpc${n}-compresso.jpg`, alt: 'hcpc' + n }));

const DL_ICON = (size: number) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" y1="15" x2="12" y2="3" />
  </svg>
);

const VERSIONS = [
  { label: '500 Days', hint: '430 MB' },
  { label: '1000 Days', hint: '521 MB' },
  { label: '3000 Days', hint: 'Full world · 2.4 GB' },
];

/** Five photos that turn every 8 seconds (any arrow, dot or swipe restarts the wait). A photo opens the viewer. */
function Slider() {
  const [cur, setCur] = useState(0);
  const [moved, setMoved] = useState(false); // the old page set no transform until the first turn
  const [round, setRound] = useState(0); // bumped on every move by hand, which restarts the timer
  const total = SLIDES.length;
  const go = (n: number) => { setCur((n + total) % total); setMoved(true); setRound(r => r + 1); };
  useEffect(() => {
    const t = setInterval(() => { setCur(c => (c + 1) % total); setMoved(true); }, 8000);
    return () => clearInterval(t);
  }, [round, total]);
  const sx = useRef(0);
  return (
    <div
      className="hcpc-slider hcpc-instance"
      onTouchStart={e => { sx.current = e.touches[0].clientX; }}
      onTouchEnd={e => {
        const dx = sx.current - e.changedTouches[0].clientX;
        if (Math.abs(dx) > 40) go(cur + (dx > 0 ? 1 : -1));
      }}
    >
      <div className="hcpc-track" style={moved ? { transform: `translateX(-${cur * 100}%)` } : undefined}>
        {SLIDES.map((s, i) => (
          <div key={i} className="hcpc-slide" onClick={() => openGallery(SLIDES.map(x => ({ src: x.src, title: '' })), i)}>
            <img src={s.src} alt={s.alt} loading="lazy" decoding="async" />
            <div className="hcpc-slide-overlay" />
          </div>
        ))}
      </div>
      <div className="hcpc-img-header">
        <div className="hcpc-img-header-left">
          <img src="/icons/parchrome-logo.svg" className="hcpc-img-icon" alt="" loading="lazy" decoding="async" />
          {' '}
          <div>
            <div className="hcpc-img-title">Parcrop Village</div>
            <div className="hcpc-img-author">by ACParcs</div>
          </div>
        </div>
      </div>
      <div className="hcpc-nav-controls">
        <button className="hcpc-arrow left" onClick={() => go(cur - 1)}>‹</button>
        {' '}
        <button className="hcpc-arrow right" onClick={() => go(cur + 1)}>›</button>
      </div>
      <div className="hcpc-dots">
        {SLIDES.map((_, i) => <Fragment key={i}>{i > 0 && ' '}<button className={'hcpc-dot' + (i === cur ? ' active' : '')} onClick={() => go(i)} /></Fragment>)}
      </div>
    </div>
  );
}

/** Download with a split arrow that picks which save (the badge shows it); any click elsewhere closes the list. */
function Download() {
  const [open, setOpen] = useState(false);
  const [pick, setPick] = useState({ label: '3000 Days', href: '#' });
  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, [open]);
  return (
    <div className="hcpc-dl-group">
      <a href={pick.href} className="hcpc-dl-btn">
        {DL_ICON(13)}
        {' '}Download{' '}
        <span className="hcpc-dl-badge">{pick.label}</span>
      </a>
      {' '}
      <button className={'hcpc-dl-split' + (open ? ' open' : '')} aria-label="Choose version" onClick={e => { e.stopPropagation(); setOpen(o => !o); }}>
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      {' '}
      <div className={'hcpc-dropdown' + (open ? ' open' : '')} onClick={e => { e.stopPropagation(); }}>
        {VERSIONS.map((x, i) => (
          <Fragment key={i}>
            {i > 0 && ' '}
            <a href="#" data-label={x.label} data-href="#" onClick={e => { e.preventDefault(); setPick({ label: x.label, href: '#' }); setOpen(false); }}>
              <div className="hcpc-dd-left">
                {DL_ICON(10)}
                {' '}{x.label}
              </div>
              {' '}
              <span className="hcpc-dd-hint">{x.hint}</span>
            </a>
          </Fragment>
        ))}
      </div>
    </div>
  );
}

function CopyLink() {
  const [done, setDone] = useState(false);
  const t = useRef(0);
  useEffect(() => () => clearTimeout(t.current), []);
  const link = 'https://yoursite.com/worlds/parcrop-village';
  return (
    <button
      className={'hcpc-copy-btn' + (done ? ' copied' : '')}
      data-copy={link}
      title="Copy link"
      onClick={() => copyText(link).then(() => { setDone(true); clearTimeout(t.current); t.current = window.setTimeout(() => setDone(false), 2000); })}
    >
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
        <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
      </svg>
      {' '}
      <span className="hcpc-copy-label">{done ? 'Copied!' : 'Copy link'}</span>
    </button>
  );
}

const STAT_ICON = { strokeWidth: '2', width: '13', height: '13', viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

function World() {
  return (
    <div className="hcpc-super-wrap">
      <div className="hcpc-wrap">
        <Slider />
        <div className="hcpc-stats">
          <div className="hcpc-stat">
            <svg {...STAT_ICON}>
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            {' '}
            <span className="hcpc-stat-lbl">Latest Day</span>
            {' '}
            <span className="hcpc-stat-val">3,000</span>
          </div>
          <div className="hcpc-stat-div" />
          <div className="hcpc-stat">
            <svg {...STAT_ICON}>
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            {' '}
            <span className="hcpc-stat-lbl">Updated</span>
            {' '}
            <span className="hcpc-stat-val">Jun 2026</span>
          </div>
          <div className="hcpc-stat-div" />
          <div className="hcpc-stat">
            <svg {...STAT_ICON}>
              <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" />
            </svg>
            {' '}
            <span className="hcpc-stat-lbl">Version</span>
            {' '}
            <span className="hcpc-stat-val">1.21.6</span>
          </div>
          <div className="hcpc-stat-div" />
          <div className="hcpc-stat">
            <svg {...STAT_ICON}>
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            {' '}
            <span className="hcpc-stat-lbl">File size</span>
            {' '}
            <span className="hcpc-stat-val">1.4 GB</span>
          </div>
        </div>
        <div className="hcpc-bottom">
          <div className="hcpc-desc">
            A{' '}
            <strong>3000-day Hardcore</strong>
            {' '}medieval village packed with automatic farms and detailed landscapes — built without dying a single time.
          </div>
          <div className="hcpc-actions">
            <Download />
            {' '}
            <CopyLink />
          </div>
        </div>
      </div>
    </div>
  );
}

// ── side column ──

interface Category { name: string; link: string; image: string; heroImage?: string; subtitle?: string }

function SideVersion({ label, which, v }: { label: string; which: 'release' | 'snapshot'; v: Vers }) {
  const ver = v && v[which];
  return (
    <div className="mc-sb-version-row">
      <span className={'mc-sb-version-dot' + (which === 'snapshot' ? ' is-snapshot' : '')} />
      {' '}
      <span className="mc-sb-version-label">{label}</span>
      {' '}
      <span className="mc-sb-version-num" id={`mcsb-${which}-version`}>{v === null ? '—' : ver ? ver.id : 'Unavailable'}</span>
      {' '}
      <span className="mc-sb-version-updated" id={`mcsb-${which}-updated`}>{ver && ver.days !== null ? shortAgo(ver.days) : ''}</span>
    </div>
  );
}

/** One card for every other category that has a photo; the list's scrollbar shows only while it scrolls. */
function Categories() {
  const data = useJson<{ desktopSubNav?: { categories?: Category[] } }>('/mc-contents.json');
  const list = ((data && data.desktopSubNav?.categories) || []).filter(c => normalizePage(c.link) !== PATH && c.heroImage);
  const [scrolling, setScrolling] = useState(false);
  const t = useRef(0);
  useEffect(() => () => clearTimeout(t.current), []);
  return (
    <div className="mc-sb-cat" style={data && !list.length ? { display: 'none' } : undefined}>
      <div className="mc-sb-cat-title">Browse Categories</div>
      <div
        className={'mc-sb-cat-list' + (scrolling ? ' is-scrolling' : '')}
        id="mcsbCatList"
        onScroll={() => { setScrolling(true); clearTimeout(t.current); t.current = window.setTimeout(() => setScrolling(false), 700); }}
      >
        {list.map((e, i) => (
          <a key={i} className="mc-sb-cat-card" href={e.link}>
            <img className="mc-sb-cat-bg" src={e.heroImage} alt="" />
            <img className="mc-sb-cat-icon" src={e.image} alt="" />
            <span className="mc-sb-cat-arrow">↗</span>
            <div className="mc-sb-cat-text">
              <div className="mc-sb-cat-name">{e.name}</div>
              <div className="mc-sb-cat-sub">{e.subtitle}</div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

function SideNews() {
  const list = useNews();
  const [open, setOpen] = useState(false);
  const close = useState(() => () => setOpen(false))[0];
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return (
    <div className="mc-sidebar-ad-box">
      <div className="vt-sb-head">
        <div className="mc-sb-cat-title">From Mojang</div>
        {' '}
        <button type="button" className="vt-sb-more" onClick={() => setOpen(true)}>View more</button>
      </div>
      <div className="vt-sb-latest" id="vt-sb-latest">
        {list === null ? <div className="vt-feed-skel" /> : <List list={list} count={2} short />}
      </div>
      {mounted && <NewsModal open={open} onClose={close} list={list} />}
    </div>
  );
}

function Side({ v }: { v: Vers }) {
  return (
    <div className="mc-right-sidebar">
      <div className="mc-right-sidebar-inner" id="rightSidebar">
        <div className="mc-sidebar-panel">
          <div className="mc-sb-cat-title">Latest Release</div>
          <div className="mc-sb-version">
            <SideVersion label="Release" which="release" v={v} />
            <SideVersion label="Snapshot" which="snapshot" v={v} />
          </div>
          <div className="mc-sb-divider" />
          <Categories />
        </div>
        <SideNews />
      </div>
    </div>
  );
}

export function Hcpc() {
  const v = useVersions();
  return (
    <>
      <Hero v={v} />
      <div className="coc-content">
        <div className="top-vignette" />
        <MobileNav />
        <div className="mc-dirt-fade" />
        <div className="mc-content-wrapper">
          <div className="mc-col" style={{ flex: '1', minWidth: '0', paddingBottom: '100px' }}>
            <World />
          </div>
          <Side v={v} />
        </div>
      </div>
      <Gallery bar={false} />
    </>
  );
}
