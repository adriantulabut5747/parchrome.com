// One fighter: who they are, the moves to learn first, what to punish with, combos, how to beat them, every move.
// The words and combos are in data/tekken/<fighter>.json; every number about a move comes from the move table.
import './lobby.css';
import './fighter.css';
import { useEffect, useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import { withBase } from '~/shell/paths';
import { MOVES_DAY } from './data';
import { useParts, type Part } from './PartKeys';
import { useLook } from './useLook';
import { levels, search, total, type Fighter, type Move } from './moves';
import { Cmd, first, Frames, pic, Rest, Section } from './parts';

type Line = [title: string, text: string];
/** With a third number the move launches: the damage of its combo, or 0 when nobody has written it down. */
type Punish = [frames: number, cmd: string, combo?: number];
export interface Guide {
  glow: string; line: string; facts: [value: string, unit: string, label: string][];
  good: Line[]; bad: Line[]; learn: [cmd: string, use: string, text: string][];
  punish: { stand: Punish[]; crouch: Punish[] };
  /** from: what launched it, nothing for wall combos. counter: only when it hits them out of a move. Damage 0: not written down. */
  combos: { name: string; from: string[]; counter?: boolean; list: [tag: string, damage: number, combo: string][] }[];
  versus: Line[]; stances?: [code: string, name: string, cmd: string][]; taken: string;
  /** The picture's width as a share of the banner's height, and the point of it (0 to 1) that stands in the middle. */
  art?: [width: number, middle: number];
}

function Banner({ f, guide }: { f: Fighter; guide: Guide }) {
  return (
    <header className="tf" style={{ '--glow': guide.glow, '--n': Math.max(...f.name.split(' ').map(w => w.length)), '--w': guide.art?.[0], '--cx': guide.art?.[1] } as CSSProperties}>
      <div className="tf-art" aria-hidden="true"><i /><img src={pic('body', f.id)} alt="" /></div>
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
  );
}

/** Guide text; a command in `backticks` is drawn as arrows and buttons. */
const drawn = (text: string) => text.split('`').map((s, i) => (i % 2 ? <Cmd key={i} cmd={s} /> : s));
const Text = ({ children }: { children: string }) => <p>{drawn(children)}</p>;
const Lines = ({ title, list, bad }: { title: string; list: Line[]; bad?: boolean }) => (
  <article className={'tk-box tf-side' + (bad ? ' is-bad' : '')}><h3>{title}</h3><ul>{list.map(([t, d]) => <li key={t}><b>{t}</b><Text>{d}</Text></li>)}</ul></article>
);
/** Without the letters the move table explains: "i11" is 11, "+39a" is +39. */
const bare = (s: string) => s.replace(/[a-z]+/g, '');
const Stats = ({ m }: { m: Move }) => (
  <dl className="tf-st"><div><dt>Speed</dt><dd>{first(bare(m[4]))}</dd></div><div><dt>On block</dt><dd><Frames v={bare(m[5])} /></dd></div><div><dt>On hit</dt><dd><Frames v={bare(m[6])} /></dd></div></dl>
);

const GAPS = [10, 11, 12, 13, 14, 15, 16];
function Punishes({ guide, move }: { guide: Guide; move: (cmd: string) => Move }) {
  const [gap, setGap] = useState(13);
  const answer = (list: Punish[], title: string, when: string): ReactNode => {
    const fits = list.filter(p => p[0] <= gap).map(([, cmd, combo]) => ({ m: move(cmd), lifts: combo != null, dmg: combo ?? total(move(cmd)[3]) })).sort((a, b) => +b.lifts - +a.lifts || b.dmg - a.dmg);
    const [best] = fits, easy = best?.lifts && fits.find(p => !p.lifts);
    return (
      <article className="tk-box tf-pu-a">
        <h3>{title}</h3><small>{when}</small>
        {best ? <><Cmd cmd={best.m[0]} big /><b>{best.m[1]}</b><p>{best.dmg ? <><strong>{best.dmg}</strong> damage{best.lifts && ' with a combo'}</> : 'Launches them. Add a combo from below.'}</p>{easy && <p className="tf-pu-easy">Easier <Cmd cmd={easy.m[0]} /> <strong>{easy.dmg}</strong> damage</p>}</> : <p className="tf-pu-no">Nothing is fast enough. Take your turn back instead.</p>}
      </article>
    );
  };
  return (
    <Section id="punish" title="Punish" say="You blocked it. Tap how unsafe their move was and I’ll give you the answer.">
      <div className="tf-pu">
        <div className="tf-pu-gap tk-well" role="group" aria-label="How unsafe their move was, in frames">{GAPS.map(g => <button key={g} type="button" aria-pressed={g === gap} onClick={() => setGap(g)}>-{g}{g === 16 && <span> or worse</span>}</button>)}</div>
        <div className="tf-pu-out" aria-live="polite">{answer(guide.punish.stand, 'Standing', 'After a high or a mid')}{answer(guide.punish.crouch, 'Crouching', 'After a low')}</div>
      </div>
    </Section>
  );
}

/** "b+4 df+1,df+2 T!": each part on its own, the Tornado as the game's own icon. */
const Combo = ({ text }: { text: string }) => (
  <div className="tf-cb-c">{text.split(' ').map((c, i) => c === 'T!' ? <img key={i} src={pic('icon', 'tornado')} alt="Tornado" title="Tornado" width="24" height="24" loading="lazy" /> : <Cmd key={i} cmd={c} />)}</div>
);
const WORDS: [code: string, means: string][] = [
  ['ws', 'while standing up'], ['FC', 'while crouching'], ['CD', 'crouch dash: f, n, d, df'], ['BT', 'with your back to them'], ['SS', 'sidestep'], ['SSR', 'sidestep right'], ['SSL', 'sidestep left'],
  ['SWR', 'walk right'], ['SWL', 'walk left'], ['OTG', 'hits them on the ground'], ['2+3', 'in a Heat combo: your Heat Burst'],
];
/** Only the short words the open tab uses, then its stances and the ones you enter those from. */
function Legend({ combo, stances = [] }: { combo: Guide['combos'][number]; stances: Guide['stances'] }) {
  const has = (text: string, code: string) => new RegExp(`(^|[^\\w+.])${code.replace('+', '\\+')}(?![A-Za-z+])`).test(text);
  const text = [...combo.from, ...combo.list.flat()].join(' '), all = [text, ...stances.filter(s => has(text, s[0])).map(s => s[2])].join(' '), used = (code: string) => has(all, code);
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
  const [at, setAt] = useState(0), [said, setSaid] = useState('');
  useEffect(() => { if (!said) return; const t = setTimeout(() => setSaid(''), 2000); return () => clearTimeout(t); }, [said]);
  const { from, list, name, counter } = guide.combos[at], wall = !from.length, many = from.length > 1;
  const copy = (tag: string, text: string) => navigator.clipboard.writeText(wall ? text : `${many || counter ? 'CH ' : ''}${many ? tag : from[0]} ${text}`).then(() => setSaid(text), () => setSaid('!'));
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
              <button type="button" className="tk-key" onClick={() => copy(tag, text)}><span role="status">{said === text ? 'Copied' : said === '!' ? 'Not allowed' : 'Copy'}</span></button>
            </li>
          ))}
        </ol>
        {list.some(l => !l[1]) && <p className="tf-cb-from">No number means the damage isn’t written down yet.</p>}
        <Legend combo={guide.combos[at]} stances={guide.stances} />
      </div>
    </Section>
  );
}

