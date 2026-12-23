// The strip of walls and maps a crosshair is tried on, shared by the crosshair maker and gallery (styles: crosshairs.css).
// The pick is kept on the device, so both pages show the same one.
import { useState } from 'react';
import { vars } from './format';
import { BGS, store } from './crosshair';
import type { Bg } from './crosshair';

export function Walls({ title, bg, pick }: { title: string; bg: Bg; pick: (b: Bg) => void }) {
  const [tab, setTab] = useState<Bg['group'] | null>(null);
  const group = tab ?? bg.group;
  const list = BGS.filter(b => b.group === group);
  return (
    <section className="xm-walls" aria-label="Background">
      <div className="xm-bar">
        <h2>{title}</h2>
        <div className="xm-seg" role="group" aria-label="Kind of background">
          {([['tex', 'Walls'], ['map', 'Maps']] as const).map(([g, label]) => <button key={g} type="button" aria-pressed={group === g} onClick={() => setTab(g)}>{label}</button>)}
        </div>
      </div>
      <div className="xm-bgs" style={vars({ '--cols': Math.ceil(list.length / 2) })}>
        {list.map(b => (
          <button key={b.id} type="button" className="xm-bg" aria-label={b.name} title={b.name} aria-pressed={b === bg} style={b.flat ? vars({ '--flat': b.flat }) : undefined} onClick={() => { pick(b); store.set('vl-xh-bg', b.id); }}>
            {!b.flat && <img src={b.tile} alt="" width={240} height={135} decoding="async" />}
          </button>
        ))}
      </div>
    </section>
  );
}
