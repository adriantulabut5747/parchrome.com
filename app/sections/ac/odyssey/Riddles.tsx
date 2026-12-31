// Riddles and Tombs: the 60 stone riddles, each with a map (1 the tablet, 2 the answer) and photos of both spots, and the 22 tombs.
import { useMemo, useState } from 'react';
import { Section, Seg, Tips } from '~/sections/aaa';
import { AcPage } from '../core';
import { RIDDLES, TOMBS, type Kind } from './ostraka';
import { Rows, type Row } from './Rows';

const KINDS: readonly Kind[] = ['Critical chance', 'Critical damage', 'Weapons', 'Overpower', 'Fire and poison', 'Adrenaline'], yt = (id: string) => 'https://www.youtube.com/watch?v=' + id;
const CC = { id: 'pAFSX5Huc48', by: 'CompletionCore Gaming' }, HN = { id: 'q4XIBG_599M', by: 'HarryNinetyFour' };
const riddle: readonly (Row & { kind: Kind })[] = RIDDLES.map(r => ({ id: r.id, name: r.name, group: r.part, tag: `${r.region}, level ${r.level}`, sub: `“${r.says}”`, k: `${r.tablet} ${r.answer} ${r.effect} ${r.region}`, at: r.at, kind: r.kind, what: '', facts: [['1 Tablet', r.tablet], ['2 Answer', r.answer], ['Effect', r.effect]] }));
const tomb: readonly Row[] = TOMBS.map(t => ({ id: t.id, name: t.name, group: 'Tombs', tag: `${t.region}, level ${t.level}`, sub: t.where, what: t.know ?? '', k: t.region, at: t.at }));

export function RiddlesPage() {
  const [kind, pick] = useState<'' | Kind>(''), list = useMemo(() => riddle.filter(r => !kind || r.kind === kind), [kind]);
  return (
    <AcPage game="odyssey" checked="2026-12-30" title="Riddles and tombs" art="riddles-and-tombs" at="50% 45%" noButtons noSpoilers intro="All 60 stone riddles, solved: where the tablet lies, where the answer is, and what it does for you. And the 22 tombs that give a skill point each."
      sources={[['Assassin’s Creed Wiki, places and pictures', 'https://assassinscreedwiki.accesstheanimus.com/wiki/Ainigmata_Ostraka'], ['IGN, all riddles', 'https://www.ign.com/wikis/assassins-creed-odyssey/Ainigmata_Ostraka_Locations_and_Riddle_Solutions'], ['gamepressure, where they are on the map', 'https://www.gamepressure.com/assassins-creed-odyssey/what-are-ainigmata-ostraka/zcb6b2'], ['CompletionCore Gaming, all riddles', yt(CC.id)], ['PowerPyx, all tombs', 'https://www.powerpyx.com/assassins-creed-odyssey-tomb-stele-locations-map-skill-points/'], ['HarryNinetyFour, all tombs', yt(HN.id)]]}>
      <Section id="riddles" title="The 60 riddles" sub="On the map, 1 is the tablet and 2 is the answer. A circle means somewhere in there. Nothing glows at the answer: stand close and wait for the button to show up.">
        <div className="aa-tools ac-style"><Seg label="What it makes stronger" items={[['', 'Every effect'], ...KINDS.map(k => [k, k] as const)]} value={kind} pick={pick} /></div>
        <div className="ac-od-rid"><Rows key={kind} list={list} what="riddles: name, place" video={CC} tick="Solved" watch="Watch the answer" /></div>
      </Section>
      <Section id="tombs" title="The 22 tombs" sub="One skill point in each. Do them early: a point is worth more at level 10 than at level 50."><Rows list={tomb} what="tombs" video={HN} tick="Done" watch="Watch the way in" /></Section>
      <Section id="how" title="Inside a tomb"><Tips tips={[
        ['Look for the weak wall', 'It is often in the very first room. Light your torch, find the cracks, and hit them.'],
        ['The torch kills snakes', 'You don’t need a weapon. Swing it at the floor in front of you.'],
        ['Keep moving on the floor plates', 'The spikes need a moment. Run or roll and they miss you.'],
      ]} /></Section>
    </AcPage>
  );
}
