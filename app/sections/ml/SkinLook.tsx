// One skin, opened: in a sheet on the skins page, and in place on its hero's guide.
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { withBase } from '~/shell/paths';
import { H } from './data';
import { Arrow, heroLink, toolLink } from './parts';
import { howToGet, released, TIERS, type Skin } from './skin';
import './skinlook.css';

export const card = (id: number) => withBase(`/ml-skins/s/${id}.webp`);
const painting = (id: number) => withBase(`/ml-skins/l/${id}.webp`);
const tierOf = (s: Skin) => (s.tier < 0 ? 'Original look' : TIERS[s.tier][0]);
/** How high the tier is, out of six. */
export const Meter = ({ tier }: { tier: number }) => <i className="skn-m" style={{ '--n': 6 - tier } as CSSProperties} />;

/** One skin: its painting with the name on it, what a buyer asks, and the hero's other skins (`all`). The arrows walk `list`, the one it was opened from.
 *  Without `toSeries` it stands on the hero's own page: no sheet, no link back to that page, and the series opens on the skins page. */
export function SkinLook({ s, all, list = all, go, toSeries }: { s: Skin; all: Skin[]; list?: Skin[]; go: (id: number) => void; toSeries?: (n: string) => void }) {
  const [ready, setReady] = useState(0), at = useRef(0), others = useRef<HTMLUListElement>(null), box = useRef<HTMLElement>(null), Name = toSeries ? 'h2' : 'h3', lazy = toSeries ? undefined : 'lazy';
  const here = list.findIndex(x => x.id === s.id); if (here >= 0) at.current = here;
  const step = (d: number): Skin | undefined => list[at.current + d];
  useEffect(() => { // the neighbours are in before they are asked for
    if (ready === s.id) for (const n of [step(1), step(-1)]) if (n?.whole) new Image().src = painting(n.id);
  }, [ready, s.id]);
  useEffect(() => { const ul = others.current!, li = ul.querySelector<HTMLElement>('[aria-pressed="true"]')!; ul.scrollLeft = li.offsetLeft - ul.clientWidth / 2 + li.offsetWidth / 2; }, [s.id]);
  useEffect(() => { // the sheet opens with its X in focus, which is outside this article, so the arrow keys are heard on the page
    const k = (e: KeyboardEvent) => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key], n = d && step(d); if (n && box.current?.closest('dialog[open]')) go(n.id); };
    addEventListener('keydown', k); return () => removeEventListener('keydown', k);
  });
  const turn = (d: number, name: string) => <button type="button" className={'skn-go ' + (d < 0 ? 'is-back' : '')} aria-label={name} disabled={!step(d)} onClick={() => go(step(d)!.id)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={d < 0 ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} /></svg></button>;
  return (
    <article className="skn-look" ref={box}>
      <div className="skn-pic">
        <img key={'c' + s.id} className="skn-soft" src={card(s.id)} alt="" loading={lazy} />
        {s.whole ? <img key={s.id} className={'skn-full' + (ready === s.id ? ' is-in' : '')} src={painting(s.id)} alt={`${s.name}, a skin for ${H[s.hero].n}`} width="1120" height="630" loading={lazy} ref={el => { if (el?.complete && el.naturalWidth && ready !== s.id) setReady(s.id); }} onLoad={() => setReady(s.id)} />
          : <img key={s.id} className="skn-only" src={card(s.id)} alt={`${s.name}, a skin for ${H[s.hero].n}`} width="240" height="390" loading={lazy} />}
        {turn(-1, 'Newer skin')}{turn(1, 'Older skin')}
        <header><Name className="skn-name">{s.name}</Name>{toSeries && <p>{H[s.hero].n}</p>}</header>
      </div>
      <dl>
        <div className="skn-how"><dt>How to get it</dt><dd>{howToGet(s)}</dd></div>
        <div><dt>Tier</dt><dd>{tierOf(s)}{s.tier >= 0 && <Meter tier={s.tier} />}</dd></div>
        {s.series && <div><dt>Series</dt><dd>{toSeries ? <button type="button" onClick={() => toSeries(s.series)}>{s.series}</button> : <a href={`${toolLink('skins')}?series=${encodeURIComponent(s.series)}`}>{s.series}</a>}</dd></div>}
        <div><dt>Released</dt><dd>{released(s.day)}</dd></div>
      </dl>
      <div className="skn-more">
        {toSeries && <h3>Every {H[s.hero].n} skin</h3>}
        <ul ref={others}>{all.map(x => <li key={x.id}><button type="button" aria-pressed={x.id === s.id} aria-label={x.name} title={x.name} onClick={() => go(x.id)}><img src={card(x.id)} alt="" width="240" height="390" loading="lazy" /></button></li>)}</ul>
      </div>
      {toSeries && <div className="skn-do"><a className="mb-key" href={heroLink(s.hero)}>{H[s.hero].n} guide<Arrow /></a></div>}
    </article>
  );
}
