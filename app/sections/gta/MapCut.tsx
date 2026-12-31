// A piece of the game's own map with one place in the middle. A tap opens the map right there.
import type { CSSProperties } from 'react';
import { Icon, mapLink, to, type MapSheet } from '~/sections/aaa';
import { withBase } from '~/shell/paths';

/** `z` = screen px per picture px. */
export const MapCut = ({ game, sheet, pin, x, y, z = 0.8, name }: { game: string; sheet: MapSheet; /** Its id on the map page. */ pin: string; x: number; y: number; z?: number; name: string }) => (
  <a className="gta-cut" {...to(mapLink(game, pin))} aria-label={`${name} on the map`} style={{ '--w': `${Math.round(sheet.w * z)}px`, '--h': `${Math.round(sheet.h * z)}px`, '--x': x, '--y': y } as CSSProperties}>
    <i style={{ backgroundImage: `url(${withBase(sheet.src)})` }} aria-hidden="true" /><b aria-hidden="true" /><span>Map<Icon n="go" /></span>
  </a>
);
