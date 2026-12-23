// The header of every Minecraft page but the lobby: the site's banner and under it the row of section tabs from
// game-nav.json (Java pages: the Resources group; tool pages: the Tools group without "All tools").
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router';
import gameNav from '~/data/game-nav.json';
import { normalizePage, stripBase } from '~/shell/paths';
import { PageBanner, useNavRow } from '~/shell/PageBanner';
import { u } from './core';
import { useVersions } from './hub/versions';

interface NavPage { name: string; tab?: string; link?: string; icon?: string; soon?: boolean }
const groups = (gameNav as unknown as { minecraft: { groups: { name: string; pages: NavPage[] }[] } }).minecraft.groups;
const pagesOf = (name: string) => (groups.find(g => g.name === name)?.pages || []).map(p => ({ ...p, name: p.tab || p.name, image: p.icon }));
const RESOURCES = pagesOf('Resources');
const TOOLS = pagesOf('Tools').slice(1);

export const TOOL_ART = '/minecrafticons/mc-tools-banner.webp';

const onTools = (page: string) => page === '/minecraft/tools' || page.startsWith('/minecraft/tools/');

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

/** The site's banner (~/shell/PageBanner) with Mojang's current versions over the title, and its tabs (`tabs` is their label; none on the
 *  tools hub). The line under the title is the menu's unless given; `back` adds the way back to the tools. */
export function Hero({ title, icon, art = '/minecrafticons/mc-java-banner.jpg', tabs, back, children }: {
  title: string; icon?: string; art?: string; tabs?: string; back?: boolean; children?: ReactNode;
}) {
  const v = useVersions();
  const row = useNavRow();
  const ver = (k: 'release' | 'snapshot') => (v === null ? '—' : v ? v[k].id : 'N/A');
  return (
    <>
      {/* the class is for the tabs' own styles (mc-hero.css: ".mch-hero--tool + .mch-hero-tabs") */}
      <PageBanner className="mch-hero--tool" title={title} icon={icon} art={art} back={back ? '/minecraft/tools/' : undefined}
        kicker={[<>Release <b>{ver('release')}</b></>, <>Snapshot <b>{ver('snapshot')}</b></>]}>
        {children ?? (row?.sub && row.sub + '.')}
      </PageBanner>
      {tabs && <HeroTabs label={tabs} />}
    </>
  );
}

/** A tool page: the banner over the tool's own band. */
export function ToolPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="coc-content">
      <div className="mch">
        <Hero title={title} art={TOOL_ART} tabs="Tools" back />
        {children}
      </div>
    </div>
  );
}
