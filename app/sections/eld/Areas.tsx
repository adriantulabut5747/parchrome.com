// Tools: the areas in order with a level for each, early runes, Great Runes, upgrade stones, and the way into the expansion.
import { useState } from 'react';
import { Hush, Icon, Page, Seg, Steps, Tips, to, useTicks } from '~/sections/aaa';
import { BELLS, GREAT, HAVE, inArea, LANDS, pinName, RUNES, SHADOW, STONES, WHET, type Area } from './areaList';
import { at, mapPin, PinGo, Row, Sec, Tick } from './bits';
import { CHECKED, ELD } from './data';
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
  const t = useTicks(), have = HAD.get(a)!, all = have.flatMap(h => h.ids), got = t.count(all), boss = pinName(a.boss);
  return (
    <li className={got === all.length ? 'is-done' : ''} id={'area-' + a.id}>
      <span className="eld-rank">{got === all.length ? <Icon n="check" /> : n}</span>
      <details>
        <summary>
          <span className="eld-it"><b>{a.n}{tag && a.story && <span className="aa-tag">Story</span>}</b><small>{a.line}</small></span>
          <span className="eld-hit eld-lv">{a.lv ? 'Level ' + a.lv : 'Blessing ' + a.bless}{a.up && <small>weapon {a.up}</small>}</span>
          <Icon n="chev" className="aa-chev" />
        </summary>
        <div className="aa-pin-more">
          <dl>
            <Row k="Way in" v={<Words t={a.way} />} />
            <Row k="Do here" v={<Words t={a.do} />} />
            <Row k="Big fight" v={boss && <a className="aa-link" {...to(mapPin(a.boss!))}>{boss}<Icon n="go" /></a>} />
          </dl>
          <ul className="eld-have">{have.map(h => <li key={h.kind}><b>{t.count(h.ids)}/{h.ids.length}</b> {h.name}</li>)}</ul>
        </div>
      </details>
      <PinGo id={a.g} name={a.n} />
    </li>
  );
}
function Route() {
  const [land, setLand] = useState<'base' | 'dlc'>('base'), [what, setWhat] = useState<'all' | 'story'>('all');
  const list = (land === 'base' ? LANDS : SHADOW).filter(a => what === 'all' || a.story);
  return (
    <>
      <div className="aa-tools"><Seg label="Which land" items={[['base', 'Lands Between'], ['dlc', 'Land of Shadow']]} value={land} pick={setLand} /><Seg label="How much" items={[['all', 'Everything'], ['story', 'Only the story']]} value={what} pick={setWhat} /></div>
      <ol className="aa-box aa-list eld-its eld-why eld-route">{list.map((a, i) => <AreaRow key={a.id} a={a} n={i + 1} tag={what === 'all'} />)}</ol>
      <p className="aa-note">The counts come from your ticks on the map. Spots with two items count as one.</p>
    </>
  );
}

function Things({ list }: { list: readonly { id: string; name: string; how: string; gets?: string }[] }) {
  const t = useTicks();
  return (
    <ul className="aa-box aa-list eld-its eld-why">
      {list.map(p => (
        <li key={p.id} className={t.has(p.id) ? 'is-done' : ''}>
          <Tick id={p.id} name={p.name} say="I have it" />
          <details>
            <summary><span className="eld-it"><b>{p.name}</b><small>{p.gets}</small></span><Icon n="chev" className="aa-chev" /></summary>
            <div className="aa-pin-more"><dl><Row k="Where" v={p.how} /></dl></div>
          </details>
          <PinGo id={p.id} name={p.name} />
        </li>
      ))}
    </ul>
  );
}
function Bells() {
  const [at, setAt] = useState('0'), b = BELLS[+at];
  return <><Seg label="Which bells" items={BELLS.map((x, i) => [String(i), x.name] as const)} value={at} pick={setAt} /><div className="eld-gap"><Things key={at} list={b.list} /></div></>;
}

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

