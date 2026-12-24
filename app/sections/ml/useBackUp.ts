import { useLayoutEffect, useRef } from 'react';

/** On phones the filters stay on screen (phone.css), so one can be tapped far down a list. The new list then starts from its top. Goes on the list's box. */
export function useBackUp<T extends HTMLElement>(picked: string) {
  const box = useRef<T>(null), was = useRef(picked);
  useLayoutEffect(() => {
    if (was.current === picked) return;
    was.current = picked;
    const el = box.current;
    if (el && matchMedia('(max-width: 760px)').matches && el.getBoundingClientRect().top < 52) el.scrollIntoView();
  }, [picked]);
  return box;
}
