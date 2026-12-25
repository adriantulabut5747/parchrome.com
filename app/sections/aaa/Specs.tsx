// System requirements: minimum beside recommended, with a switch where a game has more than one version.
import { useState, type ReactNode } from 'react';
import { withBase } from '~/shell/paths';
import { Seg } from './ui';

export type Spec = Readonly<Record<string, string>>;
export interface SpecVersion { name: string; min: Spec; rec: Spec; /** One line under the table. */ note?: ReactNode }
/** `icons` = a small picture for a row by its name: { Memory: "/x/ram.svg" }. */
export function Specs({ versions, icons = {} }: { versions: readonly SpecVersion[]; icons?: Readonly<Record<string, string>> }) {
  const [on, set] = useState(versions[0].name), v = versions.find(x => x.name === on)!;
  const rows = [...new Set([...Object.keys(v.min), ...Object.keys(v.rec)])];
  return (
    <div className="aa-box aa-specs">
      {versions.length > 1 && <Seg label="Version" items={versions.map(x => [x.name, x.name] as const)} value={on} pick={set} />}
      <table>
        <thead><tr><td /><th scope="col">Minimum</th><th scope="col">Recommended</th></tr></thead>
        <tbody>{rows.map(k => <tr key={k}><th scope="row">{icons[k] ? <span className="aa-spec-i"><img src={withBase(icons[k])} alt="" loading="lazy" decoding="async" />{k}</span> : k}</th><td data-l="Minimum">{v.min[k] ?? 'Not given'}</td><td data-l="Recommended">{v.rec[k] ?? 'Not given'}</td></tr>)}</tbody>
      </table>
      {v.note && <p className="aa-note">{v.note}</p>}
    </div>
  );
}
