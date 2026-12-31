// Tools: every puzzle with the answer first, the ten paintings, what copies a Remembrance, and all 58 fake walls.
import { useEffect, useState } from 'react';
import { Key, Missable, None, Page, PuzzleCard, Search, Seg, Shot, Tips, to, VideoAt, type MapPin, Section } from '~/sections/aaa';
import { at, Done, mapPin, Pic, Tick, useFind } from './bits';
import { withBase } from '~/shell/paths';
import { CLIPS } from './clips';
import { CHECKED, ELD } from './data';
import { HIDDEN_SOURCES, HiddenPlaces } from './guides/HiddenPlaces';
import { PINS } from './mapData';
import { COPIES, PAINTINGS, RIDDLES, type Got, type Painting, type Riddle } from './puzzleList';
import { Spot } from './Spot';

const SOURCES = [
  ['The game’s own tables, read with an open tool', 'https://github.com/thefifthmatt/SoulsRandomizers'], ['MapGenie: Elden Ring', 'https://mapgenie.io/elden-ring'],
  ['Gameranx: all the tower puzzles', 'https://gameranx.com/features/id/292789/article/elden-ring-how-to-solve-all-the-tower-puzzles-solutions-guide/'], ['GamesRadar: the three wise beasts', 'https://gamesradar.com/elden-ring-seek-three-great-wise-beasts-puzzles-turtle-locations'],
  ['PC Gamer: Chelona’s Rise', 'https://www.pcgamer.com/elden-ring-chelonas-rise-turtle-locations'], ['Shacknews: Chelona’s Rise', 'https://www.shacknews.com/article/129945/chelonas-rise-puzzle-solution-elden-ring'],
  ['Looper: Heretical Rise', 'https://www.looper.com/817561/elden-ring-how-to-solve-the-heretical-rise-puzzle/'], ['Game8: Mirage Rise', 'https://game8.co/games/Elden-Ring/archives/370255'], ['Shacknews: Mirage Rise', 'https://www.shacknews.com/article/129788/mirage-rise-riddle-solution-elden-ring'],
  ['SegmentNext: Albinauric Rise', 'https://segmentnext.com/elden-ring/dungeons/albinauric-rise-puzzle'], ['RPG Site: Erudition and the Converted Tower', 'https://www.rpgsite.net/feature/12454-elden-ring-erudition-gesture-karolos-glintstone-crown-location-for-the-converted-tower-puzzles'], ['Shacknews: Converted Fringe Tower', 'https://shacknews.com/article/129780/converted-fringe-tower-puzzle-solution-elden-ring'],
  ['TheGamer: Siofra River fires', 'https://www.thegamer.com/elden-ring-siofra-river-brazier-locations/'], ['Game Rant: Siofra River fires', 'https://gamerant.com/elden-ring-siofra-river-fire-beacons-locations'], ['HyperX: Nokron fires', 'https://blog.hyperx.com/article/12666/elden-ring-nokron-fire-locations'], ['SegmentNext: flame pillars', 'https://segmentnext.com/elden-ring/flame-pillars'],
  ['Vulkk: Sellia', 'https://vulkk.com/2024/06/05/elden-ring-sellia-town-of-sorcery-torch-puzzle-and-item-locations-guide/'], ['HyperX: Sellia', 'https://blog.hyperx.com/article/12652/elden-ring-sellia-town-of-sorcery-doors-puzzle-solution'], ['Push Square: Ordina', 'https://www.pushsquare.com/guides/elden-ring-how-to-solve-the-ordina-liturgical-town-puzzle'], ['Game Rant: Ordina', 'https://gamerant.com/elden-ring-ordina-liturgical-town-barrier-puzzle-solution'],
  ['RPG Site: the Four Belfries', 'https://www.rpgsite.net/feature/12460-elden-ring-the-four-belfries-imbued-sword-key-locations-where-each-waygate-goes'], ['Game Rant: Imbued Sword Keys', 'https://gamerant.com/elden-ring-all-imbued-sword-key-locations'], ['PC Gamer: Carian Study Hall', 'https://www.pcgamer.com/elden-ring-carian-study-hall-unlock'], ['SegmentNext: Carian Study Hall', 'https://segmentnext.com/elden-ring/dungeons/carian-study-hall'],
  ['Gamepur: the Fringefolk chariot', 'https://www.gamepur.com/guides/how-to-destroy-the-chariot-in-the-fringefolk-heros-grave-in-elden-ring'], ['PC Gamer: Fringefolk Hero’s Grave', 'https://www.pcgamer.com/elden-ring-fringefolk-heros-grave-key-chariot'], ['Twinfinite: chariots', 'https://twinfinite.net/guides/how-to-destroy-chariots-in-elden-ring/'], ['Dot Esports: the Auriza chariots', 'https://dotesports.com/news/how-to-destroy-the-chariots-in-auriza-heros-grave-in-elden-ring'],
  ['PC Gamer: paintings', 'https://www.pcgamer.com/elden-ring-paintings-locations-puzzle'], ['Push Square: paintings', 'https://pushsquare.com/guides/elden-ring-all-painting-locations-and-rewards'], ['PC Gamer: the expansion’s paintings', 'https://pcgamer.com/games/rpg/elden-ring-shadow-of-the-erdtree-painting-locations'], ['Vulkk: the expansion’s paintings', 'https://vulkk.com/2024/07/20/shadow-of-the-erdtree-paintings-locations-and-rewards-guide/'],
  ['Automaton: the gesture O Mother', 'https://automaton-media.com/en/tips/elden-ring-dlc-how-to-get-the-o-mother-gesture-and-access-the-hinterland-in-shadow-of-the-erdtree/'], ['PC Gamer: the Marika statue', 'https://www.pcgamer.com/games/rpg/elden-ring-shadow-of-the-erdtree-statue-riddle-spirited-away-shamans'], ['Gamepressure: drain the Shadow Keep', 'https://www.gamepressure.com/elden-ring/how-to-drain-the-shadow-keep/ze114ce'], ['Destructoid: the Prayer Room', 'https://www.destructoid.com/how-to-get-the-prayer-room-key-in-elden-ring-shadow-of-the-erdtree-and-where-to-use-it/'],
  ['Push Square: Taylew’s Ruined Forge', 'https://www.pushsquare.com/guides/elden-ring-how-to-complete-taylews-ruined-forge'], ['eip.gg: Starfall Past', 'https://eip.gg/elden-ring/guides/ruined-forge-of-starfall-past-dungeon/'], ['Push Square: Lava Intake', 'https://www.pushsquare.com/guides/elden-ring-how-to-complete-ruined-forge-lava-intake'],
  ['SegmentNext: walking mausoleums', 'https://segmentnext.com/elden-ring/dungeons/walking-mausoleum'], ['Dualshockers: walking mausoleums', 'https://www.dualshockers.com/elden-ring-walking-mausoleum-locations/'], ['Dot Esports: fake walls', 'https://dotesports.com/general/news/all-illusory-wall-locations-in-elden-ring'], ['GamingBolt: fake walls', 'https://gamingbolt.com/elden-ring-guide-all-illusory-walls-and-where-to-find-them'], ['Prima Games: the expansion’s fake walls', 'https://primagames.com/gaming/all-illusory-wall-locations-in-elden-ring-shadow-of-the-erdtree'],
] as const;

