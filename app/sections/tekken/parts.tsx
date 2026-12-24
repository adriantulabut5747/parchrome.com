// Small pieces the Tekken lobby is made of.
import { useState, type ReactNode } from 'react';
import law from './art/law.webp';
import { tokens, type Dir } from './moves';

const art = import.meta.glob<string>('./art/{cut,body,face,vid,rank,icon}/*.webp', { eager: true, query: '?url', import: 'default' });
/** cut: a big cut-out (only the fighters shown big). body: the tall one on a fighter's own page. face: the small one, for everybody. */
export const pic = (kind: 'cut' | 'body' | 'face' | 'vid' | 'rank' | 'icon', id: string) => art[`./art/${kind}/${id}.webp`];
export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const show = (el: Element | null | undefined, block: ScrollLogicalPosition = 'start') => el?.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block });

export const first = (s: string) => s.split(/[~ ,(]/)[0] || '–';
/** Plus is your turn, -10 or worse can be punished. */
export const Frames = ({ v }: { v: string }) => { const n = parseInt(v, 10); return <b className={n > 0 ? 'is-plus' : n <= -10 ? 'is-bad' : undefined}>{first(v)}</b>; };

/** A section with its title and Law's line under it. */
export const Section = ({ id, title, say, children }: { id: string; title: string; say: ReactNode; children: ReactNode }) => (
  <section className="tk-sec" id={id} aria-labelledby={id + '-t'}>
    <h2 className="tk-h2" id={id + '-t'}>{title}</h2>
    <div className="tk-say"><img src={law} alt="" width="46" height="46" loading="lazy" /><p><b>Law</b>{say}</p></div>
    {children}
  </section>
);

/** Phones: put it right after a long list and the styles cut that list short, until it is tapped. */
export function Rest({ children }: { children: ReactNode }) {
  const [all, setAll] = useState(false);
  return all ? null : <button type="button" className="tk-key tk-rest" onClick={() => setAll(true)}>{children}</button>;
}

const TURN: Record<Exclude<Dir, 'n'>, number> = { u: 0, uf: 45, f: 90, df: 135, d: 180, db: 225, b: 270, ub: 315 };
export const Stick = ({ d }: { d: Dir }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" style={d === 'n' ? undefined : { transform: `rotate(${TURN[d]}deg)` }}>
    <path d={d === 'n' ? 'm12 2 3 7 7.500.6-5.700 5 1.800 7.400L12 18l-6.600 4 1.800-7.400-5.700-5L9 9z' : 'M12 2.500 21 13h-5.500v8.500h-7V13H3z'} />
  </svg>
);
/** The four buttons as the game draws them, with the pressed ones lit. */
export const Limbs = ({ on }: { on: number[] }) => <i className="tk-limb" aria-hidden="true">{[1, 2, 3, 4].map(k => <u key={k} className={on.includes(k) ? 'is-on' : undefined} />)}</i>;
export const Cmd = ({ cmd, big }: { cmd: string; big?: boolean }) => (
  <span className={'tk-cmd' + (big ? ' is-big' : '')} role="img" aria-label={cmd}>
    {tokens(cmd).map((x, i) => x.t === 'dir' ? <i key={i} className={x.hold ? 'is-hold' : undefined}><Stick d={x.v} /></i>
      : x.t === 'limb' ? <Limbs key={i} on={x.v} /> : x.t === 'then' ? <em key={i} /> : <s key={i}>{x.v}</s>)}
  </span>
);
