// Mojang's newest release and snapshot with how many days ago each came out, from the version list
// (one download per visit, shared with the rest of the section through core's manifest()).
import { useEffect, useState } from 'react';
import { manifest, type Manifest } from '../core';

export type Ver = { id: string; days: number | null };
export type Vers = { release: Ver; snapshot: Ver } | false | null;

export function useVersions(): Vers {
  const [v, setV] = useState<Vers>(null);
  useEffect(() => {
    let on = true;
    const days = (m: Manifest, id: string) => {
      const e = m.versions.find(x => x.id === id);
      const d = e ? new Date(e.releaseTime) : null;
      return d && !isNaN(+d) ? Math.floor((Date.now() - d.getTime()) / 86400000) : null;
    };
    manifest().then(
      m => on && setV({
        release: { id: m.latest.release, days: days(m, m.latest.release) },
        snapshot: { id: m.latest.snapshot, days: days(m, m.latest.snapshot) },
      }),
      () => on && setV(false),
    );
    return () => { on = false; };
  }, []);
  return v;
}

export const longAgo = (d: number) => (d <= 0 ? 'today' : d === 1 ? '1 day ago' : d + ' days ago');
export const shortAgo = (d: number) => (d <= 0 ? 'today' : d === 1 ? '1d' : d + 'd');
