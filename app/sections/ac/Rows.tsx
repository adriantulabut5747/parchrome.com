// A list you only scroll through: each thing with its map, a photo of the spot, what to do, its steps and its tick. Any picture opens large.
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { withBase } from '~/shell/paths';
import { forgetScroll, Icon, matches, Missable, None, Search, Seg, useTicks, Viewer, Watch, type Clip } from '~/sections/aaa';
import type { Thing } from './Finder';
import './ac.css';
import './valhalla/resources.css';

/** One picture: its file in public/aaa/<dir>/g/, what it shows, and "top" for a person. The first two of a thing stand large at the left, the rest small under the text. */
export type Pic = readonly [file: string, alt: string, fit?: 'top'];
export type Row = Thing & { /** Next to the name: "Power 280". */ tag?: string };
/** The pictures of each row, by its id: the game's pics.json. */
export type Pics = Record<string, readonly Pic[]>;
export const srcOf = (dir: string, file: string) => `/aaa/${dir}/g/${file}.webp`;
/** Rows without a picture stand in pairs; the one left over takes the whole width. */
const wide = (l: readonly Row[], n: number, pics: Pics) => { const bare = (i: number) => !!l[i] && !pics[l[i].id]?.length; let k = 0; while (bare(n - k - 1)) k++; return k % 2 === 0 && !bare(n + 1); };

export function Rows({ game, dir = `ac/${game}`, pics, list, what, tick, video, lines = {}, watch = 'Watch it', flat }: { /** The game's folder in public/aaa: "elden-ring". */ dir?: string; /** Or an Assassin's Creed game: "odyssey" is the folder ac/odyssey. */ game?: string; pics: Pics; list: readonly Row[]; /** "standing stones": the search says it. */ what: string; /** What a tick says: "Found". */ tick?: string; video?: Omit<Clip, 'at' | 'end' | 'title'>; /** A line under the name of a group. */ lines?: Record<string, ReactNode>; watch?: string; /** One list without headings: the group stands beside the name. */ flat?: boolean }) {
  const src = (file: string) => srcOf(dir, file), picsOf = (id: string) => pics[id] ?? [];
  const t = useTicks(), [q, setQ] = useState(''), [group, setGroup] = useState(''), [left, setLeft] = useState(false), [at, open] = useState(-1);
  const groups = useMemo(() => flat ? [''] : [...new Set(list.map(x => x.group))], [list, flat]), all = useMemo(() => list.flatMap(x => pics[x.id] ?? []), [list, pics]), done = t.count(list.map(x => x.id));
  const show = list.filter(x => (!group || x.group === group) && (!left || !t.has(x.id)) && matches([x.name, x.group, x.sub, x.k, x.what, ...x.steps ?? []].join(' '), q));
  useEffect(() => { // ?q=seal, or #its-id: the pictures above it have no height of their own, so it can be found at once
    const go = () => { const word = new URLSearchParams(location.search).get('q'), e = document.getElementById(decodeURIComponent(location.hash.slice(1)) || '-'); if (e) { forgetScroll(); e.scrollIntoView(); } else if (word) setQ(word); };
    go(); addEventListener('hashchange', go); return () => removeEventListener('hashchange', go);
  }, []);
  const shot = (p: Pic, spot?: boolean) => <button key={p[0]} type="button" className="ac-maps-pic" data-spot={spot || undefined} data-top={p[2] === 'top' || undefined} aria-label={'Open picture: ' + p[1]} onClick={() => open(all.indexOf(p))}><img src={withBase(src(p[0]))} alt="" loading="lazy" decoding="async" /></button>;
  return (
    <div className="va-rows">
      {list.length > 7 && <div className="aa-tools"><Search what={`${list.length} ${what}`} value={q} set={setQ} />
        {groups.length > 1 && <Seg label="Kind" items={[['', 'All'], ...groups.map(g => [g, g] as const)]} value={group} pick={setGroup} />}</div>}
      {tick && <div className="ac-count"><b>{done}</b><span>of {list.length} {tick.toLowerCase()}</span><i aria-hidden="true"><u style={{ transform: `scaleX(${done / list.length})` }} /></i>
        <button type="button" role="switch" aria-checked={left} onClick={() => setLeft(!left)}><Icon n={left ? 'check' : 'hide'} />{left ? 'Showing what is left' : 'Show what is left'}</button></div>}
      {groups.map(g => { const in_ = show.filter(x => flat || x.group === g), of = list.filter(x => x.group === g); return in_.length > 0 && (
        <section key={g} aria-label={g || what}>
          {groups.length > 1 && <header><h3>{g}{tick && <small>{t.count(of.map(x => x.id))} of {of.length}</small>}</h3>{lines[g] && <p>{lines[g]}</p>}</header>}
          <ol className="ac-maps" data-two>{in_.map((x, n) => { const has = !!tick && t.has(x.id), [one, two, ...more] = picsOf(x.id), clip = typeof x.at === 'object' ? x.at : x.at != null && video ? { ...video, at: x.at, title: x.name } : undefined; return (
            <li key={x.id} id={x.id} className="aa-box" data-done={has || undefined} data-bare={one ? undefined : wide(in_, n, pics) ? 'wide' : ''}>
              {one && shot(one)}{two && shot(two, true)}
              {tick ? <button type="button" className="aa-tick" aria-pressed={has} aria-label={`${tick}: ${x.name}`} onClick={() => t.toggle(x.id)}><Icon n="check" /></button> : <span />}
              <div className="ac-maps-t"><h3>{x.name}{(x.tag || flat) && <em>{x.tag ?? x.group}</em>}</h3>{x.sub && <p className="ac-maps-at">{x.sub}</p>}{x.what && <p>{x.what}</p>}
                {x.steps && <ol className="va-steps">{x.steps.map((s, i) => s && <li key={i}><span>{s}</span></li>)}</ol>}{x.warn && <Missable title={x.warn[0]}>{x.warn[1]}</Missable>}
                {x.facts && <dl>{x.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}{x.more}
                {more.length > 0 && <ul className="va-shots">{more.map(p => <li key={p[0]}>{shot(p)}<small>{p[1]}</small></li>)}</ul>}
                {clip && <Watch clip={clip}>{watch}</Watch>}</div>
            </li>); })}</ol>
        </section>); })}
      {!show.length && <None clear={() => { setQ(''); setGroup(''); setLeft(false); }}>{left && !q && !group ? 'Nothing left. You have them all.' : 'Nothing fits that.'}</None>}
      {all.length > 0 && <Viewer pics={all.map(p => ({ src: src(p[0]), alt: p[1] }))} at={at} set={open} />}
    </div>
  );
}
