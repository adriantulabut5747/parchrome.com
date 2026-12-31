// Odyssey's rows with their maps and photos: the shared ones (../Rows), pictures from pics.json. A step may be a pair here, [what, how].
import { useMemo, type ComponentProps } from 'react';
import { Rows as Shared, srcOf, type Pics, type Row } from '../Rows';
import own from './pics.json';
import './odyssey.css';
export type { Pics, Row } from '../Rows';

const pics = own as unknown as Pics;
export const picsOf = (id: string) => pics[id] ?? [];
export const src = (file: string) => srcOf('ac/odyssey', file);
const told = (list: readonly Row[]): readonly Row[] => list.map(x => x.steps?.some(Array.isArray) ? { ...x, k: [x.k, ...x.steps.flat()].join(' '), steps: x.steps.map(s => Array.isArray(s) ? <><b>{s[0]}{/[?!.:]$/.test(s[0]) ? '' : ':'}</b> {s[1]}</> : s) as Row['steps'] } : x);
export const Rows = ({ list, ...p }: Omit<ComponentProps<typeof Shared>, 'dir' | 'pics'> & { /** Other pictures than its own: a covered face. */ pics?: Pics }) => <Shared dir="ac/odyssey" pics={pics} list={useMemo(() => told(list), [list])} {...p} />;
