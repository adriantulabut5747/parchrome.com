// Tools: all 49 quests, step by step, with a red line where a step can be lost, and a check before each big moment.
import { useEffect, useMemo, useState } from 'react';
import { Hush, Icon, None, Page, Search, Seg, Tips, to, useSpoilers, useTicks } from '~/sections/aaa';
import { at, Pic, PinGo, Sec } from './bits';
import { CHECKED, ELD } from './data';
import { canMiss, GROUPS, MOMENT, MOMENTS, mustIds, plain, QUESTS, stepId, type Quest, type Step } from './questList';

const SOURCES = [
  ['The game’s own tables, read with an open tool', 'https://github.com/thefifthmatt/SoulsRandomizers'], ['MapGenie: Elden Ring', 'https://mapgenie.io/elden-ring'],
  ['ConsolePulse: points of no return', 'https://consolepulse.com/multiplatform/elden-ring/guides/elden-ring-point-of-no-return-missables-guide'], ['PowerPyx: the expansion’s side quests', 'https://powerpyx.com/elden-ring-shadow-of-the-erdtree-dlc-all-side-quests'],
  ['PCGamesN: when the expansion’s people leave', 'https://pcgamesn.com/elden-ring/dlc-npcs-disappear'], ['GamesRadar: where each expansion quest starts', 'https://gamesradar.com/games/action-rpg/shadow-of-the-erdtree-questlines-npc-quests'],
  ['Pro Game Guides: how to be forgiven', 'https://progameguides.com/elden-ring/how-to-fix-hostile-npcs-in-elden-ring/'],
] as const;
const SHOW = [['', 'All'], ['base', 'Lands Between'], ['dlc', 'Land of Shadow'], ['lose', 'Can be missed'], ['now', 'Started']] as const;
const TEXT = new Map(QUESTS.map(q => [q.id, [q.n, q.w, ...q.gets.map(g => g[1]), ...q.s.map(s => s.t + ' ' + (s.r ?? ''))].join(' ').toLowerCase()]));

const Words = ({ t }: { t: string }) => <>{t.split(/(\{\{.*?\}\})/).map((x, i) => (x.startsWith('{{') ? <Hush key={i}>{x.slice(2, -2)}</Hush> : x))}</>;
const before = (s: Step) => s.x?.map(x => MOMENT.get(x)!.v).join(', or ');

function StepRow({ q, n, s }: { q: Quest; n: number; s: Step }) {
  const t = useTicks(), id = stepId(q, n), on = t.has(id), lose = before(s);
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
      {s.g && <PinGo id={s.g} name={`step ${n + 1} of ${q.n}`} />}
    </li>
  );
}

function QuestFold({ q, start }: { q: Quest; start?: boolean }) {
  const t = useTicks(), must = mustIds(q), n = t.count(must), next = q.s.findIndex((s, i) => !s.o && !t.has(stepId(q, i)));
  return (
    <details className="aa-fold eld-q" id={q.id} open={start}>
      <summary>
        <Pic i={q.i} size={44} />
        <span className="aa-fold-t"><b>{q.n}</b><small>{n && next > -1 ? <>Next: {plain(q.s[next].t)}</> : q.w}</small></span>
        {canMiss(q) && n < must.length && <span className="eld-q-miss" title="Steps here can be missed"><Icon n="warn" /><span className="eld-sr">Steps here can be missed</span></span>}
        <span className="eld-n">{n === must.length ? <Icon n="check" /> : `${n}/${must.length}`}</span>
        <Icon n="chev" className="aa-chev" />
      </summary>
      <div className="aa-fold-in">
        <ul className="eld-gets">{q.gets.map(([i, name]) => <li key={name}>{i ? <Pic i={i} size={36} /> : <Icon n="check" />}{name}</li>)}</ul>
        <ol className="aa-list">{q.s.map((s, i) => <StepRow key={i} q={q} n={i} s={s} />)}</ol>
      </div>
    </details>
  );
}

