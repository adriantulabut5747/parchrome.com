// /minecraft/java/seeds: the featured seed with its screenshots, then every seed from
// /mc-seeds.json with a search, tag chips, Cards or List and a Random pick; seed map tools, how to
// load a seed and questions. A screenshot opens the full screen viewer.
import { useEffect, useRef, useState } from 'react';
import { CopyBtn } from '../parts';
import { Chips, dots, useReveals } from '../hub/parts';
import { Gallery, openGallery } from '../hub/Gallery';
import { useShared } from './Modpacks';
import { JavaPage } from './JavaPage';

interface Seed { id: number; name: string; seed: string; desc: string; tags: string[]; coords: { x: number; z: number } | null; shots: string[] }
interface Data { tags: Record<string, string>; featured: number; tagIcons?: Record<string, string>; seeds: Seed[] }
const useSeeds = () => useShared<Data>('/mc-seeds.json');

const MAP = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14" /></svg>;
const CAM = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h4l2-3h4l2 3h4v13H4z" /><circle cx="12" cy="13" r="3.5" /></svg>;
const ZOOM = <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3M11 8v6M8 11h6" /></svg>;
const ARROW = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>;

// Our seed map at this seed, centred on the spot the shots show.
function mapUrl(s: Seed) {
  let u = '/minecraft/tools/seed-map#seed=' + encodeURIComponent(s.seed);
  if (s.coords) u += '&x=' + s.coords.x + '&z=' + s.coords.z + '&zoom=0';
  return u;
}
const where = (s: Seed) => (s.coords ? 'X ' + s.coords.x.toLocaleString('en-US') + ', Z ' + s.coords.z.toLocaleString('en-US') : 'At spawn');
const slides = (s: Seed) => s.shots.map(src => ({ src, title: s.name }));
const Ico = ({ src }: { src?: string }) => (src ? <img src={src} alt="" width="16" height="16" /> : null);

function Acts({ s }: { s: Seed }) {
  return (
    <div className="mch-seedacts">
      <CopyBtn text={s.seed} aria-label={'Copy seed ' + s.seed} />
      <a className="mch-copy mch-maplink" href={mapUrl(s)} aria-label={'Open ' + s.name + ' on the seed map'}>{MAP}Map</a>
    </div>
  );
}

/** The featured seed: the big picture with a counter, arrows and thumbs; the name, what it has,
 *  two facts and the seed number, the biggest thing in the box. */
function Feature() {
  const data = useSeeds();
  const [on, setOn] = useState(0);
  if (data === null) return <div className="mch-sfeat" id="seedFeature" aria-busy="true" />;
  if (data === false) return <div className="mch-sfeat" id="seedFeature" />;
  const s = data.seeds.find(x => x.id === data.featured) || data.seeds[0];
  const n = s.shots.length;
  const icons = data.tagIcons || {};
  const fact = (icon: string, label: string, value: string | number) => (
    <div><img src={'/minecrafticons/items/' + icon + '.png'} alt="" width="16" height="16" /><span><small>{label}</small><b>{value}</b></span></div>
  );
  return (
    <div className="mch-sfeat" id="seedFeature">
      <div className="mch-sfeat-media">
        <div className="mch-sfeat-view">
          <button type="button" className="mch-sfeat-stage" id="sfeatStage" aria-label={'Open ' + s.name + ' full size'} onClick={() => openGallery(slides(s), on)}>
            <img id="sfeatImg" src={s.shots[on]} alt={s.name} decoding="async" />
            <span className="mch-sfeat-zoom">{ZOOM}Full size</span>
          </button>
          {n > 1 && (
            <>
              <span className="mch-sfeat-n" id="sfeatN" aria-live="polite">{on + 1 + ' / ' + n}</span>
              <button type="button" className="mch-sfeat-arrow is-prev" data-step="-1" aria-label="Previous shot" onClick={() => setOn((on - 1 + n) % n)}>{ARROW}</button>
              <button type="button" className="mch-sfeat-arrow" data-step="1" aria-label="Next shot" onClick={() => setOn((on + 1) % n)}>{ARROW}</button>
            </>
          )}
        </div>
        <div className="mch-sfeat-thumbs mch-shots" aria-label="Screenshots">
          {s.shots.map((src, i) => (
            <button key={src} type="button" className={'pal-card mch-sfeat-thumb' + (i === on ? ' is-on' : '')} data-full={src} aria-label={'Shot ' + (i + 1) + ' of ' + n} onClick={() => setOn(i)}>
              <img src={src} alt="" loading="lazy" decoding="async" /><span className="pal-card-label" hidden>{s.name}</span>
            </button>
          ))}
        </div>
      </div>
      <div className="mch-sfeat-info">
        <h3 className="mch-sfeat-name">{s.name}</h3>
        <p className="mch-sfeat-desc">{s.desc}</p>
        {s.tags.length > 0 && <ul className="mch-sfeat-tags" aria-label="Has">{s.tags.map(t => <li key={t}><Ico src={icons[t]} />{data.tags[t]}</li>)}</ul>}
        <div className="mch-sfeat-facts">{fact('compass', 'Where', where(s))}{fact('spyglass', 'Shots', n)}</div>
        <div className="mch-sfeat-seed">
          <span className="mch-sfeat-label">Seed</span>
          <code className="mch-sfeat-num">{s.seed}</code>
          <Acts s={s} />
        </div>
      </div>
    </div>
  );
}

