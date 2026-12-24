// Where to get the game: the stores' own pages, nothing else.
import { favicon, Icon, to } from './ui';

export interface Store { name: string; href: string; /** What you get there: "Legacy and Enhanced", "PS4 and PS5". */ note?: string }
export const Stores = ({ stores }: { stores: readonly Store[] }) => (
  <ul className="aa-stores">{stores.map(s => (
    <li key={s.href}><a className="aa-box" {...to(s.href)}><img src={favicon(s.href)} alt="" width="32" height="32" loading="lazy" onError={e => { e.currentTarget.hidden = true; }} /><span><b>{s.name}</b>{s.note && <small>{s.note}</small>}</span><Icon n="ext" /></a></li>
  ))}</ul>
);
