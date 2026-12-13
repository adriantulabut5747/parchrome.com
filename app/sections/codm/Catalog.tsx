// The parts the Loadouts and Attachments pages share: the search row (the site's sunken search bar, then
// the sort key; layout = codm-banner.css "SEARCH ROW"), the "View More" button, a card's picture that
// falls back to a placeholder, and the zoomable picture viewer (pinch, wheel and drag; Back closes it).
import { useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useBackClose } from '~/shell/useBackClose';
import { u } from './util';

export const PAGE_SIZE = 12;
export type Sort = 'popular' | 'alpha' | 'type';

const SEARCH = <svg viewBox="0 0 24 24" fill="none"><circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2.2" /><line x1="15.3" y1="15.3" x2="20.5" y2="20.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>;
const CHEVRON = (size: number) => <svg className={size === 14 ? 'codm-sort-chevron' : undefined} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>;

/** Sorts a filtered list: popular = the file's own order, A-Z by name, type = in the tab order, then the file's. */
export function sortList<T extends { name: string; type: string }>(list: T[], all: T[], sort: Sort, typeOrder: string[]): T[] {
  const at = new Map(all.map((g, i) => [g, i]));
  const out = list.slice();
  if (sort === 'alpha') out.sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' }));
  else if (sort === 'type') out.sort((a, b) => typeOrder.indexOf(a.type) - typeOrder.indexOf(b.type) || at.get(a)! - at.get(b)!);
  else out.sort((a, b) => at.get(a)! - at.get(b)!);
  return out;
}

