import { useLayoutEffect, useRef } from 'react';

/** On phones the filters stay on screen (phone.css), so one can be tapped far down a list. The new list then starts from its top. Goes on the list's box. */
export function useBackUp<T extends HTMLElement>(picked: string) {
  const box = useRef<T>(null), was = useRef(picked);
  useLayoutEffect(() => {
    if (was.current === picked) return;
    was.current = picked;
    if (matchMedia('(max-width: 760px)').matches && box.current!.getBoundingClientRect().top < 84) box.current!.scrollIntoView();
  }, [picked]);
  return box;
}
