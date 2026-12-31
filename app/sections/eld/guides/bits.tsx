// What every Elden Ring guide is built from: the page around it, a boss at a glance, and a table of moves.
import type { ReactNode } from 'react';
import { withBase } from '~/shell/paths';
import { Hush, Icon, Sources, to, useSpoilers, type GuidePart, type Source } from '~/sections/aaa';
import { bestHits, BOSSES, KINDS, noWeak } from '../bossList';
import { at, Hurts, mapPin, Row, Tick } from '../bits';
import { Spot } from '../Spot';
import { mapPic, photoOf } from '../fightPics';
import { srcOf, type Pic } from '~/sections/ac/Rows';
import { FIGHTS } from './list';

export { L } from '../bits';
/** The steps of a list on the map: the numbers on it are the numbers in the list. */
export const Way = ({ n, name, pin, graces = 1, tall }: { n: string; name: string; pin: string; graces?: number; /** A whole country, so it needs the height. */ tall?: boolean }) => <Spot n={n} name={name} pin={pin} graces={graces} wide={!tall} />;
/** Where the weaknesses, rewards and places come from. */
export const TABLES = ['The game’s own tables, read with an open tool', 'https://github.com/thefifthmatt/SoulsRandomizers'] as const;
/** A place's name inside a text that opens it on the map. The pin stays on the line of the last word. */
export function At({ pin, children }: { pin: string; children: ReactNode }) {
  const s = typeof children === 'string' ? children : '', cut = s.lastIndexOf(' ') + 1;
  return <a className="eld-at" {...to(mapPin(pin))}>{s ? s.slice(0, cut) : children}<span>{s.slice(cut)}<Icon n="pin" /></span></a>;
}

const Shot = ({ i, size }: { i: number | string; size: number }) => <img src={withBase(at(i))} alt="" width={size} height={size} loading="lazy" decoding="async" />;
/** A list with a game picture before each line. Its lines are <P i={…}>: an item's number, or a name from nav/. */
export const Pts = ({ children }: { children: ReactNode }) => <ul className="eld-pts">{children}</ul>;
export const P = ({ i, children }: { i: number | string; children: ReactNode }) => <li><Shot i={i} size={42} /><div>{children}</div></li>;

/** A part of a guide. Its picture is an item's number, or a name from nav/. */
export type Part = Omit<GuidePart, 'icon'> & { icon: number | string };
export type Move = readonly [see: ReactNode, act: ReactNode];
const Moves = ({ list }: { list: readonly Move[] }) => <ol className="eld-f-moves">{list.map(([a, b], i) => <li key={i} className="aa-box"><b>{a}</b><p>{b}</p></li>)}</ol>;

interface Fight {
  slug: string; intro: string; lead: ReactNode; sources: readonly Source[];
  boss: string; level: string; /** What to do and bring first. */ ready: ReactNode;
  first: readonly Move[]; /** Over the first moves. */ open?: ReactNode; /** At what health the second half starts, and its moves. */ second?: readonly [when: ReactNode, moves: readonly Move[]];
  hit: ReactNode; stuck: ReactNode; prize: ReactNode; extra?: readonly Part[];
}
/** One of the big fights on the Bosses page, all of it open. Each has the same parts, so you know where to look the second time. */
export function BossGuide({ slug, intro, lead, sources, boss, level, ready, open, first, second, hit, stuck, prize, extra = [] }: Fight) {
  const b = BOSSES.find(x => x.id === boss)!, k = KINDS[b.k], best = bestHits(k), [told] = useSpoilers(), name = b.veil && !told ? b.veil : FIGHTS.find(f => f[0] === slug)![2], photo = !b.veil || told ? photoOf(b) : undefined;
  const pic = ([file, alt, fit]: Pic) => <img src={withBase(srcOf('elden-ring', file))} alt={alt} data-top={fit === 'top' || undefined} decoding="async" />;
  return (
    <article className="eld-fight">
      <div className="aa-box eld-f-top">
        <div className="eld-f-pics">{photo && pic(photo)}<a {...to(mapPin(boss))} aria-label={name + ': open the big map here'}>{pic(mapPic(boss, name))}<span><Icon n="pin" />{b.at}</span></a></div>
        <div className="eld-f-t">
          <p className="eld-f-intro">{intro}</p>{lead}
          <dl className="eld-plan">
            <Row k="Come at" v={level} />
            <Row k="Weak to" v={k.weak ? <Hurts list={k.weak} /> : noWeak(k) && 'Nothing. It resists every kind of damage'} />
            <Row k="Hits best" v={best.length > 0 && <Hurts list={best} />} />
            <Row k="Works fast" v={k.fast && <Hurts list={k.fast} />} />
            <Row k="Resists" v={k.res?.join(', ')} />
            <Row k="No use" v={k.no?.join(', ')} />
            <Row k="You get" v={b.gets} />
          </dl>
          <div className="eld-f-did"><Tick id={boss} name={name} say="Beaten" /><span>Beaten</span></div>
        </div>
      </div>
      <section><h3>Before you go in</h3>{ready}</section>
      {extra.map(p => <section key={p.id}><h3>{p.title}</h3><div className="aa-box eld-f-say">{p.body}</div></section>)}
      <section><h3>{second ? 'The first half' : 'The moves'}</h3>{open && <div className="eld-f-open">{open}</div>}<Moves list={first} /></section>
      {second && <section><h3>The second half</h3><p className="eld-f-open">{second[0]}</p><Moves list={second[1]} /></section>}
      <div className="eld-f-end">{([['When to hit back', hit], ['Still stuck', stuck], ['After you win', prize]] as const).map(([t, x]) => <section key={t} className="aa-box eld-f-say"><h3>{t}</h3>{x}</section>)}</div>
      <Sources list={sources} />
    </article>
  );
}
export { Hush };
