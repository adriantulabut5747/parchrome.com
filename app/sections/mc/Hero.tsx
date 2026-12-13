// The banner every Minecraft page under /minecraft/java and /minecraft/tools opens with:
// the picture, the eyebrow, the two-part title, Mojang's current Release and Snapshot
// (piston-meta), and under it the row of section tabs from game-nav.json (Java pages: the
// Resources group; tool pages: the Tools group without "All tools", plus the "All tools" key).
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router';
import gameNav from '~/data/game-nav.json';
import { normalizePage, stripBase } from '~/shell/paths';
import { daysSince, manifest, u } from './core';

interface NavPage { name: string; tab?: string; link?: string; icon?: string; soon?: boolean }
const groups = (gameNav as unknown as { minecraft: { groups: { name: string; pages: NavPage[] }[] } }).minecraft.groups;
const pagesOf = (name: string) => (groups.find(g => g.name === name)?.pages || []).map(p => ({ ...p, name: p.tab || p.name, image: p.icon }));
const RESOURCES = pagesOf('Resources');
const TOOLS = pagesOf('Tools').slice(1);

const onTools = (page: string) => page === '/minecraft/tools' || page.startsWith('/minecraft/tools/');

/** "updated 3 days ago" on wide screens, "3d" on phones: both are there and the stylesheet shows one. */
function Age({ iso }: { iso?: string }) {
  if (!iso) return null;
  const days = daysSince(iso);
  if (isNaN(days)) return null;
  const long = days <= 0 ? 'today' : days === 1 ? '1 day ago' : days + ' days ago';
  const short = days <= 0 ? 'today' : days + 'd';
  return <><span className="hlu-long">updated {long}</span><span className="hlu-short">{short}</span></>;
}

interface Ver { rel: string; relAt?: string; snap: string; snapAt?: string }

/** Mojang's latest Release and Snapshot, with how long ago each came out ("N/A" when the list won't load). */
export function useVersions(): Ver | null | false {
  const [v, setV] = useState<Ver | null | false>(null);
  useEffect(() => {
    let on = true;
    manifest().then(d => {
      if (!on) return;
      const at = (id: string) => d.versions.find(x => x.id === id)?.releaseTime;
      setV({ rel: d.latest.release, relAt: at(d.latest.release), snap: d.latest.snapshot, snapAt: at(d.latest.snapshot) });
    }, () => on && setV(false));
    return () => { on = false; };
  }, []);
  return v;
}

export function Versions() {
  const v = useVersions();
  const show = (s?: string) => (v === null ? '—' : v === false ? 'N/A' : s);
  return (
    <dl className="mch-hero-stats mch-hero-ver" id="hero-version-strip" aria-label="Current Java versions">
      <div>
        <dt>Release</dt>
        <dd id="hvs-release-version">{show(v ? v.rel : '')}</dd>
        <dd className="mch-hero-age" id="hvs-release-updated">{v ? <Age iso={v.relAt} /> : null}</dd>
      </div>
      <div>
        <dt>Snapshot</dt>
        <dd id="hvs-snapshot-version">{show(v ? v.snap : '')}</dd>
        <dd className="mch-hero-age" id="hvs-snapshot-updated">{v ? <Age iso={v.snapAt} /> : null}</dd>
      </div>
    </dl>
  );
}

const BACK = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h4M15 16l4-4-4-4M19 12H9" /></svg>;

/** The banner's tabs: one row that scrolls, the current page brought to the middle, arrows while more sit off a side. */
export function HeroTabs({ label }: { label: string }) {
  const page = normalizePage(stripBase(useLocation().pathname));
  const list = onTools(page) ? TOOLS : RESOURCES;
  const nav = useRef<HTMLElement>(null);
  const [edge, setEdge] = useState({ l: true, r: true });

  useLayoutEffect(() => {
    const tabs = nav.current!;
    const cur = tabs.querySelector<HTMLElement>('.active');
    if (cur) tabs.scrollLeft += cur.getBoundingClientRect().left - tabs.getBoundingClientRect().left - (tabs.clientWidth - cur.offsetWidth) / 2;
    const sync = () => setEdge({ l: tabs.scrollLeft < 2, r: tabs.scrollLeft + tabs.clientWidth > tabs.scrollWidth - 2 });
    sync();
    tabs.addEventListener('scroll', sync, { passive: true });
    addEventListener('resize', sync);
    return () => { tabs.removeEventListener('scroll', sync); removeEventListener('resize', sync); };
  }, [page]);

  const by = (d: number) => nav.current!.scrollBy({ left: d * nav.current!.clientWidth * 0.7, behavior: 'smooth' });
  const arrow = (d: 'l' | 'r') => (
    <button type="button" className={`mch-nav-arrow mch-nav-arrow--${d}`} tabIndex={-1} aria-hidden="true" hidden={edge[d]} onClick={() => by(d === 'l' ? -1 : 1)}>
      <svg viewBox="0 0 24 24"><path d={d === 'l' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} /></svg>
    </button>
  );

  return (
    <div className="mch-frame mch-hero-tabs">
      <nav className="mch-nav" aria-label={label} ref={nav}>
        {list.map(p => {
          const inner = <><img src={u(p.image || '/minecrafticons/anvil.png')} alt="" width="20" height="20" />{p.name}</>;
          if (p.soon || !p.link || p.link === '#') return <span key={p.name} className="mch-nav-tab is-soon" aria-disabled="true" title="Coming soon">{inner}</span>;
          const on = !p.link.includes('#') && normalizePage(p.link) === page;
          return <a key={p.name} href={u(p.link)} className={'mch-nav-tab' + (on ? ' active' : '')} aria-current={on ? 'page' : undefined}>{inner}</a>;
        })}
      </nav>
      {arrow('l')}
      {arrow('r')}
    </div>
  );
}

/** The banner and its tabs (`tabs` is their label; none on the tools hub). `bg` is the background picture; `back` adds the "All tools" key (tool pages and the tools hub). */
export function Hero({ title, sub, bg, sora, tabs, back, className = 'mch-hero mch-hero--page mch-hero--tool', aside }: {
  title: ReactNode; sub: ReactNode; bg: [string, number, number]; sora?: boolean; tabs?: string; back?: boolean; className?: string; aside?: ReactNode;
}) {
  return (
    <>
      <header className={className}>
        <img className="mch-hero-bg" src={u(bg[0])} alt="" width={bg[1]} height={bg[2]} fetchPriority="high" />{' '}
        <div className="mch-frame mch-hero-inner">
          <div className="mch-hero-main">
            {back && <a className="mch-back" href={u('/minecraft/tools/')}><span className="mch-back-text">All tools</span>{BACK}</a>}
            <p className="mch-hero-eyebrow">Curated Minecraft resources</p>
            <h1 className={'mch-hero-title' + (sora ? ' mch-hero-title--sora' : '')}>
              {title}
              <span>{sub}</span>
            </h1>
            <div className="mch-hero-foot">
              <Versions />
            </div>
          </div>
          {aside}
        </div>
      </header>
      {tabs && <HeroTabs label={tabs} />}
    </>
  );
}

const TOOL_BG: [string, number, number] = ['/minecrafticons/mc-tools-banner.webp', 1200, 675];

/** A tool page: the shared banner over the tool's own band. */
export function ToolPage({ title, sub, children }: { title: string; sub: string; children: ReactNode }) {
  return (
    <div className="coc-content">
      <div className="mch">
        <Hero title={title} sub={sub} bg={TOOL_BG} tabs="Tools" back />
        {children}
      </div>
    </div>
  );
}
