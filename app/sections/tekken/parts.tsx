// Small pieces every Tekken page is made of.
import { useEffect, useState, type ReactNode } from 'react';
import law from './art/law.webp';
import type { Game } from './data';
import { PAD, type Pad } from './kept';
import { tokens, type Dir } from './moves';

const art = import.meta.glob<string>('./art/{cut,body,face,vid,rank,icon,stage,ban,seven/body,seven/face}/*.webp', { eager: true, query: '?url', import: 'default' });
/** cut: a big cut-out (only the fighters shown big). body: the tall one on a fighter's own page. face: the small one, for everybody. ban: a page's banner.
 *  Bodies and faces are there for both games. */
export const pic = (kind: 'cut' | 'body' | 'face' | 'vid' | 'rank' | 'icon' | 'stage' | 'ban', id: string, game: Game = '8') => art[`./art/${game === '7' && (kind === 'body' || kind === 'face') ? 'seven/' : ''}${kind}/${id}.webp`];
export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const show = (el: Element | null | undefined, block: ScrollLogicalPosition = 'start') => el?.scrollIntoView({ behavior: calm() ? 'auto' : 'smooth', block });

/** "-12c" without the letter that says how they stand. */
export const bare = (s: string) => (/^[A-Z]/.test(s) ? s : s.replace(/[a-z]+/g, '')); // "Launch" and "Down" stay words
export const first = (s: string) => s.split(/[~ ,(]/)[0] || '–';
/** Plus is your turn, -10 or worse can be punished. */
export const Frames = ({ v }: { v: string }) => { const n = parseInt(v, 10); return <b className={n > 0 ? 'is-plus' : n <= -10 ? 'is-bad' : undefined}>{first(v)}</b>; };

/** A section with its title and, on the main page and a fighter's page, Law's line under it. */
export const Section = ({ id, title, say, children }: { id: string; title: string; say?: ReactNode; children: ReactNode }) => (
  <section className="tk-sec" id={id} aria-labelledby={id + '-t'}>
    <h2 className="tk-h2" id={id + '-t'}>{title}</h2>
    {say && <div className="tk-say"><img src={law} alt="" width="46" height="46" loading="lazy" /><p><b>Law</b>{say}</p></div>}
    {children}
  </section>
);

const TURN: Record<Exclude<Dir, 'n'>, number> = { u: 0, uf: 45, f: 90, df: 135, d: 180, db: 225, b: 270, ub: 315 };
export const Stick = ({ d }: { d: Dir }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" style={d === 'n' ? undefined : { transform: `rotate(${TURN[d]}deg)` }}>
    <path d={d === 'n' ? 'm12 2 3 7 7.500.6-5.700 5 1.800 7.400L12 18l-6.600 4 1.800-7.400-5.700-5L9 9z' : 'M12 2.500 21 13h-5.500v8.500h-7V13H3z'} />
  </svg>
);
const SHAPES: Record<number, string> = { 1: 'M6 6h12v12H6z', 2: 'M12 5l7.500 13h-15z', 3: 'M6 6l12 12M18 6 6 18', 4: 'M12 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14z' };
/** The buttons of a hit, for the controller the visitor picked: the game's own four with the pressed ones lit, PlayStation's shapes or Xbox's letters. */
export function Limbs({ on, as }: { on: number[]; as?: Pad }) {
  const mine = PAD.use(), pad = as ?? mine;
  if (pad === 'game') return <i className="tk-limb" aria-hidden="true">{[1, 2, 3, 4].map(k => <u key={k} className={on.includes(k) ? 'is-on' : undefined} />)}</i>;
  return <i className="tk-btns" aria-hidden="true">{on.map(k => <u key={k} className={`is-${pad} is-b${k}`}>{pad === 'ps' ? <svg viewBox="0 0 24 24"><path d={SHAPES[k]} /></svg> : 'XYAB'[k - 1]}</u>)}</i>;
}
/** A command as arrows and buttons. `as` draws one controller whatever the visitor picked. */
export const Cmd = ({ cmd, big, as }: { cmd: string; big?: boolean; as?: Pad }) => (
  <span className={'tk-cmd' + (big ? ' is-big' : '')} role="img" aria-label={cmd}>
    {tokens(cmd).map((x, i) => x.t === 'dir' ? <i key={i} className={x.hold ? 'is-hold' : undefined}><Stick d={x.v} /></i>
      : x.t === 'limb' ? <Limbs key={i} on={x.v} as={as} /> : x.t === 'then' ? <em key={i} /> : <s key={i}>{x.v}</s>)}
  </span>
);

/** Copies a text and says so on the key itself for two seconds. */
/** `text` as a function when it needs the address: the server doesn't know that one. */
export function Copy({ text, red, off = !text, children = 'Copy' }: { text: string | (() => string); red?: boolean; off?: boolean; children?: string }) {
  const [said, setSaid] = useState('');
  useEffect(() => { if (!said) return; const t = setTimeout(() => setSaid(''), 2000); return () => clearTimeout(t); }, [said]);
  return <button type="button" className={'tk-key' + (red ? ' is-red' : '')} disabled={off} onClick={() => navigator.clipboard.writeText(typeof text === 'string' ? text : text()).then(() => setSaid('Copied'), () => setSaid('Not allowed'))}><span role="status">{said || children}</span></button>;
}
/** A combo, move by move: the Tornado as the game's own icon, the short words as words. */
const SAYS: Record<string, string> = { 'W!': 'Wall', 'F!': 'Floor', dash: 'Dash', EX: 'EX' };
export const Combo = ({ text }: { text: string }) => (
  <div className="tf-cb-c">{text.split(' ').map((c, i) => c === 'T!' ? <img key={i} src={pic('icon', 'tornado')} alt="Tornado" title="Tornado" width="24" height="24" loading="lazy" /> : SAYS[c] ? <span key={i} className="tk-word">{SAYS[c]}</span> : <Cmd key={i} cmd={c} />)}</div>
);
