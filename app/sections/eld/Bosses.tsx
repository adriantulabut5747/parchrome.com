// Tools: every boss, what hurts it and how to win, and what each remembrance is worth.
import { useEffect, useState } from 'react';
import { Fold, forgetScroll, Hush, Icon, None, Page, Search, Seg, Spoiler, Tips, to, useSpoilers, useTicks, Section } from '~/sections/aaa';
import { at, Done, Hurt, Hurts, Pic, PinGo, Row, Tick } from './bits';
import { levelOf } from './areaList';
import { AREAS, bestHits, BOSSES, KINDS, MUST, noWeak, REMS, RUNES, type Boss } from './bossList';
import { CHECKED, ELD } from './data';
import { Margit } from './guides/Margit';
import { Godrick } from './guides/Godrick';
import { Radahn } from './guides/Radahn';
import { FireGiant } from './guides/FireGiant';
import { GodskinDuo } from './guides/GodskinDuo';
import { Maliketh } from './guides/Maliketh';
import { Malenia } from './guides/Malenia';
import { Placidusax } from './guides/Placidusax';
import { Messmer } from './guides/Messmer';
import { Bayle } from './guides/Bayle';
import { LastDlcBoss } from './guides/LastDlcBoss';
import { BEAT } from './guides/list';

const SOURCES = [
  ['The game’s own tables, read with an open tool', 'https://github.com/thefifthmatt/SoulsRandomizers'], ['MapGenie: Elden Ring', 'https://mapgenie.io/elden-ring'],
  ['RPG Site: every remembrance and its rewards', 'https://www.rpgsite.net/feature/12459-elden-ring-remembrance-all-remembrances-what-boss-weapons-they-unlock-and-how-to-clone-them'],
  ['Twinfinite: the expansion’s remembrances', 'https://twinfinite.net/guides/all-elden-ring-shadow-of-the-erdtree-remembrances-rewards/'],
  ['GamerTweak: level for each area', 'https://gamertweak.com/recommended-level-elden-ring'], ['Dot Esports: the best order', 'https://dotesports.com/general/news/best-progression-route-and-boss-order-in-elden-ring'],
  ['Prima Games: levels in the Land of Shadow', 'https://primagames.com/gaming/all-elden-ring-shadow-of-the-erdtree-recommended-level-guide-bosses-and-locations'], ['CharlieIntel: levels, with the expansion', 'https://charlieintel.com/games/elden-ring-progression-best-route-recommended-levels-311691'],
  ['GamesRadar: the bosses you must beat', 'https://www.gamesradar.com/elden-ring-main-bosses-required'], ['Destructoid: the same list, in order', 'https://www.destructoid.com/all-elden-ring-mandatory-boss-fights-in-order/'],
  ['Game8: the three the expansion needs', 'https://game8.co/games/Elden-Ring/archives/457029'], ['Sportskeeda: the same three', 'https://sportskeeda.com/esports/which-remembrance-bosses-mandatory-elden-ring-shadow-erdtree'],
] as const;
const WHERE = [['', 'All'], ['base', 'Lands Between'], ['dlc', 'Land of Shadow'], ['rem', 'With a remembrance'], ['must', 'Must beat']] as const;
const LEVEL = new Map(AREAS.map(a => [a.n, levelOf(a.n)] as const));
const HAS_REM = new Set(REMS.map(r => r.id));
/** What the search looks through: the name, the place, the area, the reward, and what it is weak to. */
const TEXT = new Map(AREAS.flatMap(a => a.list.map(b => { const k = KINDS[b.k]; return [b.id, [b.n, b.at, a.n, b.gets, ...(k.weak ?? []), ...(k.fast ?? [])].join(' ').toLowerCase()] as const; })));

