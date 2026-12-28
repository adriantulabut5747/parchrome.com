// A wall of the game's own pictures and a panel that tells about the one you tapped: beside the wall on a wide page, a sheet
// from below on a narrow one. The tick is the same one as on the map and in Save Check.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Icon, Key, mapLink, matches, None, Search, Seg, Sheet, to, useSpoilers, useTicks } from '~/sections/aaa';
import { HK } from './data';
import { Art } from './HkPage';

export interface Thing { id: string; name: string; /** Its heading on the wall, and what the filter goes by. */ group: string; /** A picture under another name than its id. */ art?: string; /** Small words under the name: "2 notches". */ tags?: readonly string[]; text?: ReactNode; where?: ReactNode; needs?: ReactNode; gets?: ReactNode; /** The pin to open, when it is not its own. */ pin?: string; /** Shut until spoilers are on: name, picture and place. */ hush?: boolean; href?: readonly [name: string, href: string]; also?: string }
interface Props { things: readonly Thing[]; /** "bosses", for the search. */ what: string; /** The tick's word. None = nothing to tick. */ done?: string; round?: boolean; /** Nothing on the map. */ noMap?: boolean; /** Ids with a ring round them. */ worn?: readonly string[]; /** One more key in the panel. */ extra?: (t: Thing) => ReactNode }

export function Wall({ things, what, done, round, noMap, worn = [], extra }: Props) {
  const t = useTicks(), [all] = useSpoilers(), [shown, show] = useState<readonly string[]>([]), [q, setQ] = useState(''), [group, setGroup] = useState(''), [left, setLeft] = useState(false), [on, pick] = useState(things[0].id), [sheet, setSheet] = useState(false), side = useRef<HTMLElement>(null);
  const shut = (c: Thing) => !!c.hush && !all && !shown.includes(c.id), groups = [...new Set(things.map(c => c.group))];
  const open = (id: string) => { pick(id); if (!side.current?.offsetParent) setSheet(true); };
  useEffect(() => { // #ss-tool-compass opens the page on that tool
    const go = () => { const id = location.hash.slice(1); if (things.some(c => c.id === id)) open(id); };
    go(); addEventListener('hashchange', go); return () => removeEventListener('hashchange', go);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const list = things.filter(c => (!group || c.group === group) && (!left || !t.has(c.id)) && matches((shut(c) ? [c.group] : [c.name, c.group, c.also, ...(c.tags ?? []), typeof c.where === 'string' ? c.where : '']).join(' '), q));
  const it = list.find(c => c.id === on) ?? list[0], n = things.filter(c => t.has(c.id)).length;
  const panel = it && (shut(it) ? (
    <div className="hk-tell is-shut" key={it.id}><span className={'hk-face' + (round ? ' is-round' : '')}><b>?</b></span><h3>{it.group === 'Act 3' ? 'Only in Act 3' : 'From the end of the story'}</h3><p>Its name and its place give away part of the story.</p><Key icon="eye" onClick={() => show(s => [...s, it.id])}>Show it</Key></div>
  ) : (
    <div className="hk-tell" key={it.id} data-g={it.group}>
      <span className={'hk-face' + (round ? ' is-round' : '')}><Art id={it.art ?? it.id} /></span>
      <h3>{it.name}</h3>
      <p className="hk-tags">{[it.group, ...(it.tags ?? [])].filter(x => x.toLowerCase() !== what).map(x => <span key={x} className="aa-tag">{x}</span>)}</p>
      {it.text && <div className="hk-say">{it.text}</div>}
      {(it.where || it.needs || it.gets) && <dl>{it.where && <div><dt>Where</dt><dd>{it.where}</dd></div>}{it.needs && <div><dt>You need</dt><dd>{it.needs}</dd></div>}{it.gets && <div><dt>You get</dt><dd>{it.gets}</dd></div>}</dl>}
      <footer>{extra?.(it)}{done && <Key className="hk-tick" icon="check" pressed={t.has(it.id)} onClick={() => t.toggle(it.id)}>{done}</Key>}{!noMap && <Key icon="pin" href={mapLink(HK, it.pin ?? it.id)}>Map</Key>}{it.href && <a className="aa-link" {...to(it.href[1])}>{it.href[0]}<Icon n="go" /></a>}</footer>
    </div>
  ));
  return (
    <div className="hk-wall">
      <div className="aa-tools"><Search what={`${things.length} ${what}`} value={q} set={setQ} />{groups.length > 1 && <Seg label="Which ones" items={[['', 'All'], ...groups.map(g => [g, g] as const)]} value={group} pick={setGroup} />}{done && <Key pressed={left} onClick={() => setLeft(!left)}>{left ? 'Show all' : 'Only what is left'}<b className="hk-n">{n}/{things.length}</b></Key>}</div>
      {it ? <div className="hk-two">
        <div className="hk-groups">{groups.map(g => { const mine = list.filter(c => c.group === g); return mine.length > 0 && (
          <section key={g} data-g={g}>{groups.length > 1 && <h3>{g}</h3>}
            <ul className={'hk-grid' + (round ? ' is-round' : '')}>{mine.map(c => <li key={c.id}><button type="button" id={c.id} className={(t.has(c.id) && done ? 'is-done ' : '') + (worn.includes(c.id) ? 'is-worn' : '')} aria-pressed={c === it} onClick={() => open(c.id)}><span className={'hk-face' + (round ? ' is-round' : '')}>{shut(c) ? <b>?</b> : <Art id={c.art ?? c.id} />}{done && t.has(c.id) && <i><Icon n="check" /></i>}</span><span className="hk-name">{shut(c) ? 'Hidden' : c.name}</span></button></li>)}</ul>
          </section>); })}</div>
        <aside className="aa-box hk-side" ref={side} aria-live="polite">{panel}</aside>
        <Sheet open={sheet} close={() => setSheet(false)} label={shut(it) ? 'Hidden' : it.name}>{panel}</Sheet>
      </div> : <None clear={() => { setQ(''); setGroup(''); setLeft(false); }}>{left && !q && !group ? 'Nothing left. You have all of them.' : 'Nothing fits that.'}</None>}
    </div>
  );
}
