// 100% and trophies: what the platinum really needs, every collectible counted against the map's own ticks, and all
// 77 trophies to tick off, with the share of Steam players who have each one where Steam shows it.
import { useState } from 'react';
import { withBase } from '~/shell/paths';
import { Hush, Icon, matches, None, Search, Section, Seg, Steps, Tips, useTicks, to } from '~/sections/aaa';
import { ART, Go, GotPage, HOME, sources } from '../core';
import PINS from '../data/pins.json';
import TALES from '../data/tales.json';
import TROPHIES from '../data/trophies.json';
import SRC from '../data/sources.json';
import { IKI as IKI_TALES } from '../guides/TalesAndAllies';
import { OPEN, STORY } from './Duels';

/** One list to work through: its ticks are the ones of its own page or of the map. */
type Row = readonly [name: string, trophy: string, pic: string, href: string, ids: readonly string[]];
const of = (l: readonly { id: string }[]) => l.map(x => x.id);
const pins = (kind: string, iki = false) => of(PINS.filter(p => p.kind === kind && (p.sheet === 'iki') === iki));
const m = (kind: string, name: string, trophy: string, pic: string): Row => [name, trophy, pic, `map?kind=${kind}`, pins(kind)];
const i = (kind: string, name: string, trophy: string, pic: string): Row => { const ids = pins(kind, true); return [name, trophy, pic, `map?pin=${ids[0]}`, ids]; };
const TSUSHIMA: readonly Row[] = [
  ['Side tales', 'All 61: Helping Sword Hand', 't-the-headman', 'guides/tales-and-allies', of(TALES)],
  ['Mythic Tales', 'All 7: Teller of Tales', 'tadayori-tale', 'tools/mythic-tales', pins('mythic')],
  ['Duels', 'All: There Can Be Only One', 'kanetomo', 'tools/duels', of([...OPEN, ...STORY])],
  m('fox-den', 'Fox dens', 'All 49: Body, Mind, and Spirit', 'fox'), m('hot-spring', 'Hot springs', 'All 18: Body, Mind, and Spirit', 'hot-spring-izuhara-4'),
  m('bamboo-strike', 'Bamboo strikes', 'All 16: Body, Mind, and Spirit', 'bamboo-strike'), m('haiku', 'Haiku', 'All 19: Body, Mind, and Spirit', 'haiku'),
  ['Shinto shrines', 'All 16: Favor of the Kami', 'shinto-shrine-izuhara-4', 'tools/shrines', pins('shinto-shrine')],
  m('lighthouse', 'Lighthouses', 'All 8: Light the Way', 'lh-komoda'), m('hidden-altar', 'Hidden altars', 'Any 10: Honor the Unseen', 'al-what'),
  m('singing-cricket', 'Singing crickets', 'Only 5: Dirge of the Fallen Forge', 'singing-cricket-izuhara-6'), m('pillar-of-honor', 'Pillars of Honor', 'Only 1: Lost and Found', 'pillar-of-honor-izuhara-6'),
];
const IKI: readonly Row[] = [
  ['Side tales', 'All 7: Friend to All Raiders', 'iki-house', 'guides/tales-and-allies#iki', of(IKI_TALES.filter(x => x.group === 'Side tales'))],
  ['Unwritten tales', 'The first five: Common Courtesy', 'iki-wisteria', 'guides/tales-and-allies#iki', of(IKI_TALES.filter(x => x.group !== 'Side tales'))],
  ['Mythic Tales', 'Both: Treasures of the Past', 'glowing-sea', 'tools/mythic-tales', pins('mythic', true)],
  i('animal-sanctuary', 'Animal sanctuaries', 'All 9: Chiyoko’s Song', 'iki-monkey'), i('archery-challenge', 'Archery challenges', 'All 8: Pride of Ishikawa', 'iki-archery'), i('memory', 'Memories of your father', 'All 5: Elegy for Kazumasa', 'iki-memory'),
  i('hot-spring', 'Hot springs', 'Both: Well-Rounded Warrior', 'hot-spring-iki-2'), i('bamboo-strike', 'Bamboo strikes', 'All 4: Well-Rounded Warrior', 'iki-bamboo'), i('haiku', 'Haiku', 'All 3: Well-Rounded Warrior', 'iki-haiku'),
  ['Shinto shrine', 'Well-Rounded Warrior', 'shinto-shrine-iki-1', 'tools/shrines#shinto-shrine-iki-1', pins('shinto-shrine', true)],
  ['Forgotten shrines', 'No trophy', 'ps-blood', 'tools/easter-eggs', pins('forgotten-shrine', true)],
  i('pillar-of-honor', 'Pillars of Honor', 'No trophy', 'iki-kit'),
];
/** What the trophies want besides, and nobody pins. */
const MORE = [
  ['30', 'pieces of vanity gear', 'Headbands, masks and hats count. Trophy: Slay.'], ['20', 'records', 'Of 40. Notes in villages and camps. Trophy: Avid Reader.'],
  ['20', 'Mongol artifacts', 'Of 50. In camps and on bodies. Trophy: Know Your Enemy.'], ['10', 'gifts', 'On gift altars, like the one at the Golden Temple. The story brings more. Trophy: Gifted.'],
  ['2', 'dye merchants', <>Buy one dye from each. <Go href="map#shops">Where they are</Go></>], ['0', 'banners', 'There are 80. They buy saddles, and no trophy asks for them.'],
] as const;

