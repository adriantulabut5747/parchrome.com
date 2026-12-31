// A pin of the map with a photo of the place above its words.
import type { MapPin } from '~/sections/aaa';
import { withBase } from '~/shell/paths';

export const photo = (pins: readonly MapPin[], of: (p: MapPin) => string | undefined): MapPin[] => pins.map(p => {
  const src = of(p);
  // The search only reads plain words, so they move to `also` too.
  return src ? { ...p, also: [p.also, p.how].join(' '), how: <><img className="aa-shot" src={withBase(`/aaa/${src}.webp`)} alt="" loading="lazy" decoding="async" />{p.how}</> } : p;
});
