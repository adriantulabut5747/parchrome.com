// The group pages /genshin-impact/events, /database and /tools: the first page of each nav group. A banner, then one
// board with a cell per page of the group, from game-nav.json (name, icon, "desc"), so a page added to the nav shows up
// here too; "soon" pages wait in a line under it.
import { useShell } from '~/shell/ShellContext';
import { NAV, navPath, u } from './core';
import { Head, Svg } from './parts';
import { GiMain } from './skeleton';
import './discover.css';

const HEAD: Record<string, { art: string; title: string; desc: string }> = {
  '/genshin-impact/events': { art: 'live', title: 'Events', desc: 'What’s on in Teyvat right now, and when it ends on your server.' },
  '/genshin-impact/database': { art: 'database', title: 'Database', desc: 'Everyone and everything in Teyvat, from the game’s own data.' },
  '/genshin-impact/tools': { art: 'tools', title: 'Tools', desc: 'Look up builds, test your luck, and plan your resin.' },
};

export function Discover() {
  const here = useShell().current;
  const head = HEAD[here], group = NAV.find(g => g.link && navPath(g.link) === here);
  const pages = (group?.pages || []).filter(p => navPath(p.link) !== here), soon = pages.filter(p => p.soon);
  return (
    <div className="coc-content">
      <GiMain>
        <div className="gi-frame">
          <Head title={head.title} icon={<Svg className="pb-icon dx-tb-icon" viewBox="0 0 24 24" aria-hidden="true" inner={group?.icon || ''} />} art={`/images/genshin/namecard/${head.art}.webp`}>{head.desc}</Head>
          <nav className="gi-sheet dir-sheet" aria-label={head.title + ' pages'}>
            <ul className="dir-list">
              {pages.filter(p => !p.soon).map(p => (
                <li key={p.link}>
                  <a href={u(p.link)}>
                    <img src={u(p.icon)} alt="" width="56" height="56" />
                    <span><b>{p.name}</b><span>{p.desc}</span></span>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
                  </a>
                </li>
              ))}
            </ul>
            {soon.map(p => <p className="dir-soon" key={p.link}><img src={u(p.icon)} alt="" width="34" height="34" /><span><b>Coming next: {p.name}.</b> {p.desc}</span></p>)}
          </nav>
        </div>
      </GiMain>
    </div>
  );
}
