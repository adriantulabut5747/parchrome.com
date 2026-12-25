// Tools: every weapon, armor set, talisman, Ash of War, Spirit Ash and spell: where it is, what it needs, and whether you can use it.
import { useEffect, useState } from 'react';
import { forgetScroll, Icon, Key, None, Page, Search, Seg, Tips, to, useSpoilers, useTicks } from '~/sections/aaa';
import { at, Done, Hurt, Hurts, Pic, PinGo, Row, Sec, Tick, useFind } from './bits';
import { Choose, options } from './Choose';
import { CHECKED, ELD } from './data';
import { BUILDS_UP, cover, GEAR, needs, TYPES, type Gear, type Kind } from './gear';
import { FRESH, Mine, useMine } from './Mine';
import { strength } from './power';

const SOURCES = [
  ['The game’s own tables, read with an open tool', 'https://github.com/thefifthmatt/SoulsRandomizers'], ['MapGenie: Elden Ring', 'https://mapgenie.io/elden-ring'],
  ['RPG Site: every remembrance and its rewards', 'https://www.rpgsite.net/feature/12459-elden-ring-remembrance-all-remembrances-what-boss-weapons-they-unlock-and-how-to-clone-them'],
  ['Twinfinite: the expansion’s remembrances', 'https://twinfinite.net/guides/all-elden-ring-shadow-of-the-erdtree-remembrances-rewards/'],
  ['Elden Ring Wiki: armor sets', 'https://eldenring.wiki.gg/wiki/Armor_Sets'], ['Pro Game Guides: where to find all armor sets', 'https://progameguides.com/elden-ring/where-to-find-all-armor-sets-in-elden-ring/'],
  ['Vulkk: every armor set and its place', 'https://vulkk.com/2022/04/24/full-elden-ring-armor-sets-catalog-and-locations-guide/'], ['GamingBolt: the expansion’s armor sets', 'https://gamingbolt.com/elden-ring-shadow-of-the-erdtree-all-armor-sets-and-their-locations/amp'],
] as const;
const TABS = [['', 'All'], ['weapon', 'Weapons'], ['armor', 'Armor'], ['talisman', 'Talismans'], ['ash', 'Ashes of War'], ['spirit', 'Spirits'], ['spell', 'Spells']] as const;
const ONE = { weapon: 'Weapon', armor: 'Armor', talisman: 'Talisman', ash: 'Ash of War', spirit: 'Spirit Ash', spell: 'Spell' } as const;
const PLACE = [['', 'Everywhere'], ['base', 'Lands Between'], ['dlc', 'Land of Shadow']] as const;
const ORDER = [['', 'A to Z'], ['poise', 'Most poise first']] as const;
const STONES = ['Can’t be upgraded', 'Smithing Stones, up to +25', 'Somber Smithing Stones, up to +10'] as const;
const text = (g: Gear) => [g.n, g.k, g.w, g.d, g.pc?.join(' '), g.s, g.e, g.f?.join(' '), ONE[g.kind], g.x ? 'dlc shadow of the erdtree' : ''].join(' ');
const STEP = 40;

/** What stands at the right of a row: the one fact you compare by. */
const brief = (g: Gear) => (g.kind === 'spirit' ? (g.c![0] ? g.c![0] + ' FP' : g.c![1] + ' HP') : g.kind === 'spell' ? g.c![0] + ' FP' : g.kind === 'weapon' ? g.k : g.kind === 'armor' ? g.po + ' poise' : '');

