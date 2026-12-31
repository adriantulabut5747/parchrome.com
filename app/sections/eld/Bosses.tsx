// Archive: the twenty big fights in full, what each remembrance is worth, and every boss with its map, its photo and how to win.
import { useEffect, useMemo, useRef, useState, type ComponentType } from 'react';
import { withBase } from '~/shell/paths';
import { Cover, forgetScroll, Hush, Icon, isCalm, Page, Seg, Spoiler, Tips, to, useSpoilers, useStored, useTicks, Section } from '~/sections/aaa';
import { Rows, srcOf, type Pics, type Row as Line } from '~/sections/ac/Rows';
import { at, Hurts, mapPin, Pic, Row } from './bits';
import { levelOf } from './areaList';
import { AREAS, bestHits, BOSSES, KINDS, MUST, noWeak, REMS, RUNES, type Boss } from './bossList';
import { CHECKED, ELD } from './data';
import { mapPic, photoOf, STATUE } from './fightPics';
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
import { DancingLion, EldenBeast, Gaius, HoarahLoux, Mohg, Morgott, Rellana, Rennala, Rykard } from './guides/MoreFights';
import { BEAT, FIGHTS } from './guides/list';

const SOURCES = [
  ['The game’s own tables, read with an open tool', 'https://github.com/thefifthmatt/SoulsRandomizers'], ['MapGenie: Elden Ring', 'https://mapgenie.io/elden-ring'],
  ['RPG Site: every remembrance and its rewards', 'https://www.rpgsite.net/feature/12459-elden-ring-remembrance-all-remembrances-what-boss-weapons-they-unlock-and-how-to-clone-them'],
  ['Twinfinite: the expansion’s remembrances', 'https://twinfinite.net/guides/all-elden-ring-shadow-of-the-erdtree-remembrances-rewards/'],
  ['GamerTweak: level for each area', 'https://gamertweak.com/recommended-level-elden-ring'], ['Dot Esports: the best order', 'https://dotesports.com/general/news/best-progression-route-and-boss-order-in-elden-ring'],
  ['Prima Games: levels in the Land of Shadow', 'https://primagames.com/gaming/all-elden-ring-shadow-of-the-erdtree-recommended-level-guide-bosses-and-locations'], ['CharlieIntel: levels, with the expansion', 'https://charlieintel.com/games/elden-ring-progression-best-route-recommended-levels-311691'],
  ['GamesRadar: the bosses you must beat', 'https://www.gamesradar.com/elden-ring-main-bosses-required'], ['Destructoid: the same list, in order', 'https://www.destructoid.com/all-elden-ring-mandatory-boss-fights-in-order/'],
  ['Game8: the three the expansion needs', 'https://game8.co/games/Elden-Ring/archives/457029'], ['Sportskeeda: the same three', 'https://sportskeeda.com/esports/which-remembrance-bosses-mandatory-elden-ring-shadow-erdtree'],
] as const;
const TOLD: Record<string, ComponentType> = { margit: Margit, godrick: Godrick, rennala: Rennala, radahn: Radahn, rykard: Rykard, morgott: Morgott, 'fire-giant': FireGiant, 'godskin-duo': GodskinDuo, maliketh: Maliketh, placidusax: Placidusax, mohg: Mohg, malenia: Malenia, 'hoarah-loux': HoarahLoux, 'elden-beast': EldenBeast, 'dancing-lion': DancingLion, rellana: Rellana, messmer: Messmer, bayle: Bayle, gaius: Gaius, 'last-dlc-boss': LastDlcBoss };
const WHERE = [['', 'All'], ['base', 'Lands Between'], ['dlc', 'Land of Shadow'], ['rem', 'With a remembrance'], ['must', 'Must beat']] as const;
const LINES = Object.fromEntries(AREAS.map(a => [a.n, levelOf(a.n)]));
const HAS_REM = new Set(REMS.map(r => r.id)), DLC = new Set(AREAS.flatMap(a => (a.dlc ? a.list.map(b => b.id) : [])));
const BY = new Map(BOSSES.map(b => [b.id, b]));

