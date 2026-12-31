// Weapons and Armor: pick one of the best weapons or a set and get it told in full, then every other weapon worth the way.
import { useState } from 'react';
import { Icon, Section, Seg, Tips, to } from '~/sections/aaa';
import { AcPage } from '../core';
import { Trail } from '../Trail';
import { HUNTS, TOLD } from './full';
import { SETS, WEAPONS, type Weapon } from './gear';
import { GearView } from './GearView';
import { picsOf, Rows, type Pics, type Row } from './Rows';

const yt = (id: string) => 'https://www.youtube.com/watch?v=' + id, CULT = '/assassins-creed/odyssey/cult-hunter';
const OTHER = WEAPONS.filter(w => !TOLD.has(w.id));
const row = (w: Weapon): Row => ({ id: w.id, name: w.name, group: w.group, tag: w.level ? `Level ${w.level}` : undefined, sub: `${w.kind}, ${w.where}`, k: `${w.style} ${w.k ?? ''}`, at: w.at && { id: w.at[0], at: w.at[1], by: w.at[2], title: w.name }, what: w.does, warn: w.warn,
  facts: [...(w.how ? [['How', w.how] as const] : []), ['Best for', w.style]], more: w.group === 'The Sages' && <a {...to(CULT + '#' + w.id)}>Who it is, in the Cult Hunter<Icon n="go" /></a> });
/** The weapon first, then its map and its place. */
const PICS: Pics = Object.fromEntries(OTHER.map(w => { const own = picsOf(w.id); return [w.id, w.id.startsWith('cult-') ? picsOf(w.id.replace('cult-', 'sage-')) : w.id === 'first-axon' ? [own[2], own[0], own[1]] : w.id === 'first-odessa' ? [...picsOf('wep-odessa'), ...own] : own]; }));
const LINES = { 'The Sages': 'Each leads one branch of the cult, and shows up when the other five are dead.', Mercenaries: 'Open the mercenaries menu and look at the rewards. Their first names change, the last names don’t. Beat the weaker ones and the next ones are uncovered.' };
const STYLES = ['Hunter', 'Warrior', 'Assassin'] as const;
export function Gear() {
  const [style, pick] = useState<'' | (typeof STYLES)[number]>(''), list = OTHER.filter(w => !style || w.style === style || w.style === 'Any style').map(row);
  return (
    <AcPage game="odyssey" checked="2026-12-30" title="Weapons and armor" art="weapons-and-armor" at="50% 14%" noButtons noSpoilers intro={`All ${SETS.length} legendary sets and ${WEAPONS.length} weapons, with the map to each one and what it really does.`}
      sources={[['Assassin’s Creed Wiki, numbers, places and pictures', 'https://assassinscreedwiki.accesstheanimus.com/'], ['PowerPyx, all armor sets', 'https://www.powerpyx.com/assassins-creed-odyssey-legendary-armor-sets-locations-showcase/'], ['IGN, legendary weapons', 'https://www.ign.com/wikis/assassins-creed-odyssey/Weapons'], ['IGN, armor', 'https://www.ign.com/wikis/assassins-creed-odyssey/Armor'], ['gamepressure, golden chests', 'https://www.gamepressure.com/assassins-creed-odyssey/legendary-chests/z0b72e'], ['Gamers Heroes, legendary weapons', 'https://www.gamersheroes.com/game-guides/assassins-creed-odyssey-legendary-weapons-guide/'], ['Zevik, all golden chests', yt('H9gdm5plyKc')], ['T7 PDM, unique weapons', yt('ZflL_SwoHRg')]]}>
      <div className="ac-od-gear"><Trail hunts={HUNTS} store="pc-aaa-ac-od-set" power="Level" first="The three to get first" full={h => <GearView h={h} />} /></div>
      <Section id="weapons" title={`${OTHER.length} other weapons`} sub="A legendary weapon has an effect nothing else has. Own it once, and a blacksmith can put that effect on any weapon you like.">
        <div className="aa-tools ac-style"><Seg label="Best for" items={[['', 'Every style'], ...STYLES.map(s => [s, s] as const)]} value={style} pick={pick} /></div>
        <Rows key={style} list={list} pics={PICS} lines={LINES} what="weapons" tick="Got it" />
      </Section>
      <Section id="know" title="Before you wear it"><Tips tips={[
        ['Five pieces or nothing', 'The big bonus needs all five. With four on, wear good purple gear instead: it has one more effect to choose.'],
        ['You can’t lose legendary gear', 'It can’t be sold or taken apart, and the blacksmith lifts it to your level whenever you want.'],
        ['Look like it anyway', 'Every piece you ever owned can be put on over another one. Your numbers stay the same.'],
      ]} /></Section>
    </AcPage>
  );
}
