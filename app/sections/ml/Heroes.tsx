// Every hero as a card; a card opens the hero's own page. What you picked is kept in the address, so Back returns to it.
import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { useHydrated } from '~/shell/useHydrated';
import { BEST, H, KINDS, LANES, pick, plays, ranked, type By } from './data';
import { Arrow, Field, heroLink, KindTabs, LaneIco, splash, Tabs } from './parts';
import { Top } from './tools';
import { useBackUp, useLook } from './useLook';
import './hero.css';

const ALL = H.map((_, i) => i);
const ORDER = { new: ['Newest', [...ALL].sort((a, b) => H[b].id - H[a].id)], pick: ['Most picked', ranked(pick, BEST)], az: ['A to Z', [...ALL].sort((a, b) => H[a].n.localeCompare(H[b].n))] } as const;
type Order = keyof typeof ORDER;

const Card = ({ i }: { i: number }) => (
  <li><a href={heroLink(i)}><img src={splash(i)} alt="" width="460" height="460" loading="lazy" decoding="async" /><span className="hl-lanes">{H[i].l.map(l => <LaneIco key={l} n={l} />)}</span><span className="hl-foot"><b>{H[i].n}</b><small>{H[i].r.join(', ')}</small></span></a></li>
);

export function Heroes() {
  const look = useLook();
  const [p, setP] = useSearchParams(), on = useHydrated(), [side, setSide] = useState<By>('lane');
  const get = (k: string) => (on && p.get(k)) || '', set = (k: string, v: string) => setP(o => { if (v) o.set(k, v); else o.delete(k); return o; }, { replace: true, preventScrollReset: true });
  const q = get('q'), kind = get('kind') || 'All', order: Order = get('order') in ORDER ? (get('order') as Order) : 'new';
  const by: By = kind === 'All' ? side : LANES.some(l => l.k === kind) ? 'lane' : 'role';
  const list = ORDER[order][1].filter(i => plays(i, kind) && H[i].n.toLowerCase().includes(q.trim().toLowerCase()));
  const up = useBackUp<HTMLElement>(look, kind);
  const shelves = look === 'b' && kind === 'All' && !q.trim(); // phones only, phone.css shows one or the other
  return (
    <div className="mb" data-look={look}>
      <Top title="Heroes" art="Jawhead" sub={`All ${H.length} heroes. Open one for its best builds, a video guide, every skill, combos and matchups.`} />
      <section className="hl" ref={up} aria-label="Every hero">
        <div className="hl-bar">
          <Field label="Find a hero" hint="Find a hero" value={q} on={v => set('q', v)} />
          <Tabs label="Order" items={(Object.keys(ORDER) as Order[]).map(k => [k, ORDER[k][0]])} value={order} on={v => set('order', v === 'new' ? '' : v)} />
          <KindTabs by={by} setBy={setSide} value={kind} on={v => set('kind', v === 'All' ? '' : v)} />
        </div>
        {shelves && <div className="hl-shelves">{KINDS[by].map(({ k, name }) => { const mine = list.filter(i => plays(i, k)); return (
          <section key={k}><h2><button type="button" onClick={() => set('kind', k)}>{name}<small>All {mine.length}<Arrow /></small></button></h2><ul className="hl-grid">{mine.map(i => <Card key={i} i={i} />)}</ul></section>
        ); })}</div>}
        <ul className={'hl-grid' + (shelves ? ' is-shelved' : '')}>
          {list.map(i => <Card key={i} i={i} />)}
        </ul>
        {!list.length && <p className="tl-none">No hero fits that. Clear the search or pick another lane.</p>}
      </section>
    </div>
  );
}
