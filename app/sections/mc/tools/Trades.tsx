// /minecraft/tools/villager: what every villager and the wandering trader buy and sell, level by level. The trades are the
// game's own (26.4.1 trade files, data/mc/trades.json); a price like "5–64" is what an enchanted item can cost.
import { useMemo, useState } from 'react';
import { Bench, Group } from '../Bench';
import { itemPic, nice, u } from '../core';
import { ToolPage } from '../Hero';
import { Notes } from '../Ready';
import { useList } from '../java/parts';
import './makers.css';
import './trades.css';

type Stack = [id: string, count: number | string];
interface Trade { w: Stack[]; g: Stack; max: number; xp?: number; note?: string; from?: string[]; any?: string[] }
interface Level { pick: number; trades: Trade[] }
interface Data { names: Record<string, string>; jobs: Record<string, Level[]> }

const SCENES = import.meta.glob<string>('./villagers/*.webp', { eager: true, query: '?no-inline', import: 'default' });
const scene = (job: string) => SCENES[`./villagers/${job}.webp`];
/** Each job's block, in the order the tiles stand. */
const JOBS: Record<string, string> = {
  librarian: 'lectern', cleric: 'brewing_stand', armorer: 'blast_furnace', toolsmith: 'smithing_table', weaponsmith: 'grindstone', fletcher: 'fletching_table', farmer: 'composter',
  fisherman: 'barrel', butcher: 'smoker', leatherworker: 'cauldron', cartographer: 'cartography_table', mason: 'stonecutter', shepherd: 'loom', wandering_trader: '',
};
const LEVELS: [string, string, string][] = [['Novice', 'stone', ''], ['Apprentice', 'iron', '10 XP'], ['Journeyman', 'gold', '70 XP'], ['Expert', 'emerald', '150 XP'], ['Master', 'diamond', '250 XP']];
const ROAMS = ['Buys from you', 'Sells', 'Sells, rarer'];
const say = (a: string[]) => (a.length > 1 ? a.slice(0, -1).join(', ') + ' and ' + a.at(-1) : a[0]);
const ARROW = <svg className="vl-arrow" viewBox="0 0 22 15" aria-label="for" role="img" shapeRendering="crispEdges"><path d="M0 6h14V0h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1v1h-1V9H0z" /></svg>;

export function Trades() {
  const d = useList<Data>('trades');
  const [job, setJob] = useState('librarian');
  const [q, setQ] = useState('');
  const name = (id: string) => (d && d.names[id]) || nice(id);
  /** 9 emeralds, 1 book */
  const some = (id: string, n: number | string) => name(id) + (n !== 1 && /^(emerald|book|diamond)$/.test(id) ? 's' : '');
  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const hits = useMemo(() => {
    if (!d || !words.length) return null;
    const has = (t: Trade) => { const all = [...t.w.map(x => name(x[0])), name(t.g[0]), ...(t.any ?? []).map(name), t.note ?? ''].join(' ').toLowerCase(); return words.every(w => all.includes(w)); };
    // emerald is on every line: it finds nothing by itself
    return Object.keys(JOBS).map(j => ({ job: j, rows: d.jobs[j].flatMap((l, i) => l.trades.filter(has).map(t => ({ t, i }))) })).filter(x => x.rows.length);
  }, [d, words.join(' ')]); // eslint-disable-line react-hooks/exhaustive-deps
  const go = (j: string) => { setJob(j); setQ(''); };
  const roams = job === 'wandering_trader';

  const row = (t: Trade, key: number, level?: string) => (
    <li key={key}>
      <div className="vl-give">{t.w.map(([id, n]) => <span key={id}><i className="mb-slot"><img src={itemPic(id)} alt="" loading="lazy" /></i><span><b>{n}</b> {some(id, n)}</span></span>)}</div>
      {ARROW}
      <div className="vl-get"><span><i className="mb-slot"><img src={itemPic(t.g[0])} alt="" loading="lazy" /></i><span>{t.g[1] !== 1 && <b>{t.g[1]} </b>}{t.any ? name(t.g[0]).replace(/^(White|Oak|Tube) /, 'Any ') : some(t.g[0], t.g[1])}
        <small>{[level, t.note, t.from && 'Only in ' + say(t.from) + ' villages', `Up to ${t.max} times`].filter(Boolean).join('. ')}</small></span></span></div>
    </li>
  );

  return (
    <ToolPage title="Villager Trades" intro="Everything each villager buys and sells, and the level they need.">
      <Bench label="Villager trades" className="mb--pin vl" left={<>
        <div className="mb-stage vl-stage">
          {scene(job) && <img key={job} src={scene(job)} alt="" />}
          <div>
            <h2>{nice(job)}</h2>
            <p>{roams ? 'Turns up near you now and then, and leaves again' : <><img src={itemPic(JOBS[job])} alt="" width="24" height="24" />Works at a {nice(JOBS[job]).toLowerCase()}</>}</p>
          </div>
        </div>
        <div className="vl-jobs">
          <Group title="Villager">
            <div className="mb-tiles">
              {Object.entries(JOBS).map(([j, block]) => <button key={j} type="button" className="mb-tile" aria-pressed={job === j} onClick={() => go(j)}><img src={block ? itemPic(block) : u('/minecrafticons/eggs/wandering_trader.png')} alt="" /><span>{nice(j)}</span></button>)}
            </div>
          </Group>
        </div>
      </>}>
        <label className="mb-field"><span>Find an item</span><input type="search" value={q} placeholder="Mending book, glass, ender pearl…" autoComplete="off" spellCheck={false} onChange={e => setQ(e.target.value)} /></label>
        {d === false && <p className="mb-hint" role="status">The trades didn’t load. Reload the page to try again.</p>}
        {d && hits && (hits.length ? hits.map(h => (
          <Group key={h.job} title={nice(h.job)} acts={<button type="button" onClick={() => go(h.job)}>All their trades</button>}>
            <ul className="vl-rows">{h.rows.map(({ t, i }, k) => row(t, k, h.job === 'wandering_trader' ? undefined : LEVELS[i][0]))}</ul>
          </Group>
        )) : <p className="mb-hint" role="status">Nobody trades that. {/mending|sharp|protect|effic|fortune|silk|unbreak/i.test(q) ? 'Every enchantment is a random book from a Librarian.' : 'Try one word of the item’s name.'}</p>)}
        {d && !hits && d.jobs[job].map((l, i) => (
          <Group key={i} title={roams ? ROAMS[i] : LEVELS[i][0]} note={<>{!roams && LEVELS[i][2] && `after ${LEVELS[i][2]}`}</>} acts={l.trades.length > l.pick && <span className="vl-pick">{l.pick} of these {l.trades.length}</span>}>
            <ul className="vl-rows" data-level={roams ? undefined : LEVELS[i][1]}>{l.trades.map((t, k) => row(t, k))}</ul>
          </Group>
        ))}
      </Bench>
      <Notes id="vl-tips" title="Better trades" list={[
        [itemPic('lectern'), 'Reroll the first trades', 'Break the job block and place it again until you like what they offer. It works until your first trade with them.'],
        [itemPic('golden_apple'), 'Cure a zombie villager', 'Throw a splash potion of Weakness on it, then feed it a golden apple. It gives you a big discount for good.'],
        [itemPic('clock'), 'Let them restock', 'A trade runs out after the number of times shown. They fill it again at their job block, up to twice a day.'],
        [itemPic('ominous_bottle'), 'Win a raid', 'Hero of the Village makes every trade in the village cheaper for 40 minutes, and they throw you gifts.'],
      ]} />
    </ToolPage>
  );
}
