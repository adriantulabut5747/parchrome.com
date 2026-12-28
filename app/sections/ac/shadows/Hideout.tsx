// The Hideout Planner: tap the level of each building, see what to build next and what it all still costs.
import { Key, Section, Tips, useStored } from '~/sections/aaa';
import { AcPage } from '../core';
import { GOODS, left, levelsOf, MAX, next, ROOMS, type Cost } from './rooms';

const R = ['0', 'I', 'II', 'III'], n = (v: number) => v.toLocaleString('en-US'), G8 = 'https://game8.co/games/Assassins-Creed-Shadows/archives/';
const price = (u: Cost) => GOODS.filter(([k]) => u[k]).map(([k, w]) => `${n(u[k])}\u00a0${w.toLowerCase()}`).join(', ');
const ALL = left(ROOMS.map(r => r.from));
export function Hideout() {
  const [raw, save] = useStored('pc-aaa-ac-sh-hideout', ''), lv = levelsOf(raw), need = left(lv), todo = next(lv), done = !todo.length;
  const set = (i: number, v: number) => save(lv.map((x, j) => (j === i ? (v === x && v > ROOMS[i].from ? v - 1 : Math.max(v, ROOMS[i].from)) : x)).join('.'));
  return (
    <AcPage game="shadows" checked="2026-12-28" title="Hideout Planner" art={7} at="50% 22%" noButtons noSpoilers intro="Tap what you have built. See what to build next, what it gives you, and what the whole hideout still costs."
      sources={[['Game8, hideout upgrades', G8 + '504654'], ['Gamer Guides, building the hideout', 'https://www.gamerguides.com/assassins-creed-shadows/guide/the-hideout/basics/building-and-upgrading-the-hideout'], ['AndyReloads, before you build the hideout', 'https://www.youtube.com/watch?v=P7RzsLXKH6Y'], ['JorRaptor, get these early', 'https://www.youtube.com/watch?v=kHSwTepUmAg']]}>
      <Section id="rooms" title="Your hideout today" sub="It opens on the hideout as you get it. The order beside it is the one most guides agree on.">
        <div className="ac-jack">
          <ul className="ac-parts ac-rooms">{ROOMS.map((r, i) => { const up = r.up[lv[i] - r.from]; return (
            <li key={r.id} className="ac-part" data-done={!up || undefined}><b>{r.name}<small>{up ? up.gives : r.what}</small></b>
              <div role="group" aria-label={`${r.name}, level`}>{Array.from({ length: MAX(r) }, (_, k) => k + 1).map(v => <button key={v} type="button" aria-pressed={v <= lv[i]} aria-label={MAX(r) > 1 ? `Level ${v}` : 'Built'} disabled={v <= r.from} onClick={() => set(i, v)}>{MAX(r) > 1 ? R[v] : 'Built'}</button>)}</div>
              <span>{up ? price(up) : 'Done'}</span></li>); })}</ul>
          <aside className="aa-box ac-need" aria-live="polite">
            {!done && <><h3>Build next</h3><ol>{todo.map(x => <li key={x.room.id + x.to}><b>{x.room.name}{MAX(x.room) > 1 && ` ${R[x.to]}`}</b><small>{price(x.up)}</small>{x.room.where && <small>{x.room.where}</small>}</li>)}</ol></>}
            <h3>{done ? 'Your hideout is finished' : 'Still needed in all'}</h3>
            <dl>{GOODS.map(([k, w]) => <div key={k}><dt>{w}</dt><dd>{n(need[k])}</dd><i aria-hidden="true"><u style={{ transform: `scaleX(${1 - need[k] / ALL[k]})` }} /></i></div>)}</dl>
            <Key small onClick={() => save('')}>Start over</Key>
          </aside>
        </div>
      </Section>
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
