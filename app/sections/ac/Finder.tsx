// Pick one, see the answer: the list with its ticks at the left; the video from the exact second, the answer and the steps at the
// right, where they stay while the list scrolls. On a phone the answer slides up over the list. Used by most Assassin's Creed pages.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { forgetScroll, Icon, Key, matches, Missable, None, Search, Seg, Sheet, Steps, useTicks, VideoAt, type Clip, type Step } from '~/sections/aaa';

export interface Thing {
  /** Kept with the visitor's ticks: never rename one. */ id: string; name: string;
  /** Its heading in the list, and a key of the filter: "Karkh". */ group: string; /** The line under its name. */ sub?: string;
  /** The second in the page's video, or a video of its own. */ at?: number | Clip;
  /** The answer, first. */ what: ReactNode; steps?: readonly Step[]; /** Short facts: ["You get", "Zanj Uprising Sword"]. */ facts?: readonly (readonly [string, ReactNode])[];
  /** What can go wrong or be lost. */ warn?: readonly [title: string, text: string]; /** More words the search finds it by. */ k?: string; /** Anything of its own under the answer. */ more?: ReactNode;
}
export interface FinderProps {
  list: readonly Thing[]; /** "gear chests" */ what: string; /** The page's video, for things that only name a second. */ video?: Omit<Clip, 'at' | 'end' | 'title'>;
  /** What a tick says: "Found". Leave it out for a list nobody ticks off. */ tick?: string; /** The word for all groups. */ all?: string; /** The name of the filter. */ by?: string;
}

const clipOf = (x: Thing, video: FinderProps['video']): Clip | undefined => (typeof x.at === 'object' ? x.at : x.at != null && video ? { ...video, at: x.at, title: x.name } : undefined);

export function Answer({ x, video, playing, play, tick, step, n, of, one }: { x: Thing; /** The whole list is one group, which goes without saying. */ one: boolean; playing: boolean; play: () => void; step: (by: 1 | -1) => void; n: number; of: number } & Pick<FinderProps, 'video' | 'tick'>) {
  const t = useTicks(), done = t.has(x.id), clip = clipOf(x, video);
  return (
    <article className="ac-answer" aria-live="polite">
      <header className="ac-answer-t">
        <small>{[!one && x.group, x.sub].filter(Boolean).join(' · ')}</small><h3>{x.name}</h3>
        <div className="ac-answer-a">{x.what}</div>
        {x.warn && <Missable title={x.warn[0]}>{x.warn[1]}</Missable>}
      </header>
      {clip && <div onClickCapture={play}><VideoAt key={clip.id + clip.at} {...clip} auto={playing} /></div>}
      <div className="ac-answer-t">
        {x.steps && <Steps steps={x.steps} />}
        {x.facts && <dl>{x.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
        {x.more}
      </div>
      <footer>
        {tick && <Key className={done ? 'is-done' : ''} icon="check" pressed={done} onClick={() => t.toggle(x.id)}>{tick}</Key>}
        <span><button type="button" aria-label="The one before" onClick={() => step(-1)}><Icon n="chev" /></button><em>{n} of {of}</em><button type="button" aria-label="The next one" onClick={() => step(1)}><Icon n="chev" /></button></span>
      </footer>
    </article>
  );
}

export function Finder({ list, what, video, tick, all = 'All', by = 'Where' }: FinderProps) {
  const t = useTicks(), [q, setQ] = useState(''), [picked, setGroup] = useState(''), [left, setLeft] = useState(false), [on, pick] = useState(list[0].id), [open, setOpen] = useState(false), [playing, play] = useState(false);
  const side = useRef<HTMLDivElement>(null), groups = [...new Set(list.map(x => x.group))], group = groups.includes(picked) ? picked : '', done = t.count(list.map(x => x.id));
  const show = list.filter(x => (!group || x.group === group) && (!left || !t.has(x.id)) && matches([x.name, x.group, x.sub, x.k].join(' '), q));
  const row = show.length ? show : list, x = list.find(y => y.id === on) ?? list[0], at = Math.max(0, row.indexOf(x));
  // ?q=shield or #its-id opens the page on that thing. A row carries its own id, so the site's shell scrolls there too.
  useEffect(() => {
    const go = () => {
      const id = decodeURIComponent(location.hash.slice(1)), word = new URLSearchParams(location.search).get('q');
      const hit = list.find(y => y.id === id) ?? (word ? list.find(y => matches(y.name, word)) ?? list.find(y => matches([y.name, y.group, y.sub, y.k].join(' '), word)) : undefined);
      if (hit) { forgetScroll(); tap(hit.id); if (id) document.getElementById(hit.id)?.scrollIntoView(); } else if (word) setQ(word);
    };
    go(); addEventListener('hashchange', go); return () => removeEventListener('hashchange', go);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const tap = (id: string) => { pick(id); if (side.current && getComputedStyle(side.current).display === 'none') setOpen(true); };
  const step = (n: 1 | -1) => pick(row[(at + n + row.length) % row.length].id);
  const answer = <Answer {...{ x, video, playing, tick, step }} play={() => play(true)} n={at + 1} of={row.length} one={groups.length < 2} />;
  return (
    <div className="ac-finder">
      {list.length > 7 && <div className="aa-tools">
        <Search what={`${list.length} ${what}`} value={q} set={setQ} />
        {groups.length > 1 && groups.length < 9 && <Seg label={by} items={[['', all], ...groups.map(g => [g, g] as const)]} value={group} pick={setGroup} />}
      </div>}
      {tick && <div className="ac-count"><b>{done}</b><span>of {list.length} {tick.toLowerCase()}</span><i aria-hidden="true"><u style={{ transform: `scaleX(${done / list.length})` }} /></i>
        <button type="button" role="switch" aria-checked={left} onClick={() => setLeft(!left)}><Icon n={left ? 'check' : 'hide'} />{left ? 'Showing what is left' : 'Show what is left'}</button></div>}
      <div className="ac-finder-2">
        <div className="ac-list">
          {groups.map(g => { const in_ = show.filter(y => y.group === g); return in_.length > 0 && (
            <section key={g} aria-label={g}>
              {groups.length > 1 && <h3>{g}<small>{tick ? `${t.count(list.filter(y => y.group === g).map(y => y.id))} of ` : ''}{list.filter(y => y.group === g).length}</small></h3>}
              <ul>{in_.map(y => (
                <li key={y.id} id={y.id} data-on={y.id === x.id || undefined} data-done={(tick && t.has(y.id)) || undefined}>
                  {tick && <button type="button" className="aa-tick" aria-pressed={t.has(y.id)} aria-label={`${tick}: ${y.name}`} onClick={() => t.toggle(y.id)}><Icon n="check" /></button>}
                  <button type="button" className="ac-row" aria-pressed={y.id === x.id} onClick={() => tap(y.id)}><b>{y.name}</b>{y.sub && <small>{y.sub}</small>}<Icon n="chev" /></button>
                </li>))}
              </ul>
            </section>); })}
          {!show.length && <None clear={() => { setQ(''); setGroup(''); setLeft(false); }}>{left && !q && !group ? 'Nothing left. You have them all.' : 'Nothing fits that.'}</None>}
        </div>
        <div className="aa-box ac-side" ref={side}>{!open && answer}</div>
      </div>
      <Sheet open={open} close={() => setOpen(false)} label={x.name}>{answer}</Sheet>
    </div>
  );
}