const GROUPS = [['', 'All'], ['towers', 'Towers'], ['fires', 'Fires and seals'], ['paintings', 'Paintings'], ['shadow', 'Land of Shadow'], ['copies', 'Mausoleums'], ['walls', 'Fake walls']] as const;
type At = (typeof GROUPS)[number][0];

const Gets = ({ list, lead }: { list: readonly Got[]; lead?: string }) => <span className="eld-got">{lead && <small>{lead}</small>}{list.map(([i, n]) => <span key={n}>{i > 0 && <Pic i={i} size={34} />}{n}</span>)}</span>;
const pinOf = (r: Riddle) => r.pin ?? r.id;
/** The small picture before each fact of a puzzle. */
const SIGNS = { look: at('areas'), when: at('missables'), need: at('key'), get: at('chest') };
const Card = ({ r }: { r: Riddle }) => (
  <PuzzleCard signs={SIGNS} id={r.id} title={r.title} answer={r.answer} landmark={r.landmark} needs={r.needs} when={r.when} lose={r.lose} steps={r.steps} tick map={mapPin(pinOf(r))}
    gets={r.gets && <Gets list={r.gets} />} shot={r.id} video={CLIPS[r.id]} pic={r.spot && <Spot n={r.spot} name={r.title} pin={pinOf(r)} />} />
);

