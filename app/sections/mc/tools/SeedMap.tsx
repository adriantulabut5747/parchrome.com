// /minecraft/tools/seed-map. Biomes and structures for any Java seed, generated in the browser:
// a pool of seedmap.worker.ts runs cubiomes (mc-seedmap.wasm), Leaflet (/leaflet/) does pan and
// zoom. Three layers, all Leaflet GridLayers so Leaflet decides what to draw: biomes (canvas), slime
// chunks (canvas), structures (a div of icons per tile). Map units: 1 = 1 block; lat = -z so south
// is down. Styles: seedmap.css. Seed, version, dimension, spot and zoom live in the address:
// #seed=..&v=..&dim=..&x=..&z=..&zoom=..
// The map, the workers and the layers are made once, outside React; the controls drive them.
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useRef, useState } from 'react';
import { Bench, Group, Seg, Select } from '../Bench';
import { copyText, itemPic, u } from '../core';
import { ToolPage } from '../Hero';
import { PLACES } from './designs';
import './seedmap.css';

declare global { interface Window { L?: any } }

// cubiomes MCVersion numbers (biomes.h). 1.18 = the modern terrain; older isn't offered.
const VERSIONS: [string, number, string][] = [
  ['1.21.4', 28, '1.21.4'], ['1.21.3', 27, '1.21.2 to 1.21.3'], ['1.21.1', 26, '1.21 to 1.21.1'], ['1.20', 25, '1.20'],
  ['1.19.4', 24, '1.19.3 to 1.19.4'], ['1.19.2', 23, '1.19 to 1.19.2'], ['1.18', 22, '1.18'],
];
const DIMS: Record<string, number> = { overworld: 0, nether: -1, end: 1 };
// t = cubiomes StructureType (finders.h); z = lowest zoom the icons show at (denser = higher).
interface Struct { t: number | string; name: string; icon: string; dim: number; z: number; on: boolean }
const STRUCTS: Struct[] = [
  { t: 'spawn', name: 'World spawn', icon: 'compass', dim: 0, z: -6, on: true },
  { t: 'stronghold', name: 'Stronghold', icon: 'ender_eye', dim: 0, z: -6, on: true },
  { t: 5, name: 'Village', icon: 'bell', dim: 0, z: -3, on: true },
  { t: 10, name: 'Pillager outpost', icon: 'crossbow', dim: 0, z: -3, on: true },
  { t: 9, name: 'Woodland mansion', icon: 'totem_of_undying', dim: 0, z: -5, on: true },
  { t: 8, name: 'Ocean monument', icon: 'prismarine_shard', dim: 0, z: -3, on: true },
  { t: 13, name: 'Ancient city', icon: 'echo_shard', dim: 0, z: -3, on: true },
  { t: 24, name: 'Trial chambers', icon: 'trial_key', dim: 0, z: -3, on: true },
  { t: 23, name: 'Trail ruins', icon: 'brush', dim: 0, z: -3, on: true },
  { t: 1, name: 'Desert pyramid', icon: 'chiseled_sandstone', dim: 0, z: -3, on: true },
  { t: 2, name: 'Jungle temple', icon: 'mossy_cobblestone', dim: 0, z: -3, on: true },
  { t: 3, name: 'Swamp hut', icon: 'cauldron', dim: 0, z: -3, on: true },
  { t: 4, name: 'Igloo', icon: 'snow_block', dim: 0, z: -3, on: true },
  { t: 7, name: 'Shipwreck', icon: 'oak_boat', dim: 0, z: -3, on: true },
  { t: 6, name: 'Ocean ruins', icon: 'suspicious_gravel', dim: 0, z: -2, on: false },
  { t: 11, name: 'Ruined portal', icon: 'crying_obsidian', dim: 0, z: -3, on: false },
  { t: 14, name: 'Buried treasure', icon: 'heart_of_the_sea', dim: 0, z: -1, on: false },
  { t: 18, name: 'Nether fortress', icon: 'nether_brick', dim: -1, z: -3, on: true },
  { t: 19, name: 'Bastion remnant', icon: 'gilded_blackstone', dim: -1, z: -3, on: true },
  { t: 12, name: 'Ruined portal', icon: 'crying_obsidian', dim: -1, z: -3, on: true },
  { t: 20, name: 'End city', icon: 'shulker_shell', dim: 1, z: -3, on: true },
];
const ICON = (s: Struct) => u('/minecrafticons/items/' + s.icon + '.png');
const WASM = u('/mc-seedmap.wasm?v=1');
const SLIME_Z = -1; // chunks are 8px here; any smaller is noise
const pretty = (n: string) => n.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

