// A key that opens a sheet with groups of keys, one picked in each: weapon types, what builds up, where it is.
import { useState, type ReactNode } from 'react';
import { Key, Sheet } from '~/sections/aaa';

export interface Group { title: string; items: readonly (readonly [value: string, name: string])[]; value: string; pick: (v: string) => void }
export function Choose({ name, groups, show }: { name: string; groups: readonly Group[]; show: ReactNode }) {
  const [open, set] = useState(false), picked = groups.flatMap(g => (g.value ? g.items.find(x => x[0] === g.value)![1] : []));
  return (
    <>
      <Key small end="chev" pressed={picked.length > 0} onClick={() => set(true)}>{picked.join(', ') || name}</Key>
      <Sheet open={open} close={() => set(false)} label={name} wide>
        <div className="eld-sheet">
          {groups.map(g => <div key={g.title}><h3>{g.title}</h3><div>{g.items.map(([v, n]) => <Key key={v} small pressed={g.value === v} onClick={() => g.pick(v)}>{n}</Key>)}</div></div>)}
          <Key red onClick={() => set(false)}>{show}</Key>
        </div>
      </Sheet>
    </>
  );
}
export const options = (all: string, list: readonly string[]) => [['', all] as const, ...list.map(x => [x, x] as const)];
