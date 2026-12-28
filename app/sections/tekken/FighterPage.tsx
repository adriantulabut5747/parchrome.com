// One Tekken 8 fighter: who they are, the moves to learn first, what to punish with, combos, how to beat them, every move.
// The words and combos are in data/tekken/<fighter>.json; every number about a move comes from the move table.
// Tekken 7's fighters (Seven.tsx) use the same banner and parts.
import './lobby.css';
import './fighter.css';
import './pages.css';
import './phone.css';
import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { withBase } from '~/shell/paths';
import { MOVES_DAY, pageOf, twin, type Game } from './data';
import { punish8, unsafe, type Answer, type Guide, type Line } from './facts';
import { GAME } from './kept';
import type { Fighter, Move } from './moves';
import { MoveTable } from './MoveTable';
import { PadSwitch } from './Page';
import { bare, Cmd, Combo, Copy, first, Frames, pic, Section } from './parts';

/** The numbers of a banner and its lines, for either game. */
export function Banner({ f, game, guide }: { f: Fighter; game: Game; guide: Pick<Guide, 'glow' | 'line' | 'facts' | 'art'> }) {
  const other = game === '8' ? '7' : '8', there = twin(game, f.id);
  useEffect(() => GAME.set(game), [game]); // the tools open on the game you came from
  return (
    <>
    <header className="tf" style={{ '--glow': guide.glow, '--n': Math.max(...f.name.split(' ').map(w => w.length)), '--w': guide.art?.[0], '--cx': guide.art?.[1] } as CSSProperties}>
      <div className="tf-art" aria-hidden="true"><i /><img src={pic('body', f.id, game)} alt="" /></div>
      <div className="tf-in">
        <div className="tf-who">
          <p className="tf-style">{f.style}</p>
          <h1>{f.name}</h1>
          <p>{guide.line}</p>
          <div className="lu-keys"><a className="tk-key is-red" href="#combos">Combos</a><a className="tk-key" href="#moves">All {f.n} moves</a></div>
        </div>
        <dl className="tf-facts">{guide.facts.map(([v, unit, label]) => <div key={label}><dt>{label}</dt><dd><b>{v}</b> {unit}</dd></div>)}</dl>
      </div>
    </header>
    <div className="tp-bar">
      <nav className="tk-seg" aria-label="Which Tekken">{(['8', '7'] as const).map(g => g === game ? <a key={g} aria-current="page">Tekken {g}</a> : <a key={g} href={there ? pageOf(there, other) : withBase(`/tekken/fighters/?game=${g}`)} title={there ? undefined : `${f.name} isn’t in Tekken ${g}. See who is.`}>Tekken {g}{!there && <small>, not in it</small>}</a>)}</nav>
      <PadSwitch />
    </div>
    </>
  );
}

/** Guide text; a command in `backticks` is drawn as arrows and buttons. */
const drawn = (text: string) => text.split('`').map((s, i) => (i % 2 ? <Cmd key={i} cmd={s} /> : s));
const Text = ({ children }: { children: string }) => <p>{drawn(children)}</p>;
const Lines = ({ title, list, bad }: { title: string; list: Line[]; bad?: boolean }) => (
  <article className={'tk-box tf-side' + (bad ? ' is-bad' : '')}><h3>{title}</h3><ul>{list.map(([t, d]) => <li key={t}><b>{t}</b><Text>{d}</Text></li>)}</ul></article>
);
/** Without the letters the move table explains: "i11" is 11, "+39a" is +39. */
export const Stats = ({ m }: { m: Move }) => (
  <dl className="tf-st"><div><dt>Speed</dt><dd>{first(bare(m[4]))}</dd></div><div><dt>On block</dt><dd><Frames v={bare(m[5])} /></dd></div><div><dt>On hit</dt><dd><Frames v={bare(m[6])} /></dd></div></dl>
);

