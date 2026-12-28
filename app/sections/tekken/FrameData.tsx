// Every move of one fighter, with the numbers that matter.
import { by, MOVES_DAY, pageOf, who } from './data';
import { MoveTable } from './MoveTable';
import { Page, Picker, useGame, useParam } from './Page';
import { SOURCE7 } from './Seven';
import { useMoves } from './useMoves';

export const known = (v: string) => !!(who('8', v) || who('7', v));
/** The fighter in the address, or the nearest thing in this game: Jin, who is in both. */
export const inGame = (game: '8' | '7', id: string, other = 'jin') => (who(game, id) ? id : other);

export function FrameData() {
  const game = useGame(), [pick, setPick] = useParam('fighter', 'jin', known), id = inGame(game, pick), f = who(game, id)!, table = useMoves(game);
  return (
    <Page id="frame-data" both pad line="How fast every move is, and what happens when they block it." bar={<Picker game={game} id={id} set={setPick} label="Fighter" />}>
      <ul className="tp-key">
        <li><b>Speed</b>Lower is faster. A jab is 10.</li>
        <li><b>On block</b>-10 or worse: they can hit you back.</li>
        <li><b>On hit</b>Above 0 it’s still your turn.{game === '8' && ' a: they are in the air, d: on the floor, c: crouching, g: they can still block.'}</li>
      </ul>
      {table === 'fail' ? <p className="tp-none">The moves did not load. Check your connection and reload the page.</p>
        : !table ? <p className="tp-none tp-wait">Getting the moves.</p>
        : <MoveTable key={game + id} game={game} f={f} moves={table[id]} hint={game === '8' ? 'Try df+2 or a move’s name' : 'Try df+2 or 1,2'} />}
      <p className="tk-note">{game === '8' ? `Moves from wavu.wiki through TekkenDocs, ${MOVES_DAY}. After a number, a: in the air or knocked down, d: on the ground, c: crouching, g: can still block. ` : <>{SOURCE7} </>}<a href={pageOf(id, game)}>{game === '8' ? by[id].name : f.name}’s page has combos and punishes.</a></p>
    </Page>
  );
}
