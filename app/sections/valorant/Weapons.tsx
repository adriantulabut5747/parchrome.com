// /valorant/weapons: every gun's cost, damage by range, shots to kill and time
// to kill, a buy menu, a compare chart, one-shot ranges, the sortable list, the
// patch log and one gun's panel with its skins.
// Ported from valorant-weapons.js (Nov 2 2026). Every number comes from
// /valorant-weapons.json (valorant-api.com = the game files, pulled daily by
// scripts/valorant-feed.mjs in parcore.com); this file only does the maths and
// the drawing. One gun's skins are fetched from valorant-api only when its panel
// opens (the full list is 3.6 MB).
// TTK: shots = ceil((100 + shields) / damage at that distance and hit zone),
// time = (shots - 1) gaps at the gun's fire rate. Shotguns get none.
// Address: ?m=<metres>, ?hit=head|leg, ?arm=0|25, ?vs=<id>,<id>, ?w=<id> (the panel).

import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { u, vars } from './format';
import { JettSays } from './Section';

interface Range { from: number; to: number; head: number; body: number; leg: number }
type Hit = 'head' | 'body' | 'leg';
interface Gun {
  id: string; uuid: string; name: string; type: string; cost: number; icon: string; kill: string;
  fire: number; mag: number; reload: number; equip: number; run: number; spread: number | null; pellets: number;
  pen: string | null; feature: string | null; semi: boolean;
  ads: { fire: number; zoom: number; burst?: number } | null;
  altShotgun: { pellets: number } | null; airBurst: { pellets: number; at: number } | null;
  ranges: Range[]; skins: number;
}
interface Data {
  guns: Gun[]; patch?: { branch: string }; acts?: Array<{ name: string; ep?: string; start: string; end: string }>;
  tiers: Record<string, { rank?: number; icon: string; name: string }>;
  log?: Array<{ patch: string; gun: string; what: string; from?: string | number | null; to?: string | number | null; day: string }>;
  since: string;
}
interface Chroma { displayName: string; fullRender?: string; displayIcon?: string; swatch?: string; streamedVideo?: string }
interface Skin { displayName: string; displayIcon?: string; contentTierUuid: string; chromas: Chroma[]; levels: Array<{ streamedVideo?: string }> }

const HP = 100;
const MAXM = 50; // the game's damage tables stop at 50 m
const RUN = 6.75; // m/s with the knife out: a gun's run speed = this x its multiplier
const TYPES = [
  { t: 'sidearm', name: 'Sidearms', one: 'Sidearm' },
  { t: 'smg', name: 'SMGs', one: 'SMG' },
  { t: 'shotgun', name: 'Shotguns', one: 'Shotgun' },
  { t: 'rifle', name: 'Rifles', one: 'Rifle' },
  { t: 'sniper', name: 'Snipers', one: 'Sniper' },
  { t: 'heavy', name: 'Heavy', one: 'Machine gun' },
];
const typeOf = Object.fromEntries(TYPES.map(t => [t.t, t]));
// the in-game buy menu's four columns
const COLS: Array<[string, string[]]> = [['Sidearms', ['sidearm']], ['SMGs + Shotguns', ['smg', 'shotgun']], ['Rifles', ['rifle']], ['Snipers + Heavy', ['sniper', 'heavy']]];
const HITS: Record<Hit, string> = { head: 'Head', body: 'Body', leg: 'Legs' };
const ZONES = Object.keys(HITS) as Hit[];
const ARMS: Record<number, string> = { 0: 'no shields', 25: 'light shields', 50: 'heavy shields' };
const PEN: Record<string, number> = { Low: 1, Medium: 2, High: 3 };
// compared guns keep their colour while picked (CODM Gun Stats' set: validated for dark + colour-blind readers)
const SLOTS = ['#3987e5', '#d95926', '#199e70'];
const FEATURE: Record<string, string> = { Silenced: 'Silenced', ROFIncrease: 'Fires faster as you hold', DualZoom: 'Two zoom levels' };
const DASH = '–';
const num = (v: number) => Number(v).toLocaleString('en');
const sw = (c: string | undefined) => vars({ '--sw': c ?? '' });

const Cr = () => (
  <svg className="vw-cr" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6" /><path d="M8 4.6v6.8" /></svg>
);
const Cost = ({ g }: { g: Gun }) => <span className="vw-cost"><Cr />{num(g.cost)}</span>;

/* ---- the maths ---- */
const band = (g: Gun, m: number) => g.ranges.find(r => m < r.to) || g.ranges[g.ranges.length - 1];
const rng = (r: Range) => `${r.from}–${r.to} m`;
type Ttk = { no: string; d: number; shots?: undefined; ms?: undefined } | { no?: undefined; shots: number; ms: number; d: number };
function ttk(g: Gun, m: number, hit: Hit, arm: number): Ttk {
  const d = band(g, m)[hit];
  if (g.pellets > 1) return { no: 'Pellets spread', d };
  const shots = Math.ceil((HP + arm) / d - 1e-9);
  return { shots, ms: Math.round(((shots - 1) / g.fire) * 1000), d };
}
const TtkCell = ({ t }: { t: Ttk }) => (t.no ? <small>{t.no}</small> : t.shots === 1 ? <b>One shot</b> : <b>{t.ms}<small> ms</small></b>);

interface St { m: number; hit: Hit; arm: number; vs: string[]; w: string }
const DEF_M = 15;

