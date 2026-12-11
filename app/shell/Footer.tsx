// The site footer: logo, tagline and Back to top; Website and Games columns
// (always open on PCs, tap-to-open on phones); copyright, legal links, socials
// and the fan-site notices. Ported from 11layout.js "SITE FOOTER".

import { useEffect, useState } from 'react';
import footerJson from '~/data/footer.json';
import sidebarJson from '~/data/sidebar.json';
import { withBase } from './paths';
import { DESKTOP } from './ShellContext';

interface Link { name: string; link: string }
const footer = footerJson as unknown as {
  tagline?: string;
  socials?: Array<{ name: string; link?: string; icon: string }>;
  website?: Link[];
  legal?: Link[];
  notices?: string[];
  copyright?: string;
};
const games = (() => {
  const s = sidebarJson as unknown as { games: Array<{ name: string; link?: string }>; upcoming?: Array<{ name: string; link?: string }> };
  return s.games.concat(s.upcoming || []);
})();

const ICONS: Record<string, string> = {
  tiktok: '<path d="M16.6 5.82s.51.5 0 0A4.278 4.278 0 0 1 15.54 3h-3.09v12.4a2.592 2.592 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z"/>',
  discord: '<path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/>',
  x: '<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>',
  reddit: '<path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z"/>',
};

const Chevron = () => <svg className="pf-col-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" /></svg>;

export function Footer({ path }: { path: string }) {
  const [desk, setDesk] = useState(false);
  const [open, setOpen] = useState({ website: false, games: false });
  useEffect(() => {
    const mq = window.matchMedia(DESKTOP);
    const sync = () => { setDesk(mq.matches); setOpen({ website: mq.matches, games: mq.matches }); };
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Current page = lit link (an address with or without its trailing slash).
  const here = path.replace(/\/index(\.html)?$/, '/').replace(/\.html$/, '');
  const item = (l: Link) => {
    const p = String(l.link || '').split(/[?#]/)[0];
    const cur = p === here || (p.length > 1 && p.slice(-1) === '/' && here === p.slice(0, -1));
    return <li key={l.name}><a href={withBase(l.link)} {...(cur ? { 'aria-current': 'page' } : {})}>{l.name}</a></li>;
  };
  const col = (key: 'website' | 'games', label: string, list: React.ReactNode) => (
    <details className="pf-col" open={open[key]}
      onToggle={e => { const o = (e.currentTarget as HTMLDetailsElement).open; setOpen(s => (s[key] === o ? s : { ...s, [key]: o })); }}>
      <summary onClick={e => { if (desk) e.preventDefault(); }}><span>{label}</span><Chevron /></summary>
      {list}
    </details>
  );
  const toTop = (e: React.MouseEvent) => {
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const how: ScrollToOptions = { top: 0, behavior: smooth ? 'smooth' : 'auto' };
    for (let el = (e.currentTarget as HTMLElement).closest('.pf-footer')?.parentElement; el && el !== document.body; el = el.parentElement) {
      if (el.scrollTop > 0) el.scrollTo(how);
    }
    window.scrollTo(how);
  };

  return (
    <footer className="pf-footer">
      <div className="pf-in">
        <div className="pf-top">
          <div className="pf-brand">
            <div className="pf-brand-row">
              <a className="pf-logo" href={withBase('/')} aria-label="Parchrome home">
                <img src={withBase('/icons/parchrome-logo.svg')} alt="" width="32" height="32" decoding="async" /><span>Parchrome</span>
              </a>
              <button type="button" className="pf-to-top" onClick={toTop}>
                <span>Back to top</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 18.5V6M6.5 11.5L12 6l5.5 5.5" /></svg>
              </button>
            </div>
            <p className="pf-tagline" id="pfTagline">{footer.tagline || ''}</p>
          </div>
          <nav className="pf-cols" aria-label="Footer">
            {col('website', 'Website', <ul id="pfColWebsite">{(footer.website || []).map(item)}</ul>)}
            {col('games', 'Games', <ul id="pfColGames">{games.map(g => g.link
              ? item({ name: g.name, link: g.link })
              : <li key={g.name}><span className="pf-soon">{g.name} <em>Soon</em></span></li>)}</ul>)}
          </nav>
        </div>
        <div className="pf-bottom">
          <div className="pf-legal">
            <span id="pfFooterCopyright">{(footer.copyright || '').replace('{year}', String(new Date().getFullYear()))}</span>
            <ul id="pfLegal">{(footer.legal || []).map(item)}</ul>
          </div>
          <div className="pf-footer-social" id="pfFooterSocial">
            {(footer.socials || []).map(s => {
              const has = !!(s.link && s.link.trim());
              const svg = <svg viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICONS[s.icon] || '' }} />;
              return has
                ? <a key={s.name} aria-label={s.name} href={s.link} target="_blank" rel="noopener">{svg}</a>
                : <a key={s.name} aria-label={s.name + ' (coming soon)'} className="pf-social-disabled" aria-disabled="true" title={s.name + ': coming soon'}>{svg}</a>;
            })}
          </div>
        </div>
        <div className="pf-notices" id="pfNotices">{(footer.notices || []).map((n, i) => <p key={i}>{n}</p>)}</div>
      </div>
    </footer>
  );
}
