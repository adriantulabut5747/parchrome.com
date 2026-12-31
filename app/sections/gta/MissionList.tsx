// The story of GTA IV or San Andreas: every mission in the order you play it, with its picture, what it opens and what it pays. A hard one has its steps right there.
import { useMemo, useState } from 'react';
import { Icon, matches, None, Search, Spoiler, to, useTicks, Watch } from '~/sections/aaa';
import { withBase } from '~/shell/paths';
import '../ac/valhalla/resources.css';

export interface Told { id: string; name: string; by: string; does: string; pay?: string; /** What you can do from now on. */ opens?: string; tip?: string; /** Only starts between these hours. */ when?: string; /** The story goes on without it. */ side?: boolean; /** Its choice on the Choices page. */ choice?: string; how?: { yt: string; trick: string; steps: readonly string[]; first?: string; /** What each picture beside the steps shows: public/aaa/<game>/hard/<mission>-1.webp and on. */ shots?: readonly string[] } }
/** `parts`: the heading and its missions, in order. `hush`: the part whose names give the end away. */
export function MissionList({ game, parts, hush }: { game: string; parts: readonly (readonly [string, readonly Told[]])[]; hush?: string }) {
  const t = useTicks(), [q, setQ] = useState(''), all = useMemo(() => parts.flatMap(p => p[1]), [parts]), got = t.count(all.map(m => m.id)), num = useMemo(() => new Map(all.map((m, i) => [m.id, i + 1])), [all]);
  const row = (m: Told) => { const done = t.has(m.id); return (
    <li key={m.id} id={m.id} data-done={done || undefined}>
      <button type="button" className="aa-tick" aria-pressed={done} aria-label={`Done: ${m.name}`} onClick={() => t.toggle(m.id)}><Icon n="check" /></button>
      <i>{num.get(m.id)}</i>
      <img src={withBase(`/aaa/${game}/m/${m.id.slice(2)}.webp`)} alt="" width="640" height="360" loading="lazy" decoding="async" />
      <div><h4>{m.name}</h4><p><span>{m.by}.</span> {m.does}</p>{m.when && <em>Only starts from {m.when}.</em>}{m.tip && <em>{m.tip}</em>}</div>
      <p className="gm-opens">{m.opens && <><small>Opens</small>{m.opens}</>}{!m.opens && m.side && <><small>For 100%</small>Not needed for the story</>}{m.choice && <a className="aa-link" {...to(`/${game}/choices#${m.choice}`)}>A choice<Icon n="go" /></a>}</p>
      <strong>{m.pay}</strong>
      {m.how && <div className="gm-how"><p>{m.how.trick}</p><ol className="va-steps">{m.how.steps.map(s => <li key={s}><span>{s}</span></li>)}</ol>
        {!!m.how.shots?.length && <ul>{m.how.shots.map((c, i) => <li key={c}><img src={withBase(`/aaa/${game}/hard/${m.id.slice(2)}-${i + 1}.webp`)} alt="" width="640" height="360" loading="lazy" decoding="async" /><small>{c}</small></li>)}</ul>}
        <div>{m.how.first && <p>Before you start: {m.how.first}</p>}<Watch clip={{ id: m.how.yt, by: 'GTA Series Videos', title: m.name + ', played through' }}>Watch it</Watch></div></div>}
    </li>
  ); };
  const show = parts.map(([p, rows]) => [p, rows.filter(m => matches([m.name, m.by, m.opens, p === hush ? '' : m.does].join(' '), q))] as const).filter(p => p[1].length);
  return (
    <div className="gm">
      <div className="aa-tools"><Search what={all.length + ' missions'} value={q} set={setQ} /></div>
      <div className="ac-count"><b>{got}</b><span>of {all.length} done</span><i aria-hidden="true"><u style={{ transform: `scaleX(${got / all.length})` }} /></i></div>
      {show.map(([p, rows]) => { const list = <ol className="aa-box">{rows.map(row)}</ol>; return <section key={p} aria-label={p}><h3>{p}<small>{t.count(rows.map(m => m.id))} of {rows.length}</small></h3>{p === hush ? <Spoiler what="The names of the last three">{list}</Spoiler> : list}</section>; })}
      {!show.length && <None clear={() => setQ('')}>No mission fits that.</None>}
    </div>
  );
}
