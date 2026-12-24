// Minecraft worlds to step into, one at a time and as wide as the page: look round, copy the seed, or open it on the seed map.
import { useEffect, useState } from 'react';
import data from '~/data/mc/seeds.json';
import { withBase as u } from '~/shell/paths';
import { Arrow } from '../icons';
import { Copy } from './bits';

interface Seed { id: number; name: string; seed: string; desc: string; coords: { x: number; z: number } | null; shots: string[] }
const SEEDS = data.seeds as Seed[];
const mapUrl = (s: Seed) => u('/minecraft/tools/seed-map') + '#seed=' + encodeURIComponent(s.seed) + (s.coords ? `&x=${s.coords.x}&z=${s.coords.z}&zoom=0` : '');

export default function Seeds() {
  const [at, setAt] = useState(() => Math.floor(Date.now() / 864e5) % SEEDS.length), [shot, setShot] = useState(0); // a new world opens every day
  const s = SEEDS[at], after = SEEDS[(at + 1) % SEEDS.length].shots[0];
  const go = (by: number) => { setAt((at + by + SEEDS.length) % SEEDS.length); setShot(0); };
  useEffect(() => { new Image().src = u(after); }, [after]);
  return (
    <div className="hq-world">
      <img key={s.shots[shot]} className="hq-view" src={u(s.shots[shot])} alt={`${s.name}, view ${shot + 1}`} width={1920} height={1080} />
      <div className="hq-place">
        <h3>{s.name}</h3>
        <p>{s.desc}</p>
        <p className="hq-seed"><small>Java seed</small><code>{s.seed}</code></p>
        <div className="hq-keys"><Copy text={s.seed} className="is-red">Copy seed</Copy><a className="hh-key" href={mapUrl(s)}>Open the map</a></div>
      </div>
      <div className="hq-look">
        <ul>{s.shots.map((p, i) => <li key={p}><button type="button" aria-pressed={i === shot} aria-label={`View ${i + 1} of ${s.shots.length}`} onClick={() => setShot(i)}><img src={u(p)} alt="" width={160} height={90} /></button></li>)}</ul>
        <span className="hq-keys"><button type="button" className="hh-key is-back" aria-label="The world before" onClick={() => go(-1)}><Arrow /></button><b className="hh-num">{at + 1} / {SEEDS.length}</b><button type="button" className="hh-key" onClick={() => go(1)}>Next world <Arrow /></button></span>
      </div>
    </div>
  );
}
