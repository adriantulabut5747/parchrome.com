// The Murder Mystery, solved step by step.
import { Fold, mapLink, Missable, Spoiler, VideoAt, Watch, type Puzzle } from '~/sections/aaa';
import { Find, Ico, Sec } from './bits';
import { CLIPS, STOPS } from './clips';
import { GTA } from './data';
import { GtaPage } from './GtaPage';
import { Spot } from './Spot';

const SOURCES = [
  ['The game’s own scripts: places and hours', 'https://github.com/calamity-inc/GTA-V-Decompiled-Scripts'], ['GamesRadar: murder mystery solution', 'https://gamesradar.com/gta-5-murder-mystery-solution-location-guide'], ['GTABase: murder mystery', 'https://www.gtabase.com/grand-theft-auto-v/side-missions/murder-mystery'], ['GTA Wiki: murder mystery', 'https://gta.wiki/w/Murder_Mystery'],
] as const;
const wall = (text: string) => <blockquote className="g5-wall">{text}</blockquote>;
const CLUES: Puzzle[] = [
  { id: 'mystery-1', video: CLIPS.clue, title: 'The hotel', answer: wall('Old Fred acts nice, but it ain’t so!'), landmark: 'Gentry Manor Hotel, West Vinewood. In the garden behind the pool, on the wall next to the arch.' },
  { id: 'mystery-2', title: 'The city hall', answer: wall('Fred makes cartoons for kids, funny thing considering what he hid.'), landmark: 'City Hall in Alta. Go round to the back and into the gap in the wall.' },
  { id: 'mystery-3', title: 'The theater', answer: wall('Ain’t no mystery, they drowned her because of what she knew!'), landmark: 'The Oriental Theater in Downtown Vinewood. Left of the entrance, behind the palm trees.' },
  { id: 'mystery-4', title: 'The observatory', answer: wall('David Richards knows.'), landmark: 'Galileo Observatory. Down the stairs to the lower level, on the south wall.' },
];
const END: Puzzle[] = [
  { id: 'mystery-5', video: STOPS['mystery-5'], title: 'The body in the sea', answer: 'Dive to the bow of the sunken ship. A body lies beside it, with its feet in concrete.', landmark: 'The wreck of a tug boat west of Fort Zancudo.', needs: 'Scuba gear or a submarine.', when: 'After the four walls' },
  { id: 'mystery-6', title: 'The letter in the office', answer: 'Walk into Solomon Richards’ office at night and read the letter on the desk. It names a mine.', landmark: 'Richards Majestic, the corner building. Take the stairs outside.', needs: 'The story mission Meltdown', when: '21:00 to 6:00' },
  { id: 'mystery-7', title: 'The mine', answer: 'Blow up the boarded door and follow the rails to the end. The man in the striped suit is the answer.', landmark: 'Great Chaparral, on the dirt road between the hills.', needs: 'An explosive, and a gun with a flashlight. It is pitch dark.', gets: 'Two black and white film filters for the whole game', when: 'After the letter' },
];
const card = (e: Puzzle, n: number) => <Find key={e.id} keys={e.id !== 'mystery-5' && <Watch clip={STOPS[e.id]}>Watch the spot</Watch>} {...e} n={n} tick shot={e.id} pic={<Spot id={e.id} name={e.title} />} map={mapLink(GTA, e.id)} />;

export function MurderMystery() {
  return (
    <GtaPage pic="murder-mystery" at="50% 45%" title="Murder mystery" intro="Seven stops, one old Vinewood secret. Only Michael can solve it, and it takes about an hour." sources={SOURCES} noButtons>
      <Sec id="video" title="The whole thing in one video" by="Michael" say="Watch it once, then go. Eight minutes."><div className="g5-film"><VideoAt {...CLIPS.murder} wide /></div></Sec>
      <Sec id="before" title="Before you start" by="Michael" say="Only I can read those walls. Have four things ready.">
        <Missable title="Play as Michael">The words on the walls only count when Michael reads them. If Michael dies in the ending you pick, you can’t do this any more, so solve it before the last mission.</Missable>
        <ul className="g5-wants g5-gap">{[
          ['missions', 'Finish Meltdown', 'One of the last story missions. The letter waits behind it.'], ['scuba', 'Get scuba gear', 'It comes with the Sonar Collections Dock for $250,000. Any submarine works too.'], ['sticky', 'Pack an explosive', 'One sticky bomb is enough. Ammu-Nation sells them.'], ['flashlight', 'Pack a flashlight', 'Put one on a pistol at Ammu-Nation. You need it in the mine.'],
        ].map(([i, b, t]) => <li key={b} className="aa-box g5-pad"><Ico n={i} /><h3>{b}</h3><p>{t}</p></li>)}</ul>
      </Sec>
      <Sec id="walls" title="Four walls" ico="hotel" say="In any order. A sound tells you that it counted."><div className="g5-stack">{CLUES.map((c, i) => card(c, i + 1))}</div></Sec>
      <Sec id="end" title="The body, the letter, the mine" ico="mine" say="In this order."><div className="g5-stack">{END.map((c, i) => card(c, i + 5))}</div></Sec>
      <Sec id="after" title="Use the filters" ico="film" say="Your reward changes how the whole game looks.">
        <Fold title="Turn a filter on or off" sub="Two ways." open>Call Isaac, a new contact in your phone. Each call goes to the next filter, then back to normal. You can also change it at the body in the mine. The camera of the phone has both filters too.</Fold>
        <Fold title="It doesn’t start for me" sub="Which versions have it.">On PS3 and Xbox 360 it doesn’t exist. On PS4, Xbox One and PC it was first only for players who came back from the old consoles. The GTA Wiki says that a later update opened it for everybody. If the first wall stays silent, check that you play as Michael and that the game is up to date.</Fold>
        <div className="g5-gap"><Spoiler what="Who did it, and why">Fred Quincy drew cartoons in the 1940s and worked with David Richards, the father of Solomon. Fred killed his partner Isaac and hid him in the mine. When his secretary found out and asked for money, she went into the sea with concrete on her feet. The letter in the office is Fred telling David everything.</Spoiler></div>
      </Sec>
    </GtaPage>
  );
}
