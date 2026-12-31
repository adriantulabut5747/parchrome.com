// The 88 missions in the order you play them, each with its picture, what it pays and what it opens. Then the strangers on the street, with a photo and the place on the map.
import { Fold, Icon, Section, useTicks } from '~/sections/aaa';
import { Ico } from '../gta-5/bits';
import { withBase } from '~/shell/paths';
import { GtaGame } from '../gta/GtaGame';
import { MapCut } from '../gta/MapCut';
import { MissionList } from '../gta/MissionList';
import { PARTS, STRANGERS } from './lists';
import { SHEETS } from './places';
import RAW from './places.json';

const W = 'https://www.gta.wiki/w/';
const SOURCES = [['Grand Theft Wiki: the order of the missions, and the pictures, cropped and made brighter (CC BY-SA 3.0), of a game by Rockstar Games', 'https://www.grandtheftwiki.com/Missions_in_GTA_IV'], ['GTABase: the pictures of five missions, of a game by Rockstar Games', 'https://www.gtabase.com/grand-theft-auto-iv/missions/'], ['GTA Wiki: missions', W + 'Missions_in_GTA_IV'], ['GTA Wiki: strangers, and their pictures by Rockstar Games', W + 'Random_Characters_in_GTA_IV']] as const;
const MET = STRANGERS.map(s => s.id), NEED = STRANGERS.filter(s => !s.extra).map(s => s.id), AT = RAW.stranger as unknown as Record<string, [number, number]>;

export function Missions() {
  const t = useTicks();
  return (
    <GtaGame game="gta-4" pic="missions" at="50% 30%" title="Missions" intro="Every mission in the order you play it: what it pays and what you can do after it. Nothing here tells you how the story ends." sources={SOURCES} noButtons>
      <Section id="story" title="The story" sub="Often two or three are open at once, so your order can differ a little."><MissionList game="gta-4" parts={PARTS} hush="The ending" /></Section>
      <Section id="strangers" title="Strangers on the street" sub={`A blue person on the radar when you are near. ${t.count(NEED)} of the ${NEED.length} that count for 100% done.`}>
        <ul className="g4-cars">{STRANGERS.map(s => (
          <li key={s.id} className={'aa-box' + (t.has(s.id) ? ' is-done' : '')}><img className="g4-pic is-tall" src={withBase(`/aaa/gta-4/strangers/${s.id.slice(2)}.webp`)} alt="" width="560" height="315" loading="lazy" decoding="async" />
            <div><b>{s.name}</b>{s.pay && <strong>{s.pay}</strong>}<small>{s.at}</small><p>After {s.from}. {s.does}</p>{s.when && <em><Ico n="clock" />{s.when}</em>}{s.extra && <em><Ico n="star-plus" />{s.extra}. Not needed for 100%.</em>}</div>
            <MapCut game="gta-4" sheet={SHEETS[0]} pin={s.id} x={AT[s.id][0]} y={AT[s.id][1]} name={s.name} />
            <button type="button" className="aa-tick" aria-pressed={t.has(s.id)} aria-label={`Met: ${s.name}`} onClick={() => t.toggle(s.id)}><Icon n="check" /></button></li>
        ))}</ul>
      </Section>
      <Section id="ask" title="Good to know" sub="When somebody isn’t there, and how to try again.">
        <Fold title="A stranger isn’t there" sub="Wait, or come at the right hour.">The second and third time come some days to a week after the last one. Save at a safehouse a few times and the days go by. A few of them are only there at night, or around noon.</Fold>
        <Fold title="I failed a mission" sub="Open the message on your phone.">Press the green button and you start again with what you had.</Fold>
        <Fold title="Which ones can I leave for after the story" sub="Those of Brucie and Dwayne.">No. 1, Ruff Rider, Undress to Kill and The Holland Play wait for you. But do No. 1 early: it opens Brucie’s races and Stevie’s cars.</Fold>
        <Fold title="How long is the story" sub="Under 30 hours for the achievement.">Liberty City Minute wants the whole story in 30 hours on one save. The clock stands still while the game is paused. {MET.length} strangers, the cars and the pigeons are better kept for later then.</Fold>
      </Section>
    </GtaGame>
  );
}
