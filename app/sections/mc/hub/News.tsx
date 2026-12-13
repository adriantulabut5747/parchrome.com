// "From Mojang": the newest Java posts from the launcher's news feed, in the banner's side card,
// and the whole list in a window behind "All updates". On phones the card leaves the banner for
// the end of the page, so the page's own content is on the first screen.
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useBackClose } from '~/shell/useBackClose';
import { json } from '../core';

interface Entry {
  title?: string; text?: string; date?: string; category?: string; newsType?: string[]; readMoreLink?: string;
  newsPageImage?: { url?: string }; playPageImage?: { url?: string };
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "today", "yesterday", "12 days ago", then the date. */
function when(iso?: string) {
  if (!iso) return '';
  const then = new Date(iso);
  if (isNaN(then.getTime())) return '';
  const days = Math.floor((Date.now() - then.getTime()) / 86400000);
  if (days <= 0) return 'today';
  if (days === 1) return 'yesterday';
  if (days < 30) return days + ' days ago';
  return then.getDate() + ' ' + MONTHS[then.getMonth()] + ' ' + then.getFullYear();
}

// The feed is Mojang's, so its links are only used when they're plain http(s).
const safeUrl = (url: string | undefined, fallback: string) => {
  const raw = String(url || '').replace(/["'\s<>]/g, '');
  return /^https?:\/\//i.test(raw) ? raw : fallback;
};
const plain = (html?: string) => {
  const t = document.createElement('div');
  t.innerHTML = html || '';
  return (t.textContent || '').trim();
};
// About four in five posts are Bedrock, Dungeons or Marketplace: these are Java pages.
const isJava = (e: Entry) => (e.newsType || []).includes('Java') || e.category === 'Minecraft: Java Edition';

let feed: Promise<Entry[]> | null = null;
/** The twelve newest Java posts (one download per visit). Rejects when there are none. */
function loadNews() {
  return (feed ||= json<{ entries?: Entry[] }>('https://launchercontent.mojang.com/v2/news.json').then(d => {
    const list = (d.entries || []).filter(isJava).slice(0, 12);
    if (!list.length) throw new Error('no entries');
    return list;
  }));
}

/** null while loading, false when the feed failed. */
export function useNews() {
  const [list, setList] = useState<Entry[] | null | false>(null);
  useEffect(() => {
    let on = true;
    loadNews().then(l => on && setList(l), () => {
      feed = null;
      if (on) setList(false);
    });
    return () => { on = false; };
  }, []);
  return list;
}

const ARROW = <svg className="vt-log-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 6 15 12 9 18" /></svg>;

function Row({ e, short }: { e: Entry; short?: boolean }) {
  const image = e.newsPageImage || e.playPageImage;
  const img = image?.url ? safeUrl('https://launchercontent.mojang.com' + image.url, '') : '';
  const date = when(e.date);
  const desc = short ? '' : plain(e.text);
  return (
    <a className="vt-log-row" href={safeUrl(e.readMoreLink, 'https://www.minecraft.net/en-us/updates')} target="_blank" rel="noopener noreferrer">
      <div className="vt-log-thumb">{img && <img src={img} alt="" loading="lazy" decoding="async" />}</div>
      <div className="vt-log-body">
        <div className="vt-log-top">
          <span className="vt-log-badge">{e.category === 'Minecraft: Java Edition' ? 'Java' : 'News'}</span>
          {date && <span className="vt-log-date">{date}</span>}
        </div>
        {short ? <div className="vt-log-headline">{e.title || ''}</div> : <>
          <div className="vt-log-title">{e.title || ''}</div>
          <div className="vt-log-desc">{desc.length > 220 ? desc.slice(0, 220) + '…' : desc}</div>
        </>}
      </div>
      {!short && ARROW}
    </a>
  );
}

export function List({ list, count, short }: { list: Entry[] | null | false; count?: number; short?: boolean }) {
  if (list === null) return <><div className="vt-feed-skel" /><div className="vt-feed-skel" /><div className="vt-feed-skel" /></>;
  if (list === false) return (
    <a className="vt-log-row" href="https://www.minecraft.net/en-us/news" target="_blank" rel="noopener noreferrer">
      <div className="vt-log-body">
        <div className="vt-log-title">Read the latest on minecraft.net</div>
        <div className="vt-log-desc">Official news and update announcements are published there.</div>
      </div>
    </a>
  );
  return <>{list.slice(0, count ?? list.length).map((e, i) => <Row key={i} e={e} short={short} />)}</>;
}

/** The whole feed, over the page. Escape, the X, a tap outside or Back closes it. */
export function NewsModal({ open, onClose, list }: { open: boolean; onClose: () => void; list: Entry[] | null | false }) {
  useBackClose(open, onClose);
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement, main = document.querySelector<HTMLElement>('.coc-main');
    root.classList.add('no-scroll');
    if (main) main.style.overflow = 'hidden';
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', esc);
    return () => {
      root.classList.remove('no-scroll');
      if (main) main.style.overflow = '';
      document.removeEventListener('keydown', esc);
    };
  }, [open, onClose]);
  return createPortal(
    <div className={'vt-modal' + (open ? ' open' : '')} id="vtModal" role="dialog" aria-modal="true" aria-label="Recent Minecraft updates" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="vt-modal-panel">
        <div className="vt-modal-head">
          <div>
            <div className="vt-modal-title">Recent Updates</div>
            <div className="vt-modal-sub">Official Java patch notes from Mojang</div>
          </div>
          <button type="button" className="vt-modal-close" onClick={onClose} aria-label="Close">✕</button>
        </div>
        <div className="vt-modal-body">
          <div className="vt-feed-list" id="vt-modal-list"><List list={list} /></div>
        </div>
      </div>
    </div>,
    document.body,
  );
}

/** True on phone widths, following the window as it changes. */
function usePhone() {
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    const mq = matchMedia('(max-width: 970px)');
    const sync = () => setPhone(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);
  return phone;
}

/** The "From Mojang" card. `where` says which of its two places this one is: the banner on wide
 *  screens, the page end on phones. Only the one in the right place draws. */
export function MojangNews({ where, count = 2 }: { where: 'hero' | 'end'; count?: number }) {
  const phone = usePhone();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const list = useNews();
  const [open, setOpen] = useState(false);
  const close = useState(() => () => setOpen(false))[0];
  // Before the first paint the width isn't known, so the banner holds the card, as on the old page.
  const here = where === 'hero' ? !(mounted && phone) : mounted && phone;
  const card = (
    <aside className="mch-hero-news" aria-labelledby="mc-wire-t">
      <div className="mch-hero-news-head">
        <h2 id="mc-wire-t"><i className="mch-live" aria-hidden="true" />From Mojang</h2>
        <button type="button" className="mch-more" onClick={() => setOpen(true)}>
          All updates
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </button>
      </div>
      <div className="vt-sb-latest mch-wire-list" id="vt-sb-latest" data-count={count}><List list={list} count={count} short /></div>
    </aside>
  );
  const body = here && <>{card}{mounted && <NewsModal open={open} onClose={close} list={list} />}</>;
  return where === 'end' ? <div className="mch-frame mct-news">{body}</div> : body;
}
