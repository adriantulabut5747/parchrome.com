// Everything a game counts for 100%: a picture tile with the count of each list, and under them every list, open. The ticks are
// the ones the other pages use, under the same ids.
import { useState } from 'react';
import { Icon, isCalm, matches, None, Search, to, useTicks, type SaveGroup } from '~/sections/aaa';
import { withBase } from '~/shell/paths';

/** `pic`: public/aaa/<pic>.webp, 16:9. `steps`: its rows are 25, 50, 75 and 100 of one thing, with the number last in the id. */
export type TrackGroup = SaveGroup & { pic: string; steps?: true };
const num = (id: string) => +id.slice(id.lastIndexOf('-') + 1);
export function Track({ groups }: { groups: readonly TrackGroup[] }) {
  const t = useTicks(), [q, setQ] = useState(''), [left, setLeft] = useState(false);
  const all = [...new Set(groups.flatMap(g => g.items.map(x => x.id)))], done = t.count(all);
  const list = groups.map(g => ({ g, items: g.items.filter(x => (!left || !t.has(x.id)) && matches(x.name + ' ' + g.name, q)) })).filter(x => x.items.length);
  const go = (id: string) => { setQ(''); setLeft(false); requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: isCalm() ? 'auto' : 'smooth' })); };
  return (
    <>
      <div className="ac-count" aria-live="polite"><b>{done}</b><span>of {all.length} done</span><i aria-hidden="true"><u style={{ transform: `scaleX(${done / all.length})` }} /></i></div>
      <ul className="gt-tiles">{groups.map(g => { const ids = g.items.map(x => x.id), n = g.steps ? Math.max(0, ...ids.filter(t.has).map(num)) : t.count(ids), all = g.steps ? Math.max(...ids.map(num)) : ids.length; return (
        <li key={g.id} className={n === all ? 'is-done' : ''}><button type="button" className="aa-box" onClick={() => go('save-' + g.id)}>
          <img src={withBase(`/aaa/${g.pic}.webp`)} alt="" width="640" height="360" loading="lazy" decoding="async" />
          <b>{g.name}</b><span><em>{n}</em> of {all}</span><i aria-hidden="true"><u style={{ transform: `scaleX(${n / all})` }} /></i></button></li>); })}
      </ul>
      <div className="aa-tools g5-gap"><Search what={`${all.length} things`} value={q} set={setQ} /><button type="button" className="g4-left" role="switch" aria-checked={left} onClick={() => setLeft(!left)}><Icon n={left ? 'check' : 'hide'} />{left ? 'Showing what is left' : 'Show what is left'}</button></div>
      {list.map(({ g, items }) => { const ids = g.items.map(x => x.id), n = t.count(ids); return (
        <section key={g.id} id={'save-' + g.id} className="gt-list" aria-label={g.name}>
          <header><h3 className="g5-h3">{g.name}</h3><span>{n} of {ids.length}</span><button type="button" className="aa-link" onClick={() => (n === ids.length ? t.remove(ids) : t.add(ids))}>{n === ids.length ? 'Clear this list' : 'Tick them all'}</button></header>
          {g.sub && <p className="g5-sub">{g.sub}</p>}
          <ul className="aa-list">{items.map(x => (
            <li key={x.id} className={t.has(x.id) ? 'is-done' : ''}>
              <button type="button" className="aa-tick" aria-pressed={t.has(x.id)} aria-label={x.name} onClick={() => t.toggle(x.id)}><Icon n="check" /></button>
              <span><b>{x.name}</b>{x.how && <small>{x.how}</small>}</span>
              {x.href && <a className="aa-go" aria-label={'Show ' + x.name} {...to(x.href)}><Icon n={x.href.includes('/map') ? 'pin' : 'go'} /></a>}
            </li>
          ))}</ul>
        </section>); })}
      {!list.length && <None clear={() => { setQ(''); setLeft(false); }}>{q ? 'Nothing fits that.' : 'You have all of it.'}</None>}
    </>
  );
}
