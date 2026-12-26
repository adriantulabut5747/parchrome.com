import { useEffect, useRef, useState } from 'react';

/** True while the element is on screen, so a banner's loops stop when it is scrolled away. */
export function useSeen<T extends Element>() {
  const ref = useRef<T>(null), [seen, set] = useState(true);
  useEffect(() => { const o = new IntersectionObserver(e => set(e[0].isIntersecting)); o.observe(ref.current!); return () => o.disconnect(); }, []);
  return [ref, seen] as const;
}
export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
