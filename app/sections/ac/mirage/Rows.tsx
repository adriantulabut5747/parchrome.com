// Mirage's own pictures in the shared list (../Rows).
import type { ComponentProps } from 'react';
import { Rows as Shared, srcOf, type Pics } from '../Rows';
import own from './pics.json';
import './mirage.css';

export type { Row } from '../Rows';
const pics = own as unknown as Pics;
export const picsOf = (id: string) => pics[id] ?? [];
export const src = (file: string) => srcOf('ac/mirage', file);
export const Rows = (p: Omit<ComponentProps<typeof Shared>, 'dir' | 'pics'>) => <div className="ac-mi-rows"><Shared dir="ac/mirage" pics={pics} {...p} /></div>;
