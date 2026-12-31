// Metal Gear's own pictures in the shared list (../ac/Rows): public/aaa/metal-gear/g/, named in data/pics.json by the id of each thing.
import type { ComponentProps } from 'react';
import { Rows as Shared, type Pics } from '../ac/Rows';
import own from './data/pics.json';

export type { Row } from '../ac/Rows';
export const PICS = own as unknown as Pics;
export const Rows = (p: Omit<ComponentProps<typeof Shared>, 'dir' | 'pics' | 'game'>) => <Shared dir="metal-gear" pics={PICS} {...p} />;
