// Every collectible: pick a kind, see what it is for, then all its places with photo, map and tick. Then the odd finds, gear and vehicles that people ask about.
import { useEffect, useState, type ReactNode } from 'react';
import { Key, Peek, Section, Steps, useTicks, VideoAt, type Clip } from '~/sections/aaa';
import { Ico } from '../bits';
import { CLIPS, goldClip } from '../clips';
import { GtaPage } from '../GtaPage';
import { g } from '../Place';
import { KINDS, PINS } from '../places';
import { OnMap, Rows, type Pics, type Row } from '../Rows';
import { WILD } from '../wild';
import { L } from './bits';

/** Each kind: how many count for 100%, its cover (a photo, or a still of its video) and its video. */
interface Kind { id: string; name: string; n: number; need?: number; cover: string; gets: string; how: ReactNode; from: string; clip: Clip; at?: { id: string; by: string }; tick: string }
const KIND: readonly Kind[] = [
  { id: 'part', name: 'Spaceship parts', n: 50, need: 50, cover: 'gr-part-33', tick: 'Found', clip: CLIPS.parts, gets: 'The Space Docker, a car that hums like a UFO, and the achievement From Beyond the Stars.', from: 'Franklin has to meet Omega in Far Out. It opens after the story mission Fame or Shame, and before that the parts are not there.', how: 'You hear a part hum when you are near it. Pick up the letter scraps on the same ride, many lie close to each other.' },
  { id: 'scrap', name: 'Letter scraps', n: 50, need: 50, cover: 'gr-scrap-28', tick: 'Found', clip: CLIPS.scraps, gets: 'The mission A Starlet in Vinewood and the achievement A Mystery, Solved. Together they are the confession of an old murder.', from: 'After the story mission Repossession. All three can pick them up.', how: 'Go round the coast first, then the desert, then the city. A helicopter lands on nearly every roof you need.' },
  { id: 'jump', name: 'Stunt jumps', n: 50, need: 25, cover: 'jump-7', tick: 'Done', clip: CLIPS.jumps, gets: 'All 50 give you the achievement Show Off.', from: 'Any time.', how: 'Take Franklin, a fast motorbike, and save before each ramp.' },
  { id: 'bridge', name: 'Under the bridge', n: 50, need: 25, cover: CLIPS.bridges.id + '/hq2', tick: 'Done', clip: CLIPS.bridges, gets: 'All 50 are half of the achievement Close Shave. The knife flights are the other half.', from: 'Any time, with a plane or a helicopter.', how: 'Take the Buzzard, its blades are short. Fly in from far away and stay slow. If you crash, you only start that one again.' },
  { id: 'knife', name: 'Knife flights', n: 15, need: 8, cover: CLIPS.knife.id + '/hq2', tick: 'Done', clip: CLIPS.knife, gets: 'All 15 are half of the achievement Close Shave.', from: 'Any time. Do the flight school first.', how: 'Fly a small plane, like the Stunt Plane, between the towers with its wings straight up and down.' },
  { id: 'waste', name: 'Nuclear waste', n: 30, cover: CLIPS.waste.id + '/hq2', tick: 'Found', clip: CLIPS.waste, gets: '$23,000 for each barrel and $250,000 more for all 30. That is $940,000, and the achievement Waste Management.', from: 'Buy the Sonar Collections Dock for $250,000. You can do that after The Merryweather Heist.', how: 'The dock comes with a submarine and a boat that shows you the barrels.' },
  { id: 'cash', name: 'Hidden money', n: 12, cover: CLIPS.cases.id + '/hq2', tick: 'Found', clip: CLIPS.cases, gets: 'Between $7,000 and $25,000 a case. Four lie in the Altruist camp.', from: 'Any time. You need scuba gear for the ones in the sea.', how: 'Most of them lie at wrecks on the sea floor. Each one pays once.' },
  { id: 'mosaic', name: 'Monkey mosaics', n: 50, cover: 'mosaic-20', tick: 'Photo', clip: CLIPS.mosaics, gets: 'Monkey clothes for Trevor.', from: 'Lamar tells Franklin about them after Repossession. They aren’t in the PS3 and Xbox 360 versions.', how: 'Take a photo of each one with your phone.' },
  { id: 'peyote', name: 'Peyote plants', n: 27, cover: 'gr-peyote-17', tick: 'Eaten', clip: CLIPS.peyote, gets: 'You play as an animal for a while: a dog, a bird, a fish and more.', from: 'Any time. They aren’t in the PS3 and Xbox 360 versions.', how: 'Hold right on the D-pad to wake up again.' },
  { id: 'golden', name: 'Golden peyotes', n: 7, cover: CLIPS.golden.id + '/hq2', tick: 'Eaten', clip: CLIPS.golden, gets: 'You play as Bigfoot. After the seventh one a surprise waits for you.', from: 'You need 100%, the mission The Last One and all 27 normal plants.', how: 'One for each day of the week. Eat them in order from Sunday to Saturday, from 5:30 to 8:00 in the morning, in fog or snow.' },
  { id: 'wild', name: 'Wildlife photos', n: 20, cover: 'gr-wild-deera', tick: 'Photo', clip: CLIPS.wildlife, gets: 'The Kraken, a submarine with a big window. It waits at the pier of Cape Catfish.', from: 'Do the first Paparazzo mission with Franklin. Beverly writes to him, and then Los Santos Tourist Info sends the list.', how: 'Take a clear photo with your phone and send it to LS Tourist Info. It only counts once you have sent it.' },
  { id: 'tract', name: 'Epsilon tracts', n: 10, cover: 'gr-tract-1', tick: 'Found', clip: CLIPS.tracts, gets: 'Nothing. Each paper holds a hint for the next one, and the tenth ends the joke.', from: 'With Michael, after the last mission of the Epsilon Program.', how: 'They come one at a time, in this order.' },
];
const pinsOf = (kind: string) => PINS.filter(p => p.kind === kind);
const idsOf = (k: Kind) => (k.id === 'wild' ? WILD.map(w => 'wild-' + w[0]) : pinsOf(k.id).map(p => p.id));
const cover = (c: string) => (c.includes('/') ? `https://i.ytimg.com/vi/${c}.jpg` : g(c));
const PHOTO: Record<string, (n: string) => string | false> = { part: n => 'gr-part-' + n, scrap: n => 'gr-scrap-' + n, peyote: n => 'gr-peyote-' + n, tract: n => 'gr-tract-' + n, mosaic: n => ['20', '25', '28', '34', '41'].includes(n) && 'mosaic-' + n };

