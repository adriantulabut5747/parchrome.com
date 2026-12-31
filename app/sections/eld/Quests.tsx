// Archive: all 49 quests. Pick a person and the whole quest stands open, each place with its map, and a red line where a step can be lost.
// On top: what to finish before each big moment, and what to take out of the capital before it is gone.
import { useEffect, useMemo, useState } from 'react';
import { withBase } from '~/shell/paths';
import { forgetScroll, Hush, Icon, isCalm, None, Page, Search, Section, Seg, Tips, to, useSpoilers, useStored, useTicks, Viewer } from '~/sections/aaa';
import { at, L, mapPin, Pic, Tick } from './bits';
import { ELD } from './data';
import { cover, GEAR } from './gear';
import { Item, pin } from './pinRows';
import { canMiss, GROUPS, MOMENT, MOMENTS, mustIds, plain, QUESTS, stepId, type Quest, type Step } from './questList';

const SOURCES = [
  ['The game’s own tables, read with an open tool', 'https://github.com/thefifthmatt/SoulsRandomizers'], ['MapGenie: Elden Ring', 'https://mapgenie.io/elden-ring'],
  ['ConsolePulse: points of no return', 'https://consolepulse.com/multiplatform/elden-ring/guides/elden-ring-point-of-no-return-missables-guide'], ['Game Rant: point of no return', 'https://gamerant.com/elden-ring-point-of-no-return'],
  ['Prima Games: point of no return', 'https://primagames.com/gaming/elden-ring-point-of-no-return'], ['PowerPyx: the expansion’s side quests', 'https://powerpyx.com/elden-ring-shadow-of-the-erdtree-dlc-all-side-quests'],
  ['PCGamesN: when the expansion’s people leave', 'https://pcgamesn.com/elden-ring/dlc-npcs-disappear'], ['GamesRadar: where each expansion quest starts', 'https://gamesradar.com/games/action-rpg/shadow-of-the-erdtree-questlines-npc-quests'],
  ['Pro Game Guides: how to be forgiven', 'https://progameguides.com/elden-ring/how-to-fix-hostile-npcs-in-elden-ring/'],
] as const;
const SHOW = [['', 'All'], ['lose', 'Can be missed'], ['now', 'Started']] as const;
const TEXT = new Map(QUESTS.map(q => [q.id, [q.n, q.w, ...q.gets.map(g => g[1]), ...q.s.map(s => s.t + ' ' + (s.r ?? ''))].join(' ').toLowerCase()]));
/** The people the game's own trailers show. Everyone else has the thing they are known for. */
const FACE = new Set(['blaidd', 'melina', 'ranni']);
const face = (q: Quest) => (FACE.has(q.id) ? `/aaa/elden-ring/who/${q.id}.webp` : at(q.i));
const cut = (g: string) => `/aaa/elden-ring/g/${g}.webp`;
/** Steps one after the other at the same place share one map. */
const PLACES = new Map(QUESTS.map(q => [q.id, q.s.reduce<{ g?: string; steps: number[] }[]>((l, s, n) => { const last = l[l.length - 1]; if (last && last.g === s.g) last.steps.push(n); else l.push({ g: s.g, steps: [n] }); return l; }, [])]));

const Words = ({ t }: { t: string }) => <>{t.split(/(\{\{.*?\}\})/).map((x, i) => (x.startsWith('{{') ? <Hush key={i}>{x.slice(2, -2)}</Hush> : x))}</>;
const before = (s: Step) => s.x?.map(x => MOMENT.get(x)!.v).join(', or ');

function StepRow({ q, n }: { q: Quest; n: number }) {
  const t = useTicks(), s = q.s[n], id = stepId(q, n), on = t.has(id), lose = before(s);
  // A step that is done means the ones before it are too.
  const press = () => (on ? t.remove([id]) : t.add([...q.s.flatMap((x, i) => (i < n && !x.o ? [stepId(q, i)] : [])), id]));
  return (
    <li className={on ? 'is-done' : ''}>
      <button type="button" className="aa-tick" aria-pressed={on} aria-label={`Done: step ${n + 1}`} onClick={press}><Icon n="check" /></button>
      <div className="eld-step">
        <p>{s.o && <span className="aa-tag">Extra</span>}<Words t={s.t} /></p>
        {s.r && <p className="eld-step-get"><b>You get</b> {s.r}</p>}
        {s.all && <p className="eld-step-get"><a className="aa-link" {...to('/elden-ring/map?kind=' + s.all[0])}>{s.all[1]}</a></p>}
        {(lose || s.m) && <p className="eld-lose"><Icon n="warn" /><span>{lose && <>Do this before you {lose}. </>}{s.m && <Words t={s.m} />}</span></p>}
      </div>
    </li>
  );
}

