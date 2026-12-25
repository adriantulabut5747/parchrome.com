// Tools: type your stats and see which weapon hits hardest for you. The sums are the game's own (power.ts).
import { useMemo, useState } from 'react';
import { Icon, Key, None, Page, Search, Seg, Tips, to, useSpoilers, useTicks } from '~/sections/aaa';
import { at, Hurt, HURT_COLOR, Hurts, L, Pic, PinGo, Row, Sec, useFind } from './bits';
import { Choose, options } from './Choose';
import { CHECKED, ELD } from './data';
import AR from './data/ar.json';
import { BUILDS_UP, cover, GEAR, needs, STATS, type Gear } from './gear';
import { Mine, useMine } from './Mine';
import { AFFINITIES, DAMAGE, hits, letter, type Hit, type Tables } from './power';

const SOURCES = [
  ['The game’s own tables, read with an open tool', 'https://github.com/thefifthmatt/SoulsRandomizers'], ['Fextralife: spell power of every staff, to check the sums', 'https://eldenring.wiki.fextralife.com/Staves'],
  ['Fextralife: Giant-Crusher, to check the sums', 'https://eldenring.wiki.fextralife.com/giant-crusher'], ['Maxroll: what each stat does', 'https://maxroll.gg/elden-ring/guides/elden-ring-attributes-guide'],
] as const;
const T = AR as unknown as Tables, STEP = 25;
const NOT = new Set(['Small Shield', 'Medium Shield', 'Greatshield', 'Torch']), SHOOT = new Set(['Light Bow', 'Bow', 'Greatbow', 'Crossbow', 'Ballista']);
const MODES = [['melee', 'Weapons'], ['shoot', 'Bows'], ['staff', 'Staves'], ['seal', 'Seals']] as const;
type Mode = (typeof MODES)[number][0];
const modeOf = (g: Gear): Mode | '' => (g.k === 'Glintstone Staff' ? 'staff' : g.k === 'Sacred Seal' ? 'seal' : SHOOT.has(g.k!) ? 'shoot' : NOT.has(g.k!) ? '' : 'melee');
const ALL = GEAR.filter(g => g.kind === 'weapon' && T.w[g.n] && modeOf(g)), MELEE = [...new Set(ALL.filter(g => modeOf(g) === 'melee').map(g => g.k!))].sort();
const full = (g: Gear, h: Hit) => (h.aff ? AFFINITIES[h.aff] + ' ' : '') + g.n;

function WeaponRow({ g, list, top, place, tool, open }: { g: Gear; list: Hit[]; top: number; place: number; tool: boolean; open: boolean }) {
  const h = list[0], where = cover(g.w, open), split = h.by.map((v, i) => [DAMAGE[i], v] as const).filter(x => x[1] >= 1);
  return (
    <li>
      <span className="eld-rank">{place}</span>
      <details>
        <summary>
          <Pic i={g.i} size={44} />
          <span className="eld-it"><b>{full(g, h)}{g.e && <Hurt n={g.e} />}</b><i className="eld-power" aria-hidden="true">{split.map(([n, v]) => <u key={n} style={{ width: (v / top) * 100 + '%', background: tool ? '#5a86d8' : HURT_COLOR[n] }} />)}</i></span>
          <span className="eld-hit">{Math.floor(h.total)}<small>+{h.level}</small></span><Icon n="chev" className="aa-chev" />
        </summary>
        <div className="aa-pin-more">
          <dl>
            {!tool && split.length > 1 && <Row k="Damage" v={split.map(([n, v]) => `${n} ${Math.floor(v)}`).join(' + ')} />}
            <Row k="Grows with" v={h.scale.map((p, i) => [STATS[i], letter(p)] as const).filter(x => x[1]).map(x => x.join(' ')).join(', ')} />
            <Row k="Needs" v={needs(g.q)} />
            <Row k="Builds up" v={g.e && <Hurts list={[g.e]} />} />
            {list.length > 1 && <Row k="Or make it" v={list.slice(1, 5).map(x => `${AFFINITIES[x.aff]} ${Math.floor(x.total)}`).join(', ')} />}
            <Row k="Skill" v={g.s} />
            <Row k="Weight" v={g.lb} />
            <Row k="Where" v={<>{where}.{g.to && <> <a className="aa-link" {...to('/elden-ring/tools/quests#' + g.to)}>The quest<Icon n="go" /></a></>}</>} />
          </dl>
        </div>
      </details>
      {g.g ? <PinGo id={g.g} name={g.n} /> : <i className="aa-go is-off" />}
    </li>
  );
}