/** Read the address once the gun list is in (the old page did the same). */
function fromAddress(byId: Record<string, Gun>): St {
  const q = new URLSearchParams(location.search);
  const hit = q.get('hit');
  return {
    m: Math.min(MAXM, Math.max(0, q.has('m') ? parseInt(q.get('m')!, 10) || 0 : DEF_M)),
    hit: hit === 'head' || hit === 'leg' ? hit : 'body',
    arm: q.get('arm') === '0' ? 0 : q.get('arm') === '25' ? 25 : 50,
    vs: q.has('vs') ? q.get('vs')!.split(',').filter(id => byId[id]).slice(0, 3) : defVs(byId),
    w: byId[q.get('w') ?? ''] ? q.get('w')! : '',
  };
}
const defVs = (byId: Record<string, Gun>) => ['vandal', 'phantom'].filter(id => byId[id]);

function save(st: St, def: string[]) {
  const url = new URL(location.href);
  const set = (k: string, v: string | number) => (v !== '' && v != null ? url.searchParams.set(k, String(v)) : url.searchParams.delete(k));
  url.searchParams.delete('type'); // the type tray is gone (Nov 2 2026): drop it from old links
  set('m', st.m === DEF_M ? '' : st.m);
  set('hit', st.hit === 'body' ? '' : st.hit);
  set('arm', st.arm === 50 ? '' : st.arm);
  set('vs', st.vs.join(',') === def.join(',') ? '' : st.vs.join(','));
  set('w', st.w);
  history.replaceState(history.state, '', url.pathname + url.search + url.hash);
}

