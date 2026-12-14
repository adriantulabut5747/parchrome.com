// Genshin Impact: helpers for the pages whose lists are drawn as HTML strings (the old pages' own
// drawing code, kept as it was so every page looks and reads the same). Each such page renders its
// fixed markup in React once and hands its root to a wire(root) function, which fills the lists and
// answers the clicks; wire returns a clean-up that removes every listener and timer it added.
// Everything from the data files is third-party text: it goes through esc() before it reaches markup.
import {
  EL, MONTHS, NATIONS, NEUTRAL, SERVERS, api, charHas, charHref, feed as getFeed, fit, gameDay, getServer, glide, nextReset, now, onPages, pad, parts,
  playerHref, serverNow, setServer, sheetDrag, short, srvDate, srvEnd, subServer, track, uidServer, type Server,
} from './core';
import { withBase } from '~/shell/paths';

export const esc = (s: unknown) =>
  String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
/** A rarity tile (the old genshin-core.js tile()). Paths stay root addresses, as the old page wrote them. */
export const tile = (icon: string, rarity: number | undefined, name?: string) =>
  `<span class="gi-tile r${rarity || 4}"><img src="${esc(icon)}" alt="${esc(name || '')}" title="${esc(name || '')}" loading="lazy" decoding="async"></span>`;
export const elIconRaw = (el: string) => `/images/genshin/element/${el}.webp`;

/** Listeners and timers that all go away together. */
export function bag() {
  const off: (() => void)[] = [];
  return {
    on<K extends string>(el: EventTarget | null | undefined, type: K, f: (e: any) => void, opt?: AddEventListenerOptions) { // eslint-disable-line @typescript-eslint/no-explicit-any
      if (!el) return;
      el.addEventListener(type, f, opt);
      off.push(() => el.removeEventListener(type, f, opt));
    },
    every(ms: number, f: () => void) { const id = window.setInterval(f, ms); off.push(() => clearInterval(id)); },
    interval(f: () => void, ms: number) { const id = window.setInterval(f, ms); off.push(() => clearInterval(id)); return id; },
    later(ms: number, f: () => void) { const id = window.setTimeout(f, ms); off.push(() => clearTimeout(id)); return id; },
    add(f: () => void) { off.push(f); },
    /** new ResizeObserver(f) / IntersectionObserver(f, o), disconnected when the page goes. */
    observer<T extends { disconnect(): void }>(Kind: new (...a: any[]) => T, ...a: any[]): T { const o = new Kind(...a); off.push(() => o.disconnect()); return o; }, // eslint-disable-line @typescript-eslint/no-explicit-any
    gone: false,
    done() { this.gone = true; off.splice(0).forEach(f => f()); },
  };
}
export type Bag = ReturnType<typeof bag>;

/** Every [data-end] / [data-end-srv] countdown on the page. */
export function countdowns() {
  const t = now();
  document.querySelectorAll<HTMLElement>('[data-end], [data-end-srv]').forEach(el => {
    const end = el.dataset.end != null ? +el.dataset.end : srvEnd(el.dataset.endSrv!);
    const left = end - t;
    el.textContent = short(left);
    el.classList.toggle('is-ending', left > 0 && left < 86400);
  });
}

/** A server tray (buttons with data-server): lights the picked one; a press picks it on every tray. */
export function serverTray(b: Bag, el: Element | null, onChange?: (s: Server) => void) {
  if (!el) return;
  const paint = () => el.querySelectorAll<HTMLElement>('[data-server]').forEach(x => {
    const on = x.dataset.server === getServer();
    x.classList.toggle('active', on);
    x.setAttribute('aria-selected', String(on));
  });
  b.on(el, 'click', (e: Event) => {
    const x = (e.target as Element).closest<HTMLElement>('[data-server]');
    if (!x || !(x.dataset.server! in SERVERS)) return;
    setServer(x.dataset.server as Server);
  });
  // a tray drawn again (inside a list that redraws) drops out once it's no longer on the page
  const unsub = subServer(() => {
    if (!el.isConnected) return unsub();
    paint();
    if (onChange) onChange(getServer());
    countdowns();
  });
  b.add(unsub);
  paint();
}

const LOOK_WARN = 'UIDs are numbers only, like 800123456. Player names can’t be searched.';
/** The player lookup box (a form with the UID input, the server chip and a status line after it). */
export function lookup(b: Bag, form: HTMLFormElement | null, go: (uid: string) => void) {
  if (!form) return;
  const uid = form.querySelector('input')!;
  const chip = form.querySelector('.gi-uid-server')!;
  const st = form.parentElement!.querySelector('.gi-look-status')!;
  const paint = () => (chip.textContent = uid.value ? uidServer(uid.value) : '');
  const hint = st.textContent;
  const say = (text: string, warn: boolean) => { st.textContent = text; st.classList.toggle('is-warn', warn); };
  b.on(uid, 'input', () => {
    const typed = uid.value;
    uid.value = typed.replace(/\D/g, '').slice(0, 10);
    if (/\D/.test(typed)) say(LOOK_WARN, true);
    else if (st.classList.contains('is-warn')) say(hint || '', false);
    paint();
  });
  paint();
  b.on(form, 'submit', (e: Event) => {
    e.preventDefault();
    if (!/^\d{9,10}$/.test(uid.value)) return say('A UID is 9 or 10 digits.', true);
    go(uid.value);
  });
}

/**
 * The old pages' window.GI, for one page's wire(): the same names, so their drawing code reads as it
 * did. Trays, lookups and fetches it starts are tied to the page's bag (gone when the page goes).
 */
export function makeGI(b: Bag) {
  return {
    $: (id: string) => document.getElementById(id) as any, // eslint-disable-line @typescript-eslint/no-explicit-any
    esc, tile, now, EL, NEUTRAL, NATIONS, SERVERS, MONTHS, PRIMO: '/images/genshin/primogem.webp',
    parts, short, pad, serverNow, nextReset, gameDay, srvEnd, srvDate, uidServer, countdowns, fit, glide, sheetDrag, charHas, charHref,
    elIcon: elIconRaw,
    server: () => getServer(),
    serverTray: (el: Element | null, onChange?: (s: Server) => void) => serverTray(b, el, onChange),
    lookup: (form: HTMLFormElement | null, go?: (uid: string) => void) => lookup(b, form, go || (uid => (location.href = withBase(playerHref(uid))))),
    playerHref,
    get API() { return api(); },
    ON_PAGES: onPages(),
    get feed() { return getFeed(); },
    /** fetch, counted by the loading layer (so the page shows once its files are in). */
    fetch: (url: string, init?: RequestInit) => track(fetch(url, init)),
  };
}
export type GIx = ReturnType<typeof makeGI>;
