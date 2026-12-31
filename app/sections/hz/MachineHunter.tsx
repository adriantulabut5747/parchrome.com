// The Machine Hunter of both games: one machine big, with everything to do about it, and under it a wall with a picture of every machine.
// Picking the element you carry sorts the wall by how good that element is. Pictures: public/aaa/horizon/<game>/m/<id>.webp, and -s for the wall.
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { forgetScroll, Icon, isCalm, Key, matches, None, Search, Section, Seg, Watch } from '~/sections/aaa';
import { withBase } from '~/shell/paths';
import type { HzId } from './core';
import { cansOf, idOf, lineOf, partOf, wordsOf, worth, type El, type Machine, type Words } from './hunter';

/** A part some upgrade asks for, and what to do about it. `off`: it has to be shot off, so it belongs to the parts to shoot. */
export interface Keep { at: string; text: string; off: boolean }
export interface Drop { n: string; text?: string }
type Row = { n: string; text?: string; tag?: string; keep?: string };

const Els = ({ w, of, none }: { w: Words; of: string; none: string }) => (of ? <span className="hz-els">{[...of].map((x, i) => <i key={x} data-el={x}>{wordsOf(w, of)[i]}</i>)}</span> : <em>{none}</em>);
const Rows = ({ title, rows }: { title: string; rows: Row[] }) => (rows.length ? <section className="hz-rows"><h4>{title}</h4><ul>{rows.map(r => (
  <li key={r.n}><b>{r.n}{r.tag && <span className="aa-tag">{r.tag}</span>}</b>{r.text && <p>{r.text}</p>}{r.keep && <p className="hz-keepit">{r.keep}</p>}</li>))}</ul></section> : null);

