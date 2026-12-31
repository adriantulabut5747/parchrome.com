// All 50 stunt jumps in one list: the place from above, the ramp and the flight, and the jump in the video.
import { Btn, Section, Steps } from '~/sections/aaa';
import { GtaPage } from '../GtaPage';
import { PINS } from '../places';
import { OnMap, Rows, type Pics, type Row } from '../Rows';

const JUMPS = PINS.filter(p => p.kind === 'jump');
const LIST: Row[] = JUMPS.map((p, i) => ({ id: p.id, group: '', name: `${i + 1}. ${p.name}`, what: p.how, at: p.video, more: <OnMap id={p.id} /> }));
const PICS: Pics = Object.fromEntries(JUMPS.map(p => { const n = p.id.split('-')[1]; return [p.id, [['jump-' + n, `${p.name}: the ramp`], [`jump-${n}b`, `${p.name}: the flight`], ['m-' + p.id, 'The ramp from above']]]; }));

export const StuntJumps = () => (
  <GtaPage pic="stunt-jumps" at="50% 55%" checked="2026-12-30" title="All 50 stunt jumps" intro="Every ramp with its photo, the way to drive and how far you fly. Tick the ones you landed. They are the same ticks as on the map." noSpoilers
    sources={[['PowerPyx: all stunt jumps, with photos', 'https://www.powerpyx.com/gta-v-all-monster-stunt-jump-locations/'], ['GTABase: stunt jumps', 'https://www.gtabase.com/grand-theft-auto-v/guides/gta-5-stunt-jumps-locations-all-50-stunt-jumps-map-guide'], ['Gamer Guides: stunt jumps', 'https://www.gamerguides.com/grand-theft-auto-v/guide/side-activities/stunt-jumps/introduction'], ['PowerPyx: all stunt jumps, video', 'https://www.youtube.com/watch?v=YWzBHdXeIq0'], ['The game’s own scripts: where each one starts and ends', 'https://github.com/calamity-inc/GTA-V-Decompiled-Scripts'], ['Steam: achievement numbers', 'https://steamcommunity.com/stats/271590/achievements']]}>
    <Section id="ready" title="How to land them" sub="25 count for 100%. All 50 give you the achievement Show Off, and only 14.6% of the players on Steam have it.">
      <div className="g5-two">
        <div className="aa-box g5-pad"><h3>Get ready once</h3><Steps steps={[['Take Franklin', <>His special ability <Btn ps="L3+R3" pc="Caps_Lock" /> slows the time, so you can hit a narrow ramp.</>], ['Take a fast motorbike', 'It fits everywhere. A few jumps are easier in a car, because a bike flies too far.'], ['Save before each ramp', 'Did you miss? Load it, and you stand there again with your bike in one piece.'], ['Land on your wheels', 'Fly into the landing zone and hold the bike level. A crash after the landing doesn’t matter.']]} /></div>
        <div className="aa-box g5-pad"><h3>It didn’t count?</h3><Steps steps={[['Too short', 'Start further back. Use the special ability only for the last meters.'], ['Too far', 'Let go of the gas just before the ramp.'], ['Traffic in the way', 'Come back between 2 and 5 in the morning. The roads are empty then.']]} /></div>
      </div>
    </Section>
    <Section id="list" title="The 50 jumps"><Rows pics={PICS} list={LIST} what="stunt jumps" tick="Landed" watch="Watch this jump" /></Section>
  </GtaPage>
);
