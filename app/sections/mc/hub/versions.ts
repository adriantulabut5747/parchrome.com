// Mojang's newest release and snapshot with how many days ago each came out, from the version list
// (one download per visit, shared with the rest of the section through core's manifest()).
import { useEffect, useState } from 'react';
import { manifest, type Manifest } from '../core';

export type Ver = { id: string; days: number | null; date: string | null };
export type Vers = { release: Ver; snapshot: Ver } | false | null;

export function useVersions(): Vers {
  const [v, setV] = useState<Vers>(null);
  useEffect(() => {
    let on = true;
    const ver = (m: Manifest, id: string): Ver => {
      const e = m.versions.find(x => x.id === id);
      const d = e ? new Date(e.releaseTime) : null;
      return d && !isNaN(+d)
        ? { id, days: Math.floor((Date.now() - d.getTime()) / 86400000), date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) }
        : { id, days: null, date: null };
    };
    manifest().then(
      // the newest snapshot in the list, not latest.snapshot, which Mojang points at the release once one ships
      m => on && setV({
        release: ver(m, m.latest.release),
        snapshot: ver(m, m.versions.find(x => x.type === 'snapshot')?.id ?? m.latest.snapshot),
      }),
      () => on && setV(false),
    );
    return () => { on = false; };
  }, []);
  return v;
}

export const longAgo = (d: number) => (d <= 0 ? 'today' : d === 1 ? '1 day ago' : d + ' days ago');
export const shortAgo = (d: number) => (d <= 0 ? 'today' : d === 1 ? '1d' : d + 'd');
