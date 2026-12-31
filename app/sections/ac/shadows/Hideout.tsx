// The Hideout Planner: tap the level of each building, see what to build next and what it all still costs.
import { withBase } from '~/shell/paths';
import { Key, Section, Tips, useStored } from '~/sections/aaa';
import { AcPage } from '../core';
import { GOODS, LATER, left, levelsOf, MAX, next, ROOMS, type Cost } from './rooms';
import './shadows.css';

const R = ['0', 'I', 'II', 'III'], n = (v: number) => v.toLocaleString('en-US'), G8 = 'https://game8.co/games/Assassins-Creed-Shadows/archives/';
const price = (u: Cost) => GOODS.filter(([k]) => u[k]).map(([k, w]) => `${n(u[k])}\u00a0${w.toLowerCase()}`).join(', ');
const ALL = left(ROOMS.map(r => r.from));
export function Hideout() {
  const [raw, save] = useStored('pc-aaa-ac-sh-hideout', ''), lv = levelsOf(raw), need = left(lv), todo = next(lv), done = !todo.length;
  const set = (i: number, v: number) => save(lv.map((x, j) => (j === i ? (v === x && v > ROOMS[i].from ? v - 1 : Math.max(v, ROOMS[i].from)) : x)).join('.'));
  return (
    <AcPage game="shadows" checked="2026-12-30" title="Hideout Planner" art={7} at="50% 22%" noButtons noSpoilers intro="Tap what you have built. You see what the next level gives, what it costs, and what the whole hideout still needs."
      sources={[['Game8, hideout upgrades', G8 + '504654'], ['Gamers Heroes, how each room opens. The room pictures too', 'https://www.gamersheroes.com/game-guides/how-to-unlock-all-base-buildings-rooms-in-assassins-creed-shadows/'], ['PC Gamer, the picture of the study, the stables and the kakurega', 'https://www.pcgamer.com/games/assassins-creed/ac-shadows-hideout-best-buildings-upgrades/'], ['Ubisoft, notes to every update', 'https://store.steampowered.com/news/app/3159330'], ['Gamer Guides, building the hideout', 'https://www.gamerguides.com/assassins-creed-shadows/guide/the-hideout/basics/building-and-upgrading-the-hideout'], ['AndyReloads, before you build the hideout', 'https://www.youtube.com/watch?v=P7RzsLXKH6Y'], ['JorRaptor, get these early', 'https://www.youtube.com/watch?v=kHSwTepUmAg']]}>
      <Section id="rooms" title="Your hideout today" sub="It opens on the hideout as you get it. “Build next” follows the order most guides agree on.">
        <div className="ac-jack">
          <ul className="ac-sh-rooms">{ROOMS.map((r, i) => { const up = r.up[lv[i] - r.from]; return (
            <li key={r.id} className="aa-box" data-done={!up || undefined}>
              <img src={withBase(`/aaa/ac/shadows/rooms/${r.id}.webp`)} alt="" loading="lazy" decoding="async" />
              <div><h3>{r.name}</h3><p>{up ? up.gives : `Done. ${r.up[r.up.length - 1].gives}`}</p>{up && r.where && !lv[i] && <p className="ac-sh-dim">{r.where}</p>}
                {up && <p className="ac-sh-price">{GOODS.filter(([k]) => up[k]).map(([k, w]) => <span key={k}><b>{n(up[k])}</b>{w.toLowerCase()}</span>)}</p>}</div>
              <div className="ac-sh-lv" role="group" aria-label={`${r.name}, level`}>{Array.from({ length: MAX(r) }, (_, k) => k + 1).map(v => <button key={v} type="button" aria-pressed={v <= lv[i]} aria-label={MAX(r) > 1 ? `Level ${v}` : `Built: ${r.name}`} disabled={v <= r.from} onClick={() => set(i, v)}>{MAX(r) > 1 ? R[v] : 'Built'}</button>)}</div>
            </li>); })}</ul>
          <aside className="aa-box ac-need" aria-live="polite">
            {!done && <><h3>Build next</h3><ol>{todo.map(x => <li key={x.room.id + x.to}><b>{x.room.name}{MAX(x.room) > 1 && ` ${R[x.to]}`}</b><small>{price(x.up)}</small>{x.room.where && <small>{x.room.where}</small>}</li>)}</ol></>}
            <h3>{done ? 'Your hideout is finished' : 'Still needed in all'}</h3>
            <dl>{GOODS.map(([k, w]) => <div key={k}><dt>{w}</dt><dd>{n(need[k])}</dd><i aria-hidden="true"><u style={{ transform: `scaleX(${1 - need[k] / ALL[k]})` }} /></i></div>)}</dl>
            <Key small onClick={() => save('')}>Start over</Key>
          </aside>
        </div>
      </Section>
      <Section id="later" title="Levels that came later" sub="Update 1.1.1 gave every building two more levels. These are the ones Ubisoft explained. We found no price for them that we trust, so they are not in the sums above."><Tips tips={LATER} /></Section>
      <Section id="how" title="Where the wood and stone come from"><Tips tips={[
        ['Mark the big stockpiles', 'Hold the button at a stockpile and a scout carries it home. It arrives when the season changes.'],
        ['Take all of them in a castle', 'Castles and forts have the most. Mark them on your way out.'],
        ['Three contracts, every season', 'Each region has three. They pay in crops, wood and minerals.'],
        ['Two more scouts for nothing', 'The quest Finding New Allies gives you two. Each Study level adds another.'],
        ['Cheaper forever', 'With a hideout level of 5, engravings cost 20% less. Decorations raise that level too.'],
        ['For the achievement', 'Master Builder needs hideout level 13. Buildings and decorations both count.'],
      ]} /></Section>
    </AcPage>
  );
}