const GROUPS = [['', 'All 77'], ['base', 'Main game'], ['iki', 'Iki'], ['ngp', 'New Game+'], ['legends', 'Legends']] as const;
type Group = typeof GROUPS[number][0];

function Counts({ rows }: { rows: readonly Row[] }) {
  const t = useTicks();
  return (
    <ul className="got-count-list">{rows.map(([name, trophy, pic, href, ids]) => {
      const done = t.count([...ids]);
      return (
        <li key={name} className={'aa-box' + (done === ids.length ? ' is-done' : '')}>
          <a {...to(`${HOME}/${href}`)}><img src={withBase(`/aaa/ghost-of-tsushima/g/${pic}.webp`)} alt="" loading="lazy" decoding="async" /><b>{name}</b><span>{done} of {ids.length}</span><small>{trophy}</small><i aria-hidden="true"><u style={{ width: done / ids.length * 100 + '%' }} /></i></a>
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
    <GotPage noButtons title="100% & trophies" art={ART('checklist')} checked="2026-12-30" intro="Nothing in this game can be missed for good. Here is what the platinum needs, how much you have left, and all 77 trophies." sources={sources([...SRC.trophies, ...[66, 52, 67, 61].map(i => SRC.guides[i])])}>
      <Section id="short" title="The platinum in short">
        <div className="got-four"><Tips tips={[
          ['Nothing is missable', 'Every duel, tale and collectible stays open after the story. Story missions can’t be replayed, but you can’t skip their trophies either.'],
          ['Any difficulty', 'No trophy asks for a difficulty. Easy counts the same.'],
          ['Iki and Legends are extra', 'The platinum, Living Legend, needs only the 51 trophies of the main game. Iki, New Game+ and Legends are not part of it.'],
          ['Online only for Legends', 'The 10 Legends trophies need online play. Everything else works offline.'],
        ]} /></div>
      </Section>
      <Section id="fastest" title="The order that wastes nothing" sub="Region by region, the way the story goes, is the right order.">
        <div className="got-order">
          <div className="aa-box"><h3>The order</h3><Steps steps={[
            ['Play the story', 'Do what you like on the way.'],
            ['Free every occupied area', 'It clears the fog, and the question marks show on the map.'],
            ['Do the rest', 'Tales and duels first. Then what is left on the map, with the winds that lead you there.'],
            ['Finish the odd trophies', 'Photo Mode, the longest Standoff and the like.'],
            ['Iki last', 'Its story, its camps, then the rest. None of it counts for the platinum.'],
          ]} /></div>
          <div className="aa-box"><h3>Do these early</h3><ul>
            <li><b>Perfect Parry.</b> Flash of Steel wants 20 kills with it, and they come on their own once you have it.</li>
            <li><b>The Charm of Inari.</b> You find more of everything, so upgrades cost fewer trips. <Go href="tools/get-these-early">Where it is</Go></li>
            <li><b>The winds that find things.</b> Take each one as soon as you can.</li>
            <li><b>Save by hand</b> now and then. Some players met a tale that only came back after they loaded a save.</li>
            <li><b>Lighthouses:</b> the last ones are in the north, so you can only finish them in Act 3.</li>
          </ul></div>
        </div>
      </Section>
      <Section id="count" title="Everything to find" sub="Tick things off on their own page or on the map, and the counts here follow. They stay on this device.">
        <h3 className="got-count-h">Tsushima</h3><Counts rows={TSUSHIMA} />
        <h3 className="got-count-h">Iki Island</h3><Counts rows={IKI} />
        <h3 className="got-count-h">What the trophies also want</h3>
        <ul className="got-count got-more">{MORE.map(([n, what, say]) => <li key={what} className="aa-box"><b>{n}</b><span><strong>{what}</strong><span>{say}</span></span></li>)}</ul>
        <p className="aa-note got-gap">Three haiku are written during tales, so the map shows 16 of the 19. Guides count 25 duels: our 24, and the fight in the opening that you always lose. Wear the Traveler’s Attire: the controller buzzes when something is close.</p>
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
