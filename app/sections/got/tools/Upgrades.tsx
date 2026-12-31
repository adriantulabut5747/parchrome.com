// Upgrade costs: every weapon and armor with its picture, each level's cost, the total and who does it.
import { withBase } from '~/shell/paths';
import { Section } from '~/sections/aaa';
import { ART, Go, GotPage, sources } from '../core';
import SRC from '../data/sources.json';
import { COSTS, HIDES, MARKET, NAME, sum, type Gear } from '../data/costs';

const g = (f: string) => withBase(`/aaa/ghost-of-tsushima/g/${f}.webp`);
const n = (x?: number) => x == null ? '' : x.toLocaleString('en-US');

function Cost({ x }: { x: Gear }) {
  const cols = (Object.keys(NAME) as (keyof typeof NAME)[]).filter(m => x.lv.some(([, c]) => c[m])), all = sum(x.lv);
  return (
    <article id={x.id} className="aa-box got-up">
      <img src={g(x.pic)} alt={x.alt} loading="lazy" decoding="async" />
      <div><h3>{x.name}</h3><p>{x.does}</p>
        <div className="got-cost-scroll"><table>
          <thead><tr><th scope="col">Level</th>{cols.map(m => <th key={m} scope="col">{NAME[m]}</th>)}</tr></thead>
          <tbody>{x.lv.map(([l, c]) => <tr key={l}><th scope="row">{l}</th>{cols.map(m => <td key={m}>{n(c[m])}</td>)}</tr>)}</tbody>
          <tfoot><tr><th scope="row">All</th>{cols.map(m => <td key={m}>{n(all[m])}</td>)}</tr>
            <tr className="is-ng"><th scope="row">{x.plus[0]}</th>{cols.map(m => <td key={m}>{n(x.plus[1][m])}</td>)}</tr></tfoot>
        </table></div>
        <p className="got-up-at"><b>{x.who}</b> {x.at}</p></div>
    </article>
  );
}

export function Upgrades() {
  return (
    <GotPage noButtons noSpoilers title="Upgrade costs" art={ART('upgrades')} checked="2026-12-30" intro="What every level of your swords, bows and armor costs, who does it, and where to get what you miss." sources={sources(SRC.upgrades)}>
      <Section id="costs" title="Weapons and armor" sub="“All” is level II to the top. The last line is one more level that only New Game+ opens.">
        <div className="got-ups">{COSTS.map(x => <Cost key={x.id} x={x} />)}</div>
      </Section>
      <Section id="trapper" title="Carry more" sub="The trapper makes your quiver and bags bigger for predator hides.">
        <article className="aa-box got-up">
          <img src={g('up-trapper')} alt="The trapper, who buys linen for supplies" loading="lazy" decoding="async" />
          <div><div className="got-cost-scroll"><table>
            <thead><tr><th scope="col">How many you carry</th><th scope="col">II</th><th scope="col">III</th><th scope="col">New Game+</th></tr></thead>
            <tbody>{HIDES.map(([what, ...v]) => <tr key={what}><th scope="row">{what}</th>{v.map((x, i) => <td key={i}>{x}</td>)}</tr>)}</tbody>
          </table></div>
          <p className="got-up-at"><b>Cost</b> 10 hides for level II, 20 for III, 30 for New Game+. Wind chimes and firecrackers cost 5, 10 and 20.</p></div>
        </article>
      </Section>
      <Section id="where" title="Buy or sell what you miss" sub="Trappers buy and sell for supplies. Each one has only a few of the rare things.">
        <div className="aa-box got-cost"><div className="got-cost-scroll"><table>
          <thead><tr><th scope="col">One of</th><th scope="col">Costs you</th><th scope="col">Pays you</th></tr></thead>
          <tbody>{MARKET.map(([what, buy, sell]) => <tr key={what}><th scope="row">{what}</th><td>{buy ?? 'Not sold'}</td><td>{sell ?? 'Not bought'}</td></tr>)}</tbody>
        </table></div></div>
        <ul className="aa-tips got-rules got-two-col got-gap-wide">
          <li className="aa-box"><b>Out of supplies? Sell linen</b><p>You end up with far more than armor needs. 50 linen pay 750 supplies.</p></li>
          <li className="aa-box"><b>Done with your bows?</b><p>Sell the bamboo and yew wood you still pick up.</p></li>
          <li className="aa-box"><b>Gold and steel come from camps</b><p>Every big camp you free gives gold. Steel lies in the tents.</p></li>
          <li className="aa-box"><b>Wax wood comes from shrines</b><p>Two bows need 12 in all. <Go href="tools/shrines">All 17 shrine climbs</Go></p></li>
        </ul>
        <p className="got-links"><Go href="tools/items">Every material: what it is for and where to find it</Go></p>
      </Section>
    </GotPage>
  );
}