/** Pick one of the twenty, and it stands under the pictures in full. #malenia opens the page on her. */
function Fights() {
  const [at, save] = useStored('pc-eld-fight', FIGHTS[0][0]), [open] = useSpoilers(), t = useTicks(), box = useRef<HTMLDivElement>(null);
  const [slug, pin, own] = FIGHTS.find(f => f[0] === at) ?? FIGHTS[0], Told = TOLD[slug], name = (pin: string, own: string) => (!open && BY.get(pin)!.veil) || own;
  const pick = (x: string) => { save(x); requestAnimationFrame(() => box.current?.scrollIntoView({ block: 'start', behavior: isCalm() ? 'auto' : 'smooth' })); };
  useEffect(() => {
    const go = () => { const x = location.hash.slice(1); if (TOLD[x]) { forgetScroll(); pick(x); } };
    go(); addEventListener('hashchange', go); return () => removeEventListener('hashchange', go);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <>
      <Section id="fights" title="The twenty big fights" sub="Pick one and get it move by move, in the order you meet them.">
        <ul className="eld-wants">{FIGHTS.map(([s, p, own]) => { const b = BY.get(p)!, veiled = !open && !!b.veil, photo = veiled ? undefined : photoOf(b), done = t.has(p); return (
          <li key={s}><button type="button" aria-pressed={s === slug} onClick={() => pick(s)}>
            {veiled ? <Cover /> : <img src={withBase(srcOf(ELD, photo?.[0] ?? p))} alt="" data-top={photo?.[2] === 'top' || undefined} loading="lazy" decoding="async" />}
            {!photo && STATUE[s] && !veiled && <img className="eld-statue" src={withBase(srcOf(ELD, 'cup-' + STATUE[s]))} alt="" width={64} height={64} loading="lazy" decoding="async" />}
            <b>{name(p, own)}</b><small>{done ? <><Icon n="check" />Beaten</> : b.at}</small>
          </button></li>); })}</ul>
      </Section>
      <div ref={box} className="eld-fight-at"><Section id="fight" title={name(pin, own)}><Told key={slug} /></Section></div>
    </>
  );
}

/** What stands under a boss's place: how to win first, then what it is weak to and what it gives. */
const Plan = ({ b }: { b: Boss }) => { const k = KINDS[b.k], best = bestHits(k); return (
  <>
    <p className="eld-win"><b>How to win.</b> {k.win}</p>
    <dl className="eld-plan">
      <Row k="Watch for" v={k.watch} />
      <Row k="Weak to" v={k.weak ? <Hurts list={k.weak} /> : noWeak(k) && 'Nothing. It resists every kind of damage'} />
      <Row k="Hits best" v={best.length > 0 && <Hurts list={best} />} />
      <Row k="Works fast" v={k.fast && <Hurts list={k.fast} />} />
      <Row k="Resists" v={k.res?.join(', ')} />
      <Row k="No use" v={k.no?.join(', ')} />
      <Row k="You get" v={b.gets} />
      <Row k="Story" v={MUST.has(b.id) ? 'You must beat this one to finish' : RUNES.has(b.id) && 'Holds a Great Rune. You need two of them to enter the capital'} />
    </dl>
    <p className="eld-more">{BEAT[b.id] && <a href={'#' + BEAT[b.id]}>The whole fight, move by move<Icon n="go" /></a>}<a {...to(mapPin(b.id))}>Open the big map here<Icon n="pin" /></a></p>
  </>
); };

function List() {
  const [open] = useSpoilers(), [at, setAt] = useState<(typeof WHERE)[number][0]>('');
  useEffect(() => { if (new URLSearchParams(location.search).get('show') === 'must') { setAt('must'); forgetScroll(); document.getElementById('list')?.scrollIntoView(); } }, []); // the endings page links here
  const [list, pics] = useMemo(() => {
    const list: Line[] = [], pics: Pics = {};
    for (const a of AREAS) for (const b of a.list) {
      if (at === 'base' ? DLC.has(b.id) : at === 'dlc' ? !DLC.has(b.id) : at === 'rem' ? !HAS_REM.has(b.id) : at === 'must' && !MUST.has(b.id)) continue;
      const k = KINDS[b.k], veiled = !!b.veil && !open, name = veiled ? b.veil! : b.n, photo = veiled ? undefined : photoOf(b);
      list.push({ id: b.id, name, group: a.n, sub: b.at, what: veiled ? '' : b.how, k: [b.gets, ...(k.weak ?? []), ...(k.fast ?? [])].join(' '), more: veiled ? <Spoiler what="Where it is and how to win"><p>{b.how}</p><Plan b={b} /></Spoiler> : <Plan b={b} /> });
      pics[b.id] = photo ? [mapPic(b.id, name), photo] : [mapPic(b.id, name)];
    }
    return [list, pics];
  }, [open, at]);
  return (
    <div className="eld-bosses eld-stack">
      <Seg label="Where" items={WHERE} value={at} pick={setAt} />
      {at === 'must' && <p className="eld-must">Eight bosses stand between you and the ending, and three more in the expansion. Before the capital you also need two Great Runes, and you choose who to take them from: Godrick, Rennala, Radahn, Rykard or Mohg. The expansion opens after Radahn and Mohg. <a className="aa-link" {...to('/elden-ring/guides/great-runes')}>Every Great Rune<Icon n="go" /></a></p>}
      <Rows key={at} dir={ELD} pics={pics} list={list} what="bosses, by name, place or weakness" tick="Beaten" lines={LINES} />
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
      <Fights />
      <Section id="tips" title="When you are stuck" sub="Five things that beat almost every wall in this game.">
        <Tips tips={[
          ['Upgrade the weapon first', 'A better weapon level adds more damage than a few levels of your own. Each area here says the level and weapon that suit it.', at('stone')],
          ['Leave and come back', 'Nothing you walk away from is lost. Stuck at Margit? The Weeping Peninsula is open, and a broken path leads around the castle into Liurnia.', at(3900)],
          ['Bring what it is weak to', 'Grease for a weapon, a pot to throw, or a different Ash of War. The list below says which one to bring.', at(68)],
          ['Call a spirit', 'Ring the bell when the small gate mark shows on the left. It gives you time to heal, and most bosses stop looking at you.', at(3092)],
          ['Roll late, not early', 'Bosses here hold a swing to catch an early roll. Watch the arm come down, then roll into it.', at('missables')],
        ]} />
      </Section>
      <Section id="remembrances" title="Remembrances" sub="Enia at Roundtable Hold trades each one for one of these. Pick the one your build can use.">
        <Remembrances />
        <p className="aa-note eld-foot">Want both? Take the remembrance to a Walking Mausoleum before you trade it, or after, and it gives you a second one. Each mausoleum copies one, and the ones without a bell underneath copy only the smaller bosses’. Pictures © FromSoftware, Bandai Namco.</p>
      </Section>
      <Section id="list" title="Every boss" sub="All 207, in the order you reach them. The red mark on the map is the boss, the flames are graces."><List /></Section>
    </Page>
  );
}
