// What every Elden Ring guide is built from: the page around it, a boss at a glance, and a table of moves.
import type { ReactNode } from 'react';
import { withBase } from '~/shell/paths';
import { Fold, Guide, GuideCards, Hush, Icon, Section, Sources, Told, to, useSpoilers, type GuidePart, type Source } from '~/sections/aaa';
import { bestHits, BOSSES, KINDS, noWeak } from '../bossList';
import { at, Hurts, mapPin, Row, Tick } from '../bits';
import { ELD } from '../data';
import { Spot } from '../Spot';
import { card, FIGHTS, find, SIGNS } from './list';

export { L } from '../bits';
/** The steps of a list on the map: the numbers on it are the numbers in the list. */
export const Way = ({ n, name, pin, graces = 1, tall }: { n: string; name: string; pin: string; graces?: number; /** A whole country, so it needs the height. */ tall?: boolean }) => <Spot n={n} name={name} pin={pin} graces={graces} wide={!tall} />;
/** The day the guides were last checked. */
export const READ_ON = '2026-12-25';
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
interface Props { slug: string; intro: string; lead: ReactNode; parts: readonly Part[]; sources: readonly Source[]; /** Two or three guides to read after this one. */ next: readonly string[]; buttons?: boolean; /** Nothing in it is hidden, so it needs no spoiler switch. */ calm?: boolean }
const Lead = ({ i, children }: { i: number | string; children: ReactNode }) => <div className="eld-lead"><Shot i={i} size={66} /><div>{children}</div></div>;
export function EldGuide({ slug, next, buttons, calm, lead, parts, ...rest }: Props) {
  const [, title, , pic] = find(slug), [banner, own] = SIGNS[slug];
  return (
    <Guide game={ELD} checked={READ_ON} title={title} icon={at(banner)} art={`/aaa/elden-ring/photos/${pic}.webp`} noButtons={!buttons} noSpoilers={calm} {...rest}
      parts={parts.map(p => ({ ...p, icon: at(p.icon) }))} lead={<Lead i={own}>{lead}</Lead>}
      after={<Section id="next" title="Read next" all={['The whole archive', '/elden-ring/archive/']}><GuideCards guides={next.map(s => card(find(s)))} /></Section>} />
  );
}

/** A boss at a glance, from the same list as the Bosses page. */
export function Foe({ id, level }: { id: string; level?: string }) {
  const b = BOSSES.find(x => x.id === id)!, k = KINDS[b.k], best = bestHits(k), [open] = useSpoilers(), name = b.veil && !open ? b.veil : b.n;
  return (
    <div className="aa-box eld-foe">
      <Spot n={id} name={name} pin={id} wide />
      <Tick id={id} name={name} say="Beaten" />
      <b>{name}</b>
      <a className="aa-key is-small" {...to(mapPin(id))}><Icon n="pin" />On the map</a>
      <dl className="aa-pin-more">
        <Row k="Weak to" v={k.weak ? <Hurts list={k.weak} /> : noWeak(k) && 'Nothing. It resists every kind of damage'} />
        <Row k="Hits best" v={best.length > 0 && <Hurts list={best} />} />
        <Row k="Builds up fast" v={k.fast && <Hurts list={k.fast} />} />
        <Row k="Resists" v={k.res && <Hurts list={k.res} />} />
        <Row k="No use" v={k.no && <Hurts list={k.no} />} />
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

interface Fight extends Pick<Props, 'slug' | 'intro' | 'lead' | 'sources'> {
  boss: string; level: string; /** What to do and bring first. */ ready: ReactNode;
  first: readonly Move[]; /** Over the first table. */ open?: ReactNode; /** At what health the second half starts, and its moves. */ second?: readonly [when: ReactNode, moves: readonly Move[]];
  hit: ReactNode; stuck: ReactNode; prize: ReactNode; extra?: readonly Part[]; /** What you win: an item's number. */ won?: number;
}
/** One of the eleven hard fights on the Bosses page, closed until you open it. Each has the same six parts, so you know where to look the second time. */
export const BossGuide = ({ slug, intro, lead, sources, boss, level, ready, open, first, second, hit, stuck, prize, won, extra = [] }: Fight) => (
  <Fold id={slug} title={<span className="aa-fold-i"><Shot i={SIGNS[slug][0]} size={34} />{FIGHTS[slug]}</span>} sub={intro}><Told lead={<Lead i={SIGNS[slug][1]}>{lead}</Lead>} parts={([
    { id: 'glance', icon: 'skull', title: 'At a glance', body: <Foe id={boss} level={level} /> },
    ...extra,
    { id: 'ready', icon: 'tools', title: 'Before you go in', body: ready },
    { id: 'first', icon: 12051, title: second ? 'The first half' : 'The moves', body: <>{open}<Moves list={first} /></> },
    ...(second ? [{ id: 'second', icon: 'missables', title: 'The second half', body: <><p>{second[0]}</p><Moves list={second[1]} /></> }] : []),
    { id: 'hit', icon: 'weapon', title: 'When to hit back', body: hit },
    { id: 'stuck', icon: 'grace', title: 'Still stuck', body: stuck },
    { id: 'prize', icon: won ?? SIGNS[slug][0], title: 'After you win', body: prize },
  ] as readonly Part[]).map(p => ({ ...p, icon: at(p.icon) }))} /><Sources list={sources} /></Fold>
);
export { Hush };
