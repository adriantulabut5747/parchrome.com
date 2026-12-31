// Everything of one kind in the game's own pictures, with a search and a filter: as open cards that say it all, or as a wall
// where a tap opens a sheet with the numbers. The tick is the same one as on the map and in Save Check.
import { useEffect, useState, type ReactNode } from 'react';
import { Cover, Icon, Key, mapLink, matches, None, Search, Seg, Sheet, to, useSpoilers, useTicks } from '~/sections/aaa';
import { HK } from './data';
import { Art } from './HkPage';

export interface Thing { id: string; name: string; /** Its heading on the wall, and what the filter goes by. */ group: string; /** A picture under another name than its id. */ art?: string; /** Small words under the name: "2 notches". */ tags?: readonly string[]; /** A small line under its name on the wall. */ note?: string; text?: ReactNode; where?: ReactNode; needs?: ReactNode; gets?: ReactNode; /** The pin to open, when it is not its own. */ pin?: string; /** Shut until spoilers are on: name, picture and place. */ hush?: boolean; href?: readonly [name: string, href: string]; also?: string }
interface Props { things: readonly Thing[]; /** "bosses", for the search. */ what: string; /** The tick's word. None = nothing to tick. */ done?: string; round?: boolean; /** Cards that say everything, nothing to tap open. Their text comes in paragraphs, and `extra` brings the key for the tick. */ open?: boolean; /** Nothing on the map. */ noMap?: boolean; /** One more key on a thing. */ extra?: (t: Thing) => ReactNode }

/** A whole group that is still hidden, in one box. */
export const Shut = ({ what, show }: { what: string; show: () => void }) => <div className="aa-box hk-shut"><Cover /><div><h4>{what}</h4><p>Their names and places give away part of the story.</p></div><Key icon="eye" onClick={show}>Show them</Key></div>;

export function Wall({ things, what, done, round, open: cards, noMap, extra }: Props) {
  const t = useTicks(), [all] = useSpoilers(), [shown, show] = useState<readonly string[]>([]), [q, setQ] = useState(''), [group, setGroup] = useState(''), [left, setLeft] = useState(false), [on, pick] = useState(''), [sheet, setSheet] = useState(false);
  const shut = (c: Thing) => !!c.hush && !all && !shown.includes(c.id), groups = [...new Set(things.map(c => c.group))];
  const open = (id: string) => { pick(id); setSheet(true); };
  useEffect(() => { if (cards) return; // #ss-boss-lace opens the sheet of that boss
    const go = () => { const id = location.hash.slice(1); if (things.some(c => c.id === id)) open(id); };
    go(); addEventListener('hashchange', go); return () => removeEventListener('hashchange', go);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const list = things.filter(c => (!group || c.group === group) && (!left || !t.has(c.id)) && matches((shut(c) ? [c.group] : [c.name, c.group, c.also, ...(c.tags ?? []), typeof c.where === 'string' ? c.where : '']).join(' '), q));
  const it = list.find(c => c.id === on), n = things.filter(c => t.has(c.id)).length;
  const face = (c: Thing) => <span className={'hk-face' + (round ? ' is-round' : '')}>{shut(c) ? <Cover /> : <Art id={c.art ?? c.id} />}</span>, tags = (c: Thing) => [c.group, ...(c.tags ?? [])].filter(x => x.toLowerCase() !== what);
  const keys = (c: Thing, small?: boolean) => <>{!noMap && <Key small={small} icon="pin" href={mapLink(HK, c.pin ?? c.id)}>Map</Key>}{extra?.(c)}{c.href && <a className="aa-link" {...to(c.href[1])}>{c.href[0]}<Icon n="go" /></a>}</>;
  const secret = (c: Thing, small?: boolean) => <><p>Its name and its place give away part of the story.</p><Key small={small} icon="eye" onClick={() => show(s => [...s, c.id])}>Show it</Key></>, only = (c: Thing) => (c.group === 'Act 3' || c.tags?.includes('Act 3') ? 'Only in Act 3' : 'From the end of the story');
  const card = (c: Thing) => <li key={c.id} id={c.id} className={'aa-box' + (done && t.has(c.id) ? ' is-done' : '')}>{face(c)}<div>{shut(c) ? <><h4>{only(c)}</h4>{secret(c, true)}</> : <>
    <h4>{c.name}{(c.tags ?? []).map(x => <i key={x}>{x}</i>)}</h4>{c.text}{c.where && <p className="hk-way"><b>Where:</b> {c.where}</p>}{c.needs && <p className="hk-way"><b>You need:</b> {c.needs}</p>}<footer>{keys(c, true)}</footer></>}</div></li>;
  const panel = it && (shut(it) ? <div className="hk-tell is-shut" key={it.id}>{face(it)}<h3>{only(it)}</h3>{secret(it)}</div> : (
    <div className="hk-tell" key={it.id} data-g={it.group}>
      {face(it)}<h3>{it.name}</h3><p className="hk-tags">{tags(it).map(x => <span key={x} className="aa-tag">{x}</span>)}</p>
      {it.text && <div className="hk-say">{it.text}</div>}<footer>{keys(it)}</footer>
    </div>
  ));
  return (
    <div className="hk-wall">
      <div className="aa-tools"><Search what={`${things.length} ${what}`} value={q} set={setQ} />{groups.length > 1 && <Seg label="Which ones" items={[['', 'All'], ...groups.map(g => [g, g] as const)]} value={group} pick={setGroup} />}{done && <Key className="hk-left" pressed={left} onClick={() => setLeft(!left)}>{left ? 'Show all' : 'Only what is left'}<b className="hk-n">{n}/{things.length}</b></Key>}</div>
      {list.length ? <div className="hk-groups" key={group}>{groups.map(g => { const mine = list.filter(c => c.group === g); return mine.length > 0 && (
        <section key={g} data-g={g}>{groups.length > 1 && <h3>{g}</h3>}
          {mine.length > 1 && mine.every(shut) ? <Shut what={`${mine.length} more ${what}`} show={() => show(s => [...s, ...mine.map(c => c.id)])} /> : cards ? <ul className="hk-bag is-short">{mine.map(card)}</ul> : <ul className={'hk-grid' + (round ? ' is-round' : '')}>{mine.map(c => <li key={c.id}><button type="button" id={c.id} onClick={() => open(c.id)}>{face(c)}<span className="hk-name">{shut(c) ? 'Hidden' : c.name}{c.note && !shut(c) && <small key={c.note}>{c.note}</small>}</span></button></li>)}</ul>}
        </section>); })}</div> : <None clear={() => { setQ(''); setGroup(''); setLeft(false); }}>{left && !q && !group ? 'Nothing left. You have all of them.' : 'Nothing fits that.'}</None>}
      {!cards && <Sheet open={sheet && !!it} close={() => setSheet(false)} label={!it || shut(it) ? 'Hidden' : it.name}>{panel}</Sheet>}
    </div>
  );
}
