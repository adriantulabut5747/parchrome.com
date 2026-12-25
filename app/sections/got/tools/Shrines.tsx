// Shrine climbs: every Shinto shrine with the way up, the nearest landmark and the charm at the top.
import { Btn, mapLink, PuzzleCard, Section, Seg, VideoAt } from '~/sections/aaa';
import { useState } from 'react';
import { ART, GOT, GotPage, sources } from '../core';
import SHRINES from '../data/shrines.json';
import SRC from '../data/sources.json';
import { VIDEO } from '../data/videos';

const REGIONS = ['Izuhara', 'Toyotama', 'Kamiagata', 'Iki Island'] as const;
const SOURCES = sources(SRC.shrines);

export function Shrines() {
  const [reg, setReg] = useState<(typeof REGIONS)[number]>('Izuhara');
  const list = SHRINES.filter(s => s.region.startsWith(reg));
  return (
    <GotPage title="Shrine climbs" art={ART('temple')} intro="All 17 Shinto shrines: the way up, where they stand and the charm each one gives." sources={SOURCES}>
      <Section id="rules" title="Before you climb" sub="The same few moves get you up every one.">
        <ul className="aa-tips got-rules">
          <li className="aa-box"><b>Follow the white cloth</b><p>Ledges you can grab and posts you can grapple are marked with white cloth. If you can’t see the way, look for it.</p></li>
          <li className="aa-box"><b>A fall costs little</b><p>Falling off drops you back a step on the path, never to the start. Take the jumps without fear.</p></li>
          <li className="aa-box"><b>Two need the grapple</b><p>Winding Mountain and Stone Dragon in Izuhara can’t be climbed until the story gives you the hook. Swing with <Btn ps="R2" pc="Shown_in_game" /> near a marked post.</p></li>
        </ul>
      </Section>
      <Section id="list" title="Every shrine" sub="The answer first: the way up. Tick a shrine when you have its charm."
        act={<Seg label="Region" items={REGIONS.map(r => [r, r] as const)} value={reg} pick={setReg} />}>
        <div className="got-puz">{list.map((s, i) => (
          <PuzzleCard key={s.name} id={s.id} n={i + 1} tick title={s.name} answer={s.climb} landmark={s.landmark}
            gets={<><b>{s.charm}.</b> {s.effect}</>} map={mapLink(GOT, s.id)} shot={s.id} />
        ))}</div>
      </Section>
      <Section id="video" title="Watch them all" sub="One video with every Tsushima shrine."><div className="got-vid"><VideoAt {...VIDEO.shrines} wide /></div></Section>
    </GotPage>
  );
}