const GAPS = [10, 11, 12, 13, 14, 15, 16];
/** `answers`: what is fast enough for this many frames, best first. */
export function Punishes({ answers, note }: { answers: (gap: number, low: boolean) => Answer[]; note?: string }) {
  const [gap, setGap] = useState(13);
  const answer = (low: boolean, title: string, when: string): ReactNode => {
    const fits = answers(gap, low), [best] = fits, easy = best?.lifts && fits.find(p => !p.lifts);
    return (
      <article className="tk-box tf-pu-a">
        <h3>{title}</h3><small>{when}</small>
        {best ? <><Cmd cmd={best.m[0]} big />{best.m[1] && <b>{best.m[1]}</b>}<p>{best.dmg ? <><strong>{best.dmg}</strong> damage{best.lifts && ' with a combo'}</> : 'Launches them. Add a combo from below.'}</p>{easy && <p className="tf-pu-easy">Easier <Cmd cmd={easy.m[0]} /> <span><strong>{easy.dmg}</strong> damage</span></p>}</> : <p className="tf-pu-no">Nothing is fast enough. Take your turn back instead.</p>}
      </article>
    );
  };
  return (
    <Section id="punish" title="Punish" say="You blocked it. Tap how unsafe their move was and I’ll give you the answer.">
      <div className="tf-pu">
        <div className="tf-pu-gap tk-well" role="group" aria-label="How unsafe their move was, in frames">{GAPS.map(g => <button key={g} type="button" aria-pressed={g === gap} onClick={() => setGap(g)}>-{g}{g === 16 && <span> or worse</span>}</button>)}</div>
        <div className="tf-pu-out" aria-live="polite">{answer(false, 'Standing', 'After a high or a mid')}{answer(true, 'Crouching', 'After a low')}</div>
      </div>
      {note && <p className="tk-note">{note}</p>}
    </Section>
  );
}

const WORDS: [code: string, means: string][] = [
  ['ws', 'while standing up'], ['FC', 'while crouching'], ['CD', 'crouch dash: f, n, d, df'], ['BT', 'with your back to them'], ['SS', 'sidestep'], ['SSR', 'sidestep right'], ['SSL', 'sidestep left'],
  ['SWR', 'walk right'], ['SWL', 'walk left'], ['OTG', 'hits them on the ground'], ['2+3', 'in a Heat combo: your Heat Burst'],
];
/** Everything a group of combos is written with. */
export const words = (c: Guide['combos'][number]) => [...c.from, ...c.list.flat()].join(' ');
/** Only the short words the open tab uses, then its stances and the ones you enter those from. */
export function Legend({ text, stances = [] }: { text: string; stances?: Guide['stances'] }) {
  const has = (text: string, code: string) => new RegExp(`(^|[^\\w+.])${code.replace('+', '\\+')}(?![A-Za-z+])`).test(text);
  const all = [text, ...stances.filter(s => has(text, s[0])).map(s => s[2])].join(' '), used = (code: string) => has(all, code);
  return (
    <p className="tk-note tf-key">
      {WORDS.filter(w => used(w[0]) && !stances.some(s => s[0] === w[0])).map(([code, means]) => <span key={code}><Cmd cmd={code} /> {means}</span>)}
      {stances.filter(s => used(s[0])).map(([code, name, cmd]) => <span key={code}><Cmd cmd={code} /> {name}{cmd && <> <Cmd cmd={cmd} /></>}</span>)}
      {/(^|[ ,])n,/.test(all) && <span>Star: let go of the stick.</span>}
      <span>White arrow: hold it.</span>
    </p>
  );
}
function Combos({ guide }: { guide: Guide }) {
  const [at, setAt] = useState(0), combo = guide.combos[at], { from, list, name, counter } = combo, wall = !from.length, many = from.length > 1;
  return (
    <Section id="combos" title="Combos" say="Pick the move that launched them. The number is the damage of the whole thing.">
      <div className="tf-cb tk-box">
        <div className="tf-cb-tabs" role="group" aria-label="What started it">{guide.combos.map((c, i) => <button key={c.name} type="button" aria-pressed={i === at} onClick={() => setAt(i)}>{c.name === c.from[0] ? <Cmd cmd={c.name} /> : c.name}</button>)}</div>
        {from.length === 1 && <p className="tf-cb-from">Starts with <Cmd cmd={from[0]} />{counter && ' when it hits them out of their own attack.'}</p>}
        {many && <p className="tf-cb-from">These only launch when you hit them out of their own attack.</p>}
        {wall && <p className="tf-cb-from">Add one of these when your combo carries them to a wall.</p>}
        <ol aria-label={name}>
          {list.map(([tag, dmg, text]) => (
            <li key={tag + text}>
              <span className="tf-cb-t">{many ? <Cmd cmd={tag} /> : tag}</span>
              <Combo text={text} />
              <b className="tf-cb-d">{dmg > 0 && (wall ? '+' : '') + dmg}</b>
              <Copy text={wall ? text : `${many || counter ? 'CH ' : ''}${many ? tag : from[0]} ${text}`} />
            </li>
          ))}
        </ol>
        {list.some(l => !l[1]) && <p className="tf-cb-from">No number means the damage isn’t written down yet.</p>}
        <Legend text={words(combo)} stances={guide.stances} />
      </div>
    </Section>
  );
}