const rowsOf = (k: Kind): [Row[], Pics] => {
  if (k.id === 'wild') return [WILD.map(([id, name, at, how]) => ({ id: 'wild-' + id, group: '', name, sub: at, what: how })), Object.fromEntries(WILD.map(([id, name, at, , pics]) => ['wild-' + id, [...pics].map((c, i) => [`gr-wild-${id}${c}`, i === pics.length - 1 && i ? `${name}: the place on the map, ${at}` : i ? `${name}: the place` : name] as const)]))];
  const pins = pinsOf(k.id), same = new Set(pins.map(p => p.how)).size < 3, all = KINDS.find(x => x.id === k.id)!;
  return [pins.map(p => { const facts = [['You get', p.gets !== all.gets && p.gets], ['You need', p.needs !== all.needs && p.needs]].filter((f): f is [string, string] => !!f[1]); return { id: p.id, group: '', name: p.name, what: same ? '' : p.how, facts: facts.length ? facts : undefined, at: p.video, more: <OnMap id={p.id} /> }; }),
    Object.fromEntries(pins.map(p => { const f = PHOTO[k.id]?.(p.id.split('-')[1]); return [p.id, [...(f ? [[f, p.name] as const] : []), ['m-' + p.id, p.name + ' on the map'] as const]]; }))];
};

