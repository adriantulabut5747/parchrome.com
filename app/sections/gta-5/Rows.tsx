// GTA V's own pictures in the shared list (../ac/Rows): public/aaa/gta-5/g/. The pictures of a find follow from its id, so there is no list to keep.
import type { ComponentProps } from 'react';
import { Key, mapLink } from '~/sections/aaa';
import { Rows as Shared, type Pics } from '../ac/Rows';
import { GTA } from './data';
import { PINS } from './places';
import './pages.css';

export type { Pic, Pics, Row } from '../ac/Rows';
export const Rows = (p: Omit<ComponentProps<typeof Shared>, 'dir' | 'game'>) => <div className="g5p-rows"><Shared dir="gta-5" {...p} /></div>;
export const pin = (id: string) => PINS.find(p => p.id === id)!;
/** The way to one place on the big map, as a fact or a key under a row. */
export const OnMap = ({ id }: { id: string }) => <p className="g5p-keys"><Key small icon="pin" href={mapLink(GTA, id)}>On the map</Key></p>;