export function SearchRow({ label, placeholder, query, setQuery, sort, setSort, sortLabels, sortPrefix = '', children }: {
  label: string; placeholder: string; query: string; setQuery: (q: string) => void;
  sort: Sort; setSort: (s: Sort) => void; sortLabels: Record<Sort, string>; sortPrefix?: string; children?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  // a click anywhere else closes the sort menu
  useEffect(() => {
    if (!open) return;
    const away = (e: MouseEvent) => { if (!wrap.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('click', away);
    return () => document.removeEventListener('click', away);
  }, [open]);
  return (
    <div className="codm-search-wrap">
      <label className="lb-search codm-find" htmlFor="codmSearch">
        <span className="codm-vh">{label}</span>
        <input ref={input} type="search" id="codmSearch" className="lb-search-input" placeholder={placeholder} autoComplete="off" spellCheck="false" value={query} onChange={e => setQuery(e.target.value)} />
        <button type="button" id="codmSearchClear" className="codm-find-clear" aria-label="Clear search" style={{ display: query.trim() ? 'flex' : 'none' }}
          onClick={() => { setQuery(''); input.current?.focus(); }}>✕</button>
        <span className="lb-search-btn" aria-hidden="true">{SEARCH}</span>
      </label>
      <div className={'codm-sort-wrap' + (open ? ' open' : '')} id="codmSortWrap" ref={wrap}>
        <button type="button" className="codm-sort-btn" id="codmSortBtn" onClick={() => setOpen(o => !o)}>
          <span id="codmSortLabel">{sortPrefix + sortLabels[sort]}</span>
          {CHEVRON(14)}
        </button>
        <div className="codm-sort-menu" id="codmSortMenu">
          {(Object.keys(sortLabels) as Sort[]).map(k => (
            <button key={k} type="button" className={'codm-sort-option' + (k === sort ? ' active' : '')} data-value={k} onClick={() => { setSort(k); setOpen(false); }}>{sortLabels[k]}</button>
          ))}
        </div>
      </div>
      {children}
    </div>
  );
}

export const ViewMore = ({ more, onMore }: { more: boolean; onMore: () => void }) => (
  <button className={'codm-viewmore-btn' + (more ? '' : ' hidden')} id="codmViewMoreBtn" onClick={onMore}>
    <span>View More</span>
    {CHEVRON(13)}
  </button>
);

/** A card's screenshot; a missing one hides and its placeholder shows instead. */
export function CardPic({ src, alt, placeholder, onZoom }: { src: string; alt: string; placeholder: ReactNode; onZoom: (src: string) => void }) {
  const [broken, setBroken] = useState(false);
  const show = !src || broken;
  return (
    <>
      {src && <img src={u(src)} alt={alt} className="zoomable" style={broken ? { display: 'none' } : undefined} onError={() => setBroken(true)}
        onClick={e => { e.stopPropagation(); onZoom(e.currentTarget.src); }} />}
      <div className={'gun-card-placeholder' + (show ? ' show' : '')}>{placeholder}</div>
    </>
  );
}

/** The picture viewer: wheel or pinch to zoom (up to 6x), drag to pan, Escape, the X, a tap outside or Back to close. */
export function Lightbox({ src, onClose }: { src: string | null; onClose: () => void }) {
  const lb = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const open = !!src;
  useBackClose(open, onClose);
  // a closed viewer keeps its last picture, as the old one did
  const [last, setLast] = useState<string | null>(null);
  useEffect(() => { if (src) setLast(src); }, [src]);

  useEffect(() => {
    const box = lb.current, pic = img.current;
    if (!open || !box || !pic) return;
    let scale = 1, panX = 0, panY = 0, panning = false, startX = 0, startY = 0, startDist = 0, lastScale = 1;
    const apply = () => { pic.style.transform = `translate(${panX}px, ${panY}px) scale(${scale})`; };
    const clamp = () => {
      if (scale <= 1) { panX = 0; panY = 0; return; }
      const maxX = Math.max(0, (pic.offsetWidth * scale - innerWidth) / 2);
      const maxY = Math.max(0, (pic.offsetHeight * scale - innerHeight) / 2);
      panX = Math.min(maxX, Math.max(-maxX, panX));
      panY = Math.min(maxY, Math.max(-maxY, panY));
    };
    pic.style.transform = 'translate(0px,0px) scale(1)';
    pic.style.cursor = 'default';
    const zoomAt = (cx: number, cy: number, prev: number) => {
      const ratio = scale / prev;
      panX = panX * ratio + cx * (ratio - 1);
      panY = panY * ratio + cy * (ratio - 1);
      clamp();
      apply();
    };
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      const r = pic.getBoundingClientRect();
      const prev = scale;
      scale = Math.min(Math.max(1, scale * (1 - e.deltaY * 0.002)), 6);
      zoomAt(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2), prev);
      pic.style.cursor = scale > 1 ? 'grab' : 'default';
    };
    const down = (e: MouseEvent) => {
      if (scale <= 1) return;
      e.preventDefault();
      panning = true;
      startX = e.clientX - panX;
      startY = e.clientY - panY;
      pic.style.cursor = 'grabbing';
    };
    const move = (e: MouseEvent) => {
      if (!panning) return;
      panX = e.clientX - startX;
      panY = e.clientY - startY;
      clamp();
      apply();
    };
    const up = () => {
      if (!panning) return;
      panning = false;
      pic.style.cursor = scale > 1 ? 'grab' : 'default';
    };
    const dist = (t: TouchList) => Math.hypot(t[0].pageX - t[1].pageX, t[0].pageY - t[1].pageY);
    const tStart = (e: TouchEvent) => {
      if (e.touches.length === 2) {
        e.preventDefault();
        startDist = dist(e.touches);
        lastScale = scale;
      } else if (e.touches.length === 1 && scale > 1) {
        panning = true;
        startX = e.touches[0].clientX - panX;
        startY = e.touches[0].clientY - panY;
      }
    };
    const tMove = (e: TouchEvent) => {
      e.preventDefault();
      if (e.touches.length === 2) {
        const prev = scale;
        scale = Math.min(Math.max(1, lastScale * (dist(e.touches) / startDist)), 6);
        const r = pic.getBoundingClientRect();
        zoomAt((e.touches[0].clientX + e.touches[1].clientX) / 2 - (r.left + r.width / 2), (e.touches[0].clientY + e.touches[1].clientY) / 2 - (r.top + r.height / 2), prev);
      } else if (e.touches.length === 1 && panning) {
        panX = e.touches[0].clientX - startX;
        panY = e.touches[0].clientY - startY;
        clamp();
        apply();
      }
    };
    const tEnd = (e: TouchEvent) => {
      if (e.touches.length < 2) panning = false;
      if (scale <= 1) { scale = 1; panX = 0; panY = 0; } else clamp();
      apply();
    };
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    box.addEventListener('wheel', wheel, { passive: false });
    pic.addEventListener('mousedown', down);
    addEventListener('mousemove', move);
    addEventListener('mouseup', up);
    pic.addEventListener('touchstart', tStart, { passive: false });
    pic.addEventListener('touchmove', tMove, { passive: false });
    pic.addEventListener('touchend', tEnd);
    document.addEventListener('keydown', esc);
    return () => {
      box.removeEventListener('wheel', wheel);
      pic.removeEventListener('mousedown', down);
      removeEventListener('mousemove', move);
      removeEventListener('mouseup', up);
      pic.removeEventListener('touchstart', tStart);
      pic.removeEventListener('touchmove', tMove);
      pic.removeEventListener('touchend', tEnd);
      document.removeEventListener('keydown', esc);
    };
  }, [open, src, onClose]);

  // today these sit at the end of the page, outside the page area
  if (!mounted) return null;
  return createPortal(
    <>
      <button id="pal-lb-close" onClick={onClose} style={{ display: open ? 'flex' : undefined }}>✕</button>
      <div id="pal-lightbox" ref={lb} className={open ? 'open' : undefined} onClick={e => { if (e.target === lb.current) onClose(); }}>
        <div id="pal-lb-inner" onClick={e => e.stopPropagation()}>
          <img id="pal-lb-img" ref={img} src={src || last || undefined} alt="" onClick={e => e.stopPropagation()} />
        </div>
      </div>
    </>,
    document.body,
  );
}
