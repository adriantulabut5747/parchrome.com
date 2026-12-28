// One Tekken 7 fighter. Nobody wrote guides for it that we may use, so what to learn, punish and block is worked out from the move
// table (facts.ts). The game is finished: these numbers don't change any more.
import { by7, type Combo7 } from './data';
import { Banner, Legend, Links, Punishes, Stats, Unsafe } from './FighterPage';
import { facts7, learn7, punish7 } from './facts';
import type { Move } from './moves';
import { MoveTable } from './MoveTable';
import { Cmd, Combo, Copy, Section } from './parts';

/** What a combo needs before it works, in words. */
const NEEDS: Record<string, string> = { counter: 'Counter hit', wall: 'At a wall', rage: 'With Rage', art: 'Ends in a Rage Art' };
export const needs = (c: Combo7) => c[3].split(' ').map(n => NEEDS[n]).filter(Boolean).join(', ');
/** How many times you press a button in it. */
export const steps = (text: string) => text.match(/[1-4](?:\+[1-4])*/g)?.length ?? 0;
export const Combos7 = ({ list }: { list: Combo7[] }) => (
  <div className="tf-cb tk-box">
    <ol>
      {list.map(c => (
        <li key={c[4]}>
          <span className="tf-cb-t">{needs(c) || `${steps(c[1])} presses`}</span>
          <Combo text={c[1]} />
          <b className="tf-cb-d">{c[0]}</b>
          <Copy text={c[1]} />
        </li>
      ))}
    </ol>
    <Legend text={list.map(c => c[1]).join(' ')} />
  </div>
);
export const SOURCE7 = <>Moves: RBNorway’s sheets through TekkenDocs. Combos: <a href="https://tekken7combo.kagewebsite.com/" target="_blank" rel="noreferrer">tekken7combo.kagewebsite.com</a>. Capital letters in front of a move are that fighter’s own stances.</>;

export function Seven({ id, moves, combos }: { id: string; moves: Move[]; combos: Combo7[] }) {
  const f = by7[id];
  return (
    <div className="tk ph tf7">
      <Banner f={f} game="7" guide={{ glow: f.ac, line: f.line, facts: facts7(moves) }} />
      <Section id="learn" title="Learn these first" say={`${f.n} moves is a lot. These are the best of each kind by the numbers.`}>
        <ol className="tf-learn">{learn7(moves).map(([use, text, m]) => <li key={use} className="tk-box"><Cmd cmd={m[0]} big /><h3>{use}</h3><p>{text}</p><Stats m={m} /></li>)}</ol>
      </Section>
      <Punishes answers={(gap, low) => punish7(moves, gap, low)} note="Worked out from the move list. Electrics and dash moves count the time the stick needs." />
      <Section id="combos" title="Combos" say="The biggest ones people have written down. The number is the damage of the whole thing.">
        <Combos7 list={combos} />
      </Section>
      <Section id="versus" title={`Beat ${f.name}`} say="Block these, then hit back.">
        <Unsafe moves={moves} />
      </Section>
      <Section id="moves" title="Every move" say={`All ${f.n}. Speed is in frames, so lower is faster. On block, -10 or worse can be punished.`}>
        <MoveTable game="7" f={f} moves={moves} hint="Try df+2 or 1,2" />
        <p className="tk-note">{SOURCE7}</p>
        <Links f={f} game="7" />
      </Section>
    </div>
  );
}
