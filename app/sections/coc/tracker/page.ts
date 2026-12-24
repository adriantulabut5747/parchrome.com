// What the player and clan pages share: loading, the banner, the card beside it, the tabs, and redrawing only the sections
// that changed.
import type { Bag } from '~/tabs/bag';
import { withBase } from '~/shell/paths';
import { clanHref, esc, message, playerHref, saveRecent, type Recent } from './core';
import { failed, icon, left, SYMBOLS, wait } from './parts';

/** Something that loads on its own. go() starts it once; the page redraws when it lands. */
export type Part<T> = { state: 'idle' | 'wait' | 'ok' | 'bad'; v?: T; err?: string; go(): Part<T> };
/** What a part gives once it's here; until then a skeleton, or why it failed with a key to try again. */
export const when = <T>(p: Part<T>, ok: (v: T) => string, bad: string, rows?: number) => (p.go().state === 'ok' ? ok(p.v as T) : p.state === 'bad' ? failed(bad) : wait(rows));

export type State = Record<string, string>;
export type View = {
  name: string;
  title: string;
  recent: Omit<Recent, 'kind' | 'tag'>;
  /** The banner: the small line over the name, and what follows the tag under it. */
  kicker: string[];
  line: string[];
  /** The card: a wallpaper (art/), the picture on it, two lines about it, the key figures, and
   * what comes under its keys while the card stands beside the page. */
  scene: string;
  picture: string;
  about: [string, string];
  figures: () => string;
  side: () => string;
  tabs: [string, string][];
  /** Old addresses ended in #war, #builder, #history. */
  hashes?: Record<string, string>;
  /** The next rows of its [data-long] list, given how many are drawn. */
  more?: (drawn: number) => string;
  /** One string per section; a section whose string didn't change is left alone. */
  panel: (tab: string) => string[];
};
/** width: of the column with the tabs. beside: the card stands next to it. */
export type Tools = { st: State; part: <T>(load: () => Promise<T>) => Part<T>; redraw: () => void; width: () => number; beside: () => boolean };

const WALL = import.meta.glob<string>('./art/*.webp', { eager: true, query: '?url', import: 'default' });
const phone = () => window.innerWidth < 971;

