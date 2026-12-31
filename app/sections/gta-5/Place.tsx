// One car, secret or place in full: its photo, the map under it, then what to do. Cars, secrets, Epsilon and the endings are made of these.
import { useState, type ReactNode } from 'react';
import { withBase } from '~/shell/paths';
import { Icon, Key, mapLink, Missable, Steps, to, useTicks, VideoAt, Viewer, Watch, type Clip } from '~/sections/aaa';
import { Face } from './bits';
import { GTA } from './data';
import './pages.css';

export interface PlaceData {
  /** Also the visitor's tick: never rename one. */ id: string; name: string; /** The street, the mission or the hour. */ at: string; what: ReactNode; steps?: readonly string[]; who?: 'Everyone' | 'Michael' | 'Franklin' | 'Trevor';
  /** Its photo, public/aaa/gta-5/g/<photo>.webp. Without one the video shows it. */ photo?: string; clip?: Clip; /** A still of its video that shows it, 1 to 3; 0 is the video's own cover. */ still?: 0 | 1 | 2 | 3; /** Of another video than its own. */ stillOf?: string;
  /** The second picture: a map cut with its pin, or a picture of the mission. */ map?: string; shot?: string; /** What that one shows. With this it stands whole, and the smaller pictures come under it. */ shotSay?: string; /** Smaller pictures under the text: [file, what it shows]. */ shots?: readonly (readonly [string, string])[];
  facts?: readonly (readonly [string, ReactNode])[]; /** Gone for good after this. */ once?: string; /** Something that can go wrong. */ warn?: readonly [string, string]; more?: ReactNode;
}
export const g = (n: string) => withBase(`/aaa/gta-5/g/${n}.webp`);
export const small = (r: PlaceData) => (r.photo ? g(r.photo) : `https://i.ytimg.com/vi/${r.stillOf ?? r.clip!.id}/hq${r.still || 'default'}.jpg`);

export function Place({ r, tick = 'Found', pair }: { r: PlaceData; /** What its tick says; '' for none. */ tick?: string; /** Two beside each other: the photo on top and the map behind a key. */ pair?: boolean }) {
  const t = useTicks(), has = t.has(r.id), [at, open] = useState(-1), pics = [...(r.photo ? [[r.photo, r.name] as const] : []), ...r.shots ?? []];
  const shot = ([file, alt]: readonly [string, string]) => <button type="button" aria-label={'Open picture: ' + alt} onClick={() => open(pics.findIndex(p => p[0] === file))}><img src={g(file)} alt="" loading="lazy" decoding="async" /></button>;
  const shots = r.shots && <ul className="g5p-shots">{r.shots.map(s => <li key={s[0]}>{shot(s)}<small>{s[1]}</small></li>)}</ul>;
  return (
    <li id={r.id} className="aa-box g5p-car" data-pair={pair || undefined} data-done={(tick && has) || undefined}>
      <div className="g5p-car-p">
        {r.photo ? shot([r.photo, r.name]) : r.clip && <VideoAt {...r.clip} poster={r.still ? small(r) : undefined} />}
        {pair ? null : r.map ? <a {...to(mapLink(GTA, r.map))} aria-label={`${r.name}: show the place on the map`}><img src={g('m-' + r.map)} alt="" loading="lazy" decoding="async" /><span><Icon n="pin" />Show on the map</span></a>
          : r.shot ? <figure data-whole={r.shotSay ? '' : undefined}><img src={g(r.shot)} alt="" loading="lazy" decoding="async" /><figcaption>{r.shotSay ?? r.at}</figcaption></figure> : null}
        {r.shotSay && shots}
      </div>
      <div className="g5p-car-t">
        <header><div><h3>{r.name}</h3><p>{r.who && r.who !== 'Everyone' && <Face who={r.who} />}{r.at}</p></div>{tick && <button type="button" className="aa-tick" aria-pressed={has} aria-label={`${tick}: ${r.name}`} onClick={() => t.toggle(r.id)}><Icon n="check" /></button>}</header>
        {typeof r.what === 'string' ? <p>{r.what}</p> : r.what}
        {r.once && <Missable title="You get one chance" before={r.once} />}
        {r.warn && <Missable title={r.warn[0]}>{r.warn[1]}</Missable>}
        {r.steps && <Steps steps={[...r.steps]} />}
        {r.facts && <dl data-long={r.facts.some(([, v]) => String(v ?? '').length > 14) || undefined}>{r.facts.map(([k, v]) => v && <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}
        {r.more}
        {!r.shotSay && shots}
        {((r.photo && r.clip) || (pair && r.map)) && <p className="g5p-keys">{r.photo && r.clip && <Watch clip={r.clip}>Watch it</Watch>}{pair && r.map && <Key icon="pin" href={mapLink(GTA, r.map)}>Show on the map</Key>}</p>}
      </div>
      {pics.length > 0 && <Viewer pics={pics.map(p => ({ src: `/aaa/gta-5/g/${p[0]}.webp`, alt: p[1] }))} at={at} set={open} />}
    </li>
  );
}
export const Places = ({ of, tick, pair }: { of: readonly PlaceData[]; tick?: string; pair?: boolean }) => <ul className="g5p-cars" data-pair={pair || undefined}>{of.map(r => <Place key={r.id} r={r} tick={tick} pair={pair} />)}</ul>;
/** All of them as small pictures: a tap jumps to one, a tick shows on it. */
export function Strip({ of }: { of: readonly PlaceData[] }) {
  const t = useTicks();
  return <ul className="g5p-garage">{of.map(r => <li key={r.id} data-done={t.has(r.id) || undefined}><a href={'#' + r.id}><img src={small(r)} alt="" loading="lazy" decoding="async" /><b>{r.name}</b>{t.has(r.id) && <Icon n="check" />}</a></li>)}</ul>;
}