function Watch({ id }: { id: string }) {
  const [on, open] = useState(false), v = CLIPS[id];
  return v ? on ? <VideoAt {...v} /> : <Key onClick={() => open(true)}>Watch the spot</Key> : null;
}

function Paint({ p }: { p: Painting }) {
  const id = 'z' + p.id;
  return (
    <article className="aa-box eld-paint" id={id}>
      <header><Pic i={p.icon} size={56} /><h3>{p.name}<small>{p.dlc ? 'Land of Shadow' : 'Lands Between'}</small></h3><Gets list={p.gets} lead="You get" /><Tick id={id} name={p.name} /></header>
      {p.lose && <Missable title="This painting" before={p.lose} />}
      <div>
        <figure><Spot n={p.id} name={`The painting ${p.name}`} pin={id} graces={1} /><Shot name={id} alt={p.name + ', the painting'} /><figcaption><b>The painting</b>{p.art}</figcaption><Watch id={id} /></figure>
        <figure><Spot n={p.id + '-p'} name={`The painter of ${p.name}`} pin={id + '-p'} graces={1} /><Shot name={id + '-p'} alt={p.name + ', where the painter stood'} /><figcaption><b>The painter</b>{p.painter}</figcaption><Watch id={id + '-p'} /></figure>
      </div>
    </article>
  );
}

const WALLS = PINS.filter(p => p.kind === 'wall') as (MapPin & { how: string; gets?: string })[];
/** The walls of one place stay together: "Sage's Cave: …" under "Sage's Cave: …". */
const together = (l: typeof WALLS) => { const place = (n: string) => n.split(':')[0], order = [...new Set(l.map(w => place(w.name)))]; return [...l].sort((a, b) => order.indexOf(place(a.name)) - order.indexOf(place(b.name))); };
/** A small spot: its cut of the map, its tick and how to get there. */
const Place = ({ id, name, how, gets, say }: { id: string; name: string; how: string; gets?: string; say: string }) => (
  <li className="aa-box"><a className="eld-way-map" {...to(mapPin(id))} aria-label={'Open the map: ' + name}><img src={withBase(`/aaa/elden-ring/g/${id}.webp`)} alt="" loading="lazy" decoding="async" /></a>
    <div><header><h4>{name}</h4><Tick id={id} name={name} say={say} /></header><p>{how}</p>{gets && <p className="eld-wall-get">{gets}</p>}</div></li>
);

