// The second desktop bar (971px and wider; phones never show it): every
// page of the section in one row of small text links, group by group
// (Lobby · LAYOUTS TH18 TH17 … · ARMIES …). The page trail sits in the top
// bar, after the section's picture (SectionId below).
//
// Dec 16 2026, Adrian: "Move the breadcrumb on first layer, and keep my
// major icons, keep all my icons actually".
//
// Dec 15 2026, Adrian: "instead of dropdown when hovered just display them
// all on the secondary top bar, no icons and just small ones, where we can
// scroll horiz and have maybe arrows, make sure they're smooth when clicked;
// if they didn't exceed the width of the bar they'll be just centered".
//
// The row sits in one sunken track. When it fits, the track hugs it and sits
// centred in the bar, with no arrows. When it doesn't,
// the track fills that space, scrolls sideways (wheel, trackpad, touch, Tab)
// and shows an arrow key at each end that glides it about three quarters of
// a view; an arrow fades out at its end. The page you're on is scrolled into
// the middle on load, and glides there when the page changes in place.

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { SubNav, SubTab, SubTile } from './subnav';
import { withBase } from './paths';
import { LineIcon } from './Raw';

const useIsoLayout = typeof window === 'undefined' ? useEffect : useLayoutEffect;

function Pic({ img, svg, className }: { img?: string; svg?: string; className: string }) {
  if (img) return <img className={className} src={withBase(img)} alt="" decoding="async" loading="lazy" draggable={false} />;
  if (svg) return <LineIcon className={className + ' is-svg'} markup={svg} width={2.1} />;
  return null;
}

const Sep = () => <svg className="stb2-sep" viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 6l6 6-6 6" /></svg>;
const Arrow = ({ left }: { left?: boolean }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d={left ? 'M14.5 6l-6 6 6 6' : 'M9.5 6l6 6-6 6'} /></svg>
);

