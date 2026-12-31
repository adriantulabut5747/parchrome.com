// Archive: the areas in order with a map and a level for each, early runes, upgrade stones and their bells, and the whetblades.
import { useState } from 'react';
import { Hush, Icon, Page, Seg, Tips, to, useTicks, Section } from '~/sections/aaa';
import { BELLS, inArea, LANDS, pinName, SHADOW, STONES, WHET, type Area } from './areaList';
import { at, L, mapPin, Row } from './bits';
import { ELD } from './data';
import { Cut, PinRows, Runs, type Want } from './pinRows';
import { somber, stonesFor } from './power';
import { Stepper } from './Stepper';

const SOURCES = [
  ['Elden Ring Wiki: levels for each place', 'https://eldenring.wiki.gg/wiki/Recommended_Level_by_Location'], ['Dot Esports: route and boss order', 'https://dotesports.com/general/news/best-progression-route-and-boss-order-in-elden-ring'], ['Gamer Tweak: levels', 'https://gamertweak.com/recommended-level-elden-ring'], ['Twinfinite: levels', 'https://twinfinite.net/guides/elden-ring-recommended-areas-by-level/'], ['GameLeap: levels', 'https://gameleap.com/articles/elden-ring-all-areas-listed-by-level'], ['Charlie Intel: route and blessing levels', 'https://charlieintel.com/games/elden-ring-progression-best-route-recommended-levels-311691'],
  ['GamesRadar: how to reach each expansion area', 'https://www.gamesradar.com/games/action-rpg/shadow-of-the-erdtree-unlock-map-regions-areas'], ['GGRecon: the expansion’s areas', 'https://ggrecon.com/guides/elden-ring-shadow-of-the-erdtree-areas'], ['Upcomer: the way around Stormveil', 'https://upcomer.com/how-to-skip-the-margit-and-godrick-boss-fights-in-elden-ring'],
  ['PC Gamer: runes', 'https://www.pcgamer.com/uk/elden-ring-rune-farm-guide/'], ['Push Square: runes', 'https://www.pushsquare.com/guides/elden-ring-best-locations-to-farm-runes-to-level-up-fast'], ['GameSpot: early runes', 'https://gamespot.com/articles/elden-ring-best-early-rune-farming-areas-to-level-up-fast/1100-6501200/'], ['Beebom: runes', 'https://beebom.com/elden-ring-rune-farm-locations/amp/'],
  ['RPG Site: Great Runes', 'https://www.rpgsite.net/feature/12451-elden-ring-great-runes-rune-arc-how-to-equip-a-great-rune-to-power-up'], ['Windows Central: stones and bells', 'https://www.windowscentral.com/elden-ring-list-smithing-stone-and-bell-bearing-locations'], ['GameSpot: how to upgrade weapons', 'https://www.gamespot.com/articles/elden-ring-how-to-upgrade-weapons/1100-6501026/'],
  ['Elden Ring Wiki: how many stones', 'https://eldenring.wiki.gg/wiki/Smithing_Stones'], ['PC Gamer: smithing stones', 'https://www.pcgamer.com/where-to-get-smithing-stones-elden-ring'],
  ['PowerPyx: smithing bells', 'https://www.powerpyx.com/elden-ring-all-smithing-stone-miners-bell-bearing-locations/'], ['PowerPyx: somber bells', 'https://www.powerpyx.com/elden-ring-all-somberstone-miners-bell-bearing-locations/'], ['Gamepur: whetblades', 'https://www.gamepur.com/guides/all-whetblades-in-elden-ring-and-where-to-find-them'],
  ['PlayStation Blog: tips for the expansion', 'https://blog.playstation.com/2024/06/20/elden-ring-shadow-of-the-erdtree-5-spoiler-free-tips/'],
] as const;

const Words = ({ t }: { t: string }) => <>{t.split(/(\{\{.*?\}\})/).map((x, i) => (x.startsWith('{{') ? <Hush key={i}>{x.slice(2, -2)}</Hush> : x))}</>;
const HAD = new Map([...LANDS, ...SHADOW].map(a => [a, inArea(a)]));

function AreaRow({ a, n, tag }: { a: Area; n: number; tag: boolean }) {
  const t = useTicks(), have = HAD.get(a)!, all = have.flatMap(h => h.ids), boss = pinName(a.boss);
  return (
    <li className="aa-box eld-area" id={'area-' + a.id}>
      <Cut g={a.g} name={a.n} />
      <div>
        <header><h4>{n}. {a.n}{tag && a.story && <small>Part of the story</small>}</h4><strong>{a.lv ? 'Level ' + a.lv : 'Blessing ' + a.bless}{a.up && <small>weapon {a.up}</small>}</strong></header>
        <p className="eld-area-l">{a.line}</p>
        <dl>
          <Row k="Way in" v={<Words t={a.way} />} />
          <Row k="Do here" v={<Words t={a.do} />} />
          <Row k="Big fight" v={boss && <a className="aa-link" {...to(mapPin(a.boss!))}>{boss}<Icon n="go" /></a>} />
        </dl>
        {all.length > 0 && <ul className="eld-have" aria-label="What you have ticked here">{have.map(h => <li key={h.kind}><b>{t.count(h.ids)} of {h.ids.length}</b> {h.name}</li>)}</ul>}
      </div>
    </li>
  );
}
function Route() {
  const [land, setLand] = useState<'base' | 'dlc'>('base'), [what, setWhat] = useState<'all' | 'story'>('all');
  const list = (land === 'base' ? LANDS : SHADOW).filter(a => what === 'all' || a.story);
  return (
    <>
      <div className="aa-tools"><Seg label="Which land" items={[['base', 'Lands Between'], ['dlc', 'Land of Shadow']]} value={land} pick={setLand} /><Seg label="How much" items={[['all', 'Everything'], ['story', 'Only the story']]} value={what} pick={setWhat} /></div>
      <ol className="eld-way">{list.map((a, i) => <AreaRow key={a.id} a={a} n={i + 1} tag={what === 'all'} />)}</ol>
      <p className="aa-note eld-foot">The counts come from your ticks on the map. Spots with two items count as one.{land === 'dlc' && <> Not there yet? <L at="guides/blessings#open">How to get into the expansion</L></>}</p>
    </>
  );
}