function BossRow({ b, done, open, asked }: { b: Boss; done: boolean; open: boolean; asked: string[] }) {
  const k = KINDS[b.k], name = open || !b.veil ? b.n : b.veil;
  // A weakness you search for comes first, so every hit shows why it is in the list.
  const hit = [...(k.weak ?? []), ...(k.fast ?? [])].filter(n => asked.some(w => w.length > 2 && n.toLowerCase().includes(w))), marks = [...new Set([...hit, ...(k.weak ?? k.fast ?? [])])].slice(0, 3);
  const best = bestHits(k), plan = (
    <>
      <p>{b.how}</p>
      <p className="eld-win"><b>How to win</b>{k.win}</p>
      <dl>
        <Row k="Watch for" v={k.watch} />
        <Row k="Weak to" v={k.weak ? <Hurts list={k.weak} /> : noWeak(k) && 'Nothing. It resists every kind of damage'} />
        <Row k="Hits best" v={best.length > 0 && <Hurts list={best} />} />
        <Row k="Works fast" v={k.fast && <Hurts list={k.fast} />} />
        <Row k="Resists" v={k.res?.join(', ')} />
        <Row k="No use" v={k.no?.join(', ')} />
        <Row k="You get" v={b.gets} />
        <Row k="Story" v={MUST.has(b.id) ? 'You must beat this one to finish' : RUNES.has(b.id) && 'Holds a Great Rune. You need two of them to enter the capital'} />
      </dl>
      {BEAT[b.id] && <a className="aa-link" {...to('/elden-ring/tools/bosses#' + BEAT[b.id])}>The whole fight, move by move<Icon n="go" /></a>}
    </>
  );
  return (
    <li className={done ? 'is-done' : ''}>
      <Tick id={b.id} name={name} say="Beaten" />
      <details>
        <summary><span className="eld-boss"><b>{name}</b><small>{b.at}</small></span><span className="eld-marks">{marks.map(n => <Hurt key={n} n={n} />)}</span><Icon n="chev" className="aa-chev" /></summary>
        <div className="aa-pin-more">{b.veil ? <Spoiler what="Where it is and how to win">{plan}</Spoiler> : plan}</div>
      </details>
      <PinGo id={b.id} name={name} />
    </li>
  );
}

function List() {
  const t = useTicks(), [open] = useSpoilers(), [q, setQ] = useState(''), [at, setAt] = useState<(typeof WHERE)[number][0]>(''), [hide, setHide] = useState(false);
  useEffect(() => { if (new URLSearchParams(location.search).get('show') === 'must') { setAt('must'); forgetScroll(); } }, []); // the endings page links here
  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean), asked = words.length > 0 || at === 'rem' || at === 'must' || hide;
  const areas = AREAS.filter(a => (at === 'base' ? !a.dlc : at === 'dlc' ? a.dlc : true))
    .map(a => ({ ...a, all: a.list, list: a.list.filter(b => (at !== 'rem' || HAS_REM.has(b.id)) && (at !== 'must' || MUST.has(b.id)) && (!hide || !t.has(b.id)) && words.every(w => TEXT.get(b.id)!.includes(w))) })).filter(a => a.list.length);
  const hits = areas.reduce((n, a) => n + a.list.length, 0), hid = !hits && words.length > 0 && BOSSES.some(b => words.every(w => TEXT.get(b.id)!.includes(w)));
  const clear = () => { if (!hid) setQ(''); setAt(''); setHide(false); };
  return (
    <div className="eld-bosses">
      <div className="aa-tools"><Search what="a boss, a place or a weakness" value={q} set={setQ} /><Seg label="Where" items={WHERE} value={at} pick={setAt} /></div>
      <div className="eld-bar"><Done ids={BOSSES.map(b => b.id)} what="bosses beaten" /><button type="button" className="aa-link" aria-pressed={hide} onClick={() => setHide(!hide)}>{hide ? 'Show beaten' : 'Hide beaten'}</button></div>
      {at === 'must' && <p className="eld-must">Eight bosses stand between you and the ending, and three more in the expansion. Before the capital you also need two Great Runes, and you choose who to take them from: Godrick, Rennala, Radahn, Rykard or Mohg. The expansion opens after Radahn and Mohg. <a className="aa-link" {...to('/elden-ring/guides/great-runes')}>Every Great Rune<Icon n="go" /></a></p>}
      {areas.map((a, i) => (
        <Fold key={a.n + (asked ? '+' : '')} title={a.n} sub={LEVEL.get(a.n)} open={asked ? hits < 40 || i < 3 : i === 0} end={<span className="eld-n">{asked ? a.list.length : `${t.count(a.all.map(b => b.id))}/${a.all.length}`}</span>}>
          <ul className="aa-list">{a.list.map(b => <BossRow key={b.id} b={b} done={t.has(b.id)} open={open} asked={words} />)}</ul>
        </Fold>
      ))}
      {!areas.length && <None clear={clear}>{hid ? 'It is in the list, but a filter hides it.' : 'No boss fits that.'}</None>}
    </div>
  );
}

