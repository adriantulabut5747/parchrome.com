// While Adrian picks a phone layout: ?look=a and ?look=b show the two choices, no `look` shows today's page.
// Their styles are in phone.css. Once one is picked, delete this file, the other one's rules, and every `look` in the pages.
import { useEffect, useLayoutEffect, useRef } from 'react';
import { useSearchParams } from 'react-router';
import { useHydrated } from '~/shell/useHydrated';

const KEY = 'ml-look';
export type Look = 'a' | 'b' | undefined;
/** The choice in the address, kept for the visit so links between the pages stay on it. `?look=off` ends it. */
export function useLook(): Look {
  const on = useHydrated(), [p] = useSearchParams(), asked = p.get('look');
  useEffect(() => { if (asked) sessionStorage.setItem(KEY, asked); }, [asked]);
  const v = on ? (asked ?? sessionStorage.getItem(KEY)) : null;
  return v === 'a' || v === 'b' ? v : undefined;
}

/** The filters stay on screen, so one can be tapped far down a list. The new list then starts from its top. Goes on the list's box. */
export function useBackUp<T extends HTMLElement>(look: Look, picked: string | null) {
  const box = useRef<T>(null), was = useRef(picked);
  useLayoutEffect(() => {
    if (was.current === picked) return;
    was.current = picked;
    if (look && matchMedia('(max-width: 760px)').matches && box.current!.getBoundingClientRect().top < 84) box.current!.scrollIntoView();
  }, [picked, look]);
  return box;
}