function Versus({ f, guide, moves }: { f: Fighter; guide: Guide; moves: Move[] }) {
  const seen = new Set<string>();
  const unsafe = moves.filter(m => m[1] && parseInt(m[5], 10) <= -13 && !/^(H|R|DVK|FC)\./.test(m[0]) && !m[0].includes('DVK')).sort((a, b) => parseInt(a[5], 10) - parseInt(b[5], 10))
    .filter(m => { const k = m[0].split(/,(?=[1-4])/)[0]; return !seen.has(k) && seen.add(k); }).slice(0, 6);
  return (
    <Section id="versus" title={`Beat ${f.name}`} say="Fighting one online? Remember these three things.">
      <ol className="tf-vs">{guide.versus.map(([t, d]) => <li key={t} className="tk-box"><b>{drawn(t)}</b><Text>{d}</Text></li>)}</ol>
      <h3 className="tk-h3">Block these, then hit back</h3>
      <ul className="tf-un">{unsafe.map(m => <li key={m[0]} className="tk-box"><strong>{first(m[5])}</strong><div><Cmd cmd={m[0]} /><small>{m[1]}</small></div></li>)}</ul>
    </Section>
  );
}

const FILTERS: [name: string, fits: (m: Move) => boolean, icon?: string][] = [
  ['All', () => true],
  ['Lows', m => /l/i.test(m[2])],
  ['Safe', m => parseInt(m[5], 10) >= -9],
  ['Heat engagers', m => /\bhe\b/.test(m[8]), 'heat'],
  ['Homing', m => /\bhom\b/.test(m[8]), 'homing'],
  ['Power crush', m => /\bpc\b/.test(m[8]), 'power_crush'],
  ['Throws', m => /^th/.test(m[2])],
];
function Moves({ f, moves, guide }: { f: Fighter; moves: Move[]; guide: Guide }) {
  const [q, setQ] = useState(''), [by, setBy] = useState(0);
  const hits = useMemo(() => search(`${f.name} ${q}`, [f], { [f.id]: moves }).map(h => h[1]).filter(FILTERS[by][1]), [f, moves, q, by]);
  return (
    <Section id="moves" title="Every move" say={`All ${f.n}. Speed is in frames, so lower is faster. On block, -10 or worse can be punished.`}>
      <div className="tk-find">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5" /><path d="m15.5 15.5 5 5" /></svg>
        <input type="search" value={q} onChange={e => setQ(e.target.value)} aria-label={`Search ${f.name}’s moves`} placeholder={`Try ${guide.learn[1][0]} or a name`} autoComplete="off" spellCheck={false} />
      </div>
      <div className="tf-mv-by" role="group" aria-label="Show">{FILTERS.map(([n, , icon], i) => <button key={n} type="button" aria-pressed={i === by} onClick={() => setBy(i)}>{icon && <img src={pic('icon', icon)} alt="" width="20" height="20" />}{n}</button>)}</div>
      <div className="tf-mv tk-box">
        <table>
          <thead><tr><th scope="col">Move</th><th scope="col">Hits</th><th scope="col">Damage</th><th scope="col">Speed</th><th scope="col">On block</th><th scope="col">On hit</th></tr></thead>
          <tbody>{hits.map((m, i) => <tr key={m[0] + i}><td><Cmd cmd={m[0]} />{m[1] && <small>{m[1]}</small>}</td><td>{levels(m[2])}</td><td>{m[3] || '–'}</td><td><b>{first(m[4])}</b></td><td><Frames v={m[5]} /></td><td><Frames v={m[6]} /></td></tr>)}</tbody>
        </table>
        {hits.length > 15 && <Rest key={by + q}>All {hits.length} moves</Rest>}
        <p className="tf-mv-n" aria-live="polite">{hits.length ? `${hits.length} ${hits.length === 1 ? 'move' : 'moves'}` : `Nothing called “${q.trim()}” here.`}</p>
      </div>
      <p className="tk-note">Moves from wavu.wiki through TekkenDocs, {MOVES_DAY}. Combos and punishes from wavu.wiki. After a number, a: in the air or knocked down, d: on the ground, c: crouching, g: can still block. <a href={withBase('/tekken/#fighters')}>See the other fighters</a></p>
    </Section>
  );
}