/** Things people carry home and wonder about. A photo, or its video. */
const ODD: readonly (readonly [name: string, pic: string | Clip, use: string, from: string, way?: readonly [string, string]])[] = [
  ['Submarine pieces', CLIPS.sub, 'Abigail wants all 30 from Michael. Then she calls for the mission What Lies Beneath. Not needed for 100%.', 'The sea floor, after Blitz Play and with the Sonar dock. The dinghy there has a screen that shows them.', ['Show the dock', '/gta-5/map?pin=sf-abigail1']],
  ['Scuba gear', 'gr-mm-6a', 'You can stay under water as long as you like. You need it for the barrels, the money cases and the Murder Mystery.', 'You wear it when you jump off the dinghy at the Sonar dock.', ['Show the dock', '/gta-5/map?pin=sf-abigail1']],
  ['Stun gun', CLIPS.bonds, 'It puts people down without killing them. Maude pays Trevor more for a target who is alive.', 'The random event with the empty van in the Grand Senora Desert.', ['Show the place', '/gta-5/map?pin=re-surfer']],
  ['BZ gas', goldClip('jhp2a', 'BZ Gas Grenades')!, 'It puts everyone in a room to sleep. You use it in the quiet plan for the jewel store.', 'Stolen in the setup for that plan.', ['The heist planner', '/gta-5/tools/heists']],
  ['Sticky bomb', 'gr-mm-7b', 'Throw it, walk away, set it off. It opens armored vans and the boarded mine of the Murder Mystery.', 'Ammu-Nation.', ['The Murder Mystery', '/gta-5/tools/murder-mystery']],
  ['Black and white filter', 'gr-mm-8a', 'Two film looks for the whole game. Call Isaac on the phone to switch between them.', 'The end of the Murder Mystery, with Michael.', ['How to get it', '/gta-5/tools/murder-mystery']],
  ['Epsilon robes', 'gr-eps-6a', 'Michael wears them for ten days, for the run through the desert and for the last meeting. Keep them.', 'The Epsilon website, for $25,000.', ['The Epsilon Program', '/gta-5/guides/epsilon']],
  ['Space Docker', 'gr-car-docker', 'Omega’s car, with its own lights and sounds. There is only one.', 'All 50 spaceship parts.', ['All rare cars', '/gta-5/tools/rare-cars']],
  ['Duke O’Death', 'car-dukes2', 'An armored muscle car. Nearly nothing stops it.', 'The random event Duel on Route 68.', ['Show the place', '/gta-5/map?pin=re-duel']],
  ['Kraken', 'car-submersible2', 'A submarine for four. Good for the barrels and the wrecks.', 'Photos of all 20 animals.', ['The 20 animals', '/gta-5/guides/collectibles?kind=wild']],
  ['Dodo', 'car-dodo', 'A plane that lands on water. It makes the coast and the islands easy.', 'The random event Sea plane in the east.', ['Show the place', '/gta-5/map?pin=re-seaplane']],
  ['KIFFLOM1 tractor', CLIPS.tractor, 'A rusty tractor, and a joke. You only get it when you give the $2.1 million back.', 'The last Epsilon mission.', ['Take the money instead', '/gta-5/guides/epsilon']],
];

function One({ k }: { k: Kind }) {
  const [list, pics] = rowsOf(k);
  return <>
    <div className="aa-box g5p-kind"><div><h3>{k.name}</h3><p>{k.how}</p>
      <dl><div><dt>You get</dt><dd>{k.gets}</dd></div><div><dt>When</dt><dd>{k.from}</dd></div><div><dt>For 100%</dt><dd>{k.need ? (k.need === k.n ? `All ${k.n}` : `${k.need} of the ${k.n}`) : 'Not needed'}</dd></div></dl>
      <p className="g5p-keys">{k.id === 'jump' ? <Key href="/gta-5/guides/stunt-jumps" end="go">All 50 jumps with photos</Key> : k.id !== 'wild' && <Key small icon="pin" href={'/gta-5/map?kind=' + k.id}>All of them on the map</Key>}</p></div>
      <VideoAt {...k.clip} /></div>
    {k.id !== 'jump' && <Rows pics={pics} list={list} what={k.name.toLowerCase()} tick={k.tick} />}
  </>;
}

