// /call-of-duty-mobile/gun-stats (Oct 29 2026): every CODM gun's damage, fire rate and time to kill, from
// codm-weapons.json; this page only does the maths (./ttk.ts). Distance + hit zone drive both the chart
// and the list. Address: ?type=ar|sm|sr|lm|sg|ma (Attachments' codes), ?m=<metres>, ?hit=head,
// ?vs=<slug>,<slug> (the compared guns, three at most).
import { Fragment, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { Banner, Icon } from './Banner';
import { dmgAt, ttk, withIds, logDay, changeText, type Change, type Gun } from './ttk';
import { json, num, saveQuery, vars } from './util';

const MAXM = 60;
const TYPES = [
  { q: 'ar', cls: 'ar', name: 'Assault Rifles', one: 'Assault rifle' },
  { q: 'sm', cls: 'smg', name: 'SMGs', one: 'SMG' },
  { q: 'sr', cls: 'sr', name: 'Snipers', one: 'Sniper' },
  { q: 'lm', cls: 'lmg', name: 'LMGs', one: 'LMG' },
  { q: 'sg', cls: 'sg', name: 'Shotguns', one: 'Shotgun' },
  { q: 'ma', cls: 'marksman', name: 'Marksman', one: 'Marksman' },
];
const typeOf = Object.fromEntries(TYPES.map(t => [t.cls, t]));
// compared guns keep their colour while picked (validated for dark + colour-blind readers)
const SLOTS = ['#3987e5', '#d95926', '#199e70'];
type SortKey = 'name' | 'ttk' | 'dmg' | 'rpm' | 'mag' | 'reload';
const COLUMNS: Array<[SortKey, string, boolean?]> = [['name', 'Gun'], ['ttk', 'Time to kill'], ['dmg', 'Damage'], ['rpm', 'Fire rate'], ['mag', 'Mag', true], ['reload', 'Reload', true]];
const SEARCH = <svg viewBox="0 0 24 24" fill="none"><circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" strokeWidth="2.2" /><line x1="15.3" y1="15.3" x2="20.5" y2="20.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></svg>;

interface State { type: string; m: number; hit: string; sort: SortKey; dir: number; find: string; vs: string[]; color: Record<string, string> }

const steps = (g: Gun) => {
  const { dmg, at } = g.mp!;
  if (!at) return dmg.join(' / ');
  return dmg.map((d, i) => `${d} (${i ? num(at[i - 1]) : 0}${i < at.length ? '–' + num(at[i]) : '+'} m)`).join(', ');
};
const Ext = ({ href, children }: { href: string; children: ReactNode }) => <a href={href} target="_blank" rel="noopener">{children}</a>;

// The crosshair line carries `hidden` as the old markup did, though SVG ignores it: the line is always drawn
// (parked at the left edge until the pointer moves it). React's types don't list `hidden` for SVG.
const HIDDEN = { hidden: true } as object;

export function GunStats() {
  const [guns, setGuns] = useState<Gun[] | null | 'fail'>(null);
  const [log, setLog] = useState<Change[]>([]);
  const [st, setSt] = useState<State | null>(null);
  const set = (p: Partial<State>) => setSt(s => ({ ...s!, ...p }));

  useEffect(() => {
    let live = true;
    Promise.all([json<{ guns?: Array<Omit<Gun, 'id'>> }>('/codm-weapons.json'), json<{ changes?: Change[] }>('/codm-weapons-log.json')]).then(([data, lg]) => {
      if (!live) return;
      const list = withIds((data && data.guns) || []);
      if (!list.length) return setGuns('fail');
      const byId = new Set(list.map(g => g.id));
      const q = new URLSearchParams(location.search);
      let vs = (q.get('vs') || '').split(',').filter(id => byId.has(id)).slice(0, 3);
      if (!vs.length) {
        // first visit: the three fastest killers at 10 m (chest), one-shot snipers left out (a flat 0 line says nothing)
        vs = list
          .map(g => [g, ttk(g, 10, 'chest')] as const)
          .filter(([, t]) => t.ms != null && t.shots > 1)
          .sort((a, b) => a[1].ms! - b[1].ms!)
          .slice(0, 3)
          .map(([g]) => g.id);
      }
      setGuns(list);
      setLog((lg && lg.changes) || []);
      setSt({
        type: TYPES.some(t => t.q === q.get('type')) ? q.get('type')! : '',
        m: Math.min(MAXM, Math.max(0, parseInt(q.get('m') || '', 10) || 10)),
        hit: q.get('hit') === 'head' ? 'head' : 'chest',
        sort: 'ttk',
        dir: 1,
        find: '',
        vs,
        color: Object.fromEntries(vs.map((id, i) => [id, SLOTS[i]])),
      });
    });
    return () => { live = false; };
  }, []);

  // the state lives in the address (the sort and the search don't); the address a page opens on stays as it was
  const opened = useRef(true);
  useEffect(() => {
    if (!st) return;
    if (opened.current) { opened.current = false; return; }
    saveQuery({ type: st.type, m: st.m === 10 ? '' : st.m, hit: st.hit === 'head' ? 'head' : '', vs: st.vs.join(',') });
  }, [st?.type, st?.m, st?.hit, st?.vs]); // eslint-disable-line react-hooks/exhaustive-deps

  // a link to #changes (the lobby's "Every change") lands on the log once it's drawn
  const ready = !!st;
  useEffect(() => {
    if (ready && location.hash === '#changes') document.getElementById('changes')?.scrollIntoView();
  }, [ready]);

  const list = guns && guns !== 'fail' ? guns : [];
  const byId = useMemo(() => Object.fromEntries(list.map(g => [g.id, g])), [list]);
  const withStats = list.filter(g => g.mp && g.rpm).length;

  const pickGun = (id: string, on: boolean) => {
    if (!st) return;
    if (on && st.vs.length < 3) {
      const color = { ...st.color, [id]: SLOTS.find(c => !st.vs.some(v => st.color[v] === c && v !== id))! };
      set({ vs: [...st.vs, id], color });
    } else drop(id);
  };
  const drop = (id: string) => {
    const color = { ...st!.color };
    delete color[id];
    set({ vs: st!.vs.filter(v => v !== id), color });
  };

  return (
    <>
      <Banner
        icon={<Icon><circle cx="12" cy="12" r="7" /><path d="M12 2.5v4M12 17.5v4M2.5 12h4M17.5 12h4" /><circle cx="12" cy="12" r="1.5" /></Icon>}
        title="Gun Stats"
        text="Damage, fire rate and time to kill for every CODM gun, checked against the Call of Duty Wiki every day."
        label="Guns with stats"
        count={st ? `${withStats} / ${list.length}` : undefined}
        sub={st ? "the rest aren't on the wiki yet" : undefined}
      />
      <div className="cb-tabs" id="gsTypes" role="tablist" aria-label="Gun class">
        {st && [{ q: '', name: 'All', cls: '' }, ...TYPES].map(t => (
          <button key={t.q} type="button" role="tab" data-type={t.q} aria-selected={st.type === t.q} onClick={() => set({ type: t.q })}>
            {t.name}<span className="cb-n">{t.q ? list.filter(g => g.cls === t.cls).length : list.length}</span>
          </button>
        ))}
      </div>

      <div className="gs-bar">
        <label className="lb-search gs-find" htmlFor="gsQ">
          <input className="lb-search-input" id="gsQ" type="search" placeholder="Find a gun" autoComplete="off" spellCheck="false" maxLength={30} onChange={e => st && set({ find: e.target.value.trim().toLowerCase() })} />
          <span className="lb-search-btn" aria-hidden="true">{SEARCH}</span>
        </label>
        <div className="gs-dist">
          <label htmlFor="gsM">Distance</label>
          <input type="range" id="gsM" min="0" max="60" step="1" value={st ? st.m : 10} style={st ? vars({ '--fill': (st.m / MAXM) * 100 + '%' }) : undefined} onChange={e => st && set({ m: +e.target.value })} />
          <output id="gsMOut" htmlFor="gsM">{st ? st.m : 10} m</output>
        </div>
        <div className="gs-seg" role="group" aria-label="Where the shots land">
          {['chest', 'head'].map(h => (
            <button key={h} type="button" data-hit={h} aria-pressed={(st ? st.hit : 'chest') === h} onClick={() => st && set({ hit: h })}>{h === 'chest' ? 'Chest' : 'Head'}</button>
          ))}
        </div>
      </div>

      <section className="ct-sec" aria-labelledby="gsCmpTitle">
        <header className="ct-head">
          <h2 className="ct-title" id="gsCmpTitle">Compare</h2>
          <p className="ct-sub">Time to kill at every distance. Tick up to three guns in the list below.</p>
        </header>
        <div className="gs-cmp">
          <div className="gs-chartbox">
            <div className="gs-legend" id="gsLegend">
              {st && st.vs.map(id => byId[id]).map(g => (
                <span key={g.id} className="gs-chip"><i style={{ background: st.color[g.id] }}></i>{g.name}<button type="button" data-drop={g.id} aria-label={`Remove ${g.name}`} onClick={() => drop(g.id)}>×</button></span>
              ))}
            </div>
            <Chart st={st} picks={st ? st.vs.map(id => byId[id]) : null} />
          </div>
          <div className="gs-sheet" id="gsSheet">{st && <Sheet st={st} picks={st.vs.map(id => byId[id])} />}</div>
        </div>
      </section>

      <section className="ct-sec" aria-labelledby="gsAllTitle">
        <header className="ct-head">
          <h2 className="ct-title" id="gsAllTitle">Every gun</h2>
          <p className="ct-sub" id="gsAllSub">{st ? `Multiplayer, base gun with no attachments, ${st.hit} shots at ${st.m} m. Tap a column to sort.` : 'Multiplayer, base gun with no attachments. Tap a column to sort.'}</p>
        </header>
        <div className="gs-table-wrap">
          <table className="gs-table">
            <thead>
              <tr>
                <th scope="col" className="gs-c-pick"><span className="gs-sr">Compare</span></th>
                {COLUMNS.map(([k, label, x]) => (
                  <th key={k} scope="col" className={x ? 'gs-c-x' : undefined} aria-sort={st && st.sort === k ? (st.dir > 0 ? 'ascending' : 'descending') : undefined}>
                    <button type="button" data-sort={k} onClick={() => st && set({ dir: st.sort === k ? -st.dir : 1, sort: k })}>{label}</button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody id="gsRows">
              {guns === 'fail' ? <tr><td colSpan={7} className="gs-empty">The gun list couldn't load right now. Try again in a moment.</td></tr> : st && <Rows st={st} guns={list} pick={pickGun} />}
            </tbody>
          </table>
        </div>
      </section>

      <section className="ct-sec" id="changes" aria-labelledby="gsLogTitle">
        <header className="ct-head">
          <h2 className="ct-title" id="gsLogTitle">Buffs and nerfs</h2>
          <p className="ct-sub">Every change to a gun's numbers on the wiki, spotted the day after it's made.</p>
        </header>
        <ol className="cs-rows gs-log" id="gsLog">
          {st && (log.length
            ? log.slice(0, 40).map((c, i) => <li key={i}><span className="cs-when">{logDay(c.day)}</span><span className="cs-row-main"><b>{c.gun}</b><small>{changeText(c)}</small></span></li>)
            : <li className="gs-log-empty"><span className="cs-row-main"><b>Nothing yet</b><small>Tracking started on Oct 29, 2026. When the wiki changes a gun's numbers, the change shows here the next day.</small></span></li>)}
        </ol>
      </section>

      <section className="ct-sec ct-sec--last" aria-labelledby="gsHowTitle">
        <header className="ct-head">
          <h2 className="ct-title" id="gsHowTitle">How it's worked out</h2>
          <p className="ct-sub">Numbers from the <Ext href="https://callofduty.fandom.com/wiki/Call_of_Duty:_Mobile">Call of Duty Wiki</Ext> (CC BY-SA), written by its players. Spot a wrong one? Fix it on the wiki and it shows here the next day.</p>
        </header>
        <ol className="ct-steps">
          <li>Take the gun's damage at that distance and multiply it by the hit zone's multiplier.</li>
          <li>Shots to kill = 100 health divided by that, rounded up.</li>
          <li>Time to kill = the gaps between those shots at the gun's fire rate. The first shot lands at 0 ms. Bullet travel, aiming and recoil aren't counted.</li>
        </ol>
      </section>
    </>
  );
}

/** The list: filtered by class and name, sorted by the picked column; unknowns always last. */
function Rows({ st, guns, pick }: { st: State; guns: Gun[]; pick: (id: string, on: boolean) => void }) {
  const sortVal = (g: Gun) => {
    const t = ttk(g, st.m, st.hit);
    const d = g.mp && dmgAt(g, st.m);
    return {
      name: g.name.toLowerCase(),
      ttk: t.ms ?? null,
      dmg: d == null ? null : -d, // bigger first
      rpm: g.rpm == null ? null : -g.rpm,
      mag: g.mag == null ? null : -g.mag,
      reload: g.reload,
    }[st.sort];
  };
  const list = guns
    .filter(g => !st.type || typeOf[g.cls].q === st.type)
    .filter(g => !st.find || g.name.toLowerCase().includes(st.find) || (g.wiki || '').toLowerCase().includes(st.find))
    .map(g => [g, sortVal(g)] as const)
    .sort((a, b) => {
      if (a[1] == null && b[1] == null) return a[0].name.localeCompare(b[0].name, 'en', { numeric: true });
      if (a[1] == null) return 1;
      if (b[1] == null) return -1;
      return (a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0) * st.dir;
    })
    .map(([g]) => g);
  if (!list.length) return <tr><td colSpan={7} className="gs-empty">No gun by that name.</td></tr>;
  return (
    <>
      {list.map(g => {
        const t = ttk(g, st.m, st.hit);
        const d = g.mp && dmgAt(g, st.m);
        const on = st.vs.includes(g.id);
        const full = !on && st.vs.length >= 3;
        return (
          <tr key={g.id} data-id={g.id} className={on ? 'is-on' : undefined}>
            <td className="gs-c-pick"><input type="checkbox" aria-label={`Compare ${g.name}`} checked={on} disabled={full} style={on ? vars({ '--sw': st.color[g.id] }) : undefined} onChange={e => pick(g.id, e.target.checked)} /></td>
            <td><span className="gs-gun">{g.img ? <img src={g.img} alt="" loading="lazy" decoding="async" /> : <i></i>}<span><b>{g.name}</b><small>{typeOf[g.cls].one}{g.fire ? ' · ' + g.fire.toLowerCase() : ''}</small></span></span></td>
            {t.shots === 1 ? (
              <td className="gs-ttk"><b>One shot</b><small>0 ms</small></td>
            ) : t.ms != null ? (
              <td className="gs-ttk"><b>{t.ms}<small> ms</small></b><small>{t.shots} shots</small></td>
            ) : (
              <td className="gs-ttk is-no"><small>{t.no}</small>{t.no!.startsWith('No stats') ? <> <Ext href={g.url}>Wiki</Ext></> : null}</td>
            )}
            <td>{d != null ? d : '–'}</td>
            <td>{g.rpm != null ? <>{num(g.rpm)}<small> rpm</small></> : '–'}</td>
            <td className="gs-c-x">{g.mag ?? '–'}</td>
            <td className="gs-c-x">{g.reload != null ? <>{g.reload}<small> s</small></> : '–'}</td>
          </tr>
        );
      })}
    </>
  );
}

/** TTK at every half metre, as a step line, with a crosshair that lists every picked gun under the pointer. */
function Chart({ st, picks }: { st: State | null; picks: Gun[] | null }) {
  const box = useRef<HTMLDivElement>(null);
  const tip = useRef<HTMLDivElement>(null);
  const cross = useRef<SVGLineElement>(null);
  const [width, setWidth] = useState(0);
  // phones fire resize when the address bar moves: only a width change redraws
  useLayoutEffect(() => {
    const measure = () => setWidth(box.current?.clientWidth || 0);
    measure();
    addEventListener('resize', measure);
    return () => removeEventListener('resize', measure);
  }, [!!st]); // eslint-disable-line react-hooks/exhaustive-deps
  // a redraw starts without the crosshair, as the old page's did
  useEffect(() => {
    if (tip.current) tip.current.hidden = true;
  });

  if (!st || !picks) return <div className="gs-chart" id="gsChart" ref={box}></div>;
  const lines = picks
    .map(g => {
      const pts: Array<[number, number | null]> = [];
      for (let m = 0; m <= MAXM; m += 0.5) pts.push([m, ttk(g, m, st.hit).ms ?? null]);
      return { g, pts };
    })
    .filter(l => l.pts.some(p => p[1] != null));
  const W = Math.max(300, width || 600);
  const H = W < 520 ? 220 : 280;
  const P = { l: 46, r: 14, t: 26, b: 30 };
  const top = Math.max(100, ...lines.flatMap(l => l.pts.map(p => p[1] || 0)));
  const stepY = top > 1200 ? 500 : top > 600 ? 200 : top > 300 ? 100 : 50;
  const ymax = Math.ceil((top * 1.08) / stepY) * stepY;
  const x = (m: number) => P.l + (m / MAXM) * (W - P.l - P.r);
  const y = (v: number) => H - P.b - (v / ymax) * (H - P.t - P.b);
  const grid: number[] = [];
  for (let v = 0; v <= ymax; v += stepY) grid.push(v);
  const ticks = [0, 10, 20, 30, 40, 50, 60];
  const path = (pts: Array<[number, number | null]>) => {
    let d = '';
    let prev: number | null = null;
    for (const [m, v] of pts) {
      if (v == null) { prev = null; continue; }
      d += prev == null ? `M${x(m)},${y(v)}` : `H${x(m)}V${y(v)}`;
      prev = v;
    }
    return d;
  };

  const move = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!picks.length || !tip.current || !cross.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * W;
    const m = Math.round(Math.min(MAXM, Math.max(0, ((px - P.l) / (W - P.l - P.r)) * MAXM)) * 2) / 2;
    cross.current.setAttribute('x1', String(x(m)));
    cross.current.setAttribute('x2', String(x(m)));
    // the tip is drawn by hand: it follows the pointer, and React never touches its insides
    const t = tip.current;
    t.replaceChildren();
    const head = document.createElement('b');
    head.textContent = `${num(m)} m, ${st.hit}`;
    t.append(head);
    for (const g of picks) {
      const k = ttk(g, m, st.hit);
      const row = document.createElement('span');
      const sw = document.createElement('i');
      sw.style.background = st.color[g.id];
      const name = document.createElement('em');
      name.textContent = g.name;
      const val = document.createElement('strong');
      val.textContent = k.ms != null ? `${k.ms} ms` : '–';
      row.append(sw, name, val);
      t.append(row);
    }
    t.hidden = false;
    const left = (x(m) / W) * r.width;
    t.style.left = Math.min(r.width - t.offsetWidth - 4, Math.max(4, left + 12)) + 'px';
  };
  const leave = () => {
    if (tip.current) tip.current.hidden = true;
  };

  return (
    <div className="gs-chart" id="gsChart" ref={box}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} role="img" aria-label="Time to kill by distance" onPointerMove={move} onPointerLeave={leave}>
        {grid.map(v => (
          <Fragment key={v}>
            <line className="gs-grid" x1={P.l} x2={W - P.r} y1={y(v)} y2={y(v)} />
            <text className="gs-ax" x={P.l - 8} y={y(v) + 4} textAnchor="end">{v}</text>
          </Fragment>
        ))}
        {ticks.map(m => <text key={m} className="gs-ax" x={x(m)} y={H - 10} textAnchor="middle">{m} m</text>)}
        <text className="gs-ax" x={P.l - 8} y="12" textAnchor="end">ms</text>
        {/* the slider's distance */}
        <line className="gs-now" x1={x(st.m)} x2={x(st.m)} y1={P.t} y2={H - P.b} />
        {lines.map(({ g, pts }) => <path key={g.id} className="gs-line" d={path(pts)} stroke={st.color[g.id]} />)}
        <line className="gs-cross" id="gsCross" ref={cross} x1="0" x2="0" y1={P.t} y2={H - P.b} {...HIDDEN} />
      </svg>
      <div className="gs-tip" id="gsTip" ref={tip} hidden></div>
      {picks.length ? null : <p className="gs-none">Tick a gun in the list below to see it here.</p>}
    </div>
  );
}

/** The picked guns side by side. */
function Sheet({ st, picks }: { st: State; picks: Gun[] }) {
  if (!picks.length) return null;
  const val = (g: Gun) => ttk(g, st.m, st.hit);
  const row = (label: string, f: (g: Gun) => ReactNode) => (
    <tr><th scope="row">{label}</th>{picks.map(g => <td key={g.id}>{f(g)}</td>)}</tr>
  );
  return (
    <table className="gs-vs">
      <thead><tr><th></th>{picks.map(g => <th key={g.id} scope="col"><i style={{ background: st.color[g.id] }}></i>{g.name}</th>)}</tr></thead>
      <tbody>
        {row(`TTK at ${st.m} m`, g => { const t = val(g); return t.shots === 1 ? <b>One shot</b> : t.ms != null ? <b>{t.ms} ms</b> : <small>{t.no}</small>; })}
        {row('Shots to kill', g => val(g).shots ?? '–')}
        {row(`Damage at ${st.m} m`, g => { const t = val(g); return t.raw != null ? <>{t.raw}{t.per !== t.raw ? <> <small>({t.per} {st.hit})</small></> : null}</> : '–'; })}
        {row('Damage by range', g => (g.mp ? <small>{steps(g)}</small> : '–'))}
        {row('Head / chest', g => (g.mp ? `${g.mp.head ?? '–'}× / ${g.mp.chest ?? '–'}×` : '–'))}
        {row('Fire rate', g => (g.rpm != null ? num(g.rpm) + ' rpm' : '–'))}
        {row('Magazine', g => g.mag ?? '–')}
        {row('Reload', g => (g.reload != null ? <>{g.reload} s{g.reloadEmpty != null ? <> <small>({g.reloadEmpty} s empty)</small></> : null}</> : '–'))}
        {row('Battle Royale damage', g => (g.br ? g.br.dmg.join(' / ') : '–'))}
        {row('Source', g => <><Ext href={g.url}>Wiki</Ext>{g.edited ? <> <small>· edited {new Date(g.edited + 'T00:00:00Z').toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })}</small></> : null}</>)}
      </tbody>
    </table>
  );
}
