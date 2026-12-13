// Time to kill, as Gun Stats and the lobby work it out (one copy of the maths for both).
// Every number comes from /codm-weapons.json (the CoD wiki's CODM infoboxes, pulled daily by
// scripts/codm-feed.mjs in parcore.com). Multiplayer, base gun, 100 health:
//   shots = ceil(100 / (damage at that distance x hit multiplier)), time = (shots - 1) gaps at the RPM.
// A number the wiki doesn't state is never filled in: no ranges, shotgun pellets or burst fire = no TTK.
import { slug } from './util';

export interface ModeStats { dmg: number[]; at?: number[] | null; head?: number | null; chest?: number | null; pellets?: number }
export interface Gun {
  id: string; name: string; wiki?: string; cls: string; url: string; edited?: string; fire?: string | null;
  rpm: number | null; mag: number | null; reload: number | null; reloadEmpty: number | null;
  mp: ModeStats | null; br: ModeStats | null; img?: string;
}
export interface Change { day: string; gun: string; what: string; from?: string | number | null; to?: string | number | null }
export type Kill = { ms: number; shots: number; per: number; raw: number; no?: undefined } | { no: string; ms?: undefined; shots?: undefined; per?: undefined; raw?: undefined };

export const HP = 100;

/** The guns of codm-weapons.json, each with its id (the address's ?vs= key). */
export const withIds = (guns: Array<Omit<Gun, 'id'>>): Gun[] => guns.map(g => ({ ...g, id: slug(g.name) }));

export const why = (g: Gun) => (!g.mp || !g.rpm ? 'No stats on the wiki yet' : (g.mp.pellets ?? 0) > 1 ? 'Shotgun pellets' : /burst/i.test(g.fire || '') ? 'Burst fire' : null);

export function dmgAt(g: Gun, m: number, mode: 'mp' | 'br' = 'mp'): number | null {
  const { dmg, at } = g[mode]!;
  if (dmg.length === 1) return dmg[0];
  if (!at) return null;
  const i = at.findIndex(x => m < x);
  return dmg[i < 0 ? dmg.length - 1 : i];
}

export function ttk(g: Gun, m: number, hit: string): Kill {
  const no = why(g);
  if (no) return { no };
  const d = dmgAt(g, m);
  if (d == null) return { no: 'No ranges on the wiki' };
  const x = hit === 'head' ? g.mp!.head : g.mp!.chest;
  if (x == null) return { no: 'No head multiplier' };
  const per = d * x;
  const shots = Math.ceil(HP / per - 1e-9);
  return { ms: Math.round(((shots - 1) * 60000) / g.rpm!), shots, per: Math.round(per * 10) / 10, raw: d };
}

/** "Oct 29" for a day in a data file (UTC calendar days). */
export const logDay = (d: string) => new Date(d + 'T00:00:00Z').toLocaleDateString(undefined, { month: 'short', day: 'numeric', timeZone: 'UTC' });
/** "Magazine: none → 10" */
export const changeText = (c: Change) => c.what + (c.to != null ? `: ${c.from ?? 'none'} → ${c.to}` : '');
