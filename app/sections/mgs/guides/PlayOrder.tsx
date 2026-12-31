// Which Metal Gear first: the answer, then every game by its cover, in the order they came out and in story order.
import { Section } from '~/sections/aaa';
import { HOME, MgPage } from '../core';
import { Cards } from '../parts';
import { G, Shots } from '../show';
import { read } from './bits';

const GAMES = [
  { pic: 'old', out: '1987 and 1990', name: 'Metal Gear and Metal Gear 2: Solid Snake', plays: '1995 and 1999', at: 1995, where: 'Master Collection Vol. 1', note: 'Two small games seen from above. Most people come back to them later.' },
  { pic: 'mgs1', out: '1998', name: 'Metal Gear Solid', plays: '2005', at: 2005, where: 'Master Collection Vol. 1', note: 'Start here if you want the whole series.' },
  { pic: 'mgs2', out: '2001', name: 'Metal Gear Solid 2: Sons of Liberty', plays: '2007 and 2009', at: 2007, where: 'Master Collection Vol. 1' },
  { pic: 'mgs3', out: '2004', name: 'Metal Gear Solid 3: Snake Eater', plays: '1964', at: 1964, where: 'Master Collection Vol. 1', note: 'The same story as Delta. You only need one of them.' },
  { pic: 'mgs4', out: '2008', name: 'Metal Gear Solid 4: Guns of the Patriots', plays: '2014', at: 2014, where: 'Master Collection Vol. 2' },
  { pic: 'pw', out: '2010', name: 'Metal Gear Solid: Peace Walker', plays: '1974', at: 1974, where: 'Master Collection Vol. 2' },
  { pic: 'gz', out: '2014', name: 'Metal Gear Solid V: Ground Zeroes', plays: '1975', at: 1975, where: 'The Definitive Experience', note: 'The short first chapter of V.' },
  { pic: 'v', out: '2015', name: 'Metal Gear Solid V: The Phantom Pain', plays: '1984', at: 1984, where: 'On its own, or in The Definitive Experience' },
  { pic: 'delta', out: '2025', name: 'Metal Gear Solid Delta: Snake Eater', plays: '1964', at: 1964, where: 'On its own', note: 'Snake Eater made new.' },
] as const;
const STORY = [...GAMES].filter(g => g.pic !== 'mgs3').sort((a, b) => a.at - b.at);

export const PlayOrder = () => (
  <MgPage title="Which Metal Gear first" art="v8" at="50% 25%" checked="2026-12-30" noButtons noSpoilers sources={[...read('series', 'order', 'order2', 'vol2', 'gpStart'), ['Metal Gear Informer: online services that ended', 'https://www.metalgearinformer.com/online-services-for-mgsv-xbox-360-and-ps3-versions-to-be-terminated-on-may-31st-2022/'], ['Covers: Konami on Steam', 'https://store.steampowered.com/franchise/METALGEAR']]}
    intro="Play Snake Eater Delta before Metal Gear Solid V. Below is the whole series by its covers. Nothing here gives the story away.">
    <Section id="two" title="Delta or V first">
      <ul className="mg-covers is-two">
        <li className="aa-box"><G n="cover-delta" alt="The cover of Metal Gear Solid Delta: Snake Eater" now /><div><h3>1. Snake Eater Delta</h3><p>It is where the story begins, in 1964. You need to know nothing before you start, and it has one clear path.</p></div></li>
        <li className="aa-box"><G n="cover-v" alt="The cover of Metal Gear Solid V: The Phantom Pain" now /><div><h3>2. Metal Gear Solid V</h3><p>It plays twenty years later, with some of the same people. A big open land with 50 missions and 157 Side Ops.</p></div></li>
      </ul>
      <p className="aa-note mg-gap">Starting with V is fine too: it has the freest play of the series. Then take Ground Zeroes first. It is short, and its save can bring soldiers and outfits into the main game. Konami ended its online service on PS4 and Xbox One in 2022, so we can’t promise that this still works.</p>
    </Section>
    <Section id="release" title="The whole series" sub="In the order they came out. Each game expects that you know the ones before it, so this is the best way in.">
      <ol className="mg-covers">{GAMES.map((g, i) => <li key={g.pic} className="aa-box"><G n={'cover-' + g.pic} alt={'The cover of ' + g.name} /><div><h3>{i + 1}. {g.name}</h3><dl className="mg-facts"><div><dt>Came out</dt><dd>{g.out}</dd></div><div><dt>Plays in</dt><dd>{g.plays}</dd></div><div><dt>Play it</dt><dd>{g.where}</dd></div></dl>{'note' in g && <p>{g.note}</p>}</div></li>)}</ol>
    </Section>
    <Section id="story" title="In story order" sub="Good for a second time through. The newer games explain things that the older ones keep secret, so don’t do it first.">
      <ol className="mg-line">{STORY.map(g => <li key={g.pic}><G n={'cover-' + g.pic} alt="" /><b>{g.plays}</b><span>{g.pic === 'delta' ? 'Snake Eater, old or Delta' : g.name}</span></li>)}</ol>
    </Section>
    <Section id="where" title="Where to play the older ones">
      <Shots small items={[
        ['Master Collection Vol. 1', 'The first five games, on today’s consoles and on PC.', 'cover-mgs1', '50% 30%'],
        ['Master Collection Vol. 2', 'Guns of the Patriots and Peace Walker, since August 27, 2026. Before that, Guns of the Patriots only ran on PlayStation 3.', 'cover-mgs4', '50% 30%'],
      ]} />
      <p className="aa-note mg-gap">Portable Ops (2006) and Rising (2013) are side stories. You can skip them and still understand everything.</p>
    </Section>
    <Section id="next" title="Next"><Cards items={[{ name: 'Can I...?', ico: 'items', text: 'Quick answers about both games.', href: HOME + '/tools/can-i', link: 'Open' }, { name: 'Controls', ico: 'mic', text: 'The buttons of both games.', href: HOME + '/tools/controls', link: 'Open' }]} /></Section>
  </MgPage>
);
