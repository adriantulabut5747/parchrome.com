// Each game's own pictures in the shared list (../ac/Rows): app/sections/hz/<game>/pics.json, files in public/aaa/horizon/<game>/g/.
import type { ComponentProps } from 'react';
import { Rows as Shared, type Pics } from '../ac/Rows';
import type { HzId } from './core';

export type { Row } from '../ac/Rows';
export const Rows = ({ game, pics, ...p }: Omit<ComponentProps<typeof Shared>, 'dir' | 'game' | 'pics'> & { game: HzId; pics: unknown }) => <Shared dir={`horizon/${game}`} pics={pics as Pics} {...p} />;
