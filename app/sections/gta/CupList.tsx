// A game's achievements on Steam with the game's own pictures out of one sheet: what to do for each, how many have it, a tick.
import { useState, type ReactNode } from 'react';
import { Icon, matches, None, Search, to, useTicks } from '~/sections/aaa';
import { withBase } from '~/shell/paths';
import home from '../gta-5/home.json';
import { slug } from '../gta-4/lists';

export type How<K extends string> = readonly (readonly [kind: K, name: string, how: ReactNode])[];
type Spot = [name: string, share: number, x: number, y: number, size: number];
export const L = (href: string, text: string) => <a className="aa-link" {...to(href)}>{text}<Icon n="go" /></a>;
const plain = (s: string) => s.replace(/’/g, "'").toLowerCase();

/** The picture out of the one sheet that holds them all. */
function Cup({ game, sheet: [w, h], at: [, , x, y, s] }: { game: string; sheet: number[]; at: Spot }) {
  const p = (v: number) => +(v * 100).toFixed(3) + '%';
  return <i className="g4-cup" aria-hidden="true" style={{ background: `url(${withBase(`/aaa/home/${game}/cups.webp`)}) ${p(x / (w - s))} ${p(y / (h - s))} / ${p(w / s)} ${p(h / s)}` }} />;
}

/** `best`: whose picture stands beside the count. */
export function CupList<K extends string>({ game, kinds, how, best }: { game: string; kinds: readonly (readonly [K, string, string])[]; how: How<K>; best: string }) {
  const g = home.find(g => g.key === game)!, cups = new Map(g.cups.map(c => [plain(c[0] as string), c as Spot])), sheet = g.sheet, first = cups.get(plain(best))!;
  const rows = how.map(([kind, name, how]) => ({ kind, name, how, id: 'a-' + slug(name), cup: cups.get(plain(name)) }));
  const ids = rows.map(r => r.id), t = useTicks('cups'), [q, setQ] = useState(''), got = t.count(ids);
  const list = rows.filter(r => matches(r.name + (typeof r.how === 'string' ? ' ' + r.how : ''), q));
  return (
    <>
      <div className="aa-box g5-golds g5-gap" aria-live="polite"><Cup game={game} sheet={sheet} at={first} /><p><b>{got}</b><span>of {ids.length}</span></p><i aria-hidden="true"><u style={{ transform: `scaleX(${got / ids.length})` }} /></i><small>{got === ids.length ? 'You have them all.' : `${ids.length - got} to go.`}</small></div>
      <div className="aa-tools g5-gap"><Search what={ids.length + ' achievements'} value={q} set={setQ} /></div>
      {kinds.map(([k, name, sub]) => { const some = list.filter(r => r.kind === k); return some.length > 0 && (
        <section key={k} className="g4-ach" aria-label={name}><h3 className="g5-h3">{name}</h3><p className="g5-sub">{sub}</p>
          <ul className="ac-cups">{some.map(r => <li key={r.id} data-done={t.has(r.id) || undefined}>{r.cup && <Cup game={game} sheet={sheet} at={r.cup} />}<div><b>{r.name.replace(/^T\w+: /, '')}</b><p>{r.how}</p></div>{r.cup && <em>{r.cup[1]}%</em>}<button type="button" className="aa-tick" aria-pressed={t.has(r.id)} aria-label={`Got it: ${r.name}`} onClick={() => t.toggle(r.id)}><Icon n="check" /></button></li>)}</ul></section>
      ); })}
      {!list.length && <None clear={() => setQ('')}>No achievement fits that.</None>}
    </>
  );
}