/** One seed card. Every shot is in the card so the viewer can page through them; only the first shows. */
function Card({ s, tags, hidden, target }: { s: Seed; tags: Record<string, string>; hidden: boolean; target: boolean }) {
  const label = <span className="pal-card-label" hidden>{s.name}</span>;
  return (
    <article className={'mch-scard' + (target ? ' is-target' : '')} id={'seed-' + s.id} hidden={hidden}>
      <div className="mch-scard-media mch-shots">
        {s.shots.map((src, i) => (i === 0
          ? <button key={i} type="button" className="pal-card mch-scard-shot" data-full={src} aria-label={'View ' + s.name + ' screenshots'} onClick={() => openGallery(slides(s), 0)}>
            <img src={src} alt="" loading="lazy" decoding="async" />{label}
            {s.shots.length > 1 && <span className="mch-shots-n">{CAM}{s.shots.length} shots</span>}
          </button>
          : <span key={i} className="pal-card" data-full={src} hidden>{label}</span>))}
      </div>
      <div className="mch-scard-body">
        <h3 className="mch-scard-name">{s.name}</h3>
        <p className="mch-scard-desc">{s.desc}</p>
        {/* spawn is the default, so only real coordinates earn a spot in the tag line */}
        <p className="mch-scard-tags">{dots([...(s.coords ? [where(s)] : []), ...s.tags.map(t => tags[t])])}</p>
        <div className="mch-seedrow"><code className="mch-seedval">{s.seed}</code><Acts s={s} /></div>
      </div>
    </article>
  );
}

const GRID_ICON = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" /></svg>;
const LIST_ICON = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16M4 12h16M4 19h16" /></svg>;