const say = (g?: readonly Got[]) => (g ?? []).map(x => x[1]).join(' ');
function List() {
  const [at, setAt] = useState<At>('');
  const r = useFind(RIDDLES, x => [x.title, x.answer, x.landmark, say(x.gets)].join(' ')), { q, words } = r;
  const text = (...x: (string | undefined)[]) => { const t = x.join(' ').toLowerCase(); return words.every(w => t.includes(w)); };
  let hid = false;
  /** What fits the search in one group. A hit in a group that isn't picked is hidden, and the page says so. */
  const only = <T,>(g: At, hits: T[]) => { if (!at || at === g) return hits; if (hits.length && words.length) hid = true; return []; };
  const list = (g: Riddle['group']) => only(g, RIDDLES.filter((x, i) => x.group === g && r.fits(i)));
  const towers = list('towers'), fires = list('fires'), shadow = list('shadow');
  const paint = only('paintings', PAINTINGS.filter(p => text(p.name, p.art, p.painter, say(p.gets), 'painting')));
  const copies = only('copies', COPIES.filter(c => text(c.name, c.where, 'walking mausoleum coffin remembrance copy')));
  const walls = only('walls', WALLS.filter(w => text(w.name, w.how, w.gets, 'fake wall')));
  const none = !(towers.length + fires.length + shadow.length + paint.length + copies.length + walls.length);
  return (
    <>
      <div className="aa-tools eld-find"><Search what="a tower, a place or a reward" value={q} set={r.setQ} /><Seg label="Which puzzles" items={GROUPS} value={at} pick={setAt} /></div>
      {towers.length > 0 && <Section id="towers" title="Towers" sub="Every tower with a seal or no way in. The numbers on the picture are the steps."><div className="eld-stack">{towers.map(x => <Card key={x.id} r={x} />)}</div></Section>}
      {fires.length > 0 && <Section id="fires" title="Fires, seals and chariots" sub="Doors that open when you light, place or break something."><div className="eld-stack">{fires.map(x => <Card key={x.id} r={x} />)}</div></Section>}
      {paint.length > 0 && <Section id="paintings" title="The ten paintings" sub="A painting shows a view. Find the painting first, then stand where the painter stood, and a ghost leaves you a gift.">
        <div className="eld-stack">{paint.map(p => <Paint key={p.id} p={p} />)}</div></Section>}
      {shadow.length > 0 && <Section id="shadow" title="The Land of Shadow" sub="The hidden way north, the flooded church and three ruined forges."><div className="eld-stack">{shadow.map(x => <Card key={x.id} r={x} />)}</div></Section>}
      {copies.length > 0 && <Section id="zmausoleums" title="Copy a Remembrance" sub="Hit the skulls on the legs of a walking mausoleum until it sits down, then go in. Each one makes one copy, so you can get both rewards of a boss.">
        <ul className="eld-spots">{copies.map(c => <Place key={c.id} id={c.id} name={c.name} how={c.where} gets={c.bell === false ? 'No bell: not for a boss who dropped a Great Rune' : 'Copies every boss'} say="Used" />)}</ul>
        <p className="aa-note eld-after">Use the two without a bell first, and save the others for the bosses with a Great Rune.</p>
      </Section>}
      {walls.length > 0 && <Section id="walls" title="Every fake wall" sub="Hit the wall or roll into it once, and it fades away.">
        <Done ids={WALLS.map(w => w.id)} what="walls found" />
        {[...new Set(walls.map(w => w.area))].map(area => { const own = walls.filter(w => w.area === area); return (
          <section key={area} className="eld-qs"><h3>{area}<span>{own.length}</span></h3>
            <ul className="eld-spots">{together(own).map(w => <Place key={w.id} id={w.id} name={w.name} how={w.how} gets={w.gets && 'Behind it: ' + w.gets} say="Found" />)}</ul></section>); })}</Section>}
      {none && <None clear={() => { if (!hid) r.setQ(''); setAt(''); }}>{hid ? 'It is in the list, but a filter hides it.' : 'No puzzle fits that.'}</None>}
    </>
  );
}

export function Puzzles() {
  // The map's cards link here by the puzzle's id.
  useEffect(() => { const id = decodeURIComponent(location.hash.slice(1)); if (id) document.getElementById(id)?.scrollIntoView(); }, []);
  return (
    <Page game={ELD} className="eld-page" checked={CHECKED} title="Puzzles and secrets" art="/aaa/elden-ring/photos/raya-lucaria.webp" intro="Every tower, fire, painting and fake wall. The answer comes first, then the exact spot." sources={[...SOURCES, ...HIDDEN_SOURCES.filter(h => !SOURCES.some(x => x[1] === h[1]))]} noButtons>
      <List />
      <Section id="hidden" title="Six hidden places" sub="No road leads to these. Each one is bigger than some whole games."><HiddenPlaces /></Section>
      <Section id="tips" title="Good to know" sub="Small habits that open most doors.">
        <Tips tips={[
          ['Read the note first', 'The ghost turtles only show once you have read the note at the door. If they are gone after a rest or a death, read it again.', at(298)],
          ['Messages lie', 'Players love to write that a normal wall is fake. If one hit does nothing, move on.', at('hidden-rules')],
          ['Bring a bow', 'Any bow will do. It solves turtles in trees, ropes over chariots and traps you can’t reach.', at(10282)],
          ['Drop Rainbow Stones', 'A stone that stays in the air lies on a hidden bridge. Drop one every few steps and you can see the way back too.', at(90)],
        ]} />
      </Section>
    </Page>
  );
}
