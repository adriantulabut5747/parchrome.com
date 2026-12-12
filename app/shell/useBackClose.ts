import { useEffect, useRef } from 'react';

// Back closes what is open (search, the phone sidebar, the More sheet) instead
// of leaving the page: opening adds one history step, Back takes it away and
// closes. Closing any other way (X, tap outside, Escape) removes that step
// again, so they never pile up. Today only the search did this; Adrian agreed
// every overlay should (Dec 11 2026).
//
// With two open at once, Back closes the newest first.

type Entry = { id: number; close: () => void };
const stack: Entry[] = [];
let nextId = 1;
let skipPops = 0; // pops we caused ourselves when an overlay closed another way
let listening = false;

function onPop() {
  if (skipPops > 0) { skipPops--; return; }
  const top = stack.pop();
  if (top) top.close();
}

export function useBackClose(open: boolean, close: () => void) {
  const closeRef = useRef(close);
  closeRef.current = close;

  useEffect(() => {
    if (!open) return;
    if (!listening) { window.addEventListener('popstate', onPop); listening = true; }
    const entry: Entry = { id: nextId++, close: () => closeRef.current() };
    const href = location.href;
    stack.push(entry);
    history.pushState({ ...(history.state || {}), pcOverlay: entry.id }, '');

    return () => {
      const at = stack.indexOf(entry);
      if (at === -1) return; // Back already took it
      stack.splice(at, 1);
      // Remove our step, unless the page has moved on since.
      if (location.href === href && history.state?.pcOverlay === entry.id) {
        skipPops++;
        history.back();
      }
    };
  }, [open]);
}

/** True while any overlay is open. */
export const overlayOpen = () => stack.length > 0;

/**
 * Close every open overlay and take their Back steps away, then resolve.
 * Used before an in-app link moves to another page, so the overlay's step
 * isn't left behind in the history (Back would land on it).
 */
export function closeAllOverlays(): Promise<void> {
  if (!stack.length) return Promise.resolve();
  const n = stack.length;
  const all = stack.splice(0, n);
  return new Promise(resolve => {
    // history.go(-n) is one jump, so one popstate.
    const done = () => { window.removeEventListener('popstate', done); clearTimeout(t); resolve(); };
    window.addEventListener('popstate', done);
    const t = window.setTimeout(done, 500);
    skipPops += 1;
    all.reverse().forEach(e => e.close());
    history.go(-n);
  });
}
