// Places of the map as cards: search, a filter, a tick that is the same one as on the map, and a way to the pin.
import { useMemo, useState, type ReactNode } from 'react';
import { Icon, mapLink, matches, None, Search, Seg, Shot, to, useSpoilers, useTicks } from '~/sections/aaa';
import { HK } from './data';

export interface Card { id: string; name: string; /** What the filter goes by. */ tag: string; /** A second word beside the name: "2 notches". */ note?: string; text?: ReactNode; where?: ReactNode; needs?: ReactNode; gets?: ReactNode; /** The pin to open, when it is not the card's own. */ pin?: string; /** All of it behind the spoiler switch, name and place too. */ hush?: boolean; href?: readonly [name: string, href: string]; also?: string }
const ORDER = ['Act 1', 'Act 2', 'Act 3', 'Sea of Sorrow'];
export function Cards({ cards, what, done = 'Done', all = 'All', plain }: { cards: readonly Card[]; what: string; /** The tick's word: "Beaten". */ done?: string; all?: string; /** No pins to open. */ plain?: boolean }) {
  const t = useTicks(), [all3] = useSpoilers(), [shown, show] = useState<readonly string[]>([]), [q, setQ] = useState(''), [tag, setTag] = useState(''), [open, setOpen] = useState(false);
  const tags = useMemo(() => [...new Set(cards.map(c => c.tag))].sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b)), [cards]);
  const shut = (c: Card) => !!c.hush && !all3 && !shown.includes(c.id);
  const list = cards.filter(c => (!tag || c.tag === tag) && (!open || !t.has(c.id)) && matches((shut(c) ? [c.tag] : [c.name, c.tag, c.note, c.also, typeof c.where === 'string' ? c.where : '']).join(' '), q));
  const n = cards.filter(c => t.has(c.id)).length, clear = () => { setQ(''); setTag(''); setOpen(false); };
  return (
    <div className="hk-cards">
      <div className="aa-tools"><Search what={`${cards.length} ${what}`} value={q} set={setQ} /><button type="button" className="aa-key" aria-pressed={open} onClick={() => setOpen(!open)}>Hide what I have<b className="hk-n">{n}/{cards.length}</b></button></div>
      {tags.length > 1 && <Seg className="hk-tags" label="Which ones" items={[['', all], ...tags.map(x => [x, x] as const)]} value={tag} pick={setTag} />}
      {list.length ? <ul className="hk-list">{list.map(c => (shut(c) ? (
        <li key={c.id} id={c.id} className="aa-box is-shut"><header><h3>{c.tag === 'Act 3' ? 'Only in Act 3' : 'From the end of the story'}</h3></header><p>The name and the place give away part of the story.</p><footer><button type="button" className="aa-key is-small" onClick={() => show(s => [...s, c.id])}><Icon n="eye" />Show it</button></footer></li>
      ) : (
        <li key={c.id} id={c.id} className={'aa-box' + (t.has(c.id) ? ' is-done' : '')}>
          <header><h3>{c.name}</h3>{c.note && <small className="aa-tag">{c.note}</small>}<button type="button" className="aa-tick" aria-pressed={t.has(c.id)} aria-label={`${done}: ${c.name}`} onClick={() => t.toggle(c.id)}><Icon n="check" /></button></header>
          <Shot name={c.id} alt={c.name} />
          {c.text && <p>{c.text}</p>}
          <dl>{c.where && <div><dt>Where</dt><dd>{c.where}</dd></div>}{c.needs && <div><dt>You need</dt><dd>{c.needs}</dd></div>}{c.gets && <div><dt>You get</dt><dd>{c.gets}</dd></div>}</dl>
          {(!plain || c.href) && <footer>{!plain && <a className="aa-key is-small" {...to(mapLink(HK, c.pin ?? c.id))}><Icon n="pin" />Map</a>}{c.href && <a className="aa-key is-small" {...to(c.href[1])}>{c.href[0]}<Icon n="go" /></a>}</footer>}
        </li>
      )))}</ul> : <None clear={clear}>{open && !q && !tag ? 'You have all of them.' : 'Nothing fits that.'}</None>}
    </div>
  );
}
