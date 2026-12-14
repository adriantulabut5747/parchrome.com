// The group pages /genshin-impact/events, /database and /tools (ported from genshin-discover.js): the first
// page of each nav group. A banner, then one card per page of the group, built from game-nav.json (name,
// icon, "desc"), so a page added to the nav shows up here too; "soon" pages sit last, dimmed.
import { useEffect, useState } from 'react';
import gameNav from '~/data/game-nav.json';
import { useShell } from '~/shell/ShellContext';
import { nav, navPath, u, type NavGroup, type NavPage } from './core';
import { Svg } from './parts';
import { GiMain } from './skeleton';

const HEAD: Record<string, { art: string; title: string; desc: string; label: string }> = {
  '/genshin-impact/events': { art: 'live', title: 'Events', label: 'Events pages', desc: 'What’s live in Teyvat right now: the wishes, events, codes and endgame periods, and exactly when each one ends on your server.' },
  '/genshin-impact/database': { art: 'database', title: 'Database', label: 'Database pages', desc: 'Every character, weapon, artifact set and enemy in Teyvat, from the game’s own data, plus the birthdays, farms and achievements that go with them.' },
  '/genshin-impact/tools': { art: 'tools', title: 'Tools', label: 'Tools pages', desc: 'Look up any player’s builds by UID. More of Parchrome’s own Genshin tools are on the way.' },
};
const ARROW = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
const BLANK = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='64' height='64'/%3E";

const pagesOf = (groups: NavGroup[], here: string) => {
  const group = groups.find(g => g.link && navPath(g.link) === here);
  return group ? { icon: group.icon, pages: (group.pages || []).filter(p => navPath(p.link) !== here).sort((a, b) => +!!a.soon - +!!b.soon) } : null;
};

function Card({ p, blank }: { p: NavPage; blank?: boolean }) {
  const inner = (
    <>
      <span className="dx-card-ico"><img src={blank ? BLANK : u(p.icon)} alt="" width="44" height="44" loading={blank ? undefined : 'lazy'} /></span>{' '}
      <span className="dx-card-text"><span className="dx-card-name">{p.name}{p.soon ? <span className="dx-tag">Soon</span> : null}</span>{' '}
        <span className="dx-card-desc">{p.desc || ''}</span></span>
    </>
  );
  const gk = blank ? { 'data-gk': '', inert: true } : {};
  return p.soon
    ? <div className="gi-box dx-card is-later" aria-disabled="true" {...gk}>{inner}</div>
    : <a className="gi-box gi-card dx-card" href={blank ? undefined : u(p.link)} {...gk}>{inner}<span className="dx-card-go">{blank ? <svg viewBox="0 0 24 24" aria-hidden="true" /> : ARROW}</span></a>;
}

export function Discover() {
  const here = useShell().current;
  const head = HEAD[here];
  const [got, setGot] = useState<ReturnType<typeof pagesOf> | 'failed' | null>(null);
  useEffect(() => {
    nav().then(g => setGot(pagesOf(g, here) || 'failed'), () => setGot('failed'));
  }, [here]);
  const blank = !got ? pagesOf((gameNav as unknown as Record<string, { groups: NavGroup[] }>)['genshin-impact'].groups, here) : null;
  return (
    <div className="coc-content">
      <GiMain>
        <div className="gi-frame">
          <header className="gi-tb">
            <img className="gi-tb-art" src={u(`/images/genshin/namecard/${head.art}.webp`)} alt="" fetchPriority="high" />
            <div className="gi-tb-body">
              <Svg className="gi-tb-icon dx-tb-icon" id="dxIcon" viewBox="0 0 24 24" aria-hidden="true" inner={got && got !== 'failed' ? got.icon : ''} />
              <div className="gi-tb-copy">
                <h1 className="gi-title"><span className="gi-vh">Genshin Impact </span>{head.title}</h1>
                <p className="gi-tb-desc">{head.desc}</p>
              </div>
            </div>
          </header>
          <nav className="dx-dir" id="dxDir" aria-label={head.label}>
            {got === 'failed'
              ? <p className="gi-empty">The page list didn’t load. Use the menu above.</p>
              : (got || blank)?.pages.map(p => <Card key={p.link} p={p} blank={!got} />)}
          </nav>
        </div>
      </GiMain>
    </div>
  );
}
