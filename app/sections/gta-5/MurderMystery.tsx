// The Murder Mystery, solved step by step: a photo of each stop, its place on the map and what is written there.
import { Fold, Missable, Section, Spoiler, VideoAt } from '~/sections/aaa';
import { Ico } from './bits';
import { CLIPS, STOPS } from './clips';
import { GtaPage } from './GtaPage';
import { Places, type PlaceData } from './Place';

const SOURCES = [
  ['The game’s own scripts: places and hours', 'https://github.com/calamity-inc/GTA-V-Decompiled-Scripts'], ['GamesRadar: murder mystery solution, with photos', 'https://gamesradar.com/gta-5-murder-mystery-solution-location-guide'], ['GTABase: murder mystery', 'https://www.gtabase.com/grand-theft-auto-v/side-missions/murder-mystery'], ['GTA Wiki: murder mystery', 'https://gta.wiki/w/Murder_Mystery'],
] as const;
const wall = (words: string) => <q className="g5p-wall">{words}</q>;
const WAY: readonly PlaceData[] = [
  { id: 'mystery-1', name: '1. The hotel', at: 'Gentry Manor Hotel, West Vinewood', steps: ['Go through the gate and past the pool to the garden behind the hotel.', 'Look at the wall next to the arch.'], what: wall('Old Fred acts nice, but it ain’t so!'), photo: 'gr-mm-1d', map: 'mystery-1', shots: [['gr-mm-1b', 'The gate of the hotel'], ['gr-mm-1c', 'The wall beside the arch']], clip: STOPS['mystery-1'] },
  { id: 'mystery-2', name: '2. The city hall', at: 'City Hall, Alta', steps: ['Walk round to the back of the building.', 'Go into the gap in the wall and look between the two stone grilles.'], what: wall('Fred makes cartoons for kids, funny thing considering what he hid.'), photo: 'gr-mm-3c', map: 'mystery-2', shots: [['gr-mm-3b', 'The city hall from the street']], clip: STOPS['mystery-2'] },
  { id: 'mystery-3', name: '3. The theater', at: 'Oriental Theater, Downtown Vinewood', steps: ['Stand in front of the theater on the Walk of Fame.', 'Go to the wall left of the entrance, behind the palm trees.'], what: wall('Ain’t no mystery, they drowned her because of what she knew!'), photo: 'gr-mm-2c', map: 'mystery-3', shots: [['gr-mm-2b', 'The front of the theater']], clip: STOPS['mystery-3'] },
  { id: 'mystery-4', name: '4. The observatory', at: 'Galileo Observatory, Vinewood Hills', steps: ['Take the stairs down to the lower level.', 'Look at the south wall, between the two vents.'], what: wall('David Richards knows.'), photo: 'gr-mm-4c', map: 'mystery-4', shots: [['gr-mm-4b', 'The lower level, on the south side']], clip: STOPS['mystery-4'] },
  { id: 'mystery-5', name: '5. The body in the sea', at: 'West of Fort Zancudo', what: 'The secretary who knew too much.', steps: ['Dive down to the wreck of the tug boat.', 'Go to its bow. The body lies beside it, with its feet in concrete.'], facts: [['When', 'After the four walls'], ['You need', 'Scuba gear or a submarine']], photo: 'gr-mm-5b', map: 'mystery-5', clip: STOPS['mystery-5'] },
  { id: 'mystery-6', name: '6. The letter in the office', at: 'Richards Majestic, the corner building', what: 'A letter from Fred to David Richards.', steps: ['Come at night and take the stairs outside.', 'Read the letter on the desk of Solomon Richards. It names a mine.'], facts: [['When', '21:00 to 6:00'], ['You need', 'The story mission Meltdown']], photo: 'gr-mm-6b', map: 'mystery-6', shots: [['gr-mm-6a', 'The stairs up to the office']], clip: STOPS['mystery-6'] },
  { id: 'mystery-7', name: '7. The mine', at: 'Great Chaparral, on the dirt road between the hills', what: 'Here is Fred’s partner Isaac, and your reward.', steps: ['Throw a sticky bomb at the boarded door and step back.', 'Switch on the flashlight of your gun. It is pitch dark.', 'Go straight on at the crossing and follow the rails to the end.', 'The man in the striped suit is the answer. Your phone gets a new contact.'], facts: [['When', 'After the letter'], ['You get', 'Two black and white filters']], photo: 'gr-mm-7b', map: 'mystery-7', shots: [['gr-mm-7c', 'The man at the end of the rails']], clip: STOPS['mystery-7'] },
];

export function MurderMystery() {
  return (
    <GtaPage pic="murder-mystery" at="50% 45%" checked="2026-12-30" title="Murder mystery" intro="Seven stops, one old Vinewood secret. Only Michael can solve it, and it takes about an hour." sources={SOURCES} noButtons>
      <Section id="before" title="Before you start" sub="Have four things ready.">
        <Missable title="Play as Michael">The words on the walls only count when Michael reads them. If Michael dies in the ending you pick, you can’t do this any more, so solve it before the last mission.</Missable>
        <ul className="g5-wants g5-gap">{[
          ['missions', 'Finish Meltdown', 'One of the last story missions. The letter waits behind it.'], ['scuba', 'Get scuba gear', 'It comes with the Sonar Collections Dock for $250,000. Any submarine works too.'], ['sticky', 'Pack an explosive', 'One sticky bomb is enough. Ammu-Nation sells them.'], ['flashlight', 'Pack a flashlight', 'Put one on a pistol at Ammu-Nation. You need it in the mine.'],
        ].map(([i, b, t]) => <li key={b} className="aa-box g5-pad"><Ico n={i} /><h3>{b}</h3><p>{t}</p></li>)}</ul>
      </Section>
      <Section id="walls" title="Four walls" sub="In any order. A sound tells you that it counted."><Places of={WAY.slice(0, 4)} /></Section>
      <Section id="end" title="The body, the letter, the mine" sub="In this order."><Places of={WAY.slice(4)} /></Section>
      <Section id="after" title="Use the filters" sub="Your reward changes how the whole game looks.">
        <Fold title="Turn a filter on or off" sub="Two ways." open>Call Isaac, a new contact in your phone. Each call goes to the next filter, then back to normal. You can also change it at the body in the mine. The camera of the phone has both filters too.</Fold>
        <Fold title="It doesn’t start for me" sub="Which versions have it." open>On PS3 and Xbox 360 it doesn’t exist. On PS4, Xbox One and PC it was first only for players who came back from the old consoles. The GTA Wiki says that a later update opened it for everybody. If the first wall stays silent, check that you play as Michael and that the game is up to date.</Fold>
        <div className="g5-gap"><Spoiler what="Who did it, and why">Fred Quincy drew cartoons in the 1940s and worked with David Richards, the father of Solomon. Fred killed his partner Isaac and hid him in the mine. When his secretary found out and asked for money, she went into the sea with concrete on her feet. The letter in the office is Fred telling David everything.</Spoiler></div>
      </Section>
      <Section id="video" title="All seven in one video" sub="Eight minutes, from the first wall to the filters."><div className="g5-film"><VideoAt {...CLIPS.murder} wide /></div></Section>
    </GtaPage>
  );
}
