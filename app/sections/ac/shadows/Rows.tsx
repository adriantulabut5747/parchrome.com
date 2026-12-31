// Shadows' own pictures in the shared list (../Rows). They are cut by hand from the sources named on each page.
import type { ComponentProps } from 'react';
import { Rows as Shared, srcOf, type Pics } from '../Rows';
import own from './pics.json';

export type { Row } from '../Rows';
const pics = own as unknown as Pics;
export const picsOf = (id: string) => pics[id] ?? [];
export const src = (file: string) => srcOf('ac/shadows', file);
export const Rows = (p: Omit<ComponentProps<typeof Shared>, 'dir' | 'pics'>) => <Shared dir="ac/shadows" pics={pics} {...p} />;