function ItemRow({ g, open, short }: { g: Gear; open: boolean; short: boolean }) {
  const t = useTicks(), where = cover(g.w, open);
  return (
    <li className={t.has(g.id) ? 'is-done' : ''}>
      <Tick id={g.id} name={g.n} say="I have it" />
      <details>
        <summary><Pic i={g.i} size={44} /><span className="eld-it"><b>{g.n}{g.e && <Hurt n={g.e} />}</b>{g.kind === 'armor' && <small className="eld-it-p">{g.po} poise, weighs {g.lb}</small>}<small>{g.d ?? where}</small></span><span className="eld-it-k">{brief(g)}</span><Icon n="chev" className="aa-chev" /></summary>
        <div className="aa-pin-more">
          <dl>
            <Row k="Where" v={g.d && `${where}.`} />
            <Row k="Quest" v={g.to && <a className="aa-link" {...to('/elden-ring/tools/quests#' + g.to)}>See its steps<Icon n="go" /></a>} />
            <Row k="Needs" v={needs(g.q) && <span className={short ? 'eld-short' : ''}>{needs(g.q)}</span>} />
            <Row k="Type" v={g.kind === 'weapon' || g.kind === 'spell' ? g.k : null} />
            <Row k="Builds up" v={g.e && <Hurts list={[g.e]} />} />
            <Row k="Skill" v={g.s} />
            <Row k="Pieces" v={g.pc?.join(', ')} />
            <Row k="Weight" v={g.lb && (g.pc ? `${g.lb} for the whole set` : g.lb)} />
            <Row k="Poise" v={g.po} />
            <Row k="Upgrades" v={g.u == null ? null : STONES[g.u]} />
            <Row k="Fits" v={g.f?.join(', ')} />
            <Row k="Affinity" v={g.a} />
            <Row k="Costs" v={g.c && (g.kind === 'spell' ? `${g.c[0]} FP, ${g.c[1]} memory slot${g.c[1] > 1 ? 's' : ''}` : g.c[0] ? g.c[0] + ' FP' : g.c[1] + ' HP')} />
            <Row k="From" v={g.x && 'Shadow of the Erdtree'} />
          </dl>
        </div>
      </details>
      {g.g ? <PinGo id={g.g} name={g.n} /> : g.to ? <a className="aa-go" {...to('/elden-ring/tools/quests#' + g.to)} aria-label={'The quest that gives ' + g.n}><Icon n="go" /></a> : <i className="aa-go is-off" />}
    </li>
  );
}