export function trackerPage(root: HTMLElement, what: 'player' | 'clan', tag: string | null, BAG: Bag, load: (tag: string, tools: Tools) => Promise<View>) {
  const What = what === 'clan' ? 'Clan' : 'Player';
  let view: View | null = null, tab = '', was: string[] = [], side = '', figures = '';
  const st: State = {}, parts: Part<unknown>[] = [];
  const $ = <E extends HTMLElement>(s: string) => root.querySelector<E>(s);

  const tools: Tools = {
    st,
    redraw: () => draw(false),
    width: () => $('.tk-main')?.clientWidth || 0,
    beside: () => ($('.tk-main')?.clientWidth || 0) < ($('.tk-grid')?.clientWidth || 0),
    part: <T>(load: () => Promise<T>) => {
      const p: Part<T> = {
        state: 'idle',
        go() {
          if (p.state !== 'idle') return p;
          p.state = 'wait';
          load().then(v => { p.v = v; p.state = 'ok'; }, e => { p.err = e.message; p.state = 'bad'; }).then(() => { if (!BAG.gone) draw(false); }).catch(console.error);
          return p;
        },
      };
      parts.push(p as Part<unknown>);
      return p;
    },
  };

  function draw(fresh: boolean) {
    if (!view) return;
    const box = $('.tk-panel')!, next = view.panel(tab);
    if (fresh || next.length !== was.length) {
      box.innerHTML = next.join('');
      box.classList.toggle('is-new', fresh);
    } else next.forEach((html, i) => { if (html !== was[i]) box.children[i].outerHTML = html; });
    was = next;
    const f = view.figures(), n = view.side();
    if (f !== figures) $('[data-figures]')!.innerHTML = figures = f;
    if (n !== side) $('[data-side]')!.innerHTML = side = n;
    for (const r of root.querySelectorAll<HTMLElement>('.tk-tray')) middle(r, r.querySelector('[aria-pressed=true]')); // day 5 of 7, on a phone
  }

  function open(id: string, up = false) {
    tab = id;
    for (const b of root.querySelectorAll<HTMLElement>('[role=tab]')) {
      b.setAttribute('aria-selected', String(b.dataset.tab === id));
      b.tabIndex = b.dataset.tab === id ? 0 : -1;
    }
    $('.tk-panel')!.setAttribute('aria-labelledby', 'tkTab-' + id);
    // Bring the tabs back up when they're stuck to the top bar, or so low that the new panel would start under the fold.
    const bar = $('.tk-tabs')!, low = bar.getBoundingClientRect().bottom > window.innerHeight * 0.62, held = isHeld();
    draw(true);
    if (up || held || low) toPanel(held ? 'instant' : 'smooth');
    centre();
  }
  // On PCs the page scrolls in .coc-main, whose top padding (the room under the bars) counts for a sticky row; on phones, the window.
  const scroller = () => (phone() ? null : root.closest<HTMLElement>('.coc-main'));
  const heldAt = () => { const box = scroller(); return (box ? box.getBoundingClientRect().top + parseFloat(getComputedStyle(box).paddingTop) : 0) + parseFloat(getComputedStyle($('.tk-tabs')!).top); };
  const isHeld = () => $('.tk-tabs')!.getBoundingClientRect().top <= heldAt() + 0.5;
  /** The panel's top to right under the held tabs. Not scrollIntoView: that also moves the page's own frame. */
  const toPanel = (behavior: ScrollBehavior) => (scroller() || window).scrollBy({ top: $('.tk-panel')!.getBoundingClientRect().top - heldAt() - $('.tk-tabs')!.offsetHeight, behavior });
  /** The rest of a long list, a few rows at a time as its end comes near. */
  const fill = () => {
    const list = view?.more && $('[data-long]');
    if (list && list.getBoundingClientRect().bottom < innerHeight + 2500) list.insertAdjacentHTML('beforeend', view!.more!(list.children.length));
  };
  // On a phone the two rows of tabs shrink to one that swipes while they're held under the top bar.
  let stuck = false;
  const stick = () => {
    const n = view && $('.tk-tabs');
    if (!n || (phone() && isHeld()) === stuck) return;
    stuck = !stuck;
    n.classList.toggle('is-held', stuck);
    centre();
  };
  /** A row that scrolls sideways: brings its chosen button to the middle when it's cut off. */
  const middle = (r: HTMLElement, on: HTMLElement | null) => {
    if (!on) return;
    const a = r.getBoundingClientRect(), b = on.getBoundingClientRect();
    if (b.left < a.left || b.right > a.right) r.scrollLeft += b.left + b.width / 2 - a.left - a.width / 2;
  };
  const centre = () => { const r = $('.tk-tabrow')!; middle(r, r.querySelector('[aria-selected=true]')); };

  const FIND = '/coc/tools/player-tracker';
  const again = `<section class="tk-sec"><header><h2>Look up someone else</h2></header><form class="tk-look" role="search" action="${withBase(FIND)}"><label class="pt-sr" for="tkLook">Player tag, clan tag or clan name</label>${icon('glass')}<input id="tkLook" name="q" type="search" enterkeyhint="search" autocomplete="off" autocorrect="off" spellcheck="false" required placeholder="#tag or clan name"><button class="tk-key">Search</button></form></section>`;
  /** The site's one page banner (~/shell/PageBanner), drawn as text. */
  const banner = (kicker: string[], body: string) => `<header class="pb"><img class="pb-art" src="${withBase('/clashofclans/tools-header.webp')}" alt="" decoding="async" fetchpriority="high">
      <div class="pb-body"><a class="pb-back" href="${withBase(FIND)}"><span>New search</span>${icon('glass')}</a><div class="pb-copy"><p class="pb-kicker">${kicker.filter(Boolean).map(k => `<span>${k.split(/(\d+)/).map((x, i) => (i % 2 ? `<b>${x}</b>` : esc(x))).join('')}</span>`).join('')}</p>${body}</div></div></header>`;
  const shell = (top: string, card: string, main: string) => `${SYMBOLS}<div class="tk-in"><div class="tk-grid">${top}<aside class="tk-card">${card}</aside><div class="tk-main">${main}</div></div></div>`;

  function show(v: View) {
    view = v;
    figures = side = '';
    const source = `<p class="tk-src">${icon('check')}<span>Data from the Clash of Clans API and ClashKing. Updated ${new Date().toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}.</span></p>`;
    root.innerHTML = shell(
      banner(v.kicker, `<h1>${esc(v.name)}</h1><p class="tk-line"><button type="button" class="tk-tag" data-copy="#${tag}" aria-label="Copy the tag #${tag}"><span>#${tag}</span>${icon('copy')}</button>${v.line.filter(Boolean).map(x => `<span>${x}</span>`).join('')}</p>`),
      `<div class="tk-av"><img class="tk-bg" src="${WALL[`./art/${v.scene}.webp`]}" alt="" decoding="async">${v.picture}<p><b>${v.about[0]}</b><span>${v.about[1]}</span></p></div>
      <div data-figures></div>
      <p class="tk-keys"><button type="button" class="tk-key" data-share><span>Share</span></button><a class="tk-key is-main" target="_blank" rel="noopener" href="https://link.clashofclans.com/en?action=Open${What}Profile&amp;tag=${tag}">Open in game</a></p>
      ${source}
      <div data-side></div>`,
      `<nav class="tk-tabs" aria-label="${What} sections"><div class="tk-tabrow n${v.tabs.length}" role="tablist">${v.tabs.map(([id, t]) => `<button type="button" role="tab" id="tkTab-${id}" aria-controls="tkPanel" data-tab="${id}"><span>${t}</span></button>`).join('')}</div></nav>
      <div class="tk-panel" id="tkPanel" role="tabpanel"></div>${source}`);
    const h = location.hash.slice(1), first = v.hashes?.[h] || h;
    stuck = false;
    tab = v.tabs.some(t => t[0] === first) ? first : v.tabs[0][0];
    for (const b of root.querySelectorAll<HTMLElement>('[role=tab]')) { b.setAttribute('aria-selected', String(b.dataset.tab === tab)); b.tabIndex = b.dataset.tab === tab ? 0 : -1; }
    $('.tk-panel')!.setAttribute('aria-labelledby', 'tkTab-' + tab);
    draw(true);
  }

  function skeleton() {
    const sk = (w: string, h: number, top = 0) => `<i class="pt-sk" style="display:block;width:${w};height:${h}px;margin:${top}px 0 0"></i>`;
    root.innerHTML = `<div role="status"><span class="pt-sr">Loading ${what} #${tag}</span>${shell(
      banner([What], sk('210px', 34, 4) + sk('250px', 16, 12)),
      `<div class="tk-av"></div><dl class="tk-facts">${`<div>${sk('78px', 13, 4)}${sk('52px', 18, 6)}</div>`.repeat(6)}</dl><p class="tk-keys">${sk('100%', 44)}</p>`,
      `<div class="tk-tabs is-empty"></div><div class="tk-panel"><section class="tk-sec">${wait(6)}</section></div>`)}</div>`;
  }

  function trouble(kind: string) {
    const lost = kind === 'notFound' || kind === 'badTag';
    const title = ({ notFound: What + ' not found', badTag: `Not a ${what} tag`, maintenance: 'Maintenance break', down: 'Clash data is down', server: 'Tracker unreachable', slow: 'Slow connection', offline: 'You&rsquo;re offline' } as Record<string, string>)[kind] || 'Couldn&rsquo;t load';
    root.innerHTML = `${SYMBOLS}<div class="tk-in tk-trouble" role="alert">${banner([What], `<h1>${title}</h1><p class="pb-desc">${message(what, kind)}</p>${lost ? '' : '<p class="tk-keys"><button type="button" class="tk-key is-main" data-again>Try again</button></p>'}`)}${again}</div>`;
  }

  async function start() {
    if (!tag) return trouble('badTag');
    skeleton();
    try {
      const v = await load(tag, tools);
      if (BAG.gone) return;
      document.title = `${v.title} | Player Tracker | Parchrome`;
      show(v);
      (window as { setCrumbName?: (n: string) => void }).setCrumbName?.(v.name);
      saveRecent({ kind: what, tag, ...v.recent });
    } catch (e) {
      const kind = (e as Error).message;
      if (!/^(notFound|maintenance|private|down|server|slow|offline|other)$/.test(kind)) console.error(e); // a bug, not the API
      if (!BAG.gone) trouble(kind);
    }
  }

  const flash = (b: HTMLElement, text: string) => {
    const s = b.querySelector('span')!, old = (b.dataset.was ||= s.textContent!);
    b.style.minWidth = b.offsetWidth + 'px'; // the line doesn't move
    s.textContent = text;
    BAG.timeout(() => { s.textContent = old; }, 1500);
  };
  BAG.on(root, 'click', (e: MouseEvent) => {
    const b = (e.target as Element).closest<HTMLElement>('[data-tab],[data-tab-link],[data-set],[data-copy],[data-share],[data-retry],[data-again]');
    if (!b) return;
    const d = b.dataset;
    if (d.tab || d.tabLink) {
      open((d.tab || d.tabLink)!, !!d.tabLink);
      history.replaceState(history.state, '', location.pathname + location.search + '#' + tab); // Back and reload return to this tab
      if (d.tabLink) $('#tkTab-' + tab)!.focus({ preventScroll: true });
    } else if (d.set) {
      const i = d.set.indexOf(':');
      st[d.set.slice(0, i)] = d.set.slice(i + 1);
      $('.tk-panel')!.classList.remove('is-new'); // a pick inside a section doesn't play its entrance again
      draw(false);
      ((b.id && root.querySelector<HTMLElement>('#' + b.id)) || root.querySelector<HTMLElement>(`[data-set="${CSS.escape(d.set)}"]`) || $('.tk-panel [data-set]'))?.focus({ preventScroll: true });
      if ('top' in d) toPanel('instant');
    } else if ('retry' in d) {
      for (const p of parts) if (p.state === 'bad') { p.state = 'idle'; p.go(); }
      draw(false);
    } else if ('again' in d) start();
    else if (d.copy) navigator.clipboard?.writeText(d.copy).then(() => flash(b, 'Copied'));
    else {
      const url = new URL((what === 'clan' ? clanHref : playerHref)(tag!), location.href).href;
      if (navigator.share && matchMedia('(pointer: coarse)').matches) navigator.share({ title: `${view!.name} | Parchrome Player Tracker`, url }).catch(() => {});
      else navigator.clipboard?.writeText(url).then(() => flash(b, 'Link copied'));
    }
  });
  BAG.on(root, 'keydown', (e: KeyboardEvent) => {
    const t = (e.target as Element).closest<HTMLElement>('[role=tab]'), step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!t || !step) return;
    const all = [...root.querySelectorAll<HTMLElement>('[role=tab]')], next = all[(all.indexOf(t) + step + all.length) % all.length];
    next.click();
    next.focus({ preventScroll: true });
  });
  BAG.on(document, 'scroll', stick, { passive: true, capture: true }); // the page scrolls in .coc-main on some widths
  BAG.on(document, 'scroll', fill, { passive: true, capture: true });
  BAG.on(window, 'resize', stick);
  BAG.interval(() => { for (const c of root.querySelectorAll<HTMLElement>('[data-until]')) c.textContent = left(+c.dataset.until!); }, 1000);
  start();
}
