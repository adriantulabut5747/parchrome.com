// The game's own map, with bare ground laid over whatever isn't there (a camp that hasn't come, a turret that fell).
import type { CSSProperties } from 'react';
import type { Patch } from './things';
import { ART } from './view';
import map from './art/map/map.webp';
import mapSmall from './art/map/map-s.webp';
import bare from './art/map/bare.webp';
import bareSmall from './art/map/bare-s.webp';
import lord from './art/map/lord.webp';
import turtle from './art/map/turtle.webp';
import things from './art/map/things.webp';

export const pictures = { map, mapSmall, bare, lord, turtle };
const share = (x: number, half: number, all: number) => `${((x - half) / (all - half * 2)) * 100}%`;
/** `gone` is what can be missing; one that is `on` is drawn over. They stay on the page, so each fades in and out. `near`: it can be brought closer, so the sharp picture is needed. */
export const Land = ({ gone, near }: { gone: { id: string; patch: Patch; on: boolean }[]; near?: boolean }) => (
  <div className="pl-land">
    <img src={map} srcSet={`${mapSmall} 1600w, ${map} ${ART.w}w`} sizes={near ? '400vw' : '(min-width: 971px) calc(140vw - 420px), 150vw'} width={ART.w} height={ART.h} alt="The Mobile Legends map with its three lanes, the jungle and the river" fetchPriority="high" draggable={false} />
    {gone.map(({ id, patch: [x, y, a, b], on }) => <i key={id} className={on ? 'is-on' : ''} style={{
      left: `${((x - a) / ART.w) * 100}%`, top: `${((y - b) / ART.h) * 100}%`, width: `${((a * 2) / ART.w) * 100}%`, height: `${((b * 2) / ART.h) * 100}%`,
      backgroundImage: `image-set(url("${bareSmall}") 1x, url("${bare}") 2x)`, backgroundSize: `${(ART.w / (a * 2)) * 100}% ${(ART.h / (b * 2)) * 100}%`, backgroundPosition: `${share(x, a, ART.w)} ${share(y, b, ART.h)}`,
    } as CSSProperties} />)}
  </div>
);
/** The Turtle or the Lord itself. */
export const Beast = ({ lord: is }: { lord: boolean }) => <img src={is ? lord : turtle} alt="" width={is ? 132 : 177} height={is ? 216 : 203} draggable={false} />;
/** The wind of a Cyclone Eye: the picture has only the ground it blows over. */
export const Swirl = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 12c0-2.500 3.500-2.500 3.500.500S9 17 7.500 12.500 11 5 15 6.500 20.500 14 17 18M12 12c-.500 2-3 1.500-3-.500" /></svg>;
/** A close-up from the map, by its number in things.webp. */
export const Close = ({ n, s }: { n: number; s: number }) => <span className="pl-close" style={{ width: s, height: s, backgroundImage: `url("${things}")`, backgroundPosition: `${(n / 13) * 100}% 0` }} aria-hidden="true">{n === 4 && <Swirl />}</span>;
