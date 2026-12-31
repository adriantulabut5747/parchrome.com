// Tools: the 100% checklist. How far you are, all 42 achievements, and the whole list to tick by hand. Everything is kept on the device.
import { useEffect, useMemo, useState } from 'react';
import { Icon, Page, SaveCheck, Seg, Tips, to, useSpoilers, useTicks, Section } from '~/sections/aaa';
import { at, Tick } from './bits';
import { CUPS } from './cups';
import { withBase } from '~/shell/paths';
import { CHECKED, ELD } from './data';
import HOME from './home.json';
import { BOARD, cupHow, cupHref, cupName, groups, questEnd } from './hundred';
import { mustIds, QUESTS } from './questList';

export const LIST_SOURCES = [
  ['The game’s own tables, read with an open tool', 'https://github.com/thefifthmatt/SoulsRandomizers'], ['MapGenie: Elden Ring', 'https://mapgenie.io/elden-ring'],
  ['An open checklist, to compare the lists', 'https://github.com/CyberGiant7/Elden-Ring-Automatic-Checklist'],
  ['eXputer: gestures', 'https://exputer.com/guides/how-to-gesture-in-elden-ring/'], ['Elden Ring Wiki (wiki.gg): gestures', 'https://eldenring.wiki.gg/wiki/Gestures'],
] as const;

/** A quest's last step means the ones before it are done, and a painter means the painting. The big list only holds the last one. */
export function useSame() {
  const t = useTicks();
  useEffect(() => {
    const more = QUESTS.filter(q => t.has(questEnd(q))).flatMap(q => mustIds(q).filter(id => !t.has(id)));
    if (more.length) t.add(more);
  });
}
/** A link to a list on this page also opens it. */
export function useOpenList() {
  useEffect(() => {
    const open = () => { const el = document.getElementById(location.hash.slice(1)); if (el instanceof HTMLDetailsElement) { el.open = true; el.scrollIntoView({ block: 'start' }); } };
    const press = (e: MouseEvent) => { const a = (e.target as Element).closest?.('a[href^="#save-"]'); if (a && a.getAttribute('href') === location.hash) open(); };
    open(); addEventListener('hashchange', open); document.addEventListener('click', press);
    return () => { removeEventListener('hashchange', open); document.removeEventListener('click', press); };
  }, []);
}

/** What stands beside each list on the board. */
const SIGN: Record<string, number | string> = { graces: 'grace', maps: 'map', bosses: 'skull', quests: 'quests', weapons: 10120, armor: 'classes', talismans: 'talisman', cookbooks: 'book', spells: 'spell', wars: 'war-ash', spirits: 'spirit' };
/** The achievement's own picture, cut out of the sheet that the Discover page uses too. */
const { cups: ART, sheet: [WIDE, HIGH] } = (HOME as unknown as { cups: [name: string, pct: number, x: number, y: number, size: number][]; sheet: [number, number] }[])[0], SPOT = new Map(ART.map(([n, , x, y, w]) => [n, [x, y, w]]));
function CupPic({ name }: { name: string }) {
  const p = SPOT.get(name.replace('Maliketh,', 'Maliketh')), k = 48 / (p?.[2] ?? 64);
  return p ? <i className="eld-cup-pic" aria-hidden="true" style={{ backgroundImage: `url(${withBase('/aaa/home/eld/cups.webp')})`, backgroundSize: `${WIDE * k}px ${HIGH * k}px`, backgroundPosition: `${-p[0] * k}px ${-p[1] * k}px` }} /> : null;
}
const SHORT = { graces: 'Sites of Grace', maps: 'Map pieces', bosses: 'Bosses', quests: 'Quests', weapons: 'Weapons', armor: 'Armor sets', talismans: 'Talismans', cookbooks: 'Cookbooks', spells: 'Spells', wars: 'Ashes of War', spirits: 'Spirit Ashes' };
function Board() {
  const t = useTicks(), list = useMemo(() => groups(false), []);
  const rows = [...BOARD.map(id => ({ id: '#save-' + id, name: SHORT[id], pic: SIGN[id], ids: list.find(g => g.id === id)!.items.map(x => x.id) })), { id: '#cups', name: 'Achievements', pic: 'legend', ids: CUPS.map(x => x.id) }];
  return (
    <ul className="aa-box eld-board">
      {rows.map(r => { const n = t.count(r.ids); return (
        <li key={r.id}><a href={r.id}><img src={withBase(at(r.pic))} alt="" width="44" height="44" loading="lazy" decoding="async" /><span>{r.name}</span><b>{n}<small> of {r.ids.length}</small></b><i aria-hidden="true"><u style={{ transform: `scaleX(${n / r.ids.length})` }} /></i></a></li>
      ); })}
    </ul>
  );
}

