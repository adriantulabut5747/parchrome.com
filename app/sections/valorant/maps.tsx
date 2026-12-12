// The Valorant maps data (app/data/valorant/maps.json, made by
// scripts/import-valorant.mjs) and the little rules the map pages share
// (when(), card meta, the live ranked pool), from scripts/valorant-maps.py and
// valorant-maps.js in parcore.com.

import { useEffect, useState } from 'react';
import data from '~/data/valorant/maps.json';

export interface Callout { label: string; key: string; spots: string[][] }
export interface CalloutGroup { title: string; items: Callout[] }
export interface MapGuide { intro: string; tricks: string[]; sites: Array<{ name: string; attack?: string[]; defend?: string[] }> }
export interface VMap {
  slug: string; name: string; mode: string; kind?: string; place?: string; real?: string;
  released?: string; year?: number; patch?: string; blurb: string; feature?: string; guide?: MapGuide;
  sites: string; coordinates: string; codename: string; minimap: boolean; callouts: CalloutGroup[];
}

export const modes = data.modes as Record<string, { name: string; title: string }>;
export const modeInfo = data.modeInfo as Record<string, string>;
export const maps = data.maps as VMap[];
export const mapBySlug = new Map(maps.map(m => [m.slug, m]));
export const modeName = (m: VMap) => modes[m.mode].name;
export const mapPic = (file: string) => `/images/valorant/maps/${file}`;

const MONTHS = 'January February March April May June July August September October November December'.split(' ');
/** "June 2020", or just the year when that's all we know. */
export function when(m: VMap): string {
  if (m.released) {
    const [y, mo] = m.released.split('-');
    return `${MONTHS[Number(mo) - 1]} ${y}`;
  }
  return m.year ? String(m.year) : '';
}

export const MAP_ICON = (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4 3.5 6v14L9 18l6 2 5.5-2V4L15 6z" /><path d="M9 4v14M15 6v14" /></svg>
);

// ---------- The ranked map pool, live ----------
// HenrikDev's queue status through our Worker (the lobby's Map Pool box asks
// the same). On a failure the pool badges just stay hidden, as today.
const QUEUE = 'https://parchrome-valorant.adriantulabut5747.workers.dev/api/valorant?type=queue&region=na';
let pool: Promise<Set<string>> | null = null;

function loadPool() {
  return (pool ||= fetch(QUEUE)
    .then(r => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((j: { data?: Array<{ mode_id: string; maps?: Array<{ enabled: boolean; map: { name: string } }> }> }) => {
      const comp = (j.data || []).find(m => m.mode_id === 'competitive');
      if (!comp || !Array.isArray(comp.maps)) throw new Error('no competitive queue');
      return new Set(comp.maps.filter(m => m.enabled).map(m => m.map.name));
    }));
}

/** The names of the maps in today's ranked pool, once known (null until then, or if it failed). */
export function useRankedPool(): Set<string> | null {
  const [live, setLive] = useState<Set<string> | null>(null);
  useEffect(() => {
    let on = true;
    loadPool().then(s => on && setLive(s)).catch(err => { pool = null; console.warn('Map pool unavailable:', err); });
    return () => { on = false; };
  }, []);
  return live;
}
