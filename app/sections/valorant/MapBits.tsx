// Pieces the map pages share: the header and a map's card (banner() and
// card() in scripts/valorant-maps.py).
import type { ReactNode } from 'react';
import { u } from './format';
import { mapPic, modeName, when, type VMap } from './maps';

export interface MapFact { label: string; value: ReactNode; sub: string; attrs?: Record<string, string | boolean | undefined> }

export function MapBanner({ kicker, title, text, art, icon, facts }: { kicker: string; title: string; text: string; art: string; icon: ReactNode; facts: MapFact[] }) {
  return (
    <header className="cb" aria-labelledby="cbTitle">
      <span className="cb-art" aria-hidden="true" style={{ backgroundImage: `url('${u(art)}')` }} />
      <span className="cb-ico" aria-hidden="true">{typeof icon === 'string' ? <img src={u(icon)} alt="" decoding="async" /> : icon}</span>
      <div className="cb-copy">
        <p className="cb-kicker">{kicker}</p>
        <h1 className="cb-title" id="cbTitle">{title}</h1>
        <p className="cb-text">{text}</p>
        <div className="cb-strip">
          {facts.map(f => <span key={f.label} className="cb-fact" {...f.attrs}><small>{f.label}</small><b>{f.value}</b><em>{f.sub}</em></span>)}
        </div>
      </div>
    </header>
  );
}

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
