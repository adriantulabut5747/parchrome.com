// The save check: the checklist of both games, ticked from the visitor's own save on their own device, or by hand.
import { useMemo, useRef, useState } from 'react';
import { withBase } from '~/shell/paths';
import { Icon, Key, mapLink, matches, None, Paste, Search, Section, Seg, to, Told, useTicks, type SaveRead, type Source } from '~/sections/aaa';
import { check, GROUPS } from './check';
import { HK, type Which } from './data';
import { INSIDE } from './guide-texts';
import { HkPage, useWhich } from './HkPage';
import { KINDS, PINS } from './mapData';
import { REELBUGS } from './reelbugs';
import { readSave } from './saveReader';
import { wayOf } from './Spot';
import { SAVE_PLACES, SAVE_SOURCES } from './toolData';

const FILE = 'Pick the file called user1.dat, user2.dat, user3.dat or user4.dat.';
const NAIL_SOURCES: Source[] = [['Pindrop: nail upgrades', 'https://pindrop.gg/hollow-knight/guides/nail-upgrades'], ['CBR: the Nailsmith', 'https://www.cbr.com/hollow-knight-nail-upgrade/']];
const reader = (which: Which) => async (file: File) => {
  let save;
  try { save = readSave(new Uint8Array(await file.arrayBuffer())); } catch { throw new Error(`This is not a save from this game. ${FILE}`); }
  if (save.game !== which) throw new Error(which === 'hk' ? 'This is a Silksong save. Pick Silksong at the top of the page first.' : 'This is a Hollow Knight save. Pick Hollow Knight at the top of the page first.');
  return check(save);
};
// Things that have no pin of their own open the pin of whoever gives them.
const AT: Record<string, string> = {
  'charm-36': 'white-king',
  'nail-1': 'shop-nailsmith', 'nail-2': 'shop-nailsmith', 'nail-3': 'shop-nailsmith', 'nail-4': 'shop-nailsmith', 'dream-nail-2': 'mask-seer', seer: 'mask-seer', godtuner: 'godtuner', 'trial-1': 'ore-colosseum', 'trial-2': 'ore-colosseum', 'trial-3': 'ore-colosseum', 'grimm-end': 'boss-grimm',
  'ss-heart-1': 'ss-boss-bell-beast', 'ss-heart-2': 'ss-boss-unravelled', 'ss-heart-3': 'ss-boss-lace-2', 'ss-needle-1': 'ss-shop-plinney', 'ss-needle-2': 'ss-shop-plinney', 'ss-needle-3': 'ss-shop-plinney', 'ss-needle-4': 'ss-shop-plinney', 'ss-pouch-1': 'ss-shop-mort', 'ss-pouch-2': 'ss-bench-marrow-jail',
  'ss-pouch-3': 'ss-wish-bugs', 'ss-pouch-4': 'ss-bench-fleatopia', 'ss-kit-1': 'ss-shop-forge', 'ss-kit-2': 'ss-wish-crawbugs', 'ss-kit-3': 'ss-shop-grindle', 'ss-kit-4': 'ss-shop-architect', 'ss-crest-seafarer-2': 'ss-boss-blueblood',
};
const HOW: Record<string, string> = {
  'ss-needle-1': 'Beat Widow, then talk to Pinmaster Plinney.', 'ss-needle-2': 'Bring Plinney 1 Pale Oil.', 'ss-needle-3': 'Bring Plinney 1 Pale Oil.', 'ss-needle-4': 'Bring Plinney 1 Pale Oil.', 'ss-pouch-1': '220 rosaries in Pilgrim’s Rest. In Act 3, Grindle has it.', 'ss-pouch-2': 'Hit the target 15 times in Loddie’s first game.',
  'ss-pouch-4': 'Save 20 fleas, then talk to the Fleamaster in Fleatopia.', 'ss-kit-1': '180 rosaries.', 'ss-kit-3': '700 rosaries.', 'ss-kit-4': '450 rosaries.', 'ss-crest-seafarer-2': 'Beat Captain Blueblood at Hatchery Rock and bind.',
  'nail-1': '250 geo, from the Nailsmith.', 'nail-2': '800 geo and 1 Pale Ore.', 'nail-3': '2,000 geo and 2 Pale Ore.', 'nail-4': '4,000 geo and 3 Pale Ore.',
  'trial-1': 'Win the first trial.', 'trial-2': 'Win the second trial.', 'trial-3': 'Win the third and last trial.', 'pantheon-1': 'In Godhome.', 'pantheon-2': 'In Godhome.', 'pantheon-3': 'In Godhome.', 'pantheon-4': 'In Godhome. It opens once the first three are done.', 'dream-nail-2': '1,800 essence, from the Seer.', seer: '2,400 essence, from the Seer.',
};
const pins = { hk: new Map(PINS.hk.map(p => [p.id, p])), ss: new Map(PINS.ss.map(p => [p.id, p])) };
const bugs = new Map([...REELBUGS.line.map(([n, w]) => [n, w] as const), ...REELBUGS.lava.map(([n, w]) => [n, `Lava Lure. ${w}`] as const), ...REELBUGS.life.map(([n, w]) => [n, `Lifeblood Lure. ${w}`] as const)]);
interface Line { id: string; name: string; how?: string; pic?: string; href?: string }
/** A line's own picture, else its pin's, else the sign of its kind. */
const OWN = /^(ss-reelbug-.*|nail-\d|charm-36)$/;
const OTHER: Record<string, string> = { 'pantheon-1': 'oro-mato', 'pantheon-2': 'sheo', 'pantheon-3': 'sly', 'pantheon-4': 'pure-vessel', 'trial-1': 'boss-zote', 'trial-2': 'boss-oblobbles', 'trial-3': 'boss-god-tamer', 'grimm-end': 'boss-nightmare-king', 'dream-nail-2': 'dream-nail', seer: 'dream-nail' }; // a boss of each, not what the pin gives
const lists = (which: Which) => GROUPS[which].map(g => ({ id: g.id, name: g.name, sub: g.sub, items: g.lines.map((l): Line => {
  const at = AT[l.id] ?? l.id, pin = pins[which].get(at), own = OTHER[l.id] ?? (OWN.test(l.id) ? l.id : l.id.startsWith('ss-needle-') ? l.id.slice(3) : l.id.startsWith('ss-pouch-') ? 'item-ss-tool-pouch' : l.id.startsWith('ss-kit-') ? 'item-ss-crafting-kit' : ''), words = pin && wayOf(pin);
  return { id: l.id, name: l.name, how: HOW[l.id] ?? (g.id === 'reelbugs' ? bugs.get(l.name) + '.' : words?.text || (words && !l.name.includes(words.area) ? words.area : undefined)), pic: own ? `/aaa/hollow-knight/art/${own}.webp` : (pin?.pic as string | undefined) ?? KINDS[which].find(k => k.id === pin?.kind)?.icon, href: pin && mapLink(HK, at) };
}) }));
const LIST = { hk: lists('hk'), ss: lists('ss') };