export function Collectibles() {
  const t = useTicks(), [at, setAt] = useState('part'), k = KIND.find(x => x.id === at)!;
  useEffect(() => { // ?kind=peyote, or #peyote-3
    const go = () => { const w = new URLSearchParams(location.search).get('kind') ?? location.hash.slice(1).split('-')[0]; if (KIND.some(x => x.id === w)) setAt(w); };
    go(); addEventListener('popstate', go); addEventListener('hashchange', go); return () => { removeEventListener('popstate', go); removeEventListener('hashchange', go); };
  }, []);
  return (
    <GtaPage pic="collectibles" at="50% 45%" checked="2026-12-30" title="Every collectible" intro="Pick a kind and see what it is for, when you can start and where every one is. Your ticks are the same as on the map." noButtons noSpoilers
      sources={[['The game’s own scripts: every place', 'https://github.com/calamity-inc/GTA-V-Decompiled-Scripts'], ['GamesRadar: spaceship parts, with photos', 'https://www.gamesradar.com/gta-5-beyond-stars-guide/'], ['GamesRadar: letter scraps, with photos', 'https://www.gamesradar.com/gta-5-letter-scrap-locations-guide/'], ['GamesRadar: peyote plants, with photos', 'https://www.gamesradar.com/gta-5-peyote-plant-location-guide/'], ['GamesRadar: wildlife photos', 'https://www.gamesradar.com/gta-5-wildlife-photography-challenge-guide'], ['GTA BOOM: monkey mosaics', 'https://www.gtaboom.com/monkey-mosaic-artwork-all-50-locations-guide-cc50'], ['Sportskeeda: collectibles and rewards', 'https://www.sportskeeda.com/gta/full-list-collectibles-rewards-gta-5'], ['Beebom: hidden packages', 'https://beebom.com/gta-5-hidden-packages-locations'], ['GTA Wiki: properties', 'https://gta.wiki/w/Properties_in_GTA_V'], ['GTA Wiki: random events', 'https://gta.wiki/w/Random_Events_in_GTA_V']]}>
      <Section id="all" title="Pick a kind" sub="The first five count for 100%. The others are for money or fun.">
        <div className="g5p-kinds" role="group" aria-label="Kind">{KIND.map(x => { const n = t.count(idsOf(x)); return <button key={x.id} type="button" aria-pressed={x.id === at} onClick={() => { setAt(x.id); history.replaceState(history.state, '', '?kind=' + x.id); }}><img src={cover(x.cover)} alt="" /><b>{x.name}</b><small>{n ? `${n} of ${x.n}` : x.need ? `${x.need === x.n ? 'All ' + x.n : `${x.need} of ${x.n}`} for 100%` : x.n}</small></button>; })}</div>
        <One key={at} k={k} />
      </Section>
      <Section id="order" title="The order that saves the most time">
        <div className="aa-box g5-pad"><Steps steps={[['Parts and scraps in one ride', 'After Far Out. Take a helicopter: the coast first, then the desert, then the city.'], ['Bridges and knife flights', 'After the flight school. You need 25 bridges and 8 knife flights.'], ['25 stunt jumps', <L key="j" at="guides/stunt-jumps">All 50 with photos</L>], ['Under the sea', 'The barrels and the money cases in one go. They pay for the dock three times.'], ['With your phone', 'The mosaics and the 20 animals, whenever you pass one.'], ['Golden peyotes', 'Last of all. They only grow after 100%.']]} /></div>
      </Section>
      <Section id="odd" title="What is this for?" sub="Gear, vehicles and other finds that the game doesn’t explain.">
        <ul className="g5-peeks g5p-odd">{ODD.map(([name, pic, use, from, way]) => <li key={name} className="aa-box">{typeof pic === 'string' ? <img src={g(pic)} alt="" loading="lazy" decoding="async" /> : <Peek clip={pic} />}<div><b>{name}</b><p>{use}</p><small><Ico n="save-check" />{from}</small>{way && <p><a href={way[1]}>{way[0]}</a></p>}</div></li>)}</ul>
      </Section>
    </GtaPage>
  );
}
