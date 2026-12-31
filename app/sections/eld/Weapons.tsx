// Tools: type your stats and see which weapon hits hardest for you. The sums are the game's own (power.ts).
import { useMemo, useState } from 'react';
import { Key, None, Page, Search, Seg, Tips, useSpoilers, useTicks, Section } from '~/sections/aaa';
import { at, HURT_COLOR, L, useFind } from './bits';
import { Choose, options } from './Choose';
import { CHECKED, ELD } from './data';
import AR from './data/ar.json';
import { BUILDS_UP, GEAR, needs, STATS, type Gear } from './gear';
import { Mine, useMine } from './Mine';
import { Piece, useGrow } from './pieces';
import { AFFINITIES, DAMAGE, hits, letter, type Hit, type Tables } from './power';

const SOURCES = [
  ['The game’s own tables, read with an open tool', 'https://github.com/thefifthmatt/SoulsRandomizers'], ['Fextralife: spell power of every staff, to check the sums', 'https://eldenring.wiki.fextralife.com/Staves'],
  ['Fextralife: Giant-Crusher, to check the sums', 'https://eldenring.wiki.fextralife.com/giant-crusher'], ['Maxroll: what each stat does', 'https://maxroll.gg/elden-ring/guides/elden-ring-attributes-guide'],
] as const;
const T = AR as unknown as Tables;
const NOT = new Set(['Small Shield', 'Medium Shield', 'Greatshield', 'Torch']), SHOOT = new Set(['Light Bow', 'Bow', 'Greatbow', 'Crossbow', 'Ballista']);
const MODES = [['melee', 'Weapons'], ['shoot', 'Bows'], ['staff', 'Staves'], ['seal', 'Seals']] as const;
type Mode = (typeof MODES)[number][0];
const modeOf = (g: Gear): Mode | '' => (g.k === 'Glintstone Staff' ? 'staff' : g.k === 'Sacred Seal' ? 'seal' : SHOOT.has(g.k!) ? 'shoot' : NOT.has(g.k!) ? '' : 'melee');
const ALL = GEAR.filter(g => g.kind === 'weapon' && T.w[g.n] && modeOf(g)), MELEE = [...new Set(ALL.filter(g => modeOf(g) === 'melee').map(g => g.k!))].sort();
const full = (g: Gear, h: Hit) => (h.aff ? AFFINITIES[h.aff] + ' ' : '') + g.n;

function WeaponRow({ g, list, top, place, tool, open }: { g: Gear; list: Hit[]; top: number; place: number; tool: boolean; open: boolean }) {
  const h = list[0], split = h.by.map((v, i) => [DAMAGE[i], v] as const).filter(x => x[1] >= 1);
  const facts = ([
    ['Damage', !tool && split.length > 1 && split.map(([n, v]) => `${n} ${Math.floor(v)}`).join(' + ')], ['Grows with', h.scale.map((p, i) => [STATS[i], letter(p)] as const).filter(x => x[1]).map(x => x.join(' ')).join(', ')],
    ['Or make it', list.length > 1 && list.slice(1, 5).map(x => `${AFFINITIES[x.aff]} ${Math.floor(x.total)}`).join(', ')], ['Needs', needs(g.q)], ['Skill', g.s], ['Weight', g.lb],
  ] as const).filter(x => x[1]);
  return (
    <Piece g={g} open={open} name={full(g, h)} rank={place} score={<>{Math.floor(h.total)}<small>at +{h.level}</small></>} facts={facts}>
      <i className="eld-power" aria-hidden="true">{split.map(([n, v]) => <u key={n} style={{ width: (v / top) * 100 + '%', background: tool ? '#5a86d8' : HURT_COLOR[n] }} />)}</i>
    </Piece>
  );
}