function Way({ q }: { q: Quest }) {
  const t = useTicks(), must = mustIds(q), n = t.count(must), places = PLACES.get(q.id)!, maps = [...new Set(places.flatMap(p => (p.g ? [p.g] : [])))], [open, set] = useState(-1);
  return (
    <>
      <div className="aa-box eld-who" data-face={FACE.has(q.id) || undefined}>
        <img src={withBase(face(q))} alt="" decoding="async" />
        <div><h3>{q.n}</h3><p>{q.w}</p>
          <ul className="eld-gets" aria-label="What you get">{q.gets.map(([i, name]) => <li key={name}>{i ? <Pic i={i} size={44} /> : <Icon n="check" />}{name}</li>)}</ul></div>
      </div>
      <p className="ac-build-n eld-way-n"><b>{n === must.length ? 'All done' : `${n} of ${must.length} steps done`}</b>{canMiss(q) && n < must.length && <span>A red line means you can lose that step.</span>}</p>
      <ol className="eld-way">{places.map((p, i) => (
        <li key={i} className="aa-box">
          {p.g && <button type="button" className="eld-way-map" aria-label={`Open the map: ${pin(p.g).name}`} onClick={() => set(maps.indexOf(p.g!))}><img src={withBase(cut(p.g))} alt="" loading="lazy" decoding="async" /></button>}
          <div><header><h4>{p.g ? pin(p.g).name : 'Anywhere'}</h4>{p.g && <a {...to(mapPin(p.g))}>Big map<Icon n="pin" /></a>}</header>
            <ol>{p.steps.map(s => <StepRow key={s} q={q} n={s} />)}</ol></div>
        </li>))}</ol>
      <Viewer pics={maps.map(g => ({ src: cut(g), alt: 'Map: ' + pin(g).name }))} at={open} set={set} />
    </>
  );
}