function List() {
  const t = useTicks(), [q, setQ] = useState(''), [at, setAt] = useState<(typeof SHOW)[number][0]>('');
  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const groups = GROUPS.map(([id, name]) => ({ id, name, list: QUESTS.filter(x => {
    if (x.g !== id || !words.every(w => TEXT.get(x.id)!.includes(w))) return false;
    if (at === 'lose') return canMiss(x);
    if (at === 'now') { const m = mustIds(x), n = t.count(m); return n > 0 && n < m.length; }
    return at === 'base' ? id !== 'dlc' : at === 'dlc' ? id === 'dlc' : true;
  }) })).filter(g => g.list.length);
  const hid = !groups.length && words.length > 0 && QUESTS.some(x => words.every(w => TEXT.get(x.id)!.includes(w)));
  return (
    <>
      <div className="aa-tools"><Search what="a name or a reward" value={q} set={setQ} /><Seg label="Which quests" items={SHOW} value={at} pick={setAt} /></div>
      {groups.map(g => <section key={g.id} className="eld-qs"><h3>{g.name}<span>{g.list.length}</span></h3>{g.list.map(x => <QuestFold key={x.id} q={x} />)}</section>)}
      {!groups.length && <None clear={() => { if (!hid) setQ(''); setAt(''); }}>{hid ? 'It is in the list, but a filter hides it.' : at === 'now' && !q ? 'You have no quest under way. Tick a step and it shows here.' : 'No quest fits that.'}</None>}
    </>
  );
}

/** Pick what you are about to do, and see every step it would close. */
function Before() {
  const t = useTicks(), [open] = useSpoilers(), [at, setAt] = useState(MOMENTS[0].id);
  const m = MOMENT.get(at)!, hits = useMemo(() => QUESTS.map(q => ({ q, s: q.s.flatMap((s, n) => (s.x?.includes(at) ? [{ s, id: stepId(q, n) }] : [])) })).filter(h => h.s.length), [at]);
  const left = hits.map(h => ({ ...h, s: h.s.filter(x => !t.has(x.id)) })).filter(h => h.s.length);
  const name = (x: (typeof MOMENTS)[number]) => (open || !x.veil ? x.n : x.veil);
  const go = (id: string) => { const el = document.getElementById(id) as HTMLDetailsElement | null; if (el) el.open = true; };
  return (
    <div className="aa-box eld-before">
      {[['The Lands Between', MOMENTS.filter(x => !x.dlc)], ['The Land of Shadow', MOMENTS.filter(x => x.dlc)]].map(([label, list]) => (
        <div key={label as string} className="eld-moments" role="group" aria-label={label as string}><small>{label as string}</small><div>{(list as typeof MOMENTS).map(x => <button key={x.id} type="button" className="aa-key" aria-pressed={x.id === at} onClick={() => setAt(x.id)}>{name(x)}</button>)}</div></div>
      ))}
      <div className="eld-closes" aria-live="polite">
        <h3>{left.length ? `Finish ${left.length === 1 ? 'this' : `these ${left.length}`} before you ${m.v}` : 'Nothing left to lose. Go ahead.'}</h3>
        {left.length > 0 && <ul>{left.map(({ q, s }) => <li key={q.id}><a href={'#' + q.id} onClick={() => go(q.id)}><Pic i={q.i} size={40} /><span><b>{q.n}</b><small>{plain(s[s.length - 1].s.t)}</small></span><Icon n="go" /></a></li>)}</ul>}
      </div>
    </div>
  );
}

export function Quests() {
  // A link to one quest opens it.
  useEffect(() => { const el = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (el instanceof HTMLDetailsElement) { el.open = true; el.scrollIntoView(); } }, []);
  return (
    <Page game={ELD} className="eld-page" checked={CHECKED} title="Quests" art="/aaa/elden-ring/photos/melina.webp" intro="All 49 quests, one step at a time. A red line marks every step you can lose." sources={SOURCES} noButtons>
      <Sec id="before" ico="missables" title="Before you go on" sub="Eight moments in the game, and four in the expansion, end quests for good. Pick the one you are about to do."><Before /></Sec>
      <Sec id="list" ico="quests" title="Every quest" sub="Tick a step and the ones before it are ticked too. The pin shows the nearest grace."><List /></Sec>
      <Sec id="tips" ico="hidden-rules" title="How quests work here" sub="Four rules for everybody you meet.">
        <Tips tips={[
          ['Talk until they repeat', 'People only move on once they have said everything. Keep talking until you hear the same line twice.', at('hidden-rules')],
          ['Rest or travel, then look again', 'Most people move while you are away. If someone is not where a step says, rest at a grace or travel somewhere and come back.', at('grace')],
          ['Never hit a friend', 'If you do, take a Celestial Dew to the Church of Vows in Liurnia. It makes everyone forgive you.', at(624)],
          ['The dead still help', 'When a seller dies, their Bell Bearing brings the shop back at Roundtable Hold.', at('bell')],
        ]} />
      </Sec>
    </Page>
  );
}
