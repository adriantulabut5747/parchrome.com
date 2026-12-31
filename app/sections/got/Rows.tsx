// Ghost of Tsushima's own pictures in the shared list (~/sections/ac/Rows). Pictures: public/aaa/ghost-of-tsushima/g/.
import type { ComponentProps } from 'react';
import { Rows as Shared, type Pics } from '~/sections/ac/Rows';
import own from './pics.json';

export type { Row } from '~/sections/ac/Rows';
const pics = own as unknown as Pics;
type Props = Omit<ComponentProps<typeof Shared>, 'dir' | 'pics' | 'game'> & { /** Many steps: the pictures stand whole on top instead of tall and cut at the left. */ tall?: boolean };
export const Rows = ({ tall, ...p }: Props) => <div className={tall ? 'got-tall' : undefined}><Shared dir="ghost-of-tsushima" pics={pics} {...p} /></div>;
