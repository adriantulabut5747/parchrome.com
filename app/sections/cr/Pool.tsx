// Every card to pick from, with its search and filters: the Deck Builder and Deck Check share it.
import { useMemo, useState } from 'react';
import * as CR from './core';
import { flat } from './find';
import { Icon } from './icons';
import { Tabs } from './parts';

const TYPES = [['', 'All'], ['troop', 'Troops'], ['spell', 'Spells'], ['building', 'Buildings']] as const;
const COSTS = [['', 'Any'], ['1-2', '1-2'], ['3-3', '3'], ['4-4', '4'], ['5-5', '5'], ['6-99', '6+']] as const;

export function Pool({ cards, picked, onTap }: { cards?: CR.Card[]; picked: Set<number>; onTap: (id: number) => void }) {
  const [q, setQ] = useState(''), [type, setType] = useState<(typeof TYPES)[number][0]>(''), [cost, setCost] = useState<(typeof COSTS)[number][0]>('');
  const pool = useMemo(() => cards && [...cards].sort((a, b) => (a.elixir ?? 99) - (b.elixir ?? 99) || a.name.localeCompare(b.name)), [cards]);
  const [lo, hi] = cost ? cost.split('-').map(Number) : [-1, 99], t = flat(q);
  const list = pool?.filter(c => (!t || flat(c.name).includes(t)) && (!type || c.type === type) && (!cost || ((c.elixir ?? -1) >= lo && (c.elixir ?? -1) <= hi)));
  return (
    <div className="yp ry-box">
      <label className="ry-field"><Icon d="glass" /><input type="search" value={q} onChange={e => setQ(e.target.value)} placeholder="Search cards" aria-label="Search cards" autoComplete="off" spellCheck="false" enterKeyHint="search" /></label>
      <div className="yp-by"><Tabs label="Card type" items={TYPES} value={type} on={setType} /><Tabs label="Elixir" items={COSTS} value={cost} on={setCost} /></div>
      <ul>
        {list ? list.map(c => (
          <li key={c.id}>
            <button type="button" aria-pressed={picked.has(c.id)} title={c.name} aria-label={`${c.name}, ${c.elixir ?? 'any'} elixir`} onClick={() => onTap(c.id)}>
              <span className="ry-c"><img src={CR.img(c.id)} alt="" width="136" height="200" loading="lazy" decoding="async" /></span><i className="yc-e">{c.elixir ?? '?'}</i>
            </button>
          </li>
        )) : Array.from({ length: 40 }, (_, i) => <li key={i}><span className="ry-c" /></li>)}
      </ul>
      {list && !list.length && <p className="yp-none">No card matches that.</p>}
    </div>
  );
}
