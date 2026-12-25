// What every Elden Ring guide is built from: the page around it, a boss at a glance, and a table of moves.
import type { ReactNode } from 'react';
import { Guide, GuideCards, Hush, Icon, Section, to, useSpoilers, type GuidePart, type Source } from '~/sections/aaa';
import { bestHits, BOSSES, KINDS, noWeak } from '../bossList';
import { Hurts, mapPin, Row, Tick } from '../bits';
import { ELD } from '../data';
import { card, find } from './list';

export { L } from '../bits';
/** The day the guides were last checked. */
export const READ_ON = '2026-12-25';
/** Where the weaknesses, rewards and places come from. */
export const TABLES = ['The game’s own tables, read with an open tool', 'https://github.com/thefifthmatt/SoulsRandomizers'] as const;
/** A place's name inside a text that opens it on the map. The pin stays on the line of the last word. */
export function At({ pin, children }: { pin: string; children: ReactNode }) {
  const s = typeof children === 'string' ? children : '', cut = s.lastIndexOf(' ') + 1;
  return <a className="eld-at" {...to(mapPin(pin))}>{s ? s.slice(0, cut) : children}<span>{s.slice(cut)}<Icon n="pin" /></span></a>;
}

interface Props { slug: string; intro: string; lead: ReactNode; parts: readonly GuidePart[]; sources: readonly Source[]; /** Two or three guides to read after this one. */ next: readonly string[]; buttons?: boolean; /** Nothing in it is hidden, so it needs no spoiler switch. */ calm?: boolean }
export function EldGuide({ slug, next, buttons, calm, ...rest }: Props) {
  const [, title, , pic] = find(slug);
  return (
    <Guide game={ELD} checked={READ_ON} title={title} art={`/aaa/elden-ring/photos/${pic}.webp`} noButtons={!buttons} noSpoilers={calm} {...rest}
      after={<Section id="next" title="Read next" all={['All guides', '/elden-ring/guides/']}><GuideCards guides={next.map(s => card(find(s)))} /></Section>} />
  );
}

/** A boss at a glance, from the same list as the Bosses page. */
export function Foe({ id, level }: { id: string; level?: string }) {
  const b = BOSSES.find(x => x.id === id)!, k = KINDS[b.k], best = bestHits(k), [open] = useSpoilers(), name = b.veil && !open ? b.veil : b.n;
  return (
    <div className="aa-box eld-foe">
      <Tick id={id} name={name} say="Beaten" />
      <b>{name}</b>
      <a className="aa-key is-small" {...to(mapPin(id))}><Icon n="pin" />On the map</a>
      <dl className="aa-pin-more">
        <Row k="Weak to" v={k.weak ? <Hurts list={k.weak} /> : noWeak(k) && 'Nothing. It resists every kind of damage'} />
        <Row k="Hits best" v={best.length > 0 && <Hurts list={best} />} />
        <Row k="Builds up fast" v={k.fast && <Hurts list={k.fast} />} />
        <Row k="Resists" v={k.res && <Hurts list={k.res} />} />
        <Row k="Does nothing" v={k.no && <Hurts list={k.no} />} />
        <Row k="Come at" v={level} />
        <Row k="You get" v={b.gets} />
      </dl>
    </div>
  );
}

export type Move = readonly [see: ReactNode, act: ReactNode];
export const Moves = ({ list }: { list: readonly Move[] }) => (
  <table className="eld-moves"><thead><tr><th scope="col">You see</th><th scope="col">You do</th></tr></thead><tbody>{list.map(([a, b], i) => <tr key={i}><td>{a}</td><td>{b}</td></tr>)}</tbody></table>
);

interface Fight extends Pick<Props, 'slug' | 'intro' | 'lead' | 'sources' | 'next'> {
  boss: string; level: string; /** What to do and bring first. */ ready: ReactNode;
  first: readonly Move[]; /** Over the first table. */ open?: ReactNode; /** At what health the second half starts, and its moves. */ second?: readonly [when: ReactNode, moves: readonly Move[]];
  hit: ReactNode; stuck: ReactNode; prize: ReactNode; extra?: readonly GuidePart[];
}
/** Every boss guide has the same six parts, so you know where to look the second time. */
export const BossGuide = ({ boss, level, ready, open, first, second, hit, stuck, prize, extra = [], ...rest }: Fight) => (
  <EldGuide {...rest} calm={!BOSSES.find(x => x.id === boss)!.veil} parts={[
    { id: 'glance', title: 'At a glance', body: <Foe id={boss} level={level} /> },
    ...extra,
    { id: 'ready', title: 'Before you go in', body: ready },
    { id: 'first', title: second ? 'The first half' : 'The moves', body: <>{open}<Moves list={first} /></> },
    ...(second ? [{ id: 'second', title: 'The second half', body: <><p>{second[0]}</p><Moves list={second[1]} /></> }] : []),
    { id: 'hit', title: 'When to hit back', body: hit },
    { id: 'stuck', title: 'Still stuck', body: stuck },
    { id: 'prize', title: 'After you win', body: prize },
  ]} />
);
export { Hush };
