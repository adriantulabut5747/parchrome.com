// Who keeps beating you? Tap a Tekken 8 fighter: what makes them dangerous, and three ways to beat them. From the fighter pages' own guides.
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import type { Guide } from '../../tekken/FighterPage';
import { F, by, pageOf } from '../../tekken/data';
import { Cmd, pic } from '../../tekken/parts';
import { Arrow } from '../icons';

const GUIDES = import.meta.glob<Guide>('../../../data/tekken/*.json', { import: 'default' });
const Text = ({ children }: { children: string }) => <>{children.split('`').map((s, i) => (i % 2 ? <Cmd key={i} cmd={s} /> : s))}</>;

export default function Fighter() {
  const [id, setId] = useState('king'), [g, setG] = useState<Guide & { id: string }>();
  useEffect(() => {
    let on = true;
    GUIDES[`../../../data/tekken/${id}.json`]().then(d => on && setG({ ...d, id }), () => {}); // offline: the last one stays
    return () => { on = false; };
  }, [id]);
  // on phones the faces are a row to swipe: open it on the picked one
  const faces = useRef<HTMLDivElement>(null);
  useEffect(() => { const row = faces.current!, on = row.querySelector<HTMLElement>('[aria-pressed="true"]')!; row.scrollLeft = on.offsetLeft - row.clientWidth / 2; }, []);
  const f = by[g?.id ?? id];
  return (
    <div className={'hq-tk' + (g ? '' : ' is-wait')} style={{ '--glow': g?.glow } as CSSProperties}>
      <div className="hq-stage" aria-hidden="true">{g && <img key={g.id} src={pic('body', g.id)} alt="" />}</div>
      <div className="hq-guide" aria-live="polite">
        {g && <>
          <h3>{f.name}</h3>
          <p>{g.line}</p>
          <div className="hq-two">
            <div><h4>Watch out for</h4><ul>{g.good.map(([t, d]) => <li key={t}><b>{t}</b><Text>{d}</Text></li>)}</ul></div>
            <div><h4>How to win</h4><ul>{g.versus.map(([t, d]) => <li key={t}><b>{t}</b><Text>{d}</Text></li>)}</ul></div>
          </div>
          <a className="hh-key is-red" href={pageOf(f.id)}>{f.name}'s moves and combos <Arrow /></a>
        </>}
      </div>
      <div ref={faces} className="hq-faces hq-well" role="group" aria-label="Fighters">
        {F.map(x => <button key={x.id} type="button" aria-pressed={x.id === id} aria-label={x.name} title={x.name} onClick={() => setId(x.id)}><img src={pic('face', x.id)} alt="" width={64} height={64} loading="lazy" /></button>)}
      </div>
    </div>
  );
}