export function Weapons() {
  const [data, setData] = useState<Data | null | undefined>(undefined); // undefined = loading, null = failed
  const [st, setSt] = useState<St>({ m: DEF_M, hit: 'body', arm: 50, vs: [], w: '' });
  const [color, setColor] = useState<Record<string, string>>({});
  const [find, setFind] = useState('');
  const [sort, setSort] = useState({ key: 'ttk', dir: 1 });
  const ready = useRef(false);

  useEffect(() => {
    let live = true;
    fetch(u('/valorant-weapons.json'))
      .then(r => r.json())
      .catch(() => null)
      .then((d: Data | null) => {
        if (!live) return;
        const guns = d?.guns || [];
        if (!guns.length) return setData(null);
        const byId = Object.fromEntries(guns.map(g => [g.id, g]));
        const s = fromAddress(byId);
        setColor(Object.fromEntries(s.vs.map((id, i) => [id, SLOTS[i]])));
        setSt(s);
        setData(d);
      });
    return () => { live = false; };
  }, []);

  const guns = data?.guns || [];
  const byId: Record<string, Gun> = Object.fromEntries(guns.map(g => [g.id, g]));

  // keep the address in step, as the old page did on every change
  useEffect(() => {
    if (!data) return;
    // the first read changes nothing, unless it opens a gun's panel (the old page saved then)
    if (!ready.current) { ready.current = true; if (!st.w) return; }
    save(st, defVs(byId));
  }, [st, data]);

  const shown = (g: Gun) => !find || g.name.toLowerCase().includes(find) || typeOf[g.type].name.toLowerCase().includes(find);
  const vis = guns.filter(shown);
  const t = (g: Gun) => ttk(g, st.m, st.hit, st.arm);
  const set = (p: Partial<St>) => setSt(s => ({ ...s, ...p }));

  function pickVs(id: string, on: boolean) {
    setSt(s => {
      if (on && !s.vs.includes(id) && s.vs.length < 3) {
        const vs = [...s.vs, id];
        setColor(c => ({ ...c, [id]: SLOTS.find(x => !vs.some(v => c[v] === x && v !== id))! }));
        return { ...s, vs };
      }
      if (!on) {
        setColor(c => { const n = { ...c }; delete n[id]; return n; });
        return { ...s, vs: s.vs.filter(v => v !== id) };
      }
      return s;
    });
  }
  const open = (id: string) => byId[id] && set({ w: id });

  return (
    <>
      <Top data={data} />
      <section className="ct-sec" aria-labelledby="vwBuyTitle">
        <header className="ct-head">
          <h2 className="ct-title" id="vwBuyTitle">Buy menu</h2>
          <JettSays>Click any gun box to open its full stats, damage and skins, and hit play to watch the skin videos! Me? I'd open the Operator first.</JettSays>
        </header>
        {/* The bar's distance, hit zone and shields drive every number on the page. */}
        <div className="gs-bar vw-bar">
          <label className="lb-search gs-find" htmlFor="vwQ">
            <input className="lb-search-input" id="vwQ" type="search" placeholder="Find a gun" autoComplete="off" spellCheck="false" maxLength={30} onInput={e => setFind(e.currentTarget.value.trim().toLowerCase())} />
            {' '}
            <span className="lb-search-btn" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2.2" />
                <line x1="15.3" y1="15.3" x2="20.5" y2="20.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
            </span>
          </label>
          {' '}
          <div className="gs-dist">
            <label htmlFor="vwM">Distance</label>
            {' '}
            <input type="range" id="vwM" min="0" max="50" step="1" value={st.m} style={data ? vars({ '--fill': (st.m / MAXM) * 100 + '%' }) : undefined} onChange={e => set({ m: +e.currentTarget.value })} />
            {' '}
            <output id="vwMOut" htmlFor="vwM">{st.m} m</output>
          </div>
          <div className="gs-seg" id="vwHit" role="group" aria-label="Where the shots land">
            {ZONES.map((z, i) => (
              <Fragment key={z}>{i > 0 && ' '}<button type="button" data-hit={z} aria-pressed={String(st.hit === z) as 'true' | 'false'} onClick={() => data && set({ hit: z })}>{HITS[z]}</button></Fragment>
            ))}
          </div>
          <div className="gs-seg" id="vwArm" role="group" aria-label="Their shields">
            {([[0, 'No shields'], [25, 'Light'], [50, 'Heavy']] as const).map(([a, label], i) => (
              <Fragment key={a}>{i > 0 && ' '}<button type="button" data-arm={a} aria-pressed={String(st.arm === a) as 'true' | 'false'} onClick={() => data && set({ arm: a })}>{label}</button></Fragment>
            ))}
          </div>
        </div>
        <div className="vw-shop" id="vwShop">
          {data === null ? <p className="vw-fail">The gun list couldn't load right now. Try again in a moment.</p> : data && <Shop vis={vis} st={st} color={color} t={t} open={open} />}
        </div>
      </section>
      <section className="ct-sec" aria-labelledby="vwCmpTitle">
        <header className="ct-head">
          <h2 className="ct-title" id="vwCmpTitle">Compare</h2>
          <JettSays>Tick up to three guns in the list below and see whose time to kill wins at every distance. Fastest one gets the ace. Babang babang!</JettSays>
        </header>
        <div className="gs-cmp">
          <div className="gs-chartbox">
            <div className="gs-legend" id="vwLegend">
              {data && st.vs.map(id => byId[id]).map(g => (
                <span key={g.id} className="gs-chip"><i style={{ background: color[g.id] }} />{g.name}<button type="button" data-drop={g.id} aria-label={`Remove ${g.name}`} onClick={() => pickVs(g.id, false)}>×</button></span>
              ))}
            </div>
            <Chart guns={data ? st.vs.map(id => byId[id]) : null} st={st} color={color} />
          </div>
          <div className="gs-sheet" id="vwSheet">{data && <Sheet picks={st.vs.map(id => byId[id])} st={st} color={color} />}</div>
        </div>
      </section>
      <section className="ct-sec" aria-labelledby="vwOneTitle">
        <header className="ct-head">
          <h2 className="ct-title" id="vwOneTitle">One-shot ranges</h2>
          <JettSays>
            <span id="vwOneSub">
              {data
                ? `The red bar is where one ${HITS[st.hit].toLowerCase()} shot kills through ${ARMS[st.arm]}, and the white line is your distance. One tap, night night!`
                : 'The red bar is where one shot kills, and the white line is your distance. One tap, night night!'}
            </span>
          </JettSays>
        </header>
        <div className="vw-one" id="vwOne">{data && <OneShot vis={vis} st={st} open={open} />}</div>
      </section>
      <section className="ct-sec" aria-labelledby="vwAllTitle">
        <header className="ct-head">
          <h2 className="ct-title" id="vwAllTitle">Every gun</h2>
          <JettSays>Every gun side by side. Tap a column to sort it, or tick a box to add that gun to Compare. I always sort by speed!</JettSays>
        </header>
        <Table data={data} vis={vis} st={st} color={color} t={t} sort={sort} setSort={setSort} open={open} pickVs={pickVs} />
      </section>
      <section className="ct-sec" aria-labelledby="vwLogTitle">
        <header className="ct-head">
          <h2 className="ct-title" id="vwLogTitle">Patch changes</h2>
          <JettSays>When a patch buffs or nerfs a gun, it shows up here the next day. Fingers crossed nobody touches my knives.</JettSays>
        </header>
        <ol className="cs-rows gs-log" id="vwLog">{data && <Log data={data} />}</ol>
      </section>
      <section className="ct-sec ct-sec--last" aria-labelledby="vwHowTitle">
        <header className="ct-head">
          <h2 className="ct-title" id="vwHowTitle">How it's worked out</h2>
          <JettSays>
            Every number comes straight from the game files through{' '}
            <a href="https://valorant-api.com" target="_blank" rel="noopener">valorant-api.com</a>
            , checked once a day. No guessing, promise!
          </JettSays>
        </header>
        <ol className="ct-steps">
          <li>Health is 100. Light shields add 25 and heavy shields add 50, and shields take the damage first, so a kill through heavy shields needs 150.</li>
          <li>Shots to kill = that total divided by the gun's damage at that distance and hit zone, rounded up.</li>
          <li>Time to kill = the gaps between those shots at the gun's fire rate. The first shot lands at 0 ms. Aiming, recoil and the Odin's spin-up aren't counted, and shotguns get none because their pellets spread.</li>
        </ol>
      </section>
      {/* one gun: desktop = a centred panel, phones = a bottom sheet (?w=<id>) */}
      <Panel data={data} gun={byId[st.w]} st={st} close={() => set({ w: '' })} pickVs={pickVs} />
    </>
  );
}

/* ---- banner: count, patch, the running act ---- */
function Top({ data }: { data: Data | null | undefined }) {
  const guns = data?.guns || [];
  const costs = guns.map(g => g.cost);
  const now = Date.now();
  const act = data ? (data.acts || []).find(a => Date.parse(a.start) <= now && now < Date.parse(a.end)) : undefined;
  const end = act && new Date(act.end);
  return (
    <header className="cb" aria-labelledby="cbTitle">
      <span className="cb-art" aria-hidden="true" />
      {' '}
      <span className="cb-ico" aria-hidden="true">
        <img id="cbIco" src={u('/icons/valorant-nav/weapons.webp')} alt="" width="128" height="128" decoding="async" />
      </span>
      {' '}
      <div className="cb-copy">
        <p className="cb-kicker">Valorant</p>
        <h1 className="cb-title" id="cbTitle">Weapons</h1>
        <p className="cb-text">Every gun: cost, damage by range, shots to kill and time to kill.</p>
        <div className="cb-strip">
          <span className="cb-fact">
            <small>Guns</small>
            <b id="cbCount">{data ? guns.length : ' '}</b>
            <em id="cbCountSub">{data ? `${TYPES.length} types · ${Math.min(...costs)}–${num(Math.max(...costs))} credits` : ' '}</em>
          </span>
          {' '}
          <span className="cb-fact" id="cbPatch" hidden={!data?.patch}>
            <small>Patch</small>
            <b>{data?.patch?.branch}</b>
            <em>From the game files</em>
          </span>
          {' '}
          <span className="cb-fact" id="cbAct" hidden={!act}>
            <small>Act</small>
            <b>{act && (act.ep ? act.ep + ' ' : '') + act.name}</b>
            <em>
              {act && end && (
                <>
                  <i>{Math.ceil((+end - now) / 864e5)}d left</i>
                  <span className="cb-end"> · ends {end.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</span>
                </>
              )}
            </em>
          </span>
        </div>
      </div>
    </header>
  );
}

/* ---- buy menu ---- */
function Shop({ vis, st, color, t, open }: { vis: Gun[]; st: St; color: Record<string, string>; t: (g: Gun) => Ttk; open: (id: string) => void }) {
  // the quickest kill on show that takes more than one shot (one-shots are 0 ms and say so already),
  // only when one gun has it alone
  const ts = vis.map(g => [g, t(g)] as const).filter(([, x]) => (x.shots ?? 0) > 1);
  const best = Math.min(...ts.map(([, x]) => x.ms!));
  const fastest = ts.filter(([, x]) => x.ms === best);
  const top = fastest.length === 1 ? fastest[0][0].id : null;
  const cols = COLS.map(([title, types]) => [title, vis.filter(g => types.includes(g.type))] as const).filter(([, col]) => col.length);
  if (!cols.length) return <p className="vw-fail">No gun by that name.</p>;
  return cols.map(([title, col]) => (
    <div key={title} className="vw-col">
      <h3 className="vw-col-head">{title}<span>{col.length}</span></h3>
      <div className="vw-col-list">
        {col.map(g => {
          const x = t(g);
          const on = st.vs.includes(g.id);
          return (
            <button key={g.id} type="button" className={'vw-tile' + (on ? ' is-on' : '')} data-open={g.id} style={on ? sw(color[g.id]) : undefined} onClick={() => open(g.id)}>
              <span className="vw-tile-top"><b>{g.name}</b><Cost g={g} /></span>
              <img src={g.icon} alt="" loading="lazy" decoding="async" />
              <span className="vw-tile-foot">
                <span className="vw-ttk">{x.no ? `${g.pellets} pellets` : x.shots === 1 ? 'One shot' : <>{x.ms}<small> ms</small></>}</span>
                <small>{x.no ? `${x.d} each` : x.shots === 1 ? `${x.d} dmg` : `${x.shots} shots`}</small>
                {g.id === top && <em className="vw-tag">Fastest</em>}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  ));
}

/* ---- one-shot ranges: a 0-50 m track per gun, red where one bullet kills ---- */
const pct = (m: number) => (m / MAXM) * 100;
function OneShot({ vis, st, open }: { vis: Gun[]; st: St; open: (id: string) => void }) {
  const need = HP + st.arm;
  const rows = vis.filter(g => g.pellets === 1).map(g => ({ g, hits: g.ranges.filter(r => r[st.hit] >= need) })).filter(x => x.hits.length);
  if (!rows.length) return <p className="vw-fail">Nothing on show kills with one {HITS[st.hit].toLowerCase()} shot through {ARMS[st.arm]}.</p>;
  return (
    <>
      <div className="vw-one-axis" aria-hidden="true">
        <span />
        <span>{[0, 10, 20, 30, 40, 50].map(m => <i key={m} style={{ left: `${pct(m)}%` }}>{m}{m === 50 ? ' m' : ''}</i>)}</span>
      </div>
      {rows.map(({ g, hits }) => {
        const label = hits.length === g.ranges.length ? 'Any range' : hits.map(rng).join(', ');
        return (
          <button key={g.id} type="button" className="vw-one-row" data-open={g.id} onClick={() => open(g.id)}>
            <span className="vw-one-gun"><img src={g.kill} alt="" loading="lazy" /><b>{g.name}</b><small>{label}</small></span>
            <span className="vw-one-track" role="img" aria-label={`${g.name}: one shot at ${label}`}>
              {hits.map(r => <i key={r.from} style={{ left: `${pct(r.from)}%`, width: `${pct(r.to - r.from)}%` }}><span>{r[st.hit]}</span></i>)}
              <em style={{ left: `${pct(st.m)}%` }} />
            </span>
          </button>
        );
      })}
    </>
  );
}

/* ---- every gun: the sortable list ---- */
const SORTS: Array<[string, string, boolean?]> = [['name', 'Gun'], ['ttk', 'Time to kill'], ['dmg', 'Damage'], ['cost', 'Cost'], ['fire', 'Fire rate', true], ['mag', 'Mag', true], ['reload', 'Reload', true], ['pen', 'Walls', true]];
function Table({ data, vis, st, color, t, sort, setSort, open, pickVs }: {
  data: Data | null | undefined; vis: Gun[]; st: St; color: Record<string, string>; t: (g: Gun) => Ttk;
  sort: { key: string; dir: number }; setSort: (s: { key: string; dir: number }) => void; open: (id: string) => void; pickVs: (id: string, on: boolean) => void;
}) {
  const val = (g: Gun) => {
    const x = t(g);
    return ({ name: g.name.toLowerCase(), ttk: x.no ? null : x.ms, dmg: -x.d, cost: g.cost, fire: -g.fire, mag: -g.mag, reload: g.reload, pen: -(PEN[g.pen ?? ''] || 0) } as Record<string, string | number | null | undefined>)[sort.key];
  };
  const list = vis
    .map(g => [g, val(g)] as const)
    .sort((a, b) => {
      if (a[1] == null && b[1] == null) return a[0].name.localeCompare(b[0].name);
      if (a[1] == null) return 1; // shotguns always last on TTK
      if (b[1] == null) return -1;
      return (a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : a[0].cost - b[0].cost) * sort.dir;
    })
    .map(([g]) => g);
  // the old page marked the sorted column once the list first drew
  const ariaSort = (k: string) => (data && k === sort.key ? (sort.dir > 0 ? 'ascending' : 'descending') : undefined);
  return (
    <div className="gs-table-wrap">
      <table className="gs-table vw-table">
        <thead>
          <tr>
            <th scope="col" className="gs-c-pick"><span className="gs-sr">Compare</span></th>
            {SORTS.map(([k, label, x]) => (
              <th key={k} scope="col" className={x ? 'gs-c-x' : undefined} aria-sort={ariaSort(k)}>
                <button type="button" data-sort={k} onClick={() => data && setSort({ key: k, dir: sort.key === k ? -sort.dir : 1 })}>{label}</button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody id="vwRows">
          {data && (list.length ? list.map(g => {
            const x = t(g);
            const on = st.vs.includes(g.id);
            const full = !on && st.vs.length >= 3;
            return (
              <tr key={g.id} data-id={g.id} className={on ? 'is-on' : undefined}>
                <td className="gs-c-pick"><input type="checkbox" aria-label={`Compare ${g.name}`} checked={on} style={on ? sw(color[g.id]) : undefined} disabled={full} onChange={e => pickVs(g.id, e.currentTarget.checked)} /></td>
                <td>
                  <button type="button" className="gs-gun vw-gun" data-open={g.id} onClick={() => open(g.id)}>
                    <img src={g.icon} alt="" loading="lazy" decoding="async" />
                    <span><b>{g.name}</b><small>{typeOf[g.type].one}{g.semi ? ' · semi-auto' : ''}</small></span>
                  </button>
                </td>
                <td className="gs-ttk"><TtkCell t={x} />{(x.shots ?? 0) > 1 && <small>{x.shots} shots</small>}</td>
                <td>{x.d}{g.pellets > 1 && <small> × {g.pellets}</small>}</td>
                <td><Cost g={g} /></td>
                <td className="gs-c-x">{g.fire}<small> /s</small></td>
                <td className="gs-c-x">{g.mag}</td>
                <td className="gs-c-x">{g.reload}<small> s</small></td>
                <td className="gs-c-x">{g.pen || DASH}</td>
              </tr>
            );
          }) : <tr><td colSpan={9} className="gs-empty">No gun by that name.</td></tr>)}
        </tbody>
      </table>
    </div>
  );
}

/* ---- compare: chart (TTK over distance) ---- */
function Chart({ guns, st, color }: { guns: Gun[] | null; st: St; color: Record<string, string> }) {
  const box = useRef<HTMLDivElement>(null);
  const tipRef = useRef<HTMLDivElement>(null);
  const [cw, setCw] = useState<number | null>(null);
  // the last place the pointer was; `on` = the tip shows. Every redraw clears it, as the old page's did.
  const [hover, setHover] = useState<{ m: number; rw: number; on: boolean } | null>(null);
  useEffect(() => setHover(null), [st.m, st.hit, st.arm, st.vs, color, cw]);

  // measure once the guns are in, then again only when the width changes
  // (phones fire resize when the address bar moves)
  useLayoutEffect(() => {
    if (!guns) return;
    const el = box.current!;
    setCw(el.clientWidth);
    const onResize = () => setCw(w => (el.clientWidth !== w ? el.clientWidth : w));
    addEventListener('resize', onResize);
    return () => removeEventListener('resize', onResize);
  }, [!guns]);

  const lines = (guns || []).filter(g => g.pellets === 1).map(g => {
    const pts: Array<[number, number]> = [];
    for (let m = 0; m <= MAXM; m += 0.5) pts.push([m, ttk(g, m, st.hit, st.arm).ms!]);
    return { g, pts };
  });
  const W = Math.max(300, cw || 600);
  const H = W < 520 ? 220 : 280;
  const P = { l: 46, r: 14, t: 26, b: 30 };
  const top = Math.max(100, ...lines.flatMap(l => l.pts.map(p => p[1])));
  const stepY = top > 1200 ? 500 : top > 600 ? 200 : top > 300 ? 100 : 50;
  const ymax = Math.ceil((top * 1.08) / stepY) * stepY;
  const x = (m: number) => P.l + (m / MAXM) * (W - P.l - P.r);
  const y = (v: number) => H - P.b - (v / ymax) * (H - P.t - P.b);

  // the tip is placed by hand after it has drawn, because its width decides where it fits
  useLayoutEffect(() => {
    const tip = tipRef.current;
    if (!tip) return;
    if (!hover) { tip.removeAttribute('style'); return; }
    if (!hover.on) return;
    const left = (x(hover.m) / W) * hover.rw;
    tip.style.left = Math.min(hover.rw - tip.offsetWidth - 4, Math.max(4, left + 12)) + 'px';
  });

  // crosshair: snaps to the half metre under the pointer, lists every picked gun there
  const move = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!lines.length) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * W;
    setHover({ m: Math.round(Math.min(MAXM, Math.max(0, ((px - P.l) / (W - P.l - P.r)) * MAXM)) * 2) / 2, rw: r.width, on: true });
  };
  const ticks: ReactNode[] = [];
  for (let v = 0; v <= ymax; v += stepY) {
    ticks.push(
      <Fragment key={'y' + v}>
        <line className="gs-grid" x1={P.l} x2={W - P.r} y1={y(v)} y2={y(v)} />
        <text className="gs-ax" x={P.l - 8} y={y(v) + 4} textAnchor="end">{v}</text>
      </Fragment>,
    );
  }
  for (let m = 0; m <= MAXM; m += 10) ticks.push(<text key={'x' + m} className="gs-ax" x={x(m)} y={H - 10} textAnchor="middle">{m} m</text>);
  // the old page's crosshair kept its hidden attribute (an svg line has no .hidden), so it does here too
  const cx = hover ? x(hover.m) : 0;

  return (
    <div className="gs-chart" id="vwChart" ref={box}>
      {guns && cw !== null && (
        <>
          <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} role="img" aria-label="Time to kill by distance" onPointerMove={move} onPointerLeave={() => setHover(h => h && { ...h, on: false })}>
            {ticks}
            <text className="gs-ax" x={P.l - 8} y="12" textAnchor="end">ms</text>
            <line className="gs-now" x1={x(st.m)} x2={x(st.m)} y1={P.t} y2={H - P.b} />
            {lines.map(({ g, pts }) => (
              <path key={g.id} className="gs-line" d={pts.map(([m, v], i) => (i ? `H${x(m)}V${y(v)}` : `M${x(m)},${y(v)}`)).join('')} stroke={color[g.id]} />
            ))}
            <line className="gs-cross" id="vwCross" x1={cx} x2={cx} y1={P.t} y2={H - P.b} {...({ hidden: true } as object)} />
          </svg>
          <div className="gs-tip" id="vwTip" ref={tipRef} hidden={!hover?.on}>
            {hover && (
              <>
                <b>{hover.m} m, {HITS[st.hit].toLowerCase()}</b>
                {lines.map(({ g }) => {
                  const v = ttk(g, hover.m, st.hit, st.arm);
                  return <span key={g.id}><i style={{ background: color[g.id] }} /><em>{g.name}</em><strong>{v.shots === 1 ? 'One shot' : `${v.ms} ms`}</strong></span>;
                })}
              </>
            )}
          </div>
          {!lines.length && <p className="gs-none">{guns.length ? 'Shotguns have no time to kill: their pellets spread.' : 'Pick a gun in the list below to see it here.'}</p>}
        </>
      )}
    </div>
  );
}

/* ---- compare: the picked guns' sheet ---- */
function Sheet({ picks, st, color }: { picks: Gun[]; st: St; color: Record<string, string> }) {
  if (!picks.length) return null;
  const row = (label: string, f: (g: Gun) => ReactNode) => (
    <tr><th scope="row">{label}</th>{picks.map(g => <td key={g.id}>{f(g)}</td>)}</tr>
  );
  const val = (g: Gun) => ttk(g, st.m, st.hit, st.arm);
  return (
    <table className="gs-vs">
      <thead><tr><th />{picks.map(g => <th key={g.id} scope="col"><i style={{ background: color[g.id] }} />{g.name}</th>)}</tr></thead>
      <tbody>
        {row(`TTK at ${st.m} m`, g => <TtkCell t={val(g)} />)}
        {row('Shots to kill', g => val(g).shots ?? DASH)}
        {row(`Damage at ${st.m} m`, g => { const r = band(g, st.m); return <>{r.head} / {r.body} / {r.leg}<br /><small>head / body / legs{g.pellets > 1 ? `, per pellet × ${g.pellets}` : ''}</small></>; })}
        {row('Damage drops', g => <small>{g.ranges.length > 1 ? g.ranges.map(r => `${r[st.hit]} (${rng(r)})`).join(', ') : 'Never'}</small>)}
        {row('Cost', g => <Cost g={g} />)}
        {row('Fire rate', g => <>{g.fire} /s{g.ads && g.ads.fire !== g.fire && <> <small>({g.ads.fire} aimed)</small></>}</>)}
        {row('Magazine', g => g.mag)}
        {row('Reload', g => `${g.reload} s`)}
        {row('Run speed', g => `${(RUN * g.run).toFixed(2)} m/s`)}
        {row('Walls', g => g.pen || DASH)}
      </tbody>
    </table>
  );
}

/* ---- patch changes ---- */
const logDay = (d: string) => new Date(d + 'T00:00:00Z').toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
function Log({ data }: { data: Data }) {
  const log = data.log || [];
  if (!log.length) {
    return (
      <li className="gs-log-empty">
        <span className="cs-row-main"><b>No changes yet</b><small>Tracking started on {logDay(data.since)}, patch {data.patch?.branch}. When a patch changes a gun's numbers, the change shows here the next day.</small></span>
      </li>
    );
  }
  return log.slice(0, 40).map((c, i) => (
    <li key={i}>
      <span className="cs-when">{c.patch}</span>
      <span className="cs-row-main"><b>{c.gun}</b><small>{c.what}{c.to != null ? `: ${c.from ?? 'none'} → ${c.to}` : ''} · {logDay(c.day)}</small></span>
    </li>
  ));
}

/* ---- one gun: the panel ---- */
function altLine(g: Gun) {
  if (g.altShotgun) return `Alt fire: a ${g.altShotgun.pellets}-pellet shotgun blast`;
  if (g.airBurst) return `Alt fire: an air burst of ${g.airBurst.pellets} pellets at ${g.airBurst.at} m`;
  if (g.ads && (g.ads.burst ?? 0) > 1) return `Aimed: ${g.ads.burst}-round burst, ×${g.ads.zoom} zoom`;
  if (g.ads) return `Aimed: ×${g.ads.zoom} zoom`;
  return null;
}
// skins: one gun's full entry from valorant-api, on open; richest tier first
const isSkin = (k: Skin) => !/^(Standard |Random Favorite)/.test(k.displayName);
// the gun pictures only, the first chroma's render first: some skins' own displayIcon is a grey "X"
// placeholder (Sovereign Marshal), and a level's displayIcon is its upgrade badge (a chevron)
const pic = (k: Skin) => (k.chromas[0] && k.chromas[0].fullRender) || k.displayIcon || (k.chromas[0] && k.chromas[0].displayIcon);
const skinCache: Record<string, Promise<Skin[] | null>> = {};
const FIRST = 24;

// The panel keeps the last gun it showed after it closes, as the old page did.
function Panel({ data, gun, st, close, pickVs }: { data: Data | null | undefined; gun: Gun | undefined; st: St; close: () => void; pickVs: (id: string, on: boolean) => void }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const [cur, setCur] = useState<{ g: Gun; band: number; zone: Hit; n: number } | null>(null);
  const [skins, setSkins] = useState<{ n: number; list: Skin[] | null | undefined; all: boolean }>({ n: 0, list: undefined, all: false });
  const [pick, setPick] = useState<{ skin: number; chroma: number; playing: boolean } | null>(null);
  const [copied, setCopied] = useState(false);
  const opens = useRef(0);

  // open: start at the band of the distance on the bar and the zone picked on the bar
  useLayoutEffect(() => {
    const d = dlg.current!;
    if (!gun) { if (d.open) d.close(); return; }
    const n = ++opens.current;
    setCur({ g: gun, band: gun.ranges.indexOf(band(gun, st.m)), zone: st.hit, n });
    setSkins({ n, list: undefined, all: false });
    setPick(null);
    if (!skinCache[gun.id]) {
      skinCache[gun.id] = fetch('https://valorant-api.com/v1/weapons/' + gun.uuid)
        .then(r => r.json())
        .then(j => (j.data.skins as Skin[]).filter(isSkin).filter(pic)
          .sort((a, b) => ((data!.tiers[b.contentTierUuid] || {}).rank ?? -1) - ((data!.tiers[a.contentTierUuid] || {}).rank ?? -1) || a.displayName.localeCompare(b.displayName)))
        .catch(() => null);
    }
    skinCache[gun.id].then(list => setSkins(s => (s.n === n ? { ...s, list } : s)));
  }, [gun]);

  useLayoutEffect(() => {
    const d = dlg.current!;
    if (cur && gun && cur.g === gun && !d.open) {
      d.showModal();
      d.querySelector('.vw-d-info')!.scrollTop = 0;
    }
  }, [cur]);

  const vid = useRef<HTMLVideoElement>(null);
  useEffect(() => { if (pick?.playing) vid.current?.play().catch(() => {}); }, [pick]);

  const onClick = (e: React.MouseEvent<HTMLDialogElement>) => { if (e.target === dlg.current) dlg.current!.close(); };
  const onClose = () => { vid.current?.pause(); close(); };

  let body: ReactNode = null;
  if (cur) {
    const { g, band: bi, zone } = cur;
    const r = g.ranges[bi];
    const max = Math.max(r.head, r.body, r.leg);
    const on = st.vs.includes(g.id);
    const tags = [g.semi ? 'Semi-auto' : 'Full auto', g.feature && FEATURE[g.feature], altLine(g), g.pen && `${g.pen} wall penetration`].filter(Boolean) as string[];
    const stat = (k: string, v: ReactNode, sub?: string) => <div className="vw-stat"><small>{k}</small><b>{v}</b>{sub ? <em>{sub}</em> : null}</div>;
    const list = skins.list;
    const k = pick && list ? list[pick.skin] : undefined;
    const c: Chroma = (k && k.chromas[pick!.chroma]) || ({} as Chroma);
    const video = k ? c.streamedVideo || ([...k.levels].reverse().find(l => l.streamedVideo) || {}).streamedVideo || null : null;
    const playing = !!(pick?.playing && video);
    body = (
      <div className="vw-d">
        <span className="vw-grip" aria-hidden="true" />
        <button type="button" className="vw-x" data-close aria-label="Close" onClick={() => dlg.current!.close()}><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" /></svg></button>
        <div className="vw-d-art">
          <div className="vw-stage" id="vwStage">
            <img id="vwStageImg" src={k ? c.fullRender || c.displayIcon || pic(k) : g.icon} alt={k ? k.displayName : g.name} hidden={playing} />
            <video id="vwStageVid" ref={vid} src={playing ? video! : undefined} muted loop playsInline hidden={!playing} />
            <span className="vw-stage-name" id="vwStageName">{k ? (pick!.chroma && c.displayName ? c.displayName.replace(/\s*\n\s*/g, ' ') : k.displayName) : `Standard ${g.name}`}</span>
            <button type="button" className="vw-play" id="vwPlay" hidden={!video || playing} onClick={() => setPick(p => p && { ...p, playing: true })}>Play video</button>
          </div>
          <div className="vw-chromas" id="vwChromas" hidden={!k || k.chromas.length < 2}>
            {k && k.chromas.map((ch, j) => (
              <button key={j} type="button" data-chroma={j} title={ch.displayName} aria-label={ch.displayName} aria-pressed={String(pick!.chroma === j) as 'true' | 'false'} onClick={() => { vid.current?.pause(); setPick(p => p && { ...p, chroma: j, playing: false }); }}>
                {ch.swatch ? <img src={ch.swatch} alt="" /> : j + 1}
              </button>
            ))}
          </div>
          <div className="vw-skins-head"><b>Skins</b><span>{g.skins}</span></div>
          <div className="vw-skins" id="vwSkins">
            {list === undefined ? <p className="vw-skins-wait">Loading skins…</p>
              : list === null ? <p className="vw-skins-wait">Skins couldn't load right now.</p>
              : (
                <>
                  {list.map((s, i) => {
                    const tier = data!.tiers[s.contentTierUuid];
                    return (
                      <button key={i} type="button" className={'vw-skin' + (pick?.skin === i ? ' is-on' : '')} data-skin={i} title={s.displayName} hidden={!skins.all && i >= FIRST} onClick={() => { vid.current?.pause(); setPick({ skin: i, chroma: 0, playing: false }); }}>
                        <img src={pic(s)} alt={s.displayName} loading="lazy" decoding="async" />
                        {tier && <img className="vw-tier" src={tier.icon} alt={tier.name} title={tier.name} loading="lazy" />}
                      </button>
                    );
                  })}
                  {list.length > FIRST && !skins.all && <button type="button" className="vw-key vw-more" data-more onClick={() => setSkins(s => ({ ...s, all: true }))}>Show all {list.length}</button>}
                </>
              )}
          </div>
        </div>
        <div className="vw-d-info">
          <p className="vw-d-kick">{typeOf[g.type].one} · <Cost g={g} /></p>
          <h2 className="vw-d-name" id="vwDName">{g.name}</h2>
          <ul className="vw-d-tags">{tags.map(x => <li key={x}>{x}</li>)}</ul>
          <h3 className="vw-d-h">Damage</h3>
          {g.ranges.length > 1 ? (
            <div className="gs-seg vw-bands" id="vwBands">
              {g.ranges.map((x, i) => <button key={i} type="button" data-band={i} aria-pressed={String(i === bi) as 'true' | 'false'} onClick={() => setCur({ ...cur, band: i })}>{rng(x)}</button>)}
            </div>
          ) : <p className="vw-d-note">The same at every range ({rng(g.ranges[0])}).</p>}
          <div className="vw-dmg">
            <svg className="vw-body" viewBox="0 0 120 236" aria-hidden="true">
              <circle data-z="head" cx="60" cy="24" r="17" className={zone === 'head' ? 'is-on' : undefined} />
              <path data-z="body" d="M36 48h48a8 8 0 0 1 8 8v74a6 6 0 0 1-6 6H34a6 6 0 0 1-6-6V56a8 8 0 0 1 8-8zM14 54a6 6 0 0 1 11 0v62a5.5 5.5 0 0 1-11 0zM95 54a6 6 0 0 1 11 0v62a5.5 5.5 0 0 1-11 0z" className={zone === 'body' ? 'is-on' : undefined} />
              <path data-z="leg" d="M34 140h24v86a7 7 0 0 1-7 7h-10a7 7 0 0 1-7-7zM62 140h24v86a7 7 0 0 1-7 7H69a7 7 0 0 1-7-7z" className={zone === 'leg' ? 'is-on' : undefined} />
            </svg>
            <div className="vw-zones" id="vwZones">
              {ZONES.map(z => (
                <button key={z} type="button" className={'vw-zone' + (z === zone ? ' is-on' : '')} data-zone={z} onClick={() => setCur({ ...cur, zone: z })}>
                  <span>{HITS[z]}</span>
                  <b>{r[z]}{g.pellets > 1 && <small> × {g.pellets}</small>}</b>
                  <i style={vars({ '--w': `${(r[z] / max) * 100}%` })} />
                </button>
              ))}
            </div>
          </div>
          <h3 className="vw-d-h">Shots to kill</h3>
          <div className="vw-stk" id="vwStk">
            {g.pellets > 1 ? (
              <p className="vw-d-note">{g.pellets} pellets a shot, {r.body} body damage each: up to {Math.round(r.body * g.pellets)} if every pellet lands ({rng(r)}). Shotguns get no shot count here because their pellets spread.</p>
            ) : (
              // rows = hit zones, columns = shields; any distance inside the band gives the same damage
              <table className="vw-stk-t">
                <thead><tr><th />{['None', 'Light', 'Heavy'].map((a, i) => <th key={a} scope="col">{a}<small>{HP + [0, 25, 50][i]} HP</small></th>)}</tr></thead>
                <tbody>
                  {ZONES.map(z => (
                    <tr key={z} className={z === zone ? 'is-on' : undefined}>
                      <th scope="row">{HITS[z]}</th>
                      {[0, 25, 50].map(a => {
                        const x = ttk(g, r.from, z, a);
                        return <td key={a} className={x.shots === 1 ? 'is-one' : undefined}><b>{x.shots}</b><small>{x.shots === 1 ? 'one shot' : x.ms + ' ms'}</small></td>;
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
          <h3 className="vw-d-h">Stats</h3>
          <div className="vw-stats">
            {stat('Fire rate', <>{g.fire}<small> /s</small></>, g.ads && g.ads.fire !== g.fire ? `${g.ads.fire} /s aimed` : '')}
            {stat('Magazine', g.mag)}
            {stat('Reload', <>{g.reload}<small> s</small></>)}
            {stat('Equip', <>{g.equip}<small> s</small></>)}
            {stat('Run speed', <>{(RUN * g.run).toFixed(2)}<small> m/s</small></>, `${Math.round(g.run * 100)}% of the knife`)}
            {stat('First shot', g.spread != null ? <>{g.spread}<small>°</small></> : DASH, 'spread from the hip')}
          </div>
          <div className="vw-d-keys">
            <button type="button" className={'vw-key' + (on ? '' : ' vw-key--red')} id="vwVs" disabled={!on && st.vs.length >= 3} onClick={() => pickVs(g.id, !on)}>
              {on ? 'Remove from compare' : st.vs.length >= 3 ? 'Compare is full (3)' : 'Compare'}
            </button>
            <button type="button" className="vw-key vw-key--q" id="vwShare" onClick={() => navigator.clipboard.writeText(location.origin + location.pathname + '?w=' + g.id).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1400); }, () => {})}>
              {copied ? 'Copied' : 'Copy link'}
            </button>
          </div>
        </div>
      </div>
    );
  }
  return (
    <dialog className="vw-dlg" id="vwDlg" aria-labelledby="vwDName" ref={dlg} onClick={onClick} onClose={onClose}>
      {body}
    </dialog>
  );
}

