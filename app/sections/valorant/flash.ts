// A Copy button that says "Copied" (or "Link copied") for a moment, as on the old pages.
import { useEffect, useRef, useState } from 'react';

export function useFlash() {
  const [on, setOn] = useState<Record<string, string>>({});
  const timers = useRef<Record<string, number>>({});
  useEffect(() => {
    const t = timers.current;
    return () => Object.values(t).forEach(clearTimeout);
  }, []);
  const flash = (id: string, done = 'Copied') => {
    setOn(o => ({ ...o, [id]: done }));
    clearTimeout(timers.current[id]);
    timers.current[id] = window.setTimeout(() => setOn(o => {
      const n = { ...o };
      delete n[id];
      return n;
    }), 1400);
  };
  /** The button's words and class while it shows the flash. */
  const label = (id: string, text: string) => on[id] ?? text;
  const cls = (id: string, base: string) => (on[id] ? base + ' is-done' : base);
  return { flash, label, cls };
}
