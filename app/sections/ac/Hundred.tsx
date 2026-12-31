// Everything for 100%: how far each of the game's lists is, and every achievement with its own icon, its share of players and a tick.
// The lists use the same ticks as their own pages. achievements.json: name, what to do, share of Steam players, place in the lobby's cups.webp.
import { useState, type ReactNode } from 'react';
import { withBase } from '~/shell/paths';
import { Icon, matches, None, Search, Section, Seg, to, useTicks, Watch, type Clip } from '~/sections/aaa';
import type { AcId } from './core';

export interface Lists { name: string; href: string; ids: readonly string[]; what?: string; pic?: string }
export interface Cups { sheet: number[]; list: (string | number)[][] }
export interface Help { text: ReactNode; clip?: Clip }
const slug = (s: string) => 'a-' + s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export function Hundred({ game, lists, cups, help = {}, note }: { game: AcId; lists: readonly Lists[]; cups: Cups; /** Tips by the achievement's name. */ help?: Record<string, Help>; note?: ReactNode }) {
  const t = useTicks(), [q, setQ] = useState(''), [show, setShow] = useState<'rare' | 'easy' | 'left'>('rare');
  const all = cups.list.map(([name, what, share, x, y, s]) => ({ id: slug(name as string), name: name as string, what: what as string, share: share as number, at: [x, y, s] as number[] }));
  const row = all.filter(a => (show !== 'left' || !t.has(a.id)) && matches(a.name + ' ' + a.what, q)); if (show === 'easy') row.reverse();
  const [w, h] = cups.sheet, p = (v: number) => +(v * 100).toFixed(3) + '%', done = t.count(all.map(a => a.id));
  return (
    <>
      <Section id="lists" title="What is left to find" sub="Tick things off on their own pages and the counts here follow. Ubisoft ties a save to its owner’s account, so no site can read it for you.">
        <ul className="ac-lists">{lists.map(l => { const n = t.count([...l.ids]); return (
          <li key={l.href + l.name} data-done={n === l.ids.length || undefined}><a className="aa-box" {...to(l.href)}>{l.pic && <img src={withBase(l.pic)} alt="" loading="lazy" decoding="async" />}<b>{l.name}</b>{l.what && <small>{l.what}</small>}<span><em>{n}</em> of {l.ids.length}</span><i aria-hidden="true"><u style={{ transform: `scaleX(${n / l.ids.length})` }} /></i></a></li>); })}
        </ul>
        {note && <p className="aa-note ac-note">{note}</p>}
      </Section>
      <Section id="achievements" title="Achievements" sub="With the share of Steam players who have each one. The PlayStation and Xbox lists ask for the same things.">
        <div className="aa-tools"><Search what={`${all.length} achievements`} value={q} set={setQ} /><Seg label="Order" items={[['rare', 'Rarest first'], ['easy', 'Easiest first'], ['left', 'Still to get']] as const} value={show} pick={setShow} /></div>
        <div className="ac-count"><b>{done}</b><span>of {all.length} achievements done</span><i aria-hidden="true"><u style={{ transform: `scaleX(${done / all.length})` }} /></i></div>
        <ul className="ac-cups">{row.map(a => { const tip = help[a.name], [x, y, s] = a.at; return (
          <li key={a.id} id={a.id} data-done={t.has(a.id) || undefined}>
            <i style={{ background: `url(${withBase(`/aaa/home/${game}/cups.webp`)}) ${p(x / (w - s))} ${p(y / (h - s))} / ${p(w / s)} ${p(h / s)}` }} aria-hidden="true" />
            <div><b>{a.name}</b><p>{a.what || 'A secret one: it comes with the story or by playing on.'}</p>{tip && <div className="ac-tip">{tip.text}{tip.clip && <Watch clip={tip.clip}>Watch it</Watch>}</div>}</div>
            <em>{a.share}%</em>
            <button type="button" className="aa-tick" aria-pressed={t.has(a.id)} aria-label={`Done: ${a.name}`} onClick={() => t.toggle(a.id)}><Icon n="check" /></button>
          </li>); })}
        </ul>
        {!row.length && <None clear={() => { setQ(''); setShow('rare'); }}>{q ? 'Nothing fits that.' : 'You have every one of them.'}</None>}
      </Section>
    </>
  );
}