function List() {
  const t = useTicks(), [id, save] = useStored('eld-quest', QUESTS[0].id), [q, setQ] = useState(''), [at_, setAt] = useState<(typeof SHOW)[number][0]>('');
  const on = QUESTS.find(x => x.id === id) ?? QUESTS[0], words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  // #ranni, from a link on any page or from this one, opens that quest
  useEffect(() => {
    const go = () => { const want = decodeURIComponent(location.hash.slice(1)); if (!QUESTS.some(x => x.id === want)) return; forgetScroll(); save(want); requestAnimationFrame(() => document.getElementById('way')?.scrollIntoView()); };
    go(); addEventListener('hashchange', go); return () => removeEventListener('hashchange', go);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const pick = (x: string) => { save(x); requestAnimationFrame(() => document.getElementById('way')?.scrollIntoView({ behavior: isCalm() ? 'auto' : 'smooth' })); };
  const groups = GROUPS.map(([g, name]) => ({ g, name, list: QUESTS.filter(x => {
    if (x.g !== g || !words.every(w => TEXT.get(x.id)!.includes(w))) return false;
    if (at_ === 'lose') return canMiss(x);
    if (at_ === 'now') { const m = mustIds(x), n = t.count(m); return n > 0 && n < m.length; }
    return true;
  }) })).filter(g => g.list.length);
  return (
    <>
      <Section id="list" title="Every quest" sub="Pick a person. The whole quest opens under the list.">
        <div className="aa-tools"><Search what="a name, a place or a reward" value={q} set={setQ} /><Seg label="Which quests" items={SHOW} value={at_} pick={setAt} /></div>
        {groups.map(g => <section key={g.g} className="eld-people"><h3>{g.name}</h3><ul>{g.list.map(x => { const m = mustIds(x), n = t.count(m); return (
          <li key={x.id}><button type="button" aria-pressed={x === on} data-face={FACE.has(x.id) || undefined} onClick={() => pick(x.id)}><img src={withBase(face(x))} alt="" loading="lazy" decoding="async" /><span><b>{x.n}</b><small>{n === m.length ? 'Done' : n ? `${n} of ${m.length} steps` : `${m.length} steps`}</small></span><i aria-hidden="true"><u style={{ transform: `scaleX(${n / m.length})` }} /></i></button></li>); })}</ul></section>)}
        {!groups.length && <None clear={() => { setQ(''); setAt(''); }}>{at_ === 'now' && !q ? 'You have no quest under way. Tick a step and it shows here.' : 'No quest fits that.'}</None>}
      </Section>
      <Section id="way" title="The way through" sub="Tick a step and the ones before it are ticked too. Each map shows the nearest grace."><Way key={on.id} q={on} /></Section>
    </>
  );
}

/** Pick what you are about to do, and see every step it would close. */
function Before() {
  const t = useTicks(), [open] = useSpoilers(), [id, setId] = useState(MOMENTS[0].id);
  const m = MOMENT.get(id)!, hits = useMemo(() => QUESTS.map(q => ({ q, s: q.s.flatMap((s, n) => (s.x?.includes(id) ? [{ s, id: stepId(q, n) }] : [])) })).filter(h => h.s.length), [id]);
  const left = hits.map(h => ({ ...h, s: h.s.filter(x => !t.has(x.id)) })).filter(h => h.s.length);
  useEffect(() => { const w = location.hash.slice(1); if (MOMENT.has(w)) { setId(w); forgetScroll(); document.getElementById('before')?.scrollIntoView(); } }, []);
  return (
    <div className="aa-box eld-before">
      {([['The Lands Between', MOMENTS.filter(x => !x.dlc)], ['The Land of Shadow', MOMENTS.filter(x => x.dlc)]] as const).map(([label, list]) => (
        <div key={label} className="eld-moments" role="group" aria-label={label}><small>{label}</small><div>{list.map(x => <button key={x.id} type="button" className="aa-key" aria-pressed={x.id === id} onClick={() => setId(x.id)}>{open || !x.veil ? x.n : x.veil}</button>)}</div></div>
      ))}
      <div className="eld-closes" aria-live="polite">
        <h3>{left.length ? `Finish ${left.length === 1 ? 'this' : `these ${left.length}`} before you ${m.v}` : 'Nobody left to lose here. Go ahead.'}</h3><p>{m.say}</p>
        {left.length > 0 && <ul>{left.map(({ q, s }) => <li key={q.id}><a href={'#' + q.id}><img className="eld-pic" src={withBase(face(q))} alt="" width="44" height="44" loading="lazy" decoding="async" /><span><b>{q.n}</b><small>{plain(s[s.length - 1].s.t)}</small></span><Icon n="go" /></a></li>)}</ul>}
      </div>
    </div>
  );
}

const TAKE = ['Bolt of Gransax', 'Coded Sword', 'Ritual Shield Talisman', 'Blessing of the Erdtree', 'Gravel Stone Seal', 'Hammer', 'Black Bow', 'Star Fist'];
function Take() {
  const [open] = useSpoilers();
  return (
    <>
      <ul className="eld-cards eld-take is-two">{TAKE.map(n => { const g = GEAR.find(x => x.n === n)!; return <li key={n} className="aa-box"><Tick id={g.id} name={n} say="Found" /><Item i={g.i} name={n}>{cover(g.w, open).replace(/\. Take it before the capital burns/, '')}</Item></li>; })}
        <li className="aa-box"><Tick id="ksacred-whetblade" name="Sanctified Whetblade" say="Found" /><Item i={3022} name={<L at="map?pin=ksacred-whetblade">Sanctified Whetblade</L>}>Without it you can’t turn your weapons to holy or lightning.</Item></li>
        <li className="aa-box"><span /><Item i={3066} name="The painting in the Fortified Manor">It hangs on a wall there. <L at="tools/puzzles#paintings">All the paintings</L></Item></li>
        <li className="aa-box"><span /><Item i={12402} name="The Golden Order Flail">Only with the Tarnished Pack: the fight at the statue of Radagon. <L at="guides/tarnished-pack#invaders">How it starts</L></Item></li>
        <li className="aa-box"><span /><Item i="lift" name="Everything under the city">You can still get down there later, but only from the Underground Roadside grace. So rest there once.</Item></li></ul>
      <p className="aa-note eld-foot">Only one good thing waits for you afterwards: the talisman <L at="map?pin=it-erdtrees-favor-2">Erdtree’s Favor +2</L>. Golden Seeds, Sacred Tears, Scadutree Fragments and nearly every boss stay where they are, whatever you do.</p>
    </>
  );
}

export const Quests = () => (
  <Page game={ELD} className="eld-page" checked="2026-12-30" title="Quests" art="/aaa/elden-ring/photos/melina.webp" intro="All 49 quests, one step at a time, with a map for each. And what you can miss, before it is too late." sources={SOURCES} noButtons>
    <Section id="before" title="Before you go on" sub="The game never warns you. Eight moments in it, and four in the expansion, end quests for good. Pick the one you are about to do."><Before /></Section>
    <List />
    <Section id="city" title="Take these out of the capital first" sub="After the last boss of Crumbling Farum Azula the city is gone, with everything you left in it."><Take /></Section>
    <Section id="tips" title="How quests work here">
      <Tips tips={[
        ['Talk until they repeat', 'People only move on once they have said everything. Keep talking until you hear the same line twice.', at('hidden-rules')],
        ['Rest or travel, then look again', 'Most people move while you are away. If someone is not where a step says, rest at a grace or travel somewhere and come back.', at('grace')],
        ['Never hit a friend', 'If you do, take a Celestial Dew to the Church of Vows in Liurnia. It makes everyone forgive you. The dead stay dead.', at(624)],
        ['The dead still help', 'When a seller dies, their Bell Bearing brings the shop back at Roundtable Hold.', at('bell')],
        ['Don’t hit a jar in Jarburg', 'Not even one. It ends Jar-Bairn’s quest.', at(1026)],
        ['Keep your Larval Tears from Boc', 'He asks for one to become beautiful. Say no.', at(3097)],
        ['Think twice about Seluvis’s potion', 'Nobody who drinks it is ever the same.', at(3098)],
        ['Leave the door in the sewers shut', <>The one at the very bottom, under the capital. Read <L at="tools/endings#undo">what it does</L> first.</>, at(11249)],
      ]} />
    </Section>
  </Page>
);