/** What to block, worst first. */
export const Unsafe = ({ moves }: { moves: Move[] }) => <ul className="tf-un">{unsafe(moves).map(m => <li key={m[0]} className="tk-box"><strong>{first(m[5])}</strong><div><Cmd cmd={m[0]} />{m[1] && <small>{m[1]}</small>}</div></li>)}</ul>;
const Versus = ({ f, guide, moves }: { f: Fighter; guide: Guide; moves: Move[] }) => (
  <Section id="versus" title={`Beat ${f.name}`} say="Fighting one online? Remember these three things.">
    <ol className="tf-vs">{guide.versus.map(([t, d]) => <li key={t} className="tk-box"><b>{drawn(t)}</b><Text>{d}</Text></li>)}</ol>
    <h3 className="tk-h3">Block these, then hit back</h3>
    <Unsafe moves={moves} />
  </Section>
);
export const Links = ({ f, game }: { f: Fighter; game: Game }) => (
  <p className="tf-go">
    <a className="tk-key" href={withBase(`/tekken/matchup?me=${f.id}&game=${game}`)}>Compare with another fighter</a>
    <a className="tk-key" href={withBase(`/tekken/punish-finder?vs=${f.id}&game=${game}`)}>Punish {f.name}</a>
    <a className="tk-key" href={withBase(`/tekken/fighters/?game=${game}`)}>All fighters</a>
  </p>
);

export function FighterPage({ f, guide, moves }: { f: Fighter; guide: Guide; moves: Move[] }) {
  const move = (cmd: string) => moves.find(m => m[0] === cmd)!;
  return (
    <div className="tk ph">
      <Banner f={f} game="8" guide={guide} />
      <Section id="plan" title="Game plan" say="What this fighter is great at, and what will get you hit.">
        <div className="tf-plan"><Lines title="Strong" list={guide.good} /><Lines title="Weak" list={guide.bad} bad /></div>
      </Section>
      <Section id="learn" title="Learn these first" say={`${f.n} moves is a lot. Start with six.`}>
        <ol className="tf-learn">{guide.learn.map(([cmd, use, text]) => { const m = move(cmd); return <li key={cmd} className="tk-box"><Cmd cmd={cmd} big /><h3>{use}</h3><small>{m[1]}</small><Text>{text}</Text><Stats m={m} /></li>; })}</ol>
      </Section>
      <Punishes answers={(gap, low) => punish8(guide, moves, gap, low)} />
      <Combos guide={guide} />
      <Versus f={f} guide={guide} moves={moves} />
      <Section id="moves" title="Every move" say={`All ${f.n}. Speed is in frames, so lower is faster. On block, -10 or worse can be punished.`}>
        <MoveTable game="8" f={f} moves={moves} hint={`Try ${guide.learn[1][0]} or a name`} />
        <p className="tk-note">Moves from wavu.wiki through TekkenDocs, {MOVES_DAY}. Combos and punishes from wavu.wiki. After a number, a: in the air or knocked down, d: on the ground, c: crouching, g: can still block.</p>
        <Links f={f} game="8" />
      </Section>
    </div>
  );
}
