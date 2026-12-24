// What the page on screen is still waiting for: its code starting and its files being read. The skeleton and the cube
// screen stay up until nothing is (skeleton.ts whenSettled).
let pending = 0;
let lastBusy = 0;
const busy = new Set<() => void>();
export const loading = () => ({ pending, lastBusy });
export function track<T>(p: Promise<T>): Promise<T> {
  pending++;
  const settle = () => {
    pending--;
    lastBusy = performance.now();
    busy.forEach(f => f());
  };
  p.then(settle, settle);
  return p;
}
export const onSettle = (f: () => void) => (busy.add(f), () => void busy.delete(f));

let counting = false;
/** From here on every data file of the site's own (*.json) counts, whichever code reads it. Live services (the Clash API)
 *  don't: they can take seconds, and those parts show their own wait. */
export function countFiles() {
  if (counting) return;
  counting = true;
  const get = window.fetch;
  window.fetch = function (input: RequestInfo | URL, init?: RequestInit) {
    const got = get.call(window, input, init);
    const { origin, pathname } = new URL(input instanceof Request ? input.url : input, location.href);
    if (origin !== location.origin || !pathname.endsWith('.json')) return got;
    return track(got.then(res => {
      const json = res.json.bind(res);
      res.json = () => track(json()); // a big file is answered long before it is read
      return res;
    }));
  };
}