/** Every seed: search, Cards or List (kept on this device), Random, tag chips, the cards. */
function Library() {
  const data = useSeeds();
  const [q, setQ] = useState('');
  const [active, setActive] = useState('all');
  const [view, setView] = useState('grid');
  const [marked, setMarked] = useState<{ id: string; smooth: boolean; n: number } | null>(null);
  const seeds = data ? data.seeds : [];
  const tags = data ? data.tags : {};
  const needle = q.trim().toLowerCase();
  const ok = (s: Seed) => (active === 'all' || s.tags.includes(active))
    && (!needle || (s.name + ' ' + s.desc + ' ' + s.seed + ' ' + s.tags.map(t => tags[t]).join(' ')).toLowerCase().includes(needle));
  const shown = seeds.filter(ok).length;

  useEffect(() => {
    if (!data) return;
    try { if (localStorage.getItem('seedView') === 'list') setView('list'); } catch { /* private mode */ }
    // shared links (#seed-12) land on the card and mark it
    const id = location.hash.slice(1);
    if (/^seed-\d+$/.test(id) && data.seeds.some(s => 'seed-' + s.id === id)) setMarked({ id, smooth: false, n: 0 });
  }, [data]);
  // ring the marked card and bring it to the middle of the screen
  useEffect(() => {
    if (marked) document.getElementById(marked.id)?.scrollIntoView({ block: 'center', behavior: marked.smooth ? 'smooth' : 'auto' });
  }, [marked]);

  const pickView = (v: string) => {
    setView(v);
    try { localStorage.setItem('seedView', v); } catch { /* private mode */ }
  };
  // any card the filters show, never the same one twice in a row; the address becomes its link
  const random = () => {
    const vis = seeds.filter(ok).map(s => 'seed-' + s.id);
    let pool = vis.filter(id => id !== marked?.id);
    if (!pool.length) pool = vis;
    if (!pool.length) return;
    const id = pool[Math.floor(Math.random() * pool.length)];
    setMarked({ id, smooth: true, n: (marked?.n || 0) + 1 });
    history.replaceState(history.state, '', '#' + id);
  };
  const icons = data ? data.tagIcons || {} : {};
  return (
    <>
      <div className="mch-sdeck">
        <div className="mch-sdeck-top">
          <label className="mch-sfind lb-search" htmlFor="seedFind">
            <span className="mch-visually-hidden">Search seeds</span>
            {' '}
            <input id="seedFind" className="lb-search-input" type="search" placeholder="Cherry, island, 2055796538" autoComplete="off" spellCheck="false" value={q} onChange={e => setQ(e.target.value)} />
            {' '}
            <span className="mch-scount" id="seedCount" role="status" aria-live="polite">
              {data && (shown === seeds.length ? <><b>{shown}</b> seeds</> : <><b>{shown}</b> of {seeds.length}</>)}
            </span>
            {' '}
            <span className="lb-search-btn" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2.2" />
                <line x1="15.3" y1="15.3" x2="20.5" y2="20.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
            </span>
          </label>
          {' '}
          <div className="mch-seg" id="seedView" role="group" aria-label="View">
            <button type="button" data-view="grid" aria-pressed={view === 'grid'} onClick={() => pickView('grid')}>{GRID_ICON}<span>Cards</span></button>
            {' '}
            <button type="button" data-view="list" aria-pressed={view === 'list'} onClick={() => pickView('list')}>{LIST_ICON}<span>List</span></button>
          </div>
          {' '}
          <button type="button" className="mch-srand" id="seedRandom" disabled={!!data && shown === 0} onClick={random}>
            <img src="/minecrafticons/items/ender_pearl.png" alt="" width="16" height="16" />
            Random
          </button>
        </div>
        <div className="mch-sdeck-foot">
          <Chips id="seedChips" label="Filter seeds" plainCount active={active} onPick={setActive}
            chips={!data ? [] : ['all', ...Object.keys(tags)].map(t => ({
              key: t, label: t === 'all' ? 'All' : tags[t], icon: <Ico src={icons[t]} />,
              n: t === 'all' ? seeds.length : seeds.filter(s => s.tags.includes(t)).length,
            }))} />
        </div>
      </div>
      <div className={'mch-seeds' + (view === 'list' ? ' is-list' : '')} id="seedGrid">
        {data === false ? <p className="mch-sfail">The seed list did not load. Refresh the page to try again.</p>
          : seeds.map(s => <Card key={s.id} s={s} tags={tags} hidden={!ok(s)} target={marked?.id === 'seed-' + s.id} />)}
      </div>
      <div className="mch-sempty" id="seedEmpty" hidden={!data || shown > 0}>
        <p>No seeds match{' '}<b id="seedEmptyQ">{q.trim() ? '“' + q.trim() + '”' : 'this filter'}</b>.</p>
        <button type="button" className="mch-copy" id="seedReset" onClick={() => { setQ(''); setActive('all'); }}>Clear filters</button>
      </div>
      <Gallery />
    </>
  );
}