export function Areas() {
  return (
    <Page game={ELD} className="eld-page" checked={CHECKED} noButtons title="Where to go next" art="/aaa/elden-ring/photos/stormveil.webp" intro="Every area in the order most players can handle it, with a level and a weapon to aim for. Plus early runes and upgrade stones." sources={SOURCES}>
      <Sec id="route" ico="areas" title="The areas in order" sub="If a place hurts too much, go one row up and come back stronger. In the Land of Shadow your blessing counts, not your level."><Route /></Sec>
      <Sec id="runes" ico={162} title="Runes while you’re still weak" sub="Four places that pay well for how little they ask.">
        <ol className="eld-runes">{RUNES.map(r => <li key={r.n} className="aa-box eld-pad"><h3>{r.n}</h3><p className="eld-runes-get"><b>{r.get}</b><span>{r.when}</span></p><p>{r.how}</p><a className="aa-key is-small" {...to(mapPin(r.pin))}><Icon n="pin" />Show on the map</a></li>)}</ol>
        <p className="aa-note">A Gold-Pickled Fowl Foot adds 30% to the runes you get for a few minutes. The <a className="aa-link" {...to('/elden-ring/tools/items?q=gold scarab')}>Gold Scarab</a> adds 20% for as long as you wear it. Use both.</p>
      </Sec>
      <Sec id="stones" ico="stone" title="Upgrade stones" sub="Twelve of a kind is a lot to find. Get the bells, and the shop at Roundtable Hold sells them to you.">
        <Stones />
        <p className="aa-note">Somber weapons use Somber Smithing Stones, one for each level. The anvil in the Church of Elleh goes up to +3. Hewg at Roundtable Hold does the rest. The Ancient Dragon ones have <a className="aa-link" {...to('/elden-ring/map?kind=stones')}>their own pins on the map</a>.</p>
        <div className="eld-gap"><Bells /></div>
      </Sec>
      <Sec id="whetblades" ico="key" title="Whetblades" sub="They change what a normal weapon grows with. Magic for a mage, Heavy for a strong arm, Blood for bleed."><Things list={WHET} /></Sec>
      <Sec id="great" ico="tower" title="Great Runes" sub="Any two open the way into the capital. Each one needs its Divine Tower first, then a Rune Arc to switch it on until you die."><Things list={GREAT} /></Sec>
      <Sec id="shadow" ico="dlc-start" title="How to start the expansion" sub="You need Shadow of the Erdtree and two bosses. You don’t have to finish the game first.">
        <Steps steps={[
          ['Beat Starscourge Radahn', <>He waits in Redmane Castle in the south of Caelid. Level 60 to 70 is enough. <a className="aa-link" {...to(mapPin('b1252380800'))}>Show on the map</a></>],
          ['Get to Mohgwyn Palace', <>The quick way is <a className="aa-link" {...to('/elden-ring/tools/quests#varre')}>Varré’s quest</a>, which works long before you see the snow. The slow way is the portal in the west of the Consecrated Snowfield.</>],
          ['Beat Mohg, Lord of Blood', <>Aim for level 110 and a weapon at +20. The Purifying Crystal Tear stops his worst attack. <a className="aa-link" {...to(mapPin('b12050800'))}>Show on the map</a></>],
          ['Touch the arm', 'It hangs out of the cocoon behind him. You wake up in Gravesite Plain, and you can go back whenever you like.'],
          ['Look for fragments first', 'Fifty Scadutree Fragments raise your blessing to 20. Each level makes you hit harder and take less damage, and it only counts in the Land of Shadow.'],
        ]} />
      </Sec>
      <Sec id="tips" ico="hidden-rules" title="Good to know" sub="Four things that hold in every area.">
        <Tips tips={[
          ['Levels are a guide', 'The game never tells you a level. These are what several players’ guides agree on, and a good weapon is worth ten levels.', at('levels')],
          ['You can leave any fight', 'If a boss stops you, ride somewhere else for an evening. Nothing gets harder while you’re away.', at(3900)],
          ['Weapon before level', 'A new weapon level often gives more than a whole evening of runes. Upgrade before you farm.', at('stone')],
          ['Spend before you fight', 'You drop every rune you carry when you die. Level up or buy stones before you walk through a fog door.', at(162)],
        ]} />
      </Sec>
    </Page>
  );
}
