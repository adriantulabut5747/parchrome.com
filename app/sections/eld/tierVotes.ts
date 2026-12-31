// The visitors' votes on the boss tier list. Yours is kept on this device, and sent to our small server (workers/boss-votes) once it has an address here.
import { useEffect, useState } from 'react';
import { keep, stored, useStored } from '~/sections/aaa';
import type { Tier, Votes } from './tierList';

/** Empty until the server is online: the page then shows our own order and keeps your vote for later. */
const API: string = import.meta.env.VITE_BOSS_VOTES ?? '';
export const OPEN = !!API;

export interface Mine { t?: Tier; /** Your level or blessing when you won. */ lv?: number; /** Which of TRIES. */ n?: number }
interface Kept { b: Record<string, Mine>; fav?: string; /** Not sent yet. */ due?: string[] }
const KEY = 'pc-eld-boss-votes', NONE: Kept = { b: {} };
const me = () => { let id = stored(KEY + '-id', ''); if (!id) keep(KEY + '-id', id = crypto.randomUUID()); return id; };

let busy = false;
/** Sends what is not sent yet. What fails stays due for the next visit. */
async function send() {
  if (!OPEN || busy) return;
  busy = true;
  try {
    for (let slug; (slug = stored(KEY, NONE).due?.[0]); ) {
      const sent = JSON.stringify(stored(KEY, NONE).b[slug] ?? {}), was = stored(KEY, NONE);
      const r = await fetch(API, { method: 'POST', body: JSON.stringify({ id: me(), boss: slug, ...JSON.parse(sent), fav: was.fav === slug }) });
      if (r.status >= 500) break; // refused for good (4xx) is not tried again
      const now = stored(KEY, NONE);
      if (JSON.stringify(now.b[slug] ?? {}) === sent && now.fav === was.fav) keep(KEY, { ...now, due: now.due?.filter(x => x !== slug) }); // changed while it was on its way: once more
    }
  } catch { /* no signal */ } finally { busy = false; }
}

export function useVotes() {
  const [mine, save] = useStored(KEY, NONE), [all, setAll] = useState<Votes | null>(null);
  useEffect(() => {
    if (!OPEN) return;
    const stop = new AbortController();
    fetch(API, { signal: stop.signal }).then(r => (r.ok ? r.json() : null)).then(setAll, () => {});
    send();
    return () => stop.abort();
  }, []);
  const put = (f: (k: Kept) => Kept, ...slugs: string[]) => { save(k => { const next = f(k); return { ...next, due: [...new Set([...k.due ?? [], ...slugs])] }; }); send(); };
  return {
    all, fav: mine.fav, of: (slug: string): Mine => mine.b[slug] ?? {},
    /** A second tap on the same answer takes it back. */
    vote: (slug: string, v: Mine) => put(k => ({ ...k, b: { ...k.b, [slug]: { ...k.b[slug], ...v } } }), slug),
    love: (slug: string) => { const old = mine.fav; put(k => ({ ...k, fav: old === slug ? undefined : slug }), slug, ...(old && old !== slug ? [old] : [])); },
  };
}
