// 100% and trophies: what the platinum really needs, every collectible counted against the map's own ticks, and all
// 77 trophies to tick off, with the share of Steam players who have each one where Steam shows it.
import { useState } from 'react';
import { Hush, Icon, matches, None, Search, Section, Seg, Tips, useTicks, to } from '~/sections/aaa';
import { ART, GotPage, HOME, sources } from '../core';
import { FastestHundred } from '../guides/FastestHundred';
import PINS from '../data/pins.json';
import TROPHIES from '../data/trophies.json';
import SRC from '../data/sources.json';

type Row = readonly [kind: string, name: string, trophy: string];
const TSUSHIMA: Row[] = [
  ['fox-den', 'Fox dens', 'Body, Mind, and Spirit'], ['hot-spring', 'Hot springs', 'Body, Mind, and Spirit'], ['haiku', 'Haiku spots', 'Body, Mind, and Spirit'],
  ['bamboo-strike', 'Bamboo strikes', 'Body, Mind, and Spirit'], ['shinto-shrine', 'Shinto shrines', 'Favor of the Kami'], ['lighthouse', 'Lighthouses', 'Light the Way'],
  ['mythic', 'Mythic Tales', 'Teller of Tales'], ['singing-cricket', 'Singing crickets', 'Dirge of the Fallen Forge'], ['hidden-altar', 'Hidden altars', 'Honor the Unseen'],
  ['pillar-of-honor', 'Pillars of Honor', 'Lost and Found'],
];
const IKI: Row[] = [
  ['animal-sanctuary', 'Animal sanctuaries', "Chiyoko's Song"], ['archery-challenge', 'Archery challenges', 'Pride of Ishikawa'], ['memory', 'Memories of your father', 'Elegy for Kazumasa'],
  ['mythic', 'Mythic Tales', 'Treasures of the Past'], ['bamboo-strike', 'Bamboo strikes', 'Well-Rounded Warrior'], ['haiku', 'Haiku spots', 'Well-Rounded Warrior'],
  ['hot-spring', 'Hot springs', 'Well-Rounded Warrior'], ['shinto-shrine', 'Shinto shrine', 'Well-Rounded Warrior'],
  ['lighthouse', 'Lighthouses', 'No trophy'], ['pillar-of-honor', 'Pillar of Honor', 'No trophy'],
];

const GROUPS = [['', 'All 77'], ['base', 'Main game'], ['iki', 'Iki'], ['ngp', 'New Game+'], ['legends', 'Legends']] as const;
type Group = typeof GROUPS[number][0];

function Counts({ rows, iki }: { rows: readonly Row[]; iki: boolean }) {
  const map = useTicks();
  return (
    <ul className="got-count-list">{rows.map(([k, n, tr]) => {
      const list = PINS.filter(p => p.kind === k && (p.sheet === 'iki') === iki), done = map.count(list.map(p => p.id)), all = list.length;
      return (
        <li key={k} className={'aa-box' + (done === all ? ' is-done' : '')}>
          <a {...to(iki ? `${HOME}/map?pin=${list[0].id}` : `${HOME}/map?kind=${k}`)}><b>{n}</b><span>{done} of {all}</span><i aria-hidden="true"><u style={{ width: (all ? done / all * 100 : 0) + '%' }} /></i><small>{tr}</small><Icon n="go" /></a>
        </li>
      );
    })}</ul>
  );
}

export function Checklist() {
  const mine = useTicks('trophies');
  const [g, setG] = useState<Group>('base'), [q, setQ] = useState('');
  const list = TROPHIES.filter(t => (!g || t.group === g) && matches(t.name + ' ' + t.text, q)), got = mine.count(list.map(t => t.id));
  return (
    <GotPage title="100% & trophies" art={ART('grass')} intro="Nothing in Ghost of Tsushima can be missed for good. Here is what the platinum needs, every collectible with your own ticks from the map, and all 77 trophies." sources={sources([...SRC.trophies, ...[66, 52, 67, 61].map(i => SRC.guides[i])])}>
      <Section id="short" title="The platinum in short">
        <div className="got-four"><Tips tips={[
          ['Nothing is missable', 'Every duel, tale and collectible stays open after the story. Story missions can’t be replayed, but you can’t skip their trophies either.'],
          ['Any difficulty', 'No trophy asks for a difficulty. Easy counts the same.'],
          ['Iki and Legends are extra', 'The platinum, Living Legend, needs only the 51 trophies of the main game. Iki, New Game+ and Legends are not part of it.'],
          ['Online only for Legends', 'The 10 Legends trophies need online play. Everything else works offline.'],
        ]} /></div>
      </Section>
      <Section id="fastest" title="The order that wastes nothing"><FastestHundred /></Section>
      <Section id="count" title="Everything to find" sub="The ticks are the same ones you set on the map, on this device.">
        <h3 className="got-count-h">Tsushima</h3><Counts rows={TSUSHIMA} iki={false} /><h3 className="got-count-h">Iki Island</h3><Counts rows={IKI} iki />
        <p className="aa-note got-gap">Also counted, but not pinned: 40 records, 50 Mongol artifacts and 80 banners on Tsushima, and 25 Records of Iki. Three more Tsushima haiku are written during tales, not at a spot on the map. Wear the Traveler's Attire and the controller buzzes when you are near one.</p>
      </Section>
      <Section id="trophies" title="Every trophy" sub="Tick what you have; the ticks stay on this device. The percent is the share of Steam players who have it, for the 26 we could read in December 2026.">
        <div className="aa-tools"><Search what="trophies" value={q} set={setQ} /><Seg label="Which" items={GROUPS} value={g} pick={setG} /></div>
        <p className="got-tr-sum" aria-live="polite"><b>{got}</b> of {list.length} ticked</p>
        {list.length ? <ul className="aa-box got-tr">{list.map(t => (
          <li key={t.id} className={mine.has(t.id) ? 'is-done' : ''}>
            <button type="button" className="aa-tick" aria-pressed={mine.has(t.id)} aria-label={`Got it: ${t.name}`} onClick={() => mine.toggle(t.id)}><Icon n="check" /></button>
            <div><b>{t.name}<small className={'got-gr is-' + t.grade.toLowerCase()}>{t.grade}</small></b><p>{t.spoil ? <Hush>{t.text}</Hush> : t.text}</p></div>
            {t.steam != null && <span className="got-tr-pct" title="Share of Steam players who have it">{t.steam}%</span>}
          </li>
        ))}</ul> : <None clear={() => { setQ(''); setG(''); }}>No trophy matches that.</None>}
      </Section>
    </GotPage>
  );
}