const asWant = (list: readonly { id: string; name: string; how: string; gets?: string }[], group?: string): Want[] => list.map(p => ({ id: p.id, name: p.name, sub: p.gets, what: p.how, group }));
const RINGS = BELLS.flatMap(b => asWant(b.list, b.name)), BLADES = asWant(WHET);

/** How many stones a weapon still needs, from the level it has to the one you want. */
function Stones() {
  const [now, setNow] = useState(0), [goal, setGoal] = useState(25), a = somber(now), b = somber(goal), need = stonesFor(now, goal);
  const cell = (n: number, to: number) => (n ? <><b>{n}</b> <small>to +{to}</small></> : <span className="eld-no">0</span>);
  return (
    <div className="eld-calc">
      <div className="eld-mine">
        <Stepper name="Your weapon" value={now} min={0} max={24} set={v => { setNow(v); setGoal(g => Math.max(v + 1, g)); }} say={'Somber +' + a} />
        <Stepper name="The level you want" value={goal} min={now + 1} max={25} set={setGoal} say={'Somber +' + b} />
      </div>
      <div className="aa-box eld-stones"><table>
        <thead><tr><th scope="col">Stone</th><th scope="col">Normal weapon</th><th scope="col">Somber weapon</th></tr></thead>
        <tbody>{STONES.map((n, i) => (
          <tr key={n} className={need[i] || (i >= a && i < b) ? '' : 'is-off'}>
            <th scope="row">{i < 9 ? `Smithing Stone [${n}]` : `${n} Smithing Stone`}</th><td>{i === 8 ? <span className="eld-no">not used</span> : cell(need[i], i === 9 ? 25 : Math.min(goal, i * 3 + 3))}</td><td>{cell(i >= a && i < b ? 1 : 0, i + 1)}</td>
          </tr>
        ))}</tbody>
        <tfoot><tr><th scope="row">All together</th><td><b>{need.reduce((x, y) => x + y)}</b></td><td><b>{Math.max(0, b - a)}</b></td></tr></tfoot>
      </table></div>
    </div>
  );
}

export const Areas = () => (
  <Page game={ELD} className="eld-page" checked="2026-12-30" noButtons title="Where to go next" art="/aaa/elden-ring/photos/stormveil.webp" intro="Every area in the order most players can handle it, with a level and a weapon to aim for. Plus early runes and upgrade stones." sources={SOURCES}>
    <Section id="route" title="The areas in order" sub="If a place hurts too much, go one up in this list and come back stronger. In the Land of Shadow your blessing counts, not your level."><Route /></Section>
    <Section id="runes" title="Runes while you’re still weak" sub="Four places that pay well for how little they ask.">
      <Runs />
      <p className="aa-note eld-foot">A Gold-Pickled Fowl Foot adds 30% to the runes you get for a few minutes. The <L at="tools/items?q=gold scarab">Gold Scarab</L> adds 20% for as long as you wear it. Use both.</p>
    </Section>
    <Section id="stones" title="How many upgrade stones" sub="Somber weapons use Somber Smithing Stones, one for each level. Every other weapon needs twelve of a kind.">
      <Stones />
      <p className="aa-note eld-foot">The anvil in the Church of Elleh goes up to +3. Hewg at Roundtable Hold does the rest. The Ancient Dragon ones have <L at="map?kind=stones">their own pins on the map</L>.</p>
    </Section>
    <Section id="bells" title="Buy the stones instead" sub="Bring a bell to the Twin Maiden Husks at Roundtable Hold, and they sell you what it stands for, as many as you like."><PinRows list={RINGS} what="bells, by name or place" tick="Found" /></Section>
    <Section id="whetblades" title="Whetblades" sub="They change what a normal weapon grows with. Magic for a mage, Heavy for a strong arm, Blood for bleed."><PinRows list={BLADES} what="whetblades" tick="Found" /></Section>
    <Section id="tips" title="Good to know">
      <Tips tips={[
        ['Levels are a guide', 'The game never tells you a level. These are what several players’ guides agree on, and a good weapon is worth ten levels.', at('levels')],
        ['You can leave any fight', 'If a boss stops you, ride somewhere else for an evening. Nothing gets harder while you’re away.', at(3900)],
        ['Weapon before level', 'A new weapon level often gives more than a whole evening of runes. Upgrade before you farm.', at('stone')],
        ['Spend before you fight', 'You drop every rune you carry when you die. Level up or buy stones before you walk through a fog door.', at(162)],
      ]} />
    </Section>
  </Page>
);