function List() {
  const t = useTicks(), [open] = useSpoilers(), [mine] = useMine(), f = useFind(ALL, g => g.n + ' ' + g.k + ' ' + (g.e ?? ''));
  const [mode, setMode] = useState<Mode>('melee'), [type, setType] = useState(''), [status, setStatus] = useState(''), [own, setOwn] = useState(false), [plain, setPlain] = useState(false);
  const tool = mode === 'staff' || mode === 'seal';
  const rated = useMemo(() => ALL.filter(g => modeOf(g) === mode).map(g => { const l = hits(T, g, mine, tool); return { g, list: plain ? l.filter(h => !h.aff) : l }; }).filter(x => x.list[0]?.ok).sort((a, b) => b.list[0].total - a.list[0].total), [mode, mine, plain, tool]);
  const at = new Map(ALL.map((g, i) => [g.id, i])), list = rated.filter(({ g }) => (!type || g.k === type) && (!status || g.e === status) && (!own || t.has(g.id)) && f.fits(at.get(g.id)!));
  // Nothing to show for a search: say why. A filter hides it, it is under another tab, or it needs more than you have.
  const miss = !list.length && f.words.length > 0 ? ALL.filter((_, i) => f.fits(i)) : [], here = miss.find(g => modeOf(g) === mode), hid = rated.some(x => miss.includes(x.g)), away = !here && miss[0];
  const why = hid ? 'It is in the list, but a filter hides it.' : here ? `${here.n} needs ${needs(here.q)}. Change your stats above to see how hard it would hit.` : away ? `${away.n} is under ${MODES.find(m => m[0] === modeOf(away))![1]}.` : own && !ALL.some(g => t.has(g.id)) ? <>You have none ticked yet. Tick them in <L at="tools/items">the item list</L>, or let <L at="tools/save-check">the save check</L> do it.</> : 'No weapon you can use fits that.';
  const top = rated[0]?.list[0].total ?? 1, clear = () => { if (away) setMode(modeOf(away) as Mode); else if (!hid) f.setQ(''); setType(''); setStatus(''); setOwn(false); setPlain(false); };
  const [n, end] = useGrow(list.length, [f.q, mode, type, status, own, plain, mine.v].join());
  return (
    <div className="eld-items">
      <Mine level />
      <div className="aa-tools"><Search what="a weapon" value={f.q} set={f.setQ} /><Seg label="Kind" items={MODES} value={mode} pick={v => { setMode(v); setType(''); }} /></div>
      <div className="eld-picks">
        <Key small icon="check" pressed={own} onClick={() => setOwn(!own)}>What I have</Key>
        {mode === 'melee' && <Key small icon="hide" pressed={plain} onClick={() => setPlain(!plain)}>No affinities</Key>}
        {mode === 'melee' && <Choose name="Weapon type" show={'Show ' + list.length} groups={[{ title: 'Weapon type', items: options('All types', MELEE), value: type, pick: setType }, { title: 'Builds up', items: options('Anything', BUILDS_UP), value: status, pick: setStatus }]} />}
        <p className="eld-count" aria-live="polite">{list.length} you can use{tool && `. The number is how strong your ${mode === 'staff' ? 'sorceries' : 'incantations'} get`}</p>
      </div>
      {list.length > 0 && <ul className="eld-pieces">{list.slice(0, n).map(({ g, list: l }, i) => <WeaponRow key={g.id} g={g} list={l} top={top} place={i + 1} tool={tool} open={open} />)}{end}</ul>}
      {!list.length && <None clear={clear}>{why}</None>}
    </div>
  );
}

export function Weapons() {
  return (
    <Page game={ELD} className="eld-page" checked={CHECKED} title="Best weapon for you" art="/aaa/elden-ring/photos/troll.webp" intro="Put in your stats. See which weapon hits hardest for you, and where to pick it up." sources={SOURCES} noButtons>
      <Section id="list" title="What hits hardest" sub="The number is the attack power your equip screen shows. The colors are the kinds of damage in it."><List /></Section>
      <Section id="tips" title="Read the number right" sub="The biggest number is not always the best weapon.">
        <Tips tips={[
          ['One color beats two', 'An enemy’s armor takes a bite out of each kind of damage on its own. With two close numbers, pick the weapon that has one kind.', at(64)],
          ['Big weapons swing slowly', 'A colossal weapon tops every list, but a katana lands two hits in the same time. Pick a type you like first, then the best one in it.', at(10442)],
          ['Blood loss does its own damage', 'It bursts for a share of the enemy’s health, so a bleed weapon with a smaller number can still win against a big boss.', at(68)],
          ['Affinities come from whetblades', 'Heavy, Keen, Magic and the others open up as you find whetblades. The Whetstone Knife in the Gatefront Ruins is the first.', at('key')],
        ]} />
      </Section>
    </Page>
  );
}