/** The shared Save Check with its lists open and with pictures: same ticks, same reader. */
function Check({ which }: { which: Which }) {
  const t = useTicks(), pick = useRef<HTMLInputElement>(null), [got, setGot] = useState<SaveRead | null>(null), [bad, setBad] = useState(''), [busy, setBusy] = useState(false), [over, setOver] = useState(false), [miss, setMiss] = useState(false), [q, setQ] = useState('');
  const all = useMemo(() => [...new Set(LIST[which].flatMap(g => g.items.map(x => x.id)))], [which]), done = t.count(all);
  const take = async (file?: File | null) => {
    if (!file) return;
    setBusy(true); setBad('');
    try { const r = await reader(which)(file), has = new Set(r.done); t.remove(all.filter(id => !has.has(id))); t.add(r.done.filter(id => all.includes(id))); setGot(r); setMiss(true); }
    catch (e) { setGot(null); setBad(e instanceof Error && e.message ? e.message : 'This file could not be read.'); }
    setBusy(false); if (pick.current) pick.current.value = '';
  };
  const shown = LIST[which].map(g => ({ g, items: g.items.filter(x => (!miss || !t.has(x.id)) && matches(x.name + ' ' + g.name, q)) })).filter(x => x.items.length);
  return (
    <div className="aa-save">
      <div className={'aa-box aa-save-top' + (over ? ' is-over' : '')} onDragOver={e => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)} onDrop={e => { e.preventDefault(); setOver(false); take(e.dataTransfer.files[0]); }}>
        <div className="aa-save-n"><b>{done}</b><span>of {all.length} done</span><i aria-hidden="true"><u style={{ transform: `scaleX(${done / all.length})` }} /></i></div>
        <div className="aa-save-pick"><input ref={pick} type="file" accept=".dat" hidden onChange={e => take(e.target.files?.[0])} /><Key red icon="file" disabled={busy} onClick={() => pick.current!.click()}>{busy ? 'Reading' : got ? 'Pick another save' : 'Pick your save file'}</Key>
          <p>It is read on this device and never uploaded. On a console, tick by hand below.</p>
          <div className="aa-save-w"><p>The number in the name is your save slot: user1.dat is the first one.</p>{SAVE_PLACES[which].map(([name, path]) => <Paste key={name} tag={name} text={path} />)}</div></div>
        <div aria-live="polite">{bad && <p className="aa-save-bad"><Icon n="warn" />{bad}</p>}{got && <div className="aa-save-got"><h3>{got.title}</h3>{got.facts && <dl>{got.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>}</div>}</div>
      </div>
      <div className="aa-tools"><Search what="the checklist" value={q} set={setQ} /><Seg label="Show" items={[['all', 'Everything'], ['miss', 'Only what I miss']] as const} value={miss ? 'miss' : 'all'} pick={v => setMiss(v === 'miss')} /></div>
      <div className="hk-check">{shown.map(({ g, items }) => { const ids = g.items.map(x => x.id), n = t.count(ids); return (
        <section key={g.id} id={'save-' + g.id}><header><h3>{g.name}</h3><b>{n}/{ids.length}</b><p>{g.sub}</p><button type="button" className="aa-link" onClick={() => (n === ids.length ? t.remove(ids) : t.add(ids))}>{n === ids.length ? 'Clear this list' : 'Tick them all'}</button></header>
          <ul>{items.map(x => { const has = t.has(x.id); return <li key={x.id} className={has ? 'is-done' : ''}><button type="button" className="aa-tick" aria-pressed={has} aria-label={x.name} onClick={() => t.toggle(x.id)}><Icon n="check" /></button>{x.pic ? <img src={withBase(x.pic)} alt="" loading="lazy" decoding="async" /> : <i />}<span><b>{x.name}</b>{x.how && <small>{x.how}</small>}</span>{x.href && <a aria-label={`${x.name} on the map`} {...to(x.href)}><Icon n="pin" /></a>}</li>; })}</ul></section>
      ); })}</div>
      {!shown.length && <None clear={() => { setQ(''); setMiss(false); }}>{q ? 'Nothing on the list fits that.' : 'Nothing is missing. You have done it all.'}</None>}
    </div>
  );
}
export function SaveCheckPage() {
  const tabs = useWhich(), [which] = tabs, sum = INSIDE[which === 'hk' ? '112-percent' : '107-percent'];
  return (
    <HkPage tabs={tabs} checked="2026-12-30" title="Save check" intro="Pick your save and see what you still miss for 112% or 107%. On a console, tick it by hand." sources={[...SAVE_SOURCES, ...sum.sources, ...(which === 'hk' ? NAIL_SOURCES : [])]} noButtons noSpoilers>
      <Section id="check" title="What you have" sub={which === 'hk' ? <>Everything that counts for 112%, then the pale ore. The ticks are the same as on the map. The 46 grubs have <a {...to('/hollow-knight/tools/grubs?game=hollow-knight')}>their own page</a>.</> : 'Everything that counts for 100%, then the 7% of Sea of Sorrow, the fleas, bosses, lockets, keys and 60 reelbugs. The ticks are the same as on the map.'}>
        <Check key={which} which={which} />
      </Section>
      <Section id="percent" title={which === 'hk' ? 'What makes 112%' : 'What makes 107%'} sub={which === 'hk' ? '100% is the game as it came out. The other 12% come from the free expansions.' : 'The game gives you 100%. Sea of Sorrow adds 7%, and no achievement needs them.'}><Told key={which} parts={sum.parts} /></Section>
    </HkPage>
  );
}
