// The 100% tracker: everything GTA IV counts, ticked by hand. The ticks are the same ones the Missions, Cars and Friends pages use.
import { Fold, Icon, Section, to } from '~/sections/aaa';
import { GtaGame } from '../gta/GtaGame';
import { Track, type TrackGroup } from '../gta/Track';
import { PEOPLE } from './people';
import { CARS, DROPS, EXPORTS, HITS, JUMPS, MISSIONS, RACES, slug, STRANGERS, WANTED } from './lists';

const W = 'https://www.gta.wiki/w/';
const SOURCES = [['GTA Wiki: 100%', W + '100%25_Completion_in_GTA_IV'], ['GTA Wiki: stunt jumps', W + 'Stunt_Jumps_in_GTA_IV'], ['GTA Wiki: Most Wanted', W + 'Most_Wanted'], ['GTA Wiki: the Fixer', W + 'The_Fixer%27s_Assassinations'], ['GTA Wiki: Jacob’s deliveries', W + 'Drug_Delivery'], ['GTA Wiki: Brucie’s races', W + 'Brucie%27s_Races']] as const;
const pairs = (p: string, rows: readonly (readonly [string, string])[]) => rows.map(([name, how]) => ({ id: `${p}-${slug(name)}`, name, how }));
const LISTS: readonly Omit<TrackGroup, 'pic'>[] = [
  { id: 'story', name: 'The story', sub: 'Any ending counts.', items: MISSIONS.map(m => ({ id: m.id, name: m.name, how: m.by })) },
  { id: 'friends', name: 'Three friends', sub: 'Each activity once with each, and their favor at 75%.', items: PEOPLE.filter(p => p.need).flatMap(p => [...p.need!.map(n => ({ id: `f-${p.id}-${slug(n)}`, name: `${p.name}: ${n[0].toLowerCase()}${n.slice(1)}` })), { id: `f-${p.id}-favor`, name: `${p.name}: his favor`, how: p.gift, href: '/gta-4/friends' }]) },
  { id: 'strangers', name: 'Strangers', sub: 'Only the ones that count.', items: STRANGERS.filter(s => !s.extra).map(s => ({ id: s.id, name: s.name, how: `${s.at}. After ${s.from}${s.when ? '. ' + s.when : ''}`, href: '/gta-4/missions#strangers' })) },
  { id: 'small', name: 'Games in the city', items: [{ id: 'g-pool', name: 'Win at pool', how: 'At the Homebrew Café in Schottler' }, { id: 'g-darts', name: 'Win at darts', how: 'Steinway Beer Garden, or Lucky Winkles in Purgatory' }, { id: 'g-bowling', name: 'Win at bowling', how: 'Firefly Island, or Golden Pier. A whole game' }, { id: 'g-qub3d', name: 'Beat the high score in QUB3D', how: '10,950 points. Homebrew Café, or the Triangle Club' }] },
  { id: 'stevie', name: 'Stevie’s cars', sub: 'With a photo of each on the Cars page.', items: CARS.map(c => ({ id: c.id, name: c.name, how: `${c.area}. ${c.at}`, href: '/gta-4/cars' })) },
  { id: 'exports', name: 'Brucie’s cars', sub: 'By e-mail, after Logging On.', items: EXPORTS.map(c => ({ id: c.id, name: c.name })) },
  { id: 'races', name: 'Brucie’s races', sub: 'Call him and pick Race. Win each one once.', items: pairs('r', RACES) },
  { id: 'drops', name: 'Jacob’s deliveries', sub: 'Call him and ask for a job.', items: pairs('d', DROPS) },
  { id: 'hits', name: 'The Fixer’s jobs', sub: 'The pay phone in Port Tudor, after Truck Hustle. The weapon lies behind it.', items: pairs('h', HITS) },
  { id: 'wanted', name: 'Most Wanted', sub: 'From the computer in any police car, after Crime and Punishment.', items: WANTED.flatMap(([area, rows]) => rows.map(([name, how]) => ({ id: 'w-' + slug(name), name, how: `${area}: ${how}` }))) },
  { id: 'crimes', name: 'Vigilante', steps: true, sub: 'The same computer, under Current Crimes. Four lots of five.', items: [5, 10, 15, 20].map(n => ({ id: 'v-' + n, name: `${n} crimes solved`, how: n === 5 ? 'Stats counts them. They don’t have to be in a row.' : undefined })) },
  { id: 'jumps', name: 'Stunt jumps', sub: 'Take a fast motorcycle. The number is the one most guides use.', items: JUMPS.map(([a, from, land], n) => ({ id: `j-${n + 1}`, name: `${n + 1}. ${a}`, how: `${from}. Land: ${land}`, href: `/gta-4/map?pin=j-${n + 1}` })) },
  { id: 'pigeons', name: 'Pigeons', steps: true, sub: '200 with a red glow. Stats counts them.', items: [50, 100, 150, 200].map(n => ({ id: 'p-' + n, name: `${n} pigeons`, href: '/gta-4/map?kind=pigeon' })) },
];
export const GROUPS: readonly TrackGroup[] = LISTS.map(g => ({ ...g, pic: 'gta-4/track/' + g.id }));

export function Tracker() {
  return (
    <GtaGame game="gta-4" pic="tracker" at="50% 45%" title="100% tracker" intro="Everything the game counts, with the street for each. Tick what you have and see what is left." sources={SOURCES} noButtons noSpoilers>
      <Section id="list" title="The whole list" sub="Press a picture to go to its list. What you ticked on the other pages is ticked here too. No site can read this save, so pause the game and open Stats to see what yours has.">
        <Track groups={GROUPS} />
      </Section>
      <Section id="ask" title="Good to know" sub="What the list leaves out, and what you get.">
        <Fold title="What does not count" sub="Dates, Roman, Dwayne and more."> Going out with Roman or Dwayne, every date, Roman’s taxi jobs, the helicopter tours, clothes, and the strangers you only meet when you let them live.</Fold>
        <Fold title="My game stops at 199 pigeons" sub="It can be a bug.">Two pigeons that die in the same blink count as one. Shoot them one by one, never with an explosion.</Fold>
        <Fold title="Where are the pigeons" sub="All 200 are on our map, and the game has one too."><a className="aa-link" {...to('/gta-4/map')}>Open our map<Icon n="go" /></a> In the game, open www.whattheydonotwantyoutoknow.com on a computer. It shows every pigeon and every stunt jump. The site is there from the start, but no search finds it.</Fold>
        <Fold title="What do I get for 100%" sub="Ammo, a helicopter and an achievement.">You can buy as much ammo as you want, and Key To The City is yours. The 200 pigeons alone put an Annihilator on the roof of the MeTV building in Star Junction. <a className="aa-link" {...to('/gta-4/achievements')}>All achievements<Icon n="go" /></a></Fold>
      </Section>
    </GtaGame>
  );
}
