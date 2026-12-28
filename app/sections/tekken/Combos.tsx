// The combo library: everything we have for one fighter in one list, biggest first or shortest first.
import { useState } from 'react';
import { withBase } from '~/shell/paths';
import { pageOf, who } from './data';
import type { Guide } from './facts';
import { Legend, words } from './FighterPage';
import { inGame, known } from './FrameData';
import { Page, Picker, Seg, useGame, useParam } from './Page';
import { Cmd, Combo, Copy } from './parts';
import { needs, SOURCE7, steps } from './Seven';
import { useCombos7, useGuide } from './useMoves';

interface Row { key: string; start: string; text: string; dmg: number; when: string; wall: boolean; steps: number }
const EASY = 7;
const rows8 = (g: Guide): Row[] => g.combos.flatMap(c => c.list.map(([tag, dmg, text]) => {
  const many = c.from.length > 1, start = many ? tag : c.from[0] ?? '', wall = !c.from.length;
  return { key: c.name + tag + text, start, text, dmg, wall, steps: steps(text) + (start ? 1 : 0), when: [wall ? 'At a wall' : many || c.counter ? 'Counter hit' : '', many || tag === 'Main' ? '' : wall && /wall/i.test(tag) ? '' : tag].filter(Boolean).join(', ') };
}));
type By = 'big' | 'easy' | 'wall';

export function Combos() {
  const game = useGame(), [pick, setPick] = useParam('fighter', 'jin', known), id = inGame(game, pick), f = who(game, id)!, [by, setBy] = useState<By>('big');
  const guide = useGuide(game === '8' ? id : null), old = useCombos7(), bad = guide === 'fail' || old === 'fail';
  const all: Row[] | null = bad ? null : game === '8' ? guide && rows8(guide) : old && old[id].map(c => ({ key: String(c[4]), start: '', text: c[1], dmg: c[0], when: needs(c), wall: c[3].includes('wall'), steps: steps(c[1]) }));
  const list = all && [...all].filter(r => by !== 'wall' ? !r.wall || game === '7' : r.wall).sort((a, b) => (by === 'easy' ? a.steps - b.steps || b.dmg - a.dmg : b.dmg - a.dmg));
  return (
    <Page id="combos" both pad line="Every combo we have for every fighter. Pick yours, find one you can do, and practise it." bar={<Picker game={game} id={id} set={setPick} label="Fighter" />}>
      <div className="cl-by"><Seg<By> label="Show" all={[['big', 'Most damage'], ['easy', 'Shortest first'], ['wall', 'At a wall']]} on={by} set={setBy} />{list && <p>{list.length} {list.length === 1 ? 'combo' : 'combos'} for {f.name}</p>}</div>
      {bad ? <p className="tp-none">The combos did not load. Check your connection and reload the page.</p> : !list ? <p className="tp-none tp-wait">Getting the combos.</p> : !list.length ? <p className="tp-none">Nobody has written down a wall combo for {f.name} yet.</p> : (
        <ol className="cl">
          {list.map(r => { const text = (r.start ? r.start + ' ' : '') + r.text; return (
            <li key={r.key} className="tk-box">
              <div className="cl-d"><b>{r.dmg > 0 ? (r.wall && game === '8' ? '+' : '') + r.dmg : '–'}</b><small>{r.dmg > 0 ? 'damage' : 'not known'}</small></div>
              <div className="cl-m">
                <p>{r.steps} presses{r.steps <= EASY && <em>Easy</em>}{r.when && <span>{r.when}</span>}</p>
                {r.start && <span className="cl-s"><Cmd cmd={r.start} /></span>}<Combo text={r.text} />
              </div>
              <div className="cl-k"><Copy text={text} /></div>
            </li>); })}
        </ol>
      )}
      {list && list.length > 0 && <Legend text={game === '8' && guide && guide !== 'fail' ? guide.combos.map(words).join(' ') : list.map(r => r.text).join(' ')} stances={game === '8' && guide && guide !== 'fail' ? guide.stances : undefined} />}
      <p className="tk-note">{game === '8' ? 'Combos from wavu.wiki. The damage is for the whole thing. ' : <>{SOURCE7} </>}<a href={pageOf(id, game)}>{f.name}’s page</a> has the moves to learn first, and in the <a href={withBase('/tekken/combo-maker')}>combo maker</a> you can write your own.</p>
    </Page>
  );
}
