// The save check: what is done and what is still missing. On a PC the visitor picks the save file and `read` works it out on
// their own device (nothing is ever sent anywhere); everybody else ticks by hand. The ticks are the same ones the map and
// the puzzle cards use, under the same ids.
import { useMemo, useRef, useState, type ReactNode } from 'react';
import { withBase } from '~/shell/paths';
import { useTicks } from './store';
import { Fold, Icon, Key, matches, None, Search, Seg, to } from './ui';

export interface SaveItem { id: string; name: string; /** Where or how, in one line. */ how?: ReactNode; /** Its pin or its guide. */ href?: string }
export interface SaveGroup { id: string; name: string; /** The address of a small picture beside its name. */ icon?: string; sub?: string; items: readonly SaveItem[]; /** True when the save file can't tell: this group is always by hand. */ byHand?: boolean }
export interface SaveRead { /** "74.2% complete, Sept 3" */ title: string; facts?: readonly (readonly [string, string])[]; /** Ids of everything done. */ done: readonly string[]; /** What it could not read, in plain words. */ note?: string; /** Several characters in one file: a button for each. `at` is the one shown now. */ who?: readonly { name: string; read: () => SaveRead | Promise<SaveRead> }[]; at?: number }
export interface SaveCheckProps {
  groups: readonly SaveGroup[];
  /** Reads a save. Throw an Error with a sentence for the visitor when the file is not one. Leave it out and the page is by hand only. */ read?: (file: File) => Promise<SaveRead>;
  /** For the file picker: ".sl2" */ accept?: string; /** Which file to pick and where it is. */ where?: ReactNode;
  /** Said when there is no `read`: why this game's saves can't be read. */ why?: ReactNode; /** A list of its own, apart from the map's ticks. */ store?: string;
  /** For very long lists: a group's rows are drawn once it is opened, a hundred at a time. */ lazy?: boolean;
}
export function SaveCheck({ groups, read, accept, where, why, store, lazy }: SaveCheckProps) {
  const t = useTicks(store), pick = useRef<HTMLInputElement>(null);
  const [got, setGot] = useState<SaveRead | null>(null), [bad, setBad] = useState(''), [busy, setBusy] = useState(false), [over, setOver] = useState(false);
  const [show, setShow] = useState<'miss' | 'all'>('all'), [q, setQ] = useState('');
  const all = useMemo(() => [...new Set(groups.flatMap(g => g.items.map(x => x.id)))], [groups]), done = t.count(all);
  const take = async (file?: File | null) => {
    if (!file || !read) return;
    await apply(() => read(file));
    if (pick.current) pick.current.value = '';
  };
  const apply = async (get: () => SaveRead | Promise<SaveRead>) => {
    setBusy(true); setBad('');
    try {
      const r = await get(), auto = new Set(groups.filter(g => !g.byHand).flatMap(g => g.items.map(x => x.id))), has = new Set(r.done);
      t.remove([...auto].filter(id => !has.has(id))); t.add(r.done.filter(id => auto.has(id)));
      setGot(r); setShow('miss');
    } catch (e) { setGot(null); setBad(e instanceof Error && e.message ? e.message : 'This file could not be read.'); }
    setBusy(false);
  };
  const list = groups.map(g => ({ g, items: g.items.filter(x => (show === 'all' || !t.has(x.id)) && matches(x.name + ' ' + g.name, q)) })).filter(x => x.items.length);
  return (
    <div className="aa-save">
      <div className={'aa-box aa-save-top' + (over ? ' is-over' : '')} {...(read && { onDragOver: (e: React.DragEvent) => { e.preventDefault(); setOver(true); }, onDragLeave: () => setOver(false), onDrop: (e: React.DragEvent) => { e.preventDefault(); setOver(false); take(e.dataTransfer.files[0]); } })}>
        <div className="aa-save-n"><b>{done.toLocaleString('en-US')}</b><span>of {all.length.toLocaleString('en-US')} done</span><i aria-hidden="true"><u style={{ transform: `scaleX(${all.length ? done / all.length : 0})` }} /></i></div>
        {read ? <div className="aa-save-pick">
          <input ref={pick} type="file" accept={accept} hidden onChange={e => take(e.target.files?.[0])} />
          <Key red icon="file" disabled={busy} onClick={() => pick.current!.click()}>{busy ? 'Reading' : got ? 'Pick another save' : 'Pick your save file'}</Key>
          <p>It is read on this device and never uploaded. On a console, tick by hand below.</p>
          {where && <div className="aa-save-w">{where}</div>}
        </div> : why && <p className="aa-save-why">{why}</p>}
        <div aria-live="polite">{bad && <p className="aa-save-bad"><Icon n="warn" />{bad}</p>}
          {got && <div className="aa-save-got">{got.who && got.who.length > 1 && <Seg label="Character" items={got.who.map((w, i) => [String(i), w.name] as const)} value={String(got.at ?? 0)} pick={i => apply(got.who![+i].read)} />}<h3>{got.title}</h3>{got.facts && <dl>{got.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}{got.note && <p>{got.note}</p>}</div>}</div>
      </div>
      <div className="aa-tools"><Search what="the checklist" value={q} set={setQ} /><Seg label="Show" items={[['all', 'Everything'], ['miss', 'Only what I miss']] as const} value={show} pick={setShow} /></div>
      {list.map(({ g, items }) => <Group key={g.id} g={g} items={items} t={t} open={!!q} lazy={lazy} />)}
      {!list.length && <None clear={() => { setQ(''); setShow('all'); }}>{q ? 'Nothing on the list fits that.' : 'Nothing is missing. You have done it all.'}</None>}
    </div>
  );
}
const PART = 100;
function Group({ g, items, t, open, lazy }: { g: SaveGroup; items: readonly SaveItem[]; t: ReturnType<typeof useTicks>; open: boolean; lazy?: boolean }) {
  const [seen, setSeen] = useState(false), [most, setMost] = useState(PART);
  const ids = g.items.map(x => x.id), n = t.count(ids), rows = !lazy ? items : seen || open ? items.slice(0, most) : [];
  return (
    <Fold id={'save-' + g.id} title={g.icon ? <span className="aa-fold-i"><img src={withBase(g.icon)} alt="" loading="lazy" decoding="async" />{g.name}</span> : g.name} sub={g.sub} open={open} onOpen={lazy ? () => setSeen(true) : undefined} end={<span className="aa-save-c"><b>{n}</b>/{ids.length}</span>}>
      <ul className="aa-list">{rows.map(x => (
        <li key={x.id} className={t.has(x.id) ? 'is-done' : ''}>
          <button type="button" className="aa-tick" aria-pressed={t.has(x.id)} aria-label={x.name} onClick={() => t.toggle(x.id)}><Icon n="check" /></button>
          <span><b>{x.name}</b>{x.how && <small>{x.how}</small>}</span>
          {x.href && <a className="aa-go" aria-label={'Show ' + x.name} {...to(x.href)}><Icon n={x.href.includes('/map') ? 'pin' : 'go'} /></a>}
        </li>
      ))}</ul>
      {lazy && rows.length > 0 && items.length > most && <button type="button" className="aa-link" onClick={() => setMost(m => m + PART)}>Show {Math.min(PART, items.length - most)} more of {items.length - most}</button>}
      <button type="button" className="aa-link" onClick={() => (n === ids.length ? t.remove(ids) : t.add(ids))}>{n === ids.length ? 'Clear this list' : 'Tick them all'}</button>
    </Fold>
  );
}
