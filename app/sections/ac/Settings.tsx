// Best settings: pick how strong your PC is and copy the list, in the order of the game's own Graphics menu.
import { useState } from 'react';
import { withBase } from '~/shell/paths';
import { Seg } from '~/sections/aaa';
import './valhalla/resources.css';

/** Name in the menu, the value for a slow, a middle and a strong PC, how much speed it costs (0 to 3), what it does. */
export type Setting = readonly [name: string, slow: string, mid: string, strong: string, cost: 0 | 1 | 2 | 3, what: string];
/** Its id (the picture is public/aaa/<dir>/set/<id>.webp), its button, one line. In the order slow, middle, strong. */
export type Pc = readonly [id: string, name: string, line: string];
const COST = ['Free', 'A little', 'Some', 'A lot'];
export function Settings({ game, dir = `ac/${game}`, pcs, rows }: { /** The game's folder in public/aaa: "elden-ring". */ dir?: string; /** Or an Assassin's Creed game: "odyssey" is the folder ac/odyssey. */ game?: string; pcs: readonly [Pc, Pc, Pc]; rows: readonly Setting[] }) {
  const [pc, pick] = useState(pcs[1][0]), i = pcs.findIndex(p => p[0] === pc);
  return (
    <div className="aa-box va-set">
      <header>
        <img key={pc} src={withBase(`/aaa/${dir}/set/${pc}.webp`)} alt="" decoding="async" />
        <Seg label="Your PC" items={pcs.map(([k, name]) => [k, name] as const)} value={pc} pick={pick} />
        <p aria-live="polite">{pcs[i][2]}</p>
      </header>
      <ul>{rows.map(r => <li key={r[0]}>
        <h3>{r[0]}</h3><strong key={r[i + 1] as string}>{r[i + 1]}</strong>
        <p>{r[5]}</p><small data-c={r[4]}><i aria-hidden="true" /><span>{COST[r[4]]}</span></small>
      </li>)}</ul>
    </div>
  );
}
