// The cheats of GTA V, GTA IV and San Andreas: one list for all three, and a switch that makes it small. The switch is kept, for all three at once.
import { useState, type ReactNode } from 'react';
import { Btn, Icon, matches, None, Search, Section, Steps, useStored, type Step } from '~/sections/aaa';
import { Ico } from '../gta-5/bits';

export interface CheatRow {
  id: string; icon: string; /** What it does, in as few words as it takes: all the small list shows. */ name: string; does?: string; /** What must be done first, or what it costs. */ note?: string;
  /** The word to type or the number to call. */ code?: string; /** Or the buttons, as <Btn> wants them. */ keys?: string; /** More words to find it by. */ find?: string;
}
export type CheatGroup = readonly [name: string, icon: string, rows: readonly CheatRow[]];
export const PADS = [['ps', 'PlayStation'], ['xbox', 'Xbox'], ['pc', 'PC']] as const;

/** `picks`: what you play on. `line`: how to enter a cheat, in one sentence. `steps`: the same in three. `extra`: what only some buttons need. */
export function CheatList({ sub, picks, line, steps, extra, groups, foot }: { sub: string; picks?: ReactNode; line: string; steps: readonly Step[]; extra?: string; groups: readonly CheatGroup[]; foot?: string }) {
  const [simple, setSimple] = useStored('pc-gta-simple', false), [q, setQ] = useState('');
  const n = groups.reduce((s, g) => s + g[2].length, 0), lists = groups.map(([g, icon, rows]) => [g, icon, rows.filter(c => matches([c.name, c.does, c.code, c.find, g].join(' '), q))] as const).filter(g => g[2].length);
  const look = `aa-box g5-cheats${groups.some(g => g[2].some(c => c.keys)) ? ' is-keys' : ''}${simple ? ' is-simple' : ''}`;
  return (
    <Section id="codes" title="Every cheat" sub={sub}>
      {picks && <div className="g5-picks">{picks}</div>}
      <div className="aa-tools">
        <Search what={n + ' cheats'} value={q} set={setQ} />
        <label className="g5-simple">Simple list<b aria-hidden="true">{simple ? 'On' : 'Off'}</b><input type="checkbox" role="switch" checked={simple} onChange={e => setSimple(e.target.checked)} /></label>
      </div>
      {simple ? <p className="g5-how">{line}</p> : <div className="aa-box g5-pad g5-three"><Steps steps={steps} /></div>}
      {extra && <p className="g5-how"><Icon n="info" />{extra}</p>}
      {lists.map(([g, icon, rows]) => (
        <section key={g} className={look} aria-label={g}>
          <h3>{!simple && <Ico n={icon} />}{g}</h3>
          <ul>{rows.map(c => {
            const code = c.keys ? <Btn ps={c.keys} /> : <b className="g5-word">{c.code}</b>;
            return simple ? <li key={c.id}>{code}<span>{c.name}</span></li>
              : <li key={c.id}><Ico n={c.icon} /><div className="g5-ch-t"><b>{c.name}</b>{c.does && <p>{c.does}</p>}{c.note && <p><em>{c.note}</em></p>}</div><div className="g5-ch-c">{code}</div></li>;
          })}</ul>
        </section>
      ))}
      {!lists.length && <None clear={() => setQ('')}>No cheat fits that.</None>}
      {foot && !q && <p className="aa-note g5-left">{foot}</p>}
    </Section>
  );
}