// Java's rule: a whole number in range is the seed itself, anything else is String.hashCode().
function parseSeed(s: string) {
  s = s.trim();
  if (!s) return null;
  if (/^[+-]?\d+$/.test(s)) {
    const b = BigInt(s);
    if (b >= -(2n ** 63n) && b < 2n ** 63n) return b.toString();
  }
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
  return String(h);
}
const randomSeed = () => crypto.getRandomValues(new BigInt64Array(1))[0].toString();

interface World { seed: string; ver: string; mc: number; dim: string }
interface Engine { setWorld(): void; show(): void; goTo(x: number, z: number): void }

export function SeedMap() {
  // The world being drawn and the Show switches: read by the layers as they draw, so kept in a ref;
  // `ui` re-renders the controls after a change.
  const st = useRef<World & { show: Record<string, boolean> }>({ seed: '0', ver: VERSIONS[0][0], mc: VERSIONS[0][1], dim: 'overworld', show: { ...Object.fromEntries(STRUCTS.map(s => [s.dim + ':' + s.t, s.on])), slime: false } });
  const [, ui] = useState(0);
  const [seedText, setSeedText] = useState('');
  const [zoom, setZoom] = useState(-1);
  const [read, setRead] = useState<[number, number, string] | null>(null);
  const [shared, setShared] = useState(false);
  const [xIn, setX] = useState('');
  const [zIn, setZ] = useState('');
  const mapEl = useRef<HTMLDivElement>(null);
  const eng = useRef<Engine | null>(null);
  const s = st.current;

  useEffect(() => {
    let gone = false, stop = () => {};
    const start = () => {
      if (gone || !window.L) return;
      const L = window.L, el = mapEl.current!;
      // ---- worker pool: any worker can take any job; each message carries its world ----
      const N = Math.max(1, Math.min(6, (navigator.hardwareConcurrency || 4) - 1));
      type Job = { msg: any; cb: (r: any) => void; dead?: () => boolean };
      const idle: (Worker & { job?: Job | null })[] = [], queue: Job[] = [], all: Worker[] = [];
      const pump = () => {
        while (idle.length && queue.length) {
          const job = queue.shift()!;
          if (job.dead && job.dead()) continue; // tile scrolled away before its turn
          const wk = idle.pop()!;
          wk.job = job;
          wk.postMessage(job.msg);
        }
      };
      for (let i = 0; i < N; i++) {
        const wk: Worker & { job?: Job | null } = new Worker(new URL('./seedmap.worker.ts', import.meta.url), { type: 'module' });
        wk.onmessage = e => {
          const job = wk.job!;
          wk.job = null;
          idle.push(wk);
          if (!(job.dead && job.dead())) job.cb(e.data); // a late answer for a removed tile would mark its replacement loaded
          pump();
        };
        idle.push(wk);
        all.push(wk);
      }
      // msg gets the current world stamped on; dead() lets a queued job be skipped.
      const run = (msg: any, cb: (r: any) => void, dead?: () => boolean) => {
        const w = st.current;
        Object.assign(msg, { mc: w.mc, dim: DIMS[w.dim], seed: w.seed, wasm: WASM });
        queue.push({ msg, cb, dead });
        pump();
      };
      let strongholds: Int32Array | null = null; // this world's 128 (x,z pairs), worked out once by one worker

      // ---- map ----
      const map = L.map(el, { crs: L.CRS.Simple, minZoom: -6, maxZoom: 3, zoomSnap: 0.5, attributionControl: false, zoomControl: false });
      L.control.zoom({ position: 'topright' }).addTo(map);
      el.focus = () => HTMLElement.prototype.focus.call(el, { preventScroll: true }); // Leaflet focuses the map on the first press, and the page jumped under the mouse
      const ll = (x: number, z: number) => L.latLng(-z, x);
      const tileSpan = (z: number) => 256 / 2 ** z; // blocks across one 256px tile
      const markDead = (e: any) => { e.tile._dead = true; };

      // Biomes: the coarsest cubiomes scale that still gives >= 1 sample per 2px.
      const Biomes = L.GridLayer.extend({
        createTile(c: any, done: any) {
          const span = tileSpan(c.z);
          const scale = [1, 4, 16, 64, 256].find(sc => span / sc <= 128) || 256;
          const n = Math.max(1, span / scale);
          const t: any = document.createElement('canvas');
          t.width = t.height = n; // CSS stretches it to 256px, pixelated
          run({ op: 'tile', scale, x: c.x * n, z: c.y * n, n }, r => {
            t.getContext('2d').putImageData(new ImageData(r.px, n, n), 0, 0);
            done(null, t);
          }, () => t._dead);
          return t;
        },
      });
      const Slime = L.GridLayer.extend({
        createTile(c: any, done: any) {
          const t: any = document.createElement('canvas');
          t.width = t.height = 256;
          if (c.z < SLIME_Z) return setTimeout(done, 0, null, t), t;
          const n = tileSpan(c.z) / 16, px = 256 / n;
          run({ op: 'slime', cx: c.x * n, cz: c.y * n, n }, r => {
            const g = t.getContext('2d');
            g.fillStyle = 'rgba(92, 214, 64, 0.55)';
            g.strokeStyle = 'rgba(20, 60, 10, 0.8)';
            for (let i = 0; i < r.cells.length; i++)
              if (r.cells[i]) {
                g.fillRect((i % n) * px, Math.floor(i / n) * px, px, px);
                if (px >= 8) g.strokeRect((i % n) * px + 0.5, Math.floor(i / n) * px + 0.5, px - 1, px - 1);
              }
            done(null, t);
          }, () => t._dead);
          return t;
        },
      });
      const Structs = L.GridLayer.extend({
        createTile(c: any, done: any) {
          const t: any = document.createElement('div');
          const span = tileSpan(c.z), x0 = c.x * span, z0 = c.y * span, w = st.current;
          const list = STRUCTS.filter(x => x.dim === DIMS[w.dim] && w.show[x.dim + ':' + x.t] && c.z >= x.z);
          if (!list.length) return setTimeout(done, 0, null, t), t;
          run({ op: 'structs', types: list.map(x => x.t).filter(x => x !== 'stronghold'), x0, z0, x1: x0 + span, z1: z0 + span }, r => {
            const sh: number[] = (r.out.stronghold = []);
            for (let i = 0; strongholds && i < strongholds.length; i += 2)
              if (strongholds[i] >= x0 && strongholds[i] < x0 + span && strongholds[i + 1] >= z0 && strongholds[i + 1] < z0 + span) sh.push(strongholds[i], strongholds[i + 1]);
            let html = '';
            for (const x of list) {
              const xz = r.out[x.t];
              for (let i = 0; i < xz.length; i += 2)
                html += '<img class="sd-pin" src="' + ICON(x) + '" alt="" draggable="false" data-t="' + x.t + '" data-x="' + xz[i] + '" data-z="' + xz[i + 1] +
                  '" style="left:' + ((xz[i] - x0) / span) * 256 + 'px;top:' + ((xz[i + 1] - z0) / span) * 256 + 'px" title="' + x.name + ' · ' + xz[i] + ', ' + xz[i + 1] + '">';
            }
            t.innerHTML = html;
            done(null, t);
          }, () => t._dead);
          return t;
        },
      });
      // GridLayers default to minZoom 0 and drop every tile below it; the map goes to -6.
      const Z = { minZoom: -6, maxZoom: 3 };
      map.createPane('sd-slime').style.zIndex = 300;
      map.createPane('sd-structs').style.zIndex = 450;
      const biomes = new Biomes({ ...Z, keepBuffer: 1 }).on('tileunload', markDead).addTo(map);
      const slime = new Slime({ ...Z, pane: 'sd-slime' }).on('tileunload', markDead);
      const structs = new Structs({ ...Z, pane: 'sd-structs', keepBuffer: 1 }).on('tileunload', markDead).addTo(map);

      // ---- structure popup: name, coords, Copy /tp ----
      let downAt: number[] | null = null;
      const down = (e: PointerEvent) => { downAt = [e.clientX, e.clientY]; };
      const click = (e: MouseEvent) => {
        const tgt = e.target as Element, b = tgt.closest<HTMLElement>('.sd-tp');
        if (b) { copyText(b.dataset.cmd!).then(() => { b.textContent = 'Copied'; }, () => {}); return; }
        const pin = tgt.closest<HTMLElement>('.sd-pin');
        if (!pin || (downAt && Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) > 5)) return;
        const x0 = STRUCTS.find(x => String(x.t) === pin.dataset.t && x.dim === DIMS[st.current.dim])!;
        const x = +pin.dataset.x!, z = +pin.dataset.z!, cmd = '/tp @s ' + x + ' ~ ' + z;
        L.popup({ offset: [0, -10], closeButton: false, className: 'sd-pop' })
          .setLatLng(ll(x, z))
          .setContent('<b>' + x0.name + '</b><span>X ' + x + ' · Z ' + z + '</span><button type="button" class="sd-tp" data-cmd="' + cmd + '">Copy the teleport</button>')
          .openOn(map);
      };
      el.addEventListener('pointerdown', down);
      el.addEventListener('click', click);

      // ---- cursor readout: X / Z / biome (one biome ask in flight, latest wins) ----
      let want: [number, number] | null = null, asking = false;
      const ask = () => {
        if (asking || !want) return;
        const [x, z] = want;
        want = null;
        asking = true;
        run({ op: 'biome', x, z }, r => { asking = false; setRead([x, z, pretty(r.name)]); ask(); });
      };
      map.on('mousemove', (e: any) => { want = [Math.floor(e.latlng.lng), Math.floor(-e.latlng.lat)]; ask(); });

      // ---- address <-> state ----
      const save = () => {
        const c = map.getCenter(), w = st.current;
        const q = new URLSearchParams({ seed: w.seed, v: w.ver, dim: w.dim, x: String(Math.round(c.lng)), z: String(Math.round(-c.lat)), zoom: String(map.getZoom()) });
        history.replaceState(history.state, '', '#' + q);
      };
      map.on('moveend', save);
      map.on('zoomend', () => setZoom(map.getZoom()));
      const syncSlime = () => {
        const w = st.current, on = w.show.slime && w.dim === 'overworld';
        if (on && !map.hasLayer(slime)) slime.addTo(map);
        if (!on && map.hasLayer(slime)) map.removeLayer(slime);
      };
      eng.current = {
        // Redraw everything for a new world. Queued jobs for the old one die with their tiles.
        setWorld() {
          const w = st.current;
          queue.length = 0;
          setSeedText(w.seed);
          ui(n => n + 1);
          syncSlime();
          strongholds = null;
          biomes.redraw();
          structs.redraw();
          if (map.hasLayer(slime)) slime.redraw();
          // Queued after the visible tiles so they draw first; the icons join when it lands.
          if (w.dim === 'overworld') {
            const key = w.mc + '/' + w.seed;
            run({ op: 'strongholds' }, r => {
              if (key !== st.current.mc + '/' + st.current.seed) return;
              strongholds = r.xz;
              structs.redraw();
            });
          }
          save();
        },
        show() { syncSlime(); structs.redraw(); },
        goTo: (x, z) => map.setView(ll(x, z), Math.max(map.getZoom(), 0)),
      };

      const q = new URLSearchParams(location.hash.slice(1)), w = st.current;
      w.seed = (q.get('seed') && parseSeed(q.get('seed')!)) || randomSeed();
      const v = VERSIONS.find(x => x[0] === q.get('v'));
      if (v) { w.ver = v[0]; w.mc = v[1]; }
      if (q.get('dim')! in DIMS) w.dim = q.get('dim')!;
      const num = (k: string, d: number) => (isFinite(parseFloat(q.get(k)!)) ? parseFloat(q.get(k)!) : d);
      map.setView(ll(num('x', 0), num('z', 0)), Math.min(3, Math.max(-6, num('zoom', -1))));
      setZoom(map.getZoom());
      eng.current.setWorld();
      stop = () => { el.removeEventListener('pointerdown', down); el.removeEventListener('click', click); map.remove(); all.forEach(x => x.terminate()); };
    };
    if (window.L) start();
    else {
      const sc = document.createElement('script');
      sc.src = u('/leaflet/leaflet.js?v=1.9.4');
      sc.onload = start;
      document.head.appendChild(sc);
    }
    return () => { gone = true; stop(); eng.current = null; };
  }, []);

  const applySeed = () => {
    const x = parseSeed(seedText);
    if (x === null) return;
    if (x !== s.seed) { s.seed = x; eng.current?.setWorld(); }
  };
  const d = DIMS[s.dim];
  const rows: [string, string, string][] = STRUCTS.filter(x => x.dim === d).map(x => [x.dim + ':' + x.t, x.name, ICON(x)]);
  if (d === 0) rows.push(['slime', 'Slime chunks', u('/minecrafticons/items/slime_ball.png')]);
  const some = rows.some(r => s.show[r[0]]);
  const put = (keys: string[], on: boolean) => { for (const k of keys) s.show[k] = on; ui(n => n + 1); eng.current?.show(); };
  // what is switched on but too small to draw this far out
  const far = zoom < -3 && STRUCTS.some(x => x.dim === d && x.z > zoom && s.show[x.dim + ':' + x.t]) ? 'structures' : zoom < SLIME_Z && d === 0 && s.show.slime ? 'slime chunks' : '';
  return (
    <ToolPage title="Seed Map" intro="Type a seed to see its biomes and structures, then tap one for the way there.">
      <Bench label="Seed map" className="sd" top={<div className="sd-ctl">
        <div className="mb-field sd-seed"><span id="sdSeed">Seed</span><div>
          <input type="text" aria-labelledby="sdSeed" autoComplete="off" spellCheck={false} placeholder="Number or text" value={seedText} onChange={e => setSeedText(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') applySeed(); }} onBlur={applySeed} />
          <button type="button" className="mb-key" title="Random seed" aria-label="Random seed" onClick={() => { if (eng.current) { s.seed = randomSeed(); eng.current.setWorld(); } }}><svg className="mb-i" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="3" /><path d="M9 9h.01M15 9h.01M9 15h.01M15 15h.01" strokeWidth="2.6" /></svg><span>Random</span></button>
        </div></div>
        <Select label="Java version" value={s.ver} items={VERSIONS.map(v => [v[0], v[2]] as const)} pick={ver => { s.ver = ver; s.mc = VERSIONS.find(v => v[0] === ver)![1]; ui(n => n + 1); eng.current?.setWorld(); }} />
        <Seg label="Dimension" items={[['overworld', 'Overworld'], ['nether', 'Nether'], ['end', 'End']]} value={s.dim} pick={k => { if (k !== s.dim && eng.current) { s.dim = k; eng.current.setWorld(); } }} />
        <form className="mb-field sd-go" onSubmit={e => { e.preventDefault(); const x = parseInt(xIn, 10), z = parseInt(zIn, 10); if (isFinite(x) && isFinite(z)) eng.current?.goTo(x, z); }}>
          <span>Go to</span><div>
            <input type="text" inputMode="text" autoComplete="off" placeholder="X" aria-label="X" value={xIn} onChange={e => setX(e.target.value)} />
            <input type="text" inputMode="text" autoComplete="off" placeholder="Z" aria-label="Z" value={zIn} onChange={e => setZ(e.target.value)} />
            <button type="submit" className="mb-key">Go</button>
          </div>
        </form>
      </div>} left={<div className="sd-box">
        <div className="sd-map" aria-label="Seed map. Drag to move, scroll or pinch to zoom." ref={mapEl} />
        {far && <p className="sd-far">Zoom in to see the {far}.</p>}
        {read && <p className="sd-read"><b>{read[2]}</b>{read[0]}, {read[1]}</p>}
        <button type="button" className="mb-key sd-link" onClick={() => copyText(location.href).then(() => { setShared(true); setTimeout(() => setShared(false), 1600); }, () => {})}>{shared ? 'Link copied' : 'Copy link'}</button>
      </div>}>
        <Group title="On the map" acts={<button type="button" onClick={() => put(rows.map(r => r[0]), !some)}>{some ? 'Clear' : 'Select all'}</button>}>
          <div className="mb-tiles">
            {rows.map(([k, name, src]) => <button key={k} type="button" className="mb-tile" data-k={k} aria-pressed={!!s.show[k]} onClick={() => put([k], !s.show[k])}><img src={src} alt="" /><span>{name}</span></button>)}
          </div>
          <p className="mb-hint sd-credit">Worked out in your browser by <a href="https://github.com/Cubitect/cubiomes" target="_blank" rel="noopener">cubiomes</a>, shown with <a href="https://leafletjs.com" target="_blank" rel="noopener">Leaflet</a>.</p>
        </Group>
      </Bench>
      <section className="mb-more" aria-labelledby="sd-places">
        <h2 className="ct-title" id="sd-places">What to look for</h2>
        <p>Where each place stands and what is worth the trip.</p>
        <ul className="sd-places">{PLACES.map(([name, pic, where, what]) => <li key={name}><img src={itemPic(pic)} alt="" loading="lazy" /><div><h3>{name}</h3><small>{where}</small><p>{what}</p></div></li>)}</ul>
      </section>
    </ToolPage>
  );
}
