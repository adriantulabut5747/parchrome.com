// Resynced's own pictures in the shared list (../Rows).
import { useMemo, type ComponentProps } from 'react';
import { Rows as Shared, srcOf, type Pics } from '../Rows';
import own from './pics.json';
import './black-flag.css';

export type { Row } from '../Rows';
const pics = own as unknown as Pics;
export const picsOf = (id: string) => pics[id] ?? [];
export const src = (file: string) => srcOf('ac/black-flag', file);
/** Things without a picture come last. */
export function Rows({ list, ...p }: Omit<ComponentProps<typeof Shared>, 'dir' | 'pics'>) {
  const sorted = useMemo(() => [...list].sort((a, b) => +!pics[a.id] - +!pics[b.id]), [list]);
  return <Shared dir="ac/black-flag" pics={pics} list={sorted} {...p} />;
}
