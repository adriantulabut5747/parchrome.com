// Mojang's newest Java posts, from the launcher's news feed: the lobby's strip shows three, its window the rest.
import { useEffect, useRef, useState } from 'react';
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

function Row({ e, short }: { e: Entry; short?: boolean }) {
  const image = e.newsPageImage || e.playPageImage;
  const img = image?.url ? safeUrl('https://launchercontent.mojang.com' + image.url, '') : '';
  const date = when(e.date);
  const desc = short ? '' : plain(e.text);
  return (
    <a className="vt-log-row" href={safeUrl(e.readMoreLink, 'https://www.minecraft.net/en-us/updates')} target="_blank" rel="noopener noreferrer">
      <div className="vt-log-thumb">{img && <img src={img} alt="" loading="lazy" decoding="async" />}</div>
      <div className="vt-log-body">
        {date && <div className="vt-log-top"><span className="vt-log-date">{date}</span></div>}
        {short ? <div className="vt-log-headline">{e.title || ''}</div> : <>
          <div className="vt-log-title">{e.title || ''}</div>
          <div className="vt-log-desc">{desc.length > 220 ? desc.slice(0, 220) + '…' : desc}</div>
        </>}
      </div>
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
  const box = useRef<HTMLDialogElement>(null);
  useBackClose(open, onClose);
  useEffect(() => { if (open) box.current?.showModal(); }, [open]); // the browser keeps the focus inside and gives it back after
  return open && createPortal(
    <dialog className="mc-cmd mc-news" ref={box} aria-labelledby="mcNewsName" onClose={onClose} onClick={e => e.target === e.currentTarget && onClose()}>
      <div>
        <h2 id="mcNewsName">Java news from Mojang</h2>
        <button type="button" className="mc-cmd-x" aria-label="Close" onClick={onClose}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg></button>
        <List list={list} />
      </div>
    </dialog>,
    document.body,
  );
}