const SHOW = [['', 'All 42'], ['left', 'Still to get'], ['miss', 'Can be missed']] as const;
function Cups() {
  const t = useTicks(), [open] = useSpoilers(), [show, setShow] = useState<(typeof SHOW)[number][0]>('');
  const list = CUPS.filter(x => (show === 'left' ? !t.has(x.id) : show === 'miss' ? x.miss : true));
  return (
    <>
      <div className="aa-tools"><Seg label="Show" items={SHOW} value={show} pick={setShow} /></div>
      {list.length ? <ul className="aa-box aa-list eld-cups">{list.map(x => { const href = cupHref(x, open), name = cupName(x, open); return (
        <li key={x.id} className={t.has(x.id) ? 'is-done' : ''}>
          <Tick id={x.id} name={name} />
          <CupPic name={x.name} />
          <span><b>{name}</b><small>{cupHow(x, open)}{x.to && ' ' + x.to}</small>{x.miss && <small className="eld-cup-miss"><Icon n="warn" />{x.miss}</small>}</span>
          <em title="Players on Steam who have it">{x.pct}%</em>
          {href ? <a className="aa-go" aria-label={'Show ' + name} {...to(href)}><Icon n={href.includes('/map') ? 'pin' : 'go'} /></a> : <i />}
        </li>
      ); })}</ul> : <p className="aa-box eld-all">You have all 42. That is rarer than beating Malenia.</p>}
      <p className="aa-note">The percent is how many players on Steam have it. Trophies on PlayStation and achievements on Xbox are the same ones.</p>
    </>
  );
}

export function Checklist() {
  const [open] = useSpoilers(), list = useMemo(() => groups(open), [open]);
  useSame(); useOpenList();
  return (
    <Page game={ELD} className="eld-page" checked={CHECKED} title="100% checklist" art="/aaa/elden-ring/photos/giant.webp" intro="Everything there is to beat, find and own. Tick what you have. It stays on this device, and it is the same list as on the map."
      sources={[...LIST_SOURCES, ['Game Checklists: all 42 achievements', 'https://game-checklists.com/elden-ring/all-achievements/'], ['SteamVault: how many players have each one', 'https://steamvault.dev/guides/game/1245620']]} noButtons>
      <Section id="far" title="How far are you?" sub="Press one to open its list."><Board /></Section>
      <Section id="cups" title="All 42 achievements" sub="From the one most players have to the rarest. One character can get them all in three journeys, or in one with a copy of the save before the last boss."><Cups /></Section>
      <Section id="list" title="The whole list" sub="On a PC, the save check fills this in for you.">
        <SaveCheck lazy groups={list} why={<>Playing on a PC? The <a className="aa-link" {...to('/elden-ring/tools/save-check')}>save check</a> reads your save and ticks all this in a second. On a console, tick it by hand: consoles don’t let anyone open the save.</>} />
      </Section>
      <Section id="tips" title="Good to know" sub="How the game counts, and what it doesn’t.">
        <Tips tips={[
          ['The game has no percent of its own', 'Elden Ring never shows how much you have done. The achievements are the only list inside the game, and the last one needs the other 41.', at('checklist')],
          ['Three endings are three achievements', 'You need the stars, the flame and any one of the others. Copy your save before the last choice, or play on to the next journey.', at('erdtree')],
          ['Some things are gone after the capital burns', 'Beating Maliketh turns Leyndell to ash. Take the Bolt of Gransax and the talismans there first.', at(10609)],
          ['The expansion has no achievements', 'Shadow of the Erdtree added none, so nothing in the Land of Shadow counts for the 42.', at('dlc-start')],
        ]} />
      </Section>
    </Page>
  );
}