const PARTS: Part[] = [['Plan', 'plan'], ['Learn', 'learn'], ['Punish', 'punish'], ['Combos', 'combos'], ['Beat', 'versus'], ['Moves', 'moves']];

export function FighterPage({ f, guide, moves }: { f: Fighter; guide: Guide; moves: Move[] }) {
  const move = (cmd: string) => moves.find(m => m[0] === cmd)!, look = useLook(), { at, keys } = useParts(PARTS, look === 'b');
  return (
    <div className="tk" data-look={look} data-part={at}>
      <Banner f={f} guide={guide} />
      {keys}
      <Section id="plan" title="Game plan" say="What this fighter is great at, and what will get you hit.">
        <div className="tf-plan"><Lines title="Strong" list={guide.good} /><Lines title="Weak" list={guide.bad} bad /></div>
      </Section>
      <Section id="learn" title="Learn these first" say={`${f.n} moves is a lot. Start with six.`}>
        <ol className="tf-learn">{guide.learn.map(([cmd, use, text]) => { const m = move(cmd); return <li key={cmd} className="tk-box"><Cmd cmd={cmd} big /><h3>{use}</h3><small>{m[1]}</small><Text>{text}</Text><Stats m={m} /></li>; })}</ol>
      </Section>
      <Punishes guide={guide} move={move} />
      <Combos guide={guide} />
      <Versus f={f} guide={guide} moves={moves} />
      <Moves f={f} moves={moves} guide={guide} />
    </div>
  );
}
