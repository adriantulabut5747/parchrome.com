// /valorant/maps/: every map, one grid per mode under a mode tray (?mode=),
// with the live ranked pool. Same markup as index_page() in
// scripts/valorant-maps.py; the tray and the pool were valorant-maps.js.

import { useLocation, useNavigate } from 'react-router';
import { useHydrated } from '~/shell/useHydrated';
import { Banner } from './Banner';
import { u } from './format';
import { MapCard } from './MapBits';
import { mapPic, maps, modes, useRankedPool } from './maps';
import { Section } from './Section';

const comp = maps.filter(m => m.mode === 'competitive');
const newest = comp[0];

export function MapsIndex() {
  const location = useLocation();
  const navigate = useNavigate();
  const hydrated = useHydrated();
  const param = (hydrated && new URLSearchParams(location.search).get('mode')) || '';
  const mode = param in modes ? param : '';
  const live = useRankedPool();

  const pick = (k: string) => {
    const p = new URLSearchParams(location.search);
    if (k) p.set('mode', k); else p.delete('mode');
    const qs = p.toString();
    navigate({ search: qs ? '?' + qs : '', hash: location.hash }, { replace: true, preventScrollReset: true });
  };
  const state = (name: string) => (live ? (live.has(name) ? 'in' : 'out') : undefined);

  return (
    <>
      <Banner photo={mapPic(`${newest.slug}.webp`)} title="Maps">Callouts on the minimap, attack and defend tips, and the live ranked pool.</Banner>
      <Section id="vmAllTitle" title="Every map" last
        jett="Pick a mode to see only its maps, or open any map for its callouts and site tips. I could run them all blindfolded.">
        <div className="cb-tabs" id="vmTabs" role="tablist" aria-label="Map modes">
          <button type="button" role="tab" data-mode="" aria-selected={mode === ''} onClick={() => pick('')}>All<span className="cb-n">{maps.length}</span></button>
          {Object.entries(modes).map(([k, v]) => (
            <button key={k} type="button" role="tab" data-mode={k} aria-selected={mode === k} onClick={() => pick(k)}>
              {v.name}<span className="cb-n">{maps.filter(m => m.mode === k).length}</span>
            </button>
          ))}
        </div>
        {Object.entries(modes).map(([k, v]) => {
          // Maps in today's pool lead (Adrian), the rest follow, both still newest first.
          const list = maps.filter(m => m.mode === k);
          const sorted = live ? [...list.filter(m => state(m.name) !== 'out'), ...list.filter(m => state(m.name) === 'out')] : list;
          return (
            <section key={k} className="vm-mode" data-mode={k} aria-label={v.title} hidden={!!mode && mode !== k}>
              <div className="vm-grid">
                {sorted.map(m => <MapCard key={m.slug} m={m} state={m.mode === 'competitive' ? state(m.name) : undefined} />)}
              </div>
            </section>
          );
        })}
      </Section>
    </>
  );
}
