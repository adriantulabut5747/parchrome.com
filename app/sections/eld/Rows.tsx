// Elden Ring's pictures in the list every Triple A game shares (~/sections/ac/Rows): a cut of the game's own map first, then a photo.
import type { ComponentProps } from 'react';
import { Rows as Shared, type Pics } from '~/sections/ac/Rows';
import './eld.css';

export type { Pic, Pics, Row } from '~/sections/ac/Rows';
/** The map cut of each row whose id is a pin with a cut in public/aaa/elden-ring/g/. */
export const maps = (list: readonly { id: string; name: string }[]): Pics => Object.fromEntries(list.map(x => [x.id, [[x.id, `Map: ${x.name}`]]]));
export const Rows = (p: Omit<ComponentProps<typeof Shared>, 'dir'>) => <Shared dir="elden-ring" {...p} />;
