// /minecraft/java/seeds: every seed in app/data/mc/seeds.json, the featured one as the big first tile. A picture opens all of
// that seed's pictures; Map opens our seed map on it.
import { CopyBtn } from '../parts';
import { u } from '../core';
import { Gallery, openGallery } from '../hub/Gallery';
import { TAGS } from './find';
import { JavaPage } from './JavaPage';
import { Cards, Find, Pic, Section, Steps, useFind, useMarked, useList } from './parts';

interface Seed { id: number; name: string; seed: string; desc: string; tags: string[]; coords: { x: number; z: number } | null; shots: string[] }
interface Data { featured: number; seeds: Seed[] }

const CAM = <svg className="mr-i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h4l2-3h4l2 3h4v13H4z" /><circle cx="12" cy="13" r="3.5" /></svg>;

// our seed map at this seed, on the spot the pictures show
const mapUrl = (s: Seed) => u('/minecraft/tools/seed-map') + '#seed=' + encodeURIComponent(s.seed) + (s.coords ? `&x=${s.coords.x}&z=${s.coords.z}&zoom=0` : '');

function SeedCard({ s, tags, big, marked }: { s: Seed; tags: Record<string, string>; big?: boolean; marked: boolean }) {
  return (
    <article className={'mr-card' + (big ? ' is-big' : '') + (marked ? ' is-marked' : '')} id={'seed-' + s.id}>
      <button type="button" className="mr-pic" aria-label={`See ${s.shots.length} pictures of ${s.name}`} onClick={() => openGallery(s.shots.map(src => ({ src: u(src), title: s.name })), 0)}>
        <Pic src={u(s.shots[0])} />
        <span className="mr-badge">{CAM}{s.shots.length}</span>
      </button>
      <div className="mr-body">
        <h3 className="mr-name">{s.name}</h3>
        <p className="mr-desc">{s.desc}</p>
        {!big && s.tags.length > 0 && <p className="mr-meta">{s.tags.map(t => tags[t]).join(' · ')}</p>}
        <div className="mr-seed">
          <code>{s.seed}</code>
          <CopyBtn className={'mr-key' + (big ? ' is-red' : ' is-small')} icon={null} label={big ? 'Copy seed' : 'Copy'} text={s.seed} aria-label={'Copy the seed of ' + s.name} />
          <a className={'mr-key' + (big ? '' : ' is-small')} href={mapUrl(s)} aria-label={'Open ' + s.name + ' on the seed map'}>Map</a>
        </div>
      </div>
    </article>
  );
}

function Library() {
  const data = useList<Data>('seeds');
  const tags = TAGS.seeds;
  const find = useFind(data && data.seeds, s => [s.name, s.desc, s.seed, ...s.tags.map(t => tags[t])].join(' '), s => s.tags);
  const [marked, mark] = useMarked('seed-', !!data);
  const top = data && !find.q && !find.tag ? data.seeds.find(s => s.id === data.featured) : undefined;
  // any seed the filters show, never the same one twice in a row; the address becomes its link
  const random = () => {
    const ids = find.found.map(s => 'seed-' + s.id);
    const pool = ids.length > 1 ? ids.filter(id => id !== marked) : ids;
    const id = pool[Math.floor(Math.random() * pool.length)];
    mark(id);
    history.replaceState(history.state, '', '#' + id);
  };
  const card = (s: Seed, big = false) => <SeedCard key={s.id} s={s} tags={tags} big={big} marked={marked === 'seed-' + s.id} />;
  return (
    <>
      <Find find={find} what="seeds" tags={Object.entries(tags)}>
        <button type="button" className="mr-key" disabled={!find.found.length} onClick={random}><img src={u('/minecrafticons/items/ender_pearl.png')} alt="" />Random</button>
      </Find>
      <Cards list={data} what="seeds" find={find} big={top ? card(top, true) : data ? undefined : <span className="mr-card is-big is-wait" />}>
        {find.found.filter(s => s !== top).map(s => card(s))}
      </Cards>
      <Gallery />
    </>
  );
}

export function Seeds() {
  return (
    <JavaPage title="Seeds" art="/minecrafticons/javaseeds/s6a-compresso.jpg" line="Copy a seed and start your next world somewhere worth staying.">
      <Library />
      <Section title="Use a seed">
        <Steps steps={[
          ['Make a new world', 'Singleplayer, then Create New World.'],
          ['Paste the seed', 'Open the World tab and paste it into Seed for the World Generator.'],
          ['Keep the version', 'An update can move the land around. If yours looks different, try the version from when the seed was found.'],
        ]} />
      </Section>
    </JavaPage>
  );
}
