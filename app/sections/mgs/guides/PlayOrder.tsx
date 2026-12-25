import { L, Pts, read } from './bits';
import { MgGuide } from './MgGuide';

const GAMES = [
  ['1987', 'Metal Gear', '1995'], ['1990', 'Metal Gear 2: Solid Snake', '1999'], ['1998', 'Metal Gear Solid', '2005'], ['2001', 'Metal Gear Solid 2: Sons of Liberty', '2007 and 2009'],
  ['2004', 'Metal Gear Solid 3: Snake Eater', '1964'], ['2008', 'Metal Gear Solid 4: Guns of the Patriots', '2014'], ['2010', 'Metal Gear Solid: Peace Walker', '1974'],
  ['2014', 'Metal Gear Solid V: Ground Zeroes', '1975'], ['2015', 'Metal Gear Solid V: The Phantom Pain', '1984'], ['2025', 'Metal Gear Solid Delta: Snake Eater', '1964'],
] as const;
export const PlayOrder = () => (
  <MgGuide title="Which Metal Gear first" art="v8" at="50% 25%" noButtons noSpoilers sources={read('series', 'order', 'order2', 'vol2', 'gpStart')}
    intro="Two games on this site, ten in the main line, and two ways to order them. Nothing here gives the story away."
    lead={<p><b>In short:</b> of these two, play Snake Eater Delta first. For the whole series, start with Metal Gear Solid from 1998 and go in the order the games came out.</p>}
    parts={[
      { id: 'two', title: 'Delta or V first', body: <>
        <p>Play <b>Snake Eater Delta</b> first. Three reasons:</p>
        <Pts i="clock book map">
          <li><b>It is where the story begins.</b> It plays in 1964. Metal Gear Solid V plays twenty years later, with some of the same people.</li>
          <li><b>It explains itself.</b> You need to know nothing before you start. V keeps talking about things that happened in earlier games.</li>
          <li><b>It has one clear path.</b> V is a big open land with 50 missions and 157 Side Ops, and it is easy to get lost in it.</li>
        </Pts>
        <h3>Starting with V is fine too</h3>
        <p>V has the freest play of the whole series, and you can enjoy it without the older stories. Play <b>Ground Zeroes</b> first: it is the short opening chapter, and The Definitive Experience has both. Its save also brings soldiers and outfits into the main game.</p>
      </> },
      { id: 'release', title: 'The whole series', body: <>
        <p>Go down this list. Each game expects that you know the ones above it, so this is the best way in.</p>
        <table><thead><tr><th>Came out</th><th>Game</th><th>Plays in</th></tr></thead><tbody>{GAMES.map(([y, n, s]) => <tr key={n}><td>{y}</td><td><b>{n}</b></td><td>{s}</td></tr>)}</tbody></table>
        <p>The two oldest can wait. Most people start with Metal Gear Solid from 1998 and come back to them later, or never.</p>
        <p>Delta is Snake Eater from 2004 with new pictures and new controls: same story, same voices, same places. You only need one of them.</p>
      </> },
      { id: 'story', title: 'In story order', body: <>
        <p>Good for a second time through, not for the first: the newer games explain things on purpose that the older ones keep secret, and you would jump between very old and very new controls.</p>
        <ol>{[...GAMES].filter(g => g[0] !== '2025').sort((a, b) => a[2].localeCompare(b[2])).map(([, n, s]) => <li key={n}><b>{s.slice(0, 4)}:</b> {n === 'Metal Gear Solid 3: Snake Eater' ? 'Snake Eater, or Snake Eater Delta' : n}</li>)}</ol>
      </> },
      { id: 'where', title: 'Where to play the older ones', body: <>
        <Pts i="items gift star-plus">
          <li><b>Master Collection Vol. 1</b> has the first five games on today’s consoles and on PC.</li>
          <li><b>Master Collection Vol. 2</b> came out on August 27, 2026 with Guns of the Patriots and Peace Walker. Before that, the first of them only ran on PlayStation 3.</li>
          <li><b>Side stories</b> like Portable Ops (2006) and Rising (2013) are extra. You can skip them and still understand everything.</li>
        </Pts>
        <p>Played one of them long ago? <L at="guides/coming-back">Coming back</L> has a short recap and the buttons for both games on this site.</p>
      </> },
    ]} />
);