export interface HunterProps {
  game: HzId; list: readonly Machine[]; w: Words; video: { id: string; by: string }; sub: string; /** The machine it opens on. */ first: string;
  keep?: (m: Machine) => Keep[]; /** What is in the body: names alone, or each with how to get it. */ drops: (m: Machine) => Drop[]; /** Under the drops. */ after?: (m: Machine) => ReactNode;
}
export function MachineHunter({ game, list, w, video, sub, first, keep, drops, after }: HunterProps) {
  const [on, setOn] = useState(idOf(first)), [q, setQ] = useState(''), [el, setEl] = useState<El | ''>(''), top = useRef<HTMLElement>(null), wall = useRef<HTMLDivElement>(null);
  const word = el && w.el[el]!, els = (Object.keys(w.el) as El[]).filter(x => list.some(m => m.kinds.some(k => k.weak.includes(x))));
  const m = list.find(x => idOf(x.n) === on) ?? list[0], src = (id: string, s = '') => withBase(`/aaa/horizon/${game}/m/${id}${s}.webp`);
  const show = useMemo(() => list.filter(x => matches([x.n, x.k, x.over, ...x.kinds.map(k => k.n), ...(x.stop ?? []), ...(x.gun ?? []), ...drops(x).map(d => d.n)].join(' '), q)), [list, q, drops]);
  const groups = (el ? [`Weak to ${word.toLowerCase()}`, `${word} blows up a canister`, `${word} works as usual`, `${word} does little`] : ['']).map((name, i) => ({ name, in_: el ? show.filter(x => worth(x, el) === i) : show })).filter(g => g.in_.length);
  const row = groups.length ? groups.flatMap(g => g.in_) : list, at = Math.max(0, row.indexOf(m)), step = (n: number) => setOn(idOf(row[(at + n + row.length) % row.length].n));
  const pick = (id: string) => { setOn(id); top.current?.scrollIntoView({ behavior: isCalm() ? 'auto' : 'smooth', block: 'start' }); };
  // #thunderjaw or ?q=thunderjaw opens the page on that machine
  useEffect(() => {
    const go = () => { const want = decodeURIComponent(location.hash.slice(1)) || idOf(new URLSearchParams(location.search).get('q') ?? ''), hit = want && list.find(x => idOf(x.n) === want); if (hit) { forgetScroll(); setOn(idOf(hit.n)); top.current?.scrollIntoView(); } };
    go(); addEventListener('hashchange', go); return () => removeEventListener('hashchange', go);
  }, [list]);

  const many = m.kinds.length > 1, cans = cansOf(m), parts = keep?.(m) ?? [], loot = drops(m);
  const stop: Row[] = [...(m.gun ?? []).map(n => ({ n, tag: 'Pick it up and use it' })), ...(m.stop ?? []).map(n => ({ n }))].map(r => ({ ...r, text: partOf(w, m.n, r.n), keep: parts.find(p => p.at === r.n)?.text }));
  for (const p of parts) if (p.off && !stop.some(r => r.n === p.at)) stop.push({ n: p.at, text: partOf(w, m.n, p.at), keep: p.text });
  return (
    <Section id="machines" title="Pick a machine" sub={sub}>
      <article className="aa-box hz-big" ref={top} aria-live="polite">
        <div className="hz-big-1">
          <img key={m.n} src={src(idOf(m.n))} alt={`${m.n} in the game`} width={1280} height={720} decoding="async" />
          <div>
            <h3>{m.n}</h3>
            <table className="hz-kinds"><thead><tr>{many && <th scope="col">Kind</th>}<th scope="col">Hit it with</th><th scope="col">Not with</th></tr></thead>
              <tbody>{m.kinds.map(k => <tr key={k.n}>{many && <th scope="row">{k.n}{k.one && ' *'}</th>}<td><Els w={w} of={k.weak} none="Nothing special" /></td><td><Els w={w} of={k.strong} none="Nothing to avoid" /></td></tr>)}</tbody></table>
            {m.kinds.some(k => k.one) && <p className="aa-note">* Only one source names what this kind is weak to. Scan it before you spend ammo.</p>}
            <dl><dt>Override</dt><dd>{m.over ? `${m.over}.` : 'You can’t.'}</dd></dl>
            <footer>{m.at !== undefined && <Watch clip={{ ...video, at: m.at, title: m.n }}>Watch the fight</Watch>}<Key small onClick={() => wall.current?.scrollIntoView({ behavior: isCalm() ? 'auto' : 'smooth', block: 'start' })}>All machines</Key><span><button type="button" aria-label="The machine before" onClick={() => step(-1)}><Icon n="chev" /></button><em>{at + 1} of {row.length}</em><button type="button" aria-label="The next machine" onClick={() => step(1)}><Icon n="chev" /></button></span></footer>
          </div>
        </div>
        <div className="hz-big-2">
          <Rows title="Shoot these first" rows={stop} />
          {(cans.length > 0 || !!m.spots) && <div>
            {cans.length > 0 && <section className="hz-rows is-cans"><h4>Blow these up</h4><ul>{cans.map(c => <li key={c.el}><b>{w.can[c.el]}{c.who && <small>{c.who}</small>}</b><span className="hz-els"><i data-el={c.el}>{w.el[c.el]} arrow</i></span></li>)}</ul></section>}
            <Rows title="Where it hurts most" rows={(m.spots ?? []).map(n => ({ n, text: w.spots[`${m.n} ${n}`] ?? w.spots[n] }))} />
          </div>}
          <div>
            {loot.some(d => d.text) ? <Rows title="What is in its body" rows={loot} /> : loot.length > 0 && <section className="hz-rows"><h4>What it can drop</h4><p className="hz-loot">{loot.map(d => <span key={d.n}>{d.n}</span>)}</p></section>}
            {after?.(m)}
          </div>
        </div>
      </article>
      <div className="aa-tools hz-find" ref={wall}>
        <Search what={`${list.length} machines or a part`} value={q} set={setQ} />
        <div className="hz-carry"><b>I have</b><Seg label="The element you carry" items={[['', 'Anything'], ...els.map(x => [x, w.el[x]!] as const)]} value={el} pick={setEl} /></div>
      </div>
      {groups.map(g => (
        <section key={g.name} className="hz-sort" aria-label={g.name || 'All machines'}>
          {g.name && <h3>{g.name}<small>{g.in_.length}</small></h3>}
          <ul className="hz-wall">{g.in_.map(x => { const id = idOf(x.n), hot = el && x.kinds.some(k => k.weak.includes(el)) ? el : ''; return (
            <li key={id}><button type="button" aria-pressed={x === m} onClick={() => pick(id)}><img src={src(id, '-s')} alt="" width={480} height={270} loading="lazy" decoding="async" /><b>{x.n}</b>
              <small className="hz-els">{[...(hot || x.kinds[0].weak)].map(k => <i key={k} data-el={k} />)}<span>{lineOf(x, w, el) || `Weak to ${word.toLowerCase()}`}</span></small></button></li>); })}</ul>
        </section>
      ))}
      {!show.length && <None clear={() => setQ('')}>No machine or part fits that.</None>}
    </Section>
  );
}
