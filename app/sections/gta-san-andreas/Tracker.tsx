// The 100% tracker: everything San Andreas counts, ticked by hand. The ticks are the same ones the Missions, Cars and Stats pages use.
import { Fold, Icon, Section, to } from '~/sections/aaa';
import { Ico } from '../gta-5/bits';
import { slug } from '../gta-4/lists';
import { GtaGame } from '../gta/GtaGame';
import { Track, type TrackGroup } from '../gta/Track';
import { EXPORTS, SCHOOLS } from './lists';
import { MISSIONS, PLACES } from './missionList';
import { EVENTS, FINDS, FLIGHTS, GUNS, GYMS, HOMES, JOBS, RACES } from './trackList';

const W = 'https://www.gta.wiki/w/', G = '/gta-san-andreas/';
const SOURCES = [['GTA Wiki: 100%', W + '100%25_Completion_in_GTA_San_Andreas'], ['GTA Wiki: races', W + 'Race_Tournaments_in_GTA_San_Andreas'], ['GTA Wiki: homes and prices', W + 'Save_Points_in_GTA_San_Andreas'], ['StrategyWiki: jobs and challenges', 'https://strategywiki.org/wiki/Grand_Theft_Auto:_San_Andreas']] as const;
const money = (n: number) => '$' + n.toLocaleString('en-US'), pairs = (p: string, rows: readonly (readonly [string, string])[]) => rows.map(([name, how]) => ({ id: `${p}-${slug(name)}`, name, how }));
const LISTS: readonly Omit<TrackGroup, 'pic'>[] = [
  { id: 'story', name: 'Missions', sub: 'All 105, also Zero’s, the four for Wang Cars and the casino.', items: PLACES.flatMap(([p, place]) => MISSIONS[p].map(m => ({ id: m.id, name: m.name, how: `${place}, ${m.by}` }))) },
  { id: 'jobs', name: 'Jobs', sub: 'Get in the car and press the button for the job.', items: JOBS.map(([name, how, id]) => ({ id: id ?? 'job-' + slug(name), name, how })) },
  { id: 'races', name: 'Races', sub: 'The black and white flags. Come first in each. $10,000 every time.', items: pairs('race', RACES) },
  { id: 'flights', name: 'Flying races', icon: '/aaa/gta-5/icons/plane.svg', sub: 'At the airport of Las Venturas. Nobody flies against you and there is no clock.', items: pairs('fly', FLIGHTS) },
  { id: 'events', name: 'Stadiums and challenges', items: pairs('ev', EVENTS) },
  { id: 'schools', name: 'Schools', sub: 'Bronze in every lesson is enough.', items: SCHOOLS.map(([name, where, n]) => ({ id: 'school-' + slug(name), name, how: `${n} lessons. ${where}`, href: G + 'cars#rides' })) },
  { id: 'exports', name: 'Cars for the ship', sub: 'With a photo of each on the Cars page.', items: EXPORTS.map(c => ({ id: c.id, name: c.name, how: c.at, href: G + 'cars' })) },
  { id: 'guns', name: 'Shooting range', sub: 'In an Ammu-Nation with a range, for example in downtown Los Santos.', items: pairs('gun', GUNS) },
  ...FINDS.map(([id, name, all, , how]): Omit<TrackGroup, 'pic'> => ({ id, name, steps: true, sub: `${how}. Stats counts them.`, items: (all === 100 ? [25, 50, 75, 100] : [10, 25, 40, 50]).map(n => ({ id: `${id}-${n}`, name: `${n} ${name.toLowerCase()}`, href: `/gta-san-andreas/map?kind=${{ tags: 'tag', snaps: 'snap', shoes: 'shoe', oysters: 'oyster' }[id]}` })) })),
  { id: 'homes', name: 'Homes', sub: `29 for sale, ${money(HOMES.flatMap(h => h[2]).reduce((n, r) => n + r[1], 0))} together. The free ones come with the story.`, items: HOMES.flatMap(([area, opens, rows]) => rows.map(([name, price, more]) => ({ id: 'home-' + slug(name), name, how: `${area}, ${money(price)}${more === 'garage' ? ', with a garage' : more === 'hotel' ? ', a hotel room' : ''}. ${opens}` }))) },
  { id: 'gyms', name: 'Fighting moves', sub: 'With 35% muscle, talk to the trainer and beat him.', items: pairs('gym', GYMS) },
];
export const GROUPS: readonly TrackGroup[] = LISTS.map(g => ({ ...g, pic: 'gta-san-andreas/track/' + g.id }));
const PRIZES = [['money', '$1,000,000', 'At once'], ['guns', 'Ammo without end', 'For every gun'], ['coupe', 'Cars twice as strong', 'All that you drive'], ['plane', 'A Hydra', 'On the roof of Sweet’s house'], ['tank', 'A Rhino', 'Under the bridge by Grove Street'], ['golden', 'Remastered', 'The achievement, only in the Definitive Edition']] as const;

export function Tracker() {
  return (
    <GtaGame game="gta-san-andreas" pic="tracker" at="50% 45%" title="100% tracker" intro="Everything the game counts, and where it is. Tick what you have and see what is left." sources={SOURCES} noButtons noSpoilers>
      <Section id="list" title="The whole list" sub="Press a picture to go to its list. What you ticked on the other pages is ticked here too. No site can read this save, so pause the game and open Stats to see what yours has.">
        <Track groups={GROUPS} />
      </Section>
      <Section id="prize" title="What you get" sub="Nothing here can be missed. You can do all of it after the story.">
        <ul className="sa-perks sa-prizes">{PRIZES.map(([icon, name, sub]) => <li key={name} className="aa-box"><Ico n={icon} /><div><b>{name}</b><p>{sub}</p></div></li>)}</ul>
      </Section>
      <Section id="ask" title="Good to know" sub="What the list leaves out, and what goes wrong.">
        <Fold title="What does not count" sub="Girlfriends, gang areas, stunt jumps and more.">All six girlfriends, the 53 gang areas, the 70 stunt jumps, burglary, the triathlon, pool, basketball, dancing, the arcade machines and gambling. The old game doesn’t even show you where the stunt jumps are.</Fold>
        <Fold title="Why are there no races on my map" sub="Finish the Driving School.">They open after the airfield is yours and every lesson is at bronze. In the Definitive Edition and on phones, the ones in Los Santos and San Fierro come earlier, after Deconstruction.</Fold>
        <Fold title="A home shows a red house" sub="Its part of the map isn’t open yet.">The last ones, in Las Venturas, are for sale after Learning to Fly. A green house means you can buy it.</Fold>
        <Fold title="What should I do first" sub="The two jobs that make CJ stronger.">Paramedic and Firefighter to level 12. Both help in every mission after that. Then all 50 oysters, when you like swimming: the girlfriends and the diving mission get easy. <a className="aa-link" {...to(G + 'achievements')}>All achievements<Icon n="go" /></a></Fold>
      </Section>
    </GtaGame>
  );
}