/** The section's picture and the page trail, at the left of the top bar on PCs. */
export function SectionId({ nav }: { nav: SubNav }) {
  const ref = useRef<HTMLDivElement>(null);

  // The trail fits the space left of the search. Past that it drops its
  // first steps (the picture still names the section), keeping at least the
  // parent and the page, and only then shortens what is left.
  useIsoLayout(() => {
    const id = ref.current;
    const trail = id?.querySelector<HTMLElement>('.stb-id-trail ol');
    const bar = id?.parentElement;
    if (!id || !trail || !bar) return;
    const fit = () => {
      id.removeAttribute('data-drop');
      const search = bar.querySelector<HTMLElement>('.stb-search-wrap');
      const pic = id.querySelector<HTMLElement>('.stb-id-pic-link');
      const gap = parseFloat(getComputedStyle(id).columnGap) || 0;
      const right = search && search.offsetWidth ? search.getBoundingClientRect().left - 16 : bar.getBoundingClientRect().right - 16;
      const room = right - id.getBoundingClientRect().left - (pic ? pic.offsetWidth + gap : 0) - 12;
      if (room <= 0) return;
      const steps = trail.children.length;
      for (let drop = 0; drop <= steps - 2; drop++) {
        if (drop) id.setAttribute('data-drop', String(drop));
        trail.style.width = 'max-content';
        const need = trail.offsetWidth;
        trail.style.width = '';
        if (need <= room) break;
      }
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(bar);
    document.fonts?.ready.then(fit).catch(() => {});
    return () => ro.disconnect();
  }, [nav]);

  return (
    <div ref={ref} className="stb-id" style={{ ['--stb2-accent' as string]: nav.accent }}>
      <a className="stb-id-pic-link" href={withBase(nav.id.href)} aria-label={nav.id.name} title={nav.id.name}>
        <Pic img={nav.id.img} svg={nav.id.svg} className="stb-id-pic" />
      </a>
      <nav className="stb-id-trail" aria-label="Breadcrumb">
        <ol>
          {nav.trail.map((s, i) => {
            const last = i === nav.trail.length - 1;
            return (
              <li key={i} className={last ? 'is-here' : undefined}>
                {i > 0 && <Sep />}
                {last
                  ? <span aria-current="page" title={s.name}>{s.name}</span>
                  : s.href ? <a href={withBase(s.href)} title={s.name}>{s.name}</a> : <span title={s.name}>{s.name}</span>}
              </li>
            );
          })}
        </ol>
      </nav>
    </div>
  );
}

/** An article's tile (a cover picture): those groups show as one link, not every title. */
const isArticle = (x: SubTile) => !!x.img && /\/articles\//.test(x.img);
/** "Town Hall 16" → "TH16": short labels keep the row small. */
const short = (name: string) => name.replace(/^Town Hall (\d+)$/, 'TH$1');
/** The pages a group lists in the row, or none for a plain link. */
const rowTiles = (t: SubTab) => (t.panel && !t.panel.tiles.some(isArticle) ? t.panel.tiles : null);

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function SubBar({ nav, path }: { nav: SubNav; path: string }) {
  const barRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLElement>(null);
  const [over, setOver] = useState(false); // the row is wider than its space
  const [ends, setEnds] = useState({ start: true, end: true }); // at each end
  const [ready, setReady] = useState(false);

  // "You are here": a page in a group, or else the active group or link.
  let hereKey = '';
  for (const t of nav.tabs) {
    const i = rowTiles(t)?.findIndex(x => x.on) ?? -1;
    if (i > -1) { hereKey = `${t.key}:${i}`; break; }
  }
  if (!hereKey) hereKey = nav.tabs.find(t => t.active)?.key || '';

  // Arrows on or off, and which end the row is at.
  const measure = useCallback(() => {
    const rail = railRef.current, sc = scrollRef.current, row = rowRef.current;
    if (!rail || !sc || !row) return;
    const track = sc.offsetWidth - sc.clientWidth + 8; // the track's padding
    const isOver = row.scrollWidth + track > rail.clientWidth + 1;
    setOver(isOver);
    const max = sc.scrollWidth - sc.clientWidth;
    setEnds({ start: max <= 1 || sc.scrollLeft <= 2, end: max <= 1 || sc.scrollLeft >= max - 2 });
    // A group name that is holding at the left edge gets its cover.
    let held = false;
    for (const label of sc.querySelectorAll<HTMLElement>('.stb2-label')) {
      const group = label.parentElement;
      if (!group) continue;
      const pad = parseFloat(getComputedStyle(group).paddingLeft) || 0;
      const moved = label.getBoundingClientRect().left - group.getBoundingClientRect().left - pad;
      const stuck = isOver && moved > 0.5;
      label.classList.toggle('is-stuck', stuck);
      held ||= stuck;
    }
    // While one is, it stands in for the left edge fade.
    if (held) sc.dataset.held = ''; else delete sc.dataset.held;
  }, []);

  // Bring the page you're on into the middle of the row. Measured from the
  // scroller itself, since the item sits inside a group.
  const touched = useRef(false); // the visitor has moved the row themselves
  const centre = useCallback((smooth: boolean) => {
    const sc = scrollRef.current;
    const el = sc?.querySelector<HTMLElement>('[data-here]');
    if (!sc || !el) return;
    const at = sc.scrollLeft + el.getBoundingClientRect().left - sc.getBoundingClientRect().left;
    const to = Math.max(0, Math.min(at - (sc.clientWidth - el.offsetWidth) / 2, sc.scrollWidth - sc.clientWidth));
    if (smooth && !reduced()) sc.scrollTo({ left: to, behavior: 'smooth' });
    else sc.scrollLeft = to;
  }, []);

  // First paint: measure, which may widen the scroller, then centre once
  // that width is in place (the second effect runs after "over" settles).
  useIsoLayout(() => { measure(); }, [nav.tabs.length]);
  useIsoLayout(() => {
    if (!touched.current) centre(false);
    measure();
    setReady(true);
  }, [over, centre]);

  const seen = useRef(hereKey);
  useEffect(() => {
    if (seen.current === hereKey) return;
    seen.current = hereKey;
    centre(true);
  }, [hereKey, centre]);

  useEffect(() => {
    const sc = scrollRef.current, row = rowRef.current, rail = railRef.current;
    if (!sc || !row || !rail) return;
    let raf = 0;
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(measure); };
    sc.addEventListener('scroll', onScroll, { passive: true });
    const ro = new ResizeObserver(() => measure());
    ro.observe(rail); ro.observe(row);
    // Web fonts change the labels' widths once they arrive.
    document.fonts?.ready.then(() => { measure(); if (!touched.current) centre(false); }).catch(() => {});
    // A plain mouse wheel turns the row while it's wider than its space.
    const onWheel = (e: WheelEvent) => {
      if (sc.scrollWidth - sc.clientWidth <= 1 || Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      e.preventDefault();
      touched.current = true;
      sc.scrollLeft += e.deltaY;
    };
    sc.addEventListener('wheel', onWheel, { passive: false });
    const onTouch = () => { touched.current = true; };
    sc.addEventListener('pointerdown', onTouch, { passive: true });
    return () => {
      sc.removeEventListener('scroll', onScroll);
      sc.removeEventListener('wheel', onWheel);
      sc.removeEventListener('pointerdown', onTouch);
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [measure, centre]);

  const glide = (dir: 1 | -1) => {
    touched.current = true;
    const sc = scrollRef.current;
    if (sc) sc.scrollBy({ left: dir * Math.round(sc.clientWidth * 0.75), behavior: reduced() ? 'auto' : 'smooth' });
  };

  // The bar lifts with a soft shadow once the page has scrolled.
  useEffect(() => {
    const main = document.querySelector<HTMLElement>('.coc-main');
    const bar = barRef.current;
    if (!main || !bar) return;
    const on = () => bar.classList.toggle('is-scrolled', main.scrollTop > 2);
    on();
    main.addEventListener('scroll', on, { passive: true });
    return () => main.removeEventListener('scroll', on);
  }, [path]);

  const item = (key: string, name: string, href: string | null, soon: boolean, cls = 'stb2-item') => {
    const here = key === hereKey;
    const c = cls + (here ? ' is-here' : '') + (soon ? ' is-soon' : '');
    if (soon || !href) {
      return <span key={key} className={c} title={soon ? 'Coming soon' : undefined} {...(here ? { 'data-here': '' } : {})}>{name}</span>;
    }
    return <a key={key} className={c} href={withBase(href)} {...(here ? { 'data-here': '', 'aria-current': 'page' as const } : {})}>{name}</a>;
  };

  // Plain links next to each other (Lobby, the About pages, the articles
  // games) share one run with no hairlines; a hairline only marks a group.
  const runs: SubTab[][] = [];
  for (const t of nav.tabs) {
    const last = runs[runs.length - 1];
    if (!rowTiles(t) && last && !rowTiles(last[0])) last.push(t);
    else runs.push([t]);
  }

  const group = (run: SubTab[]) => {
    const t = run[0];
    const tiles = rowTiles(t);
    if (!tiles) return <div key={t.key} className="stb2-group">{run.map(x => item(x.key, x.name, x.href, x.soon))}</div>;
    return (
      <div key={t.key} className={'stb2-group' + (t.active ? ' is-active' : '')} role="group" aria-label={t.name}>
        {item(t.key, t.name, t.href, t.soon, 'stb2-label')}
        {tiles.map((x, i) => item(`${t.key}:${i}`, short(x.name), x.href, !x.href))}
      </div>
    );
  };

  return (
    <div ref={barRef} className="stb2" id="stb2" style={{ ['--stb2-accent' as string]: nav.accent }}>
      <div ref={railRef} className={'stb2-rail' + (over ? ' is-over' : '')}>
        <button type="button" className={'stb2-arrow is-prev' + (ends.start ? ' is-off' : '')}
          tabIndex={-1} aria-hidden="true" onClick={() => glide(-1)}><Arrow left /></button>
        <div ref={scrollRef}
          className={'stb2-scroll' + (ready ? ' is-ready' : '') + (ends.start ? '' : ' fade-l') + (ends.end ? '' : ' fade-r')}>
          <nav ref={rowRef} className="stb2-row" aria-label={nav.label}>
            {runs.map(group)}
          </nav>
        </div>
        <button type="button" className={'stb2-arrow is-next' + (ends.end ? ' is-off' : '')}
          tabIndex={-1} aria-hidden="true" onClick={() => glide(1)}><Arrow /></button>
      </div>
    </div>
  );
}