function Tools({ children }: { children: React.ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  useReveals(box);
  return <div ref={box} className="mch-mods mch-mods--grid" style={{ '--cols': '4' } as React.CSSProperties}>{children}</div>;
}

export function Seeds() {
  return (
    <JavaPage title="Seeds">
      <div className="mch-ch mch-ch--surface" id="ch-seeds" role="region" aria-label="Seeds">
        <div className="mch-frame">
          <section className="mch-sec" id="mc-featured" aria-labelledby="mc-featured-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-featured-t">
                  Featured{' '}
                  <em>seed.</em>
                </h3>
                <p className="mch-sec-sub">Start here if you only try one.</p>
              </div>
            </header>
            <Feature />
          </section>
          <section className="mch-sec" id="mc-library" aria-labelledby="mc-library-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-library-t">
                  Curated{' '}
                  <em>seeds.</em>
                </h3>
                <p className="mch-sec-sub">A seed is the number that builds a world: same seed, same terrain. Search by name, biome or seed number, or filter by what you want near spawn.</p>
              </div>
            </header>
            <Library />
          </section>
        </div>
      </div>
      <div className="mch-ch mch-ch--play" id="ch-seedhelp" role="region" aria-label="Seed map tools">
        <div className="mch-frame">
          <section className="mch-sec" id="mc-tools" aria-labelledby="mc-tools-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-tools-t">
                  Seed map{' '}
                  <em>tools.</em>
                </h3>
                <p className="mch-sec-sub">See a seed's terrain and structures before you generate it.</p>
              </div>
            </header>
            <Tools>
              <a className="mch-mod" href="https://www.seedmap.app/seed/?seed=-417261638594580622&edition=java&dimension=0&centerX=90.33936813494532&centerZ=10.478064305915067" target="_blank" rel="noopener">
                <div className="mch-mod-media mch-reveal">
                  <img src="/minecrafticons/seedmap.jpg" alt="" loading="lazy" decoding="async" />
                </div>
                <h3 className="mch-mod-name">Seed Map</h3>
                <p className="mch-mod-desc">Preview a seed in 3D before you load it.</p>
                <span className="mch-src">
                  <img src="https://www.google.com/s2/favicons?domain=seedmap.app&sz=64" alt="" loading="lazy" />
                  seedmap.app
                </span>
              </a>
              <a className="mch-mod" href="https://www.chunkbase.com/apps/seed-map#seed=2055796538&platform=java_26_2&dimension=overworld&x=-112&z=-137&zoom=0.53" target="_blank" rel="noopener">
                <div className="mch-mod-media mch-reveal">
                  <img src="/minecrafticons/chunkbase.jpg" alt="" loading="lazy" decoding="async" />
                </div>
                <h3 className="mch-mod-name">Chunkbase</h3>
                <p className="mch-mod-desc">Structures, ores and slime chunks on one map.</p>
                <span className="mch-src">
                  <img src="https://www.google.com/s2/favicons?domain=chunkbase.com&sz=64" alt="" loading="lazy" />
                  chunkbase.com
                </span>
              </a>
              <a className="mch-mod" href="https://ezseed.net/#seed=69420025940101313&x=0&z=0&s=1&ed=java-26.2&view=3d" target="_blank" rel="noopener">
                <div className="mch-mod-media mch-reveal">
                  <img src="/minecrafticons/ezseed.jpg" alt="" loading="lazy" decoding="async" />
                </div>
                <h3 className="mch-mod-name">EzSeed 3D Viewer</h3>
                <p className="mch-mod-desc">Fly over the terrain with a live 3D camera.</p>
                <span className="mch-src">
                  <img src="https://www.google.com/s2/favicons?domain=ezseed.net&sz=64" alt="" loading="lazy" />
                  ezseed.net
                </span>
              </a>
              <a className="mch-mod" href="https://mcseedmap.net/26.2.0-Java/69420025940101313#x=23&z=-3&l=-1.3" target="_blank" rel="noopener">
                <div className="mch-mod-media mch-reveal">
                  <img src="/minecrafticons/mcseedmap.jpg" alt="" loading="lazy" decoding="async" />
                </div>
                <h3 className="mch-mod-name">MC Seed Map</h3>
                <p className="mch-mod-desc">Elevation shading shows the shape of the land at a glance.</p>
                <span className="mch-src">
                  <img src="https://www.google.com/s2/favicons?domain=mcseedmap.net&sz=64" alt="" loading="lazy" />
                  mcseedmap.net
                </span>
              </a>
            </Tools>
          </section>
        </div>
      </div>
      <div className="mch-ch mch-ch--solid mch-ch--cont" id="ch-seedload" role="region" aria-label="Load a seed">
        <div className="mch-frame">
          <section className="mch-sec" id="mc-howto" aria-labelledby="mc-howto-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-howto-t">
                  Load a{' '}
                  <em>seed.</em>
                </h3>
                <p className="mch-sec-sub">Three steps on Java Edition.</p>
              </div>
            </header>
            <ol className="mch-steps">
              <li>
                <b>Create a new world</b>
                <p>Singleplayer, then Create New World.</p>
              </li>
              <li>
                <b>Paste the seed</b>
                <p>Open the World tab and paste the number into Seed for the World Generator.</p>
              </li>
              <li>
                <b>Match the version</b>
                <p>Play the release the seed was found on. An update that changes world generation can move the terrain.</p>
              </li>
            </ol>
          </section>
          <section className="mch-sec" id="mc-faq" aria-labelledby="mc-faq-t">
            <header className="mch-sec-head">
              <div className="mch-sec-text">
                <h3 className="mch-sec-title" id="mc-faq-t">
                  Seed{' '}
                  <em>questions.</em>
                </h3>
              </div>
            </header>
            <div className="mch-faq">
              <details>
                <summary>Do these seeds work on Bedrock?</summary>
                <p>They are Java seeds. Since 1.18, Java and Bedrock make mostly the same terrain from the same seed, but villages, mansions and other structures are placed differently, so the spawns shown here will not match on Bedrock.</p>
              </details>
              <details>
                <summary>How do I get to the coordinates on a card?</summary>
                <p>
                  Press F3 to see where you are. With cheats on, type{' '}
                  <code>/tp @s X ~ Z</code>
                  {' '}with the card's numbers to go straight there.
                </p>
              </details>
              <details>
                <summary>How do I find the seed of a world I already have?</summary>
                <p>
                  Type{' '}
                  <code>/seed</code>
                  {' '}in chat. In singleplayer it works with cheats off.
                </p>
              </details>
              <details>
                <summary>Why does my world look different from the screenshots?</summary>
                <p>Check the version first. Big world generation updates, like 1.18, move terrain for every seed. Smaller updates usually leave it alone.</p>
              </details>
            </div>
          </section>
        </div>
      </div>
    </JavaPage>
  );
}
