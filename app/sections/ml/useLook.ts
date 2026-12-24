// While Adrian picks a phone layout: ?look=a and ?look=b show the two choices, no `look` shows today's page.
// Their styles are in looks.css. Once one is picked, delete this file, the other one's rules, and every `look` in the pages.
import { useEffect, useSyncExternalStore } from 'react';
import { useSearchParams } from 'react-router';
import { useHydrated } from '~/shell/useHydrated';
import './phone.css';
import './looks.css';

const KEY = 'ml-look';
/** The choices are for phones only: turning one sideways, or a wider window, shows today's page. */
const PHONE = '(max-width: 760px)', watch = (f: () => void) => { const m = matchMedia(PHONE); m.addEventListener('change', f); return () => m.removeEventListener('change', f); };
export type Look = 'a' | 'b' | undefined;
/** The choice in the address, kept for the visit so links between the pages stay on it. `?look=off` ends it. `root` goes on the page's own box. */
export function useLook(name: string) {
  const on = useHydrated(), phone = useSyncExternalStore(watch, () => matchMedia(PHONE).matches, () => false), [p] = useSearchParams(), asked = p.get('look');
  useEffect(() => { if (asked) sessionStorage.setItem(KEY, asked); }, [asked]);
  const v = on && phone ? (asked ?? sessionStorage.getItem(KEY)) : null, look: Look = v === 'a' || v === 'b' ? v : undefined;
  return { look, root: { className: name + (look ? ' ph' : ''), 'data-look': look } };
}