function List() {
  const t = useTicks(), [open] = useSpoilers(), [mine] = useMine(), f = useFind(GEAR, text);
  const [kind, setKind] = useState<Kind | ''>(''), [type, setType] = useState(''), [status, setStatus] = useState(''), [place, setPlace] = useState<(typeof PLACE)[number][0]>('');
  const [firm, setFirm] = useState(false), [fit, setFit] = useState(false), [miss, setMiss] = useState(false), [n, setN] = useState(STEP);
  useEffect(() => { const at = new URLSearchParams(location.search), q = at.get('q'), k = at.get('kind'); if (q) f.setQ(q); if (k && k in ONE) setKind(k as Kind); if (q || k) forgetScroll(); }, []); // a pin on the map links here by name, a guide by kind
  const set = <T,>(go: (v: T) => void) => (v: T) => { go(v); setN(STEP); };
  const arms = !kind || kind === 'weapon'; // only weapons have a type and build something up
  // Two hands count for a weapon, never for a spell.
  const own = mine.v.join() !== FRESH.join(); // stats nobody typed say nothing about you
  const short = (g: Gear) => !!g.q?.some((v, i) => v > (i || g.kind !== 'weapon' ? mine.v[i] : strength(g, mine)));
  const picked = (g: Gear) => (!kind || g.kind === kind) && (!type || g.k === type) && (!status || g.e === status) && (!place || !!g.x === (place === 'dlc'));
  const shown = GEAR.filter(picked), list = GEAR.filter((g, i) => picked(g) && (!miss || !t.has(g.id)) && (!fit || !short(g)) && f.fits(i));
  if (firm) list.sort((a, b) => b.po! - a.po!);
  if (f.words.length) { const q = f.words.join(' '); list.sort((a, b) => +b.n.toLowerCase().includes(q) - +a.n.toLowerCase().includes(q)); } // a name first, then a place that has the word
  // The words are right and only a filter is in the way: keep the words.
  const hid = f.words.length > 0 && !list.length && GEAR.some((_, i) => f.fits(i));
  const clear = () => { if (!hid) f.setQ(''); setKind(''); setType(''); setStatus(''); setFirm(false); setPlace(''); setFit(false); setMiss(false); setN(STEP); };
  return (
    <div className="eld-items">
      <div className="aa-tools"><Search what={GEAR.length.toLocaleString('en-US') + ' items'} value={f.q} set={set(f.setQ)} /><Seg label="Kind" items={TABS} value={kind} pick={set(v => { setKind(v); if (v !== 'weapon') { setType(''); setStatus(''); } if (v !== 'armor') setFirm(false); })} /></div>
      <div className="eld-picks">
        <Key small icon="check" pressed={fit} onClick={() => set(setFit)(!fit)}>What I can use</Key>
        <Key small icon="hide" pressed={miss} onClick={() => set(setMiss)(!miss)}>What I miss</Key>
        <Choose name={arms ? 'Type and place' : kind === 'armor' ? 'Order and place' : 'Place'} show={'Show ' + list.length.toLocaleString('en-US')} groups={[
          ...(arms ? [
            { title: 'Weapon type', items: options('All types', TYPES), value: type, pick: set((v: string) => { setType(v); if (v) setKind('weapon'); }) },
            { title: 'Builds up', items: options('Anything', BUILDS_UP), value: status, pick: set((v: string) => { setStatus(v); if (v) setKind('weapon'); }) },
          ] : []),
          ...(kind === 'armor' ? [{ title: 'Order', items: ORDER, value: firm ? 'poise' : '', pick: set((v: string) => setFirm(!!v)) }] : []),
          { title: 'Where it is', items: PLACE, value: place, pick: set((v: string) => setPlace(v as typeof place)) },
        ]} />
      </div>
      {fit && <Mine />}
      <div className="eld-bar"><Done ids={shown.map(g => g.id)} what="you have" />{list.length !== shown.length && <p className="eld-count">{list.length.toLocaleString('en-US')} {list.length === 1 ? 'item' : 'items'}</p>}</div>
      {list.length > 0 && <ul className="aa-box aa-list eld-its">{list.slice(0, n).map(g => <ItemRow key={g.id} g={g} open={open} short={own && short(g)} />)}</ul>}
      {list.length > n && <div className="eld-more"><Key onClick={() => setN(n + STEP * 2)}>Show {Math.min(STEP * 2, list.length - n)} more</Key></div>}
      {!list.length && <None clear={clear}>{hid ? 'It is in the list, but a filter hides it.' : 'No item fits that.'}</None>}
    </div>
  );
}

export function Items() {
  return (
    <Page game={ELD} className="eld-page" checked={CHECKED} title="Items" art="/aaa/elden-ring/photos/carriage.webp" intro="Every weapon, armor set, talisman, Ash of War, Spirit Ash and spell, and exactly where to pick it up." sources={SOURCES} noButtons>
      <Sec id="list" ico="items" title="Find an item" sub="Search a name, a place or what it does. The pin opens it on the map."><List /></Sec>
      <Sec id="tips" ico="hidden-rules" title="Good to know" sub="Small things that save runes and stones.">
        <Tips tips={[
          ['Hold it with both hands', 'That counts your Strength as one and a half times as much, so 40 Strength lifts a weapon that needs 60.', at(10120)],
          ['Ashes of War can be copied', 'Hand a Lost Ashes of War to Smithing Master Hewg and he makes a second one of any you own.', at('war-ash')],
          ['Two kinds of stones', 'A normal weapon goes to +25, a somber one to +10. Each somber level is worth two and a half normal ones.', at(2010)],
          ['Rare drops', 'Rest at the grace next to the enemy, beat it, and rest again. The Silver Scarab talisman and a Silver-Pickled Fowl Foot make it drop more.', at(18110)],
        ]} />
      </Sec>
    </Page>
  );
}