function List() {
  const t = useTicks(), [open] = useSpoilers(), [mine] = useMine(), f = useFind(ALL, g => g.n + ' ' + g.k + ' ' + (g.e ?? ''));
  const [mode, setMode] = useState<Mode>('melee'), [type, setType] = useState(''), [status, setStatus] = useState(''), [own, setOwn] = useState(false), [plain, setPlain] = useState(false), [n, setN] = useState(STEP);
  const tool = mode === 'staff' || mode === 'seal';
  const rated = useMemo(() => ALL.filter(g => modeOf(g) === mode).map(g => { const l = hits(T, g, mine, tool); return { g, list: plain ? l.filter(h => !h.aff) : l }; }).filter(x => x.list[0]?.ok).sort((a, b) => b.list[0].total - a.list[0].total), [mode, mine, plain, tool]);
  const at = new Map(ALL.map((g, i) => [g.id, i])), list = rated.filter(({ g }) => (!type || g.k === type) && (!status || g.e === status) && (!own || t.has(g.id)) && f.fits(at.get(g.id)!));
  // Nothing to show for a search: say why. A filter hides it, it is under another tab, or it needs more than you have.
  const miss = !list.length && f.words.length > 0 ? ALL.filter((_, i) => f.fits(i)) : [], here = miss.find(g => modeOf(g) === mode), hid = rated.some(x => miss.includes(x.g)), away = !here && miss[0];
  const why = hid ? 'It is in the list, but a filter hides it.' : here ? `${here.n} needs ${needs(here.q)}. Change your stats above to see how hard it would hit.` : away ? `${away.n} is under ${MODES.find(m => m[0] === modeOf(away))![1]}.` : own && !ALL.some(g => t.has(g.id)) ? <>You have none ticked yet. Tick them in <L at="tools/items">the item list</L>, or let <L at="tools/save-check">the save check</L> do it.</> : 'No weapon you can use fits that.';
  const top = rated[0]?.list[0].total ?? 1, clear = () => { if (away) setMode(modeOf(away) as Mode); else if (!hid) f.setQ(''); setType(''); setStatus(''); setOwn(false); setPlain(false); };
  return (
    <div className="eld-items">
      <Mine level />
      <div className="aa-tools"><Search what="a weapon" value={f.q} set={f.setQ} /><Seg label="Kind" items={MODES} value={mode} pick={v => { setMode(v); setType(''); setN(STEP); }} /></div>
      <div className="eld-picks">
        <Key small icon="check" pressed={own} onClick={() => setOwn(!own)}>What I have</Key>
        {mode === 'melee' && <Key small icon="hide" pressed={plain} onClick={() => setPlain(!plain)}>No affinities</Key>}
        {mode === 'melee' && <Choose name="Weapon type" show={'Show ' + list.length} groups={[{ title: 'Weapon type', items: options('All types', MELEE), value: type, pick: setType }, { title: 'Builds up', items: options('Anything', BUILDS_UP), value: status, pick: setStatus }]} />}
        <p className="eld-count" aria-live="polite">{list.length} you can use{tool && `. The number is how strong your ${mode === 'staff' ? 'sorceries' : 'incantations'} get`}</p>
      </div>
      {list.length > 0 && <ul className="aa-box aa-list eld-its">{list.slice(0, n).map(({ g, list: l }, i) => <WeaponRow key={g.id} g={g} list={l} top={top} place={i + 1} tool={tool} open={open} />)}</ul>}
      {list.length > n && <div className="eld-more"><Key onClick={() => setN(n + STEP * 2)}>Show {Math.min(STEP * 2, list.length - n)} more</Key></div>}
      {!list.length && <None clear={clear}>{why}</None>}
    </div>
  );
}

export function Weapons() {
  return (
    <Page game={ELD} className="eld-page" checked={CHECKED} title="Best weapon for you" art="/aaa/elden-ring/photos/troll.webp" intro="Put in your stats. See which weapon hits hardest for you, and where to pick it up." sources={SOURCES} noButtons>
      <Sec id="list" ico="weapon" title="What hits hardest" sub="The number is the attack power your equip screen shows. The colors are the kinds of damage in it."><List /></Sec>
      <Sec id="tips" ico="hidden-rules" title="Read the number right" sub="The biggest number is not always the best weapon.">
        <Tips tips={[
          ['One color beats two', 'An enemy’s armor takes a bite out of each kind of damage on its own. With two close numbers, pick the weapon that has one kind.', at(64)],
          ['Big weapons swing slowly', 'A colossal weapon tops every list, but a katana lands two hits in the same time. Pick a type you like first, then the best one in it.', at(10442)],
          ['Blood loss does its own damage', 'It bursts for a share of the enemy’s health, so a bleed weapon with a smaller number can still win against a big boss.', at(68)],
          ['Affinities come from whetblades', 'Heavy, Keen, Magic and the others open up as you find whetblades. The Whetstone Knife in the Gatefront Ruins is the first.', at('key')],
        ]} />
      </Sec>
    </Page>
  );
}
