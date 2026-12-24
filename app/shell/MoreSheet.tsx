// The phone "More" sheet: every page of the section. Opens from the bottom
// bar's More button. Closes with the X, a tap outside, Escape, Back, dragging
// the handle down, or pulling the list down once it's at the top: past 28% of
// the sheet's height, or a quick flick (0.6 px/ms), closes; less snaps back.
// Ported from 11layout.js "MORE SHEET OPEN / CLOSE" and "MORE SHEET PULL-TO-CLOSE".

import { useEffect, useRef } from 'react';
import { LineIcon, Raw } from './Raw';
import { withBase } from './paths';
import { useShell } from './ShellContext';
import { useBackClose } from './useBackClose';

const CLOSE_SHARE = 0.28;
const CLOSE_SPEED = 0.6;

export function MoreSheet() {
  const { page, parts, nav, moreOpen, setMoreOpen } = useShell();
  const overlayRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const close = () => setMoreOpen(false);

  // Lock the page behind it.
  useEffect(() => {
    document.documentElement.classList.toggle('no-scroll', moreOpen);
    const main = document.querySelector<HTMLElement>('.coc-main');
    if (main) main.style.overflow = moreOpen ? 'hidden' : '';
  }, [moreOpen]);

  useEffect(() => {
    if (!moreOpen) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMoreOpen(false); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [moreOpen, setMoreOpen]);

  useBackClose(moreOpen, close);
  useSheetGestures(overlayRef, sheetRef, close);

  if (!page.more) return null;
  const more = page.more;
  // The header is still page markup; the count after the title comes from the nav.
  const count = nav?.sheet.kind === 'groups' && !more.selfBuilt ? nav.sheet.count : '';
  const headerHtml = more.headerHtml.replace(/(<span class="mx-hdr-count"[^>]*>)<\/span>/, `$1${count}</span>`);

  return (
    <div ref={overlayRef} className={'more-overlay' + (moreOpen ? ' open' : '')} id="moreOverlay" onClick={close}>
      <div ref={sheetRef} className="more-sheet" onClick={e => e.stopPropagation()}>
        <div className="more-sheet-scroll">
          <div className="more-sheet-top">
            <div className="more-sheet-handle" />
            <Raw className={more.headerClass} html={headerHtml} />
          </div>
          {/* Clash of Clans fills its own list (coc-more.wire.ts); its articles come after it */}
          {more.selfBuilt && <Raw className={more.listClass} html={parts.moreListHtml || ''} />}
          <SheetList />
        </div>
      </div>
    </div>
  );
}

function SheetList() {
  const { nav } = useShell();
  if (!nav) return <div className="more-list" />;
  const sheet = nav.sheet;
  if (sheet.kind === 'rows') {
    return (
      <div className="more-list">
        <div className="th-mini-grid">
          {sheet.items.map(item => item.href == null
            ? <a key={item.name} className="th-mini is-soon" aria-disabled="true" title="Coming soon">
                {item.img ? <img className="gn-pic" src={withBase(item.img)} alt="" decoding="async" /> : <LineIcon markup={item.svg || ''} />}
                <span>{item.name}</span><em className="gn-soon">Soon</em>
              </a>
            : <a key={item.name} href={withBase(item.href)} className={'th-mini' + (item.active ? ' active' : '')}>
                {item.img ? <img className="gn-pic" src={withBase(item.img)} alt="" decoding="async" /> : <LineIcon markup={item.svg || ''} />}
                <span>{item.name}</span>
                <svg className="th-mini-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg>
              </a>)}
        </div>
      </div>
    );
  }
  return (
    <div className="more-list mx">
      {sheet.sections.map(sec => (
        <section key={sec.id} className="mx-sec" id={sec.id}>
          <div className="mx-head">
            <h3 className={'mx-label mx-label--ico' + (sec.active ? ' active' : '')} {...(sec.active ? { 'aria-current': 'page' } : {})}>
              {sec.img ? <img className="mx-label-pic" src={withBase(sec.img)} alt="" />
                : <svg viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={{ __html: sec.svg || '' }} />}
              {sec.name}
            </h3>
          </div>
          <div className={'mx-tools' + (sec.tiles.some(t => t.svg || t.icon) ? '' : ' is-text')}>
            {sec.tiles.map(t => {
              const ico = t.svg
                ? <span className="mx-tool-ico"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" dangerouslySetInnerHTML={{ __html: t.svg }} /></span>
                : t.icon ? <span className="mx-tool-ico"><img src={withBase(t.icon)} alt="" loading="lazy" decoding="async" /></span> : null;
              return t.href == null
                ? <a key={t.name} className="mx-tool is-soon" aria-disabled="true">{ico}<span className="mx-tool-name">{t.name}</span></a>
                : <a key={t.name} className={'mx-tool' + (t.active ? ' active' : '')} href={withBase(t.href)}>{ico}<span className="mx-tool-name">{t.name}</span></a>;
            })}
          </div>
        </section>
      ))}
    </div>
  );
}

/** Drag the handle, or pull the list down from its top, to close. */
function useSheetGestures(
  overlayRef: React.RefObject<HTMLDivElement | null>,
  sheetRef: React.RefObject<HTMLDivElement | null>,
  close: () => void,
) {
  const closeRef = useRef(close);
  closeRef.current = close;

  useEffect(() => {
    const overlay = overlayRef.current;
    const sheet = sheetRef.current;
    if (!overlay || !sheet) return;
    const handle = sheet.querySelector<HTMLElement>('.more-sheet-handle');

    const follow = (dy: number, h: number) => {
      sheet.style.transform = `translateY(${dy}px)`;
      overlay.style.opacity = String(1 - Math.min(dy / h, 1) * 0.9);
    };
    const finish = (dy: number, h: number, v: number) => {
      sheet.classList.remove('dragging');
      overlay.style.opacity = '';
      if (dy > h * CLOSE_SHARE || v > CLOSE_SPEED) {
        closeRef.current();
        // Let the close animation start from where the finger left it.
        requestAnimationFrame(() => { sheet.style.transform = ''; });
      } else {
        sheet.style.transform = '';
      }
    };

    // Page touches outside the sheet don't scroll the page behind.
    const blockOutside = (e: TouchEvent) => { if (!(e.target as Element).closest('.more-sheet')) e.preventDefault(); };
    overlay.addEventListener('touchmove', blockOutside, { passive: false });

    // Handle drag (pointer events).
    let drag: null | { y0: number; lastY: number; lastT: number; v: number; dy: number; h: number } = null;
    const down = (e: PointerEvent) => {
      drag = { y0: e.clientY, lastY: e.clientY, lastT: Date.now(), v: 0, dy: 0, h: sheet.getBoundingClientRect().height || 1 };
      sheet.classList.add('dragging');
      handle?.setPointerCapture?.(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      const now = Date.now();
      if (now > drag.lastT) drag.v = (e.clientY - drag.lastY) / (now - drag.lastT);
      drag.lastY = e.clientY;
      drag.lastT = now;
      drag.dy = Math.max(0, e.clientY - drag.y0);
      follow(drag.dy, drag.h);
    };
    const up = () => {
      if (!drag) return;
      finish(drag.dy, drag.h, drag.v);
      drag = null;
    };
    handle?.addEventListener('pointerdown', down);
    handle?.addEventListener('pointermove', move);
    handle?.addEventListener('pointerup', up);
    handle?.addEventListener('pointercancel', up);

    // Pull the list down once nothing above the finger is scrolled (touch events: a scroller cancels pointers).
    let p: null | { x: number; y: number; on: boolean; y0: number; dy: number; v: number; t: number; h: number } = null;
    const atTop = (el: Node | null) => {
      for (; el && el !== overlay; el = el.parentNode) if ((el as Element).scrollTop > 0) return false;
      return true;
    };
    const tStart = (e: TouchEvent) => {
      const t = e.touches[0];
      p = e.touches.length === 1 && !(e.target as Element).closest('.more-sheet-handle')
        ? { x: t.clientX, y: t.clientY, on: false, y0: 0, dy: 0, v: 0, t: 0, h: 1 } : null;
    };
    const tMove = (e: TouchEvent) => {
      if (!p) return;
      const { clientX: x, clientY: y } = e.touches[0];
      const now = Date.now();
      if (!p.on && y - p.y > Math.abs(x - p.x) && atTop(e.target as Node)) {
        Object.assign(p, { on: true, y0: y, dy: 0, v: 0, t: now, h: sheet.getBoundingClientRect().height || 1 });
        sheet.classList.add('dragging');
      }
      if (p.on) {
        if (e.cancelable) e.preventDefault();
        if (now > p.t) p.v = (y - p.y) / (now - p.t);
        p.t = now;
        p.dy = Math.max(0, y - p.y0);
        follow(p.dy, p.h);
      }
      p.x = x;
      p.y = y;
    };
    const tEnd = () => {
      if (p && p.on) finish(p.dy, p.h, p.v);
      p = null;
    };
    sheet.addEventListener('touchstart', tStart, { passive: true });
    sheet.addEventListener('touchmove', tMove, { passive: false });
    sheet.addEventListener('touchend', tEnd);
    sheet.addEventListener('touchcancel', tEnd);

    return () => {
      overlay.removeEventListener('touchmove', blockOutside);
      handle?.removeEventListener('pointerdown', down);
      handle?.removeEventListener('pointermove', move);
      handle?.removeEventListener('pointerup', up);
      handle?.removeEventListener('pointercancel', up);
      sheet.removeEventListener('touchstart', tStart);
      sheet.removeEventListener('touchmove', tMove);
      sheet.removeEventListener('touchend', tEnd);
      sheet.removeEventListener('touchcancel', tEnd);
    };
  }, [overlayRef, sheetRef]);
}