function Remembrances() {
  const [open] = useSpoilers();
  return (
    <ul className="eld-rems">{REMS.map(r => (
      <li key={r.id} className="aa-box">
        <header><Pic i={r.i} size={48} /><div><h3>{r.n}</h3><small>{open || !r.veil ? r.b : r.veil}</small></div></header>
        <ul>{r.two.map(x => <li key={x.n}><Pic i={x.i} /><span><b>{r.veil ? <Hush>{x.n}</Hush> : x.n}</b><small>{x.k.replace(/ (?=(?:Str|Dex|Int|Fai|Arc)\b)/g, '\u00a0')}</small></span></li>)}</ul>
      </li>
    ))}</ul>
  );
}

export function Bosses() {
  return (
    <Page game={ELD} className="eld-page" checked={CHECKED} title="Bosses" art="/aaa/elden-ring/photos/duel.webp" intro="All 207 bosses with a health bar: what hurts them, the attack to watch, and the calm way to win." sources={SOURCES} noButtons>
      <Section id="list" title="Every boss" sub="In the order you reach them. Tap one for the plan. The colored marks are what it is weak to."><List /></Section>
      <Section id="hard" title="The eleven hardest fights" sub="Where most players stop, move by move. In the order you meet them.">
        <Margit /><Godrick /><Radahn /><FireGiant /><GodskinDuo /><Maliketh /><Malenia /><Placidusax /><Messmer /><Bayle /><LastDlcBoss />
      </Section>
      <Section id="tips" title="When you are stuck" sub="Five things that beat almost every wall in this game.">
        <Tips tips={[
          ['Upgrade the weapon first', 'A better weapon level adds more damage than a few levels of your own. Each area here says the level and weapon that suit it.', at('stone')],
          ['Leave and come back', 'Nothing you walk away from is lost. Stuck at Margit? The Weeping Peninsula is open, and a broken path leads around the castle into Liurnia.', at(3900)],
          ['Bring what it is weak to', 'Grease for a weapon, a pot to throw, or a different Ash of War. The colored marks show which one to bring.', at(68)],
          ['Call a spirit', 'Ring the bell when the small gate mark shows on the left. It gives you time to heal, and most bosses stop looking at you.', at(3092)],
          ['Roll late, not early', 'Bosses here hold a swing to catch an early roll. Watch the arm come down, then roll into it.', at('missables')],
        ]} />
      </Section>
      <Section id="remembrances" title="Remembrances" sub="Enia at Roundtable Hold trades each one for one of these. Pick the one your build can use.">
        <Remembrances />
        <p className="aa-note eld-foot">Want both? Take the remembrance to a Walking Mausoleum before you trade it, or after, and it gives you a second one. Each mausoleum copies one, and the ones without a bell underneath copy only the smaller bosses’. Item pictures © FromSoftware, Bandai Namco.</p>
      </Section>
    </Page>
  );
}
