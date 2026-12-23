// A map's card, shared by the map pages (card() in scripts/valorant-maps.py).
import { u } from './format';
import { mapPic, modeName, when, type VMap } from './maps';

/** In the ranked pool right now? undefined until the pool is known. */
export type PoolState = 'in' | 'out' | undefined;

export function MapCard({ m, state }: { m: VMap; state: PoolState }) {
  const meta = [m.sites || m.kind || modeName(m), when(m)].filter(Boolean).join(' · ');
  return (
    <a className="vm-card" href={u(`/valorant/maps/${m.slug}`)} data-state={state}>
      <span className="vm-pic">
        <img src={u(mapPic(`${m.slug}-card.webp`))} alt="" width={720} height={405} loading="lazy" decoding="async" />
        {m.mode === 'competitive' && (
          <span className="vm-pool" data-pool={m.name} data-state={state} hidden={!state}>
            {state ? (state === 'in' ? 'In the pool' : 'Out of the pool') : null}
          </span>
        )}
      </span>
      <span className="vm-txt"><b>{m.name}</b><small>{meta}</small><span>{m.blurb}</span></span>
    </a>
  );
}
