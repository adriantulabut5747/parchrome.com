// The spot from above: a cut of Rockstar's own satellite map with the pin in the middle. It opens the big map there.
import { mapLink, to } from '~/sections/aaa';
import { withBase } from '~/shell/paths';
import { GTA } from './data';

export const Spot = ({ id, name }: { id: string; name: string }) => (
  <a className="g5-spot" {...to(mapLink(GTA, id))} aria-label={`${name}: open the map there`}>
    <img src={withBase(`/aaa/gta-5/spots/${id}.webp`)} alt={`${name} from above`} width="640" height="360" loading="lazy" decoding="async" />
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 22s-7-7.2-7-12.5a7 7 0 0 1 14 0C19 14.8 12 22 12 22Z" /><circle cx="12" cy="9.5" r="2.6" /></svg>
  </a>
);
