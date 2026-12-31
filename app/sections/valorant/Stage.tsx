// The right side of the lobby's banner: the picked agent in a place, drawn alive by scene.ts. The two pictures under the canvas are what a
// visitor sees first, and all they see without WebGL. They also say where things stand, so the styles alone (lobby.css) place the scene.
import { useEffect, useRef, useState } from 'react';
import { calm, useSeen } from '~/shell/seen';
import { u, vars } from './format';
import { LOOKS, placeOf } from './idle';
import { LEAN, openStage } from './scene';

const cuts = import.meta.glob<string>('./cuts/*.webp', { eager: true, query: '?url', import: 'default' });
export const cutOf = (slug: string) => cuts[`./cuts/${slug}.webp`];
const mapOf = (slug: string) => u(`/images/valorant/maps/${slug}.webp`);

export function Stage({ slug }: { slug: string }) {
  const [box, seen] = useSeen<HTMLDivElement>(), man = useRef<HTMLImageElement>(null), ground = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false), stage = useRef<ReturnType<typeof openStage> | null>(null), at = useRef(slug), cut = placeOf(slug), look = LOOKS[slug];
  at.current = slug;

  useEffect(() => {
    // made here, not in the markup: a canvas whose graphics were let go can't be used again
    const canvas = document.createElement('canvas'), host = box.current!;
    let on = true;
    try { stage.current = openStage(canvas, { art: cutOf, map: mapOf, still: calm(), lost: () => setLive(false) }); } catch (e) { console.warn('The banner stays still:', e); return; }
    host.append(canvas);
    const s = stage.current;
    const fit = () => {
      if (!man.current) return; // resized while the page is being left
      const { x, y, w, cx, top } = placeOf(at.current), k = man.current!.offsetWidth / w, h = host.clientHeight;
      s.size({ w: host.clientWidth, h, k, ax: man.current!.offsetLeft - (x - cx) * k, ay: man.current!.offsetTop - (y - top) * k, edge: ground.current!.offsetLeft + LEAN * h });
    };
    const ro = new ResizeObserver(fit);
    ro.observe(host);
    fit();
    s.show(at.current).then(ok => { if (ok && on) setLive(true); }, () => {});
    // a finger scrolling the page comes before the picture
    const touch = matchMedia('(pointer: coarse)').matches, scroll = () => s.rest(160);
    if (touch) window.addEventListener('scroll', scroll, { passive: true });
    return () => { on = false; ro.disconnect(); window.removeEventListener('scroll', scroll); s.stop(); stage.current = null; canvas.remove(); };
  }, [box]);
  useEffect(() => { stage.current?.show(slug).then(ok => { if (ok) setLive(true); }, () => setLive(false)); }, [slug]);
  useEffect(() => { stage.current?.play(seen); }, [seen]);

  return (
    <div ref={box} className={'vb-art' + (live ? ' is-live' : '')} aria-hidden="true" style={vars({ '--place': look?.place ?? '#3a3f6a', '--lean': LEAN })}>
      <div ref={ground} className="vb-ground"><img src={mapOf(look?.map ?? 'ascent')} alt="" width={1600} height={900} decoding="async" /></div>
      <img ref={man} className="vb-man" src={cutOf(slug)} alt="" width={cut.w} height={cut.h} decoding="async" fetchPriority="high" style={vars({ '--x': cut.x - cut.cx, '--y': cut.y - cut.top, '--w': cut.w })} />
    </div>
  );
}
