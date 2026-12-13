// The reactions engine (ported from genshin-reactions.js "THE WHEEL"): the element wheel + reaction card,
// on the Lobby (lobby: adds the "Full chart" key) and on /genshin-impact/reactions. One data file:
// /genshin-reactions.json. Portraits come from the feed's characters; without the feed the names still show.
import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react';
import { elIcon, feed, json, track, type FeedChar } from './core';
import { Tile } from './parts';

/* eslint-disable @typescript-eslint/no-explicit-any */
export interface Rx {
  id: string; name: string; fam: string; desc: string; pair: string[]; with?: string[]; els?: string[]; on?: string;
  swap?: string; by: string[]; since: string; tip: string; nums: [string, string][]; dmg?: string; direct?: boolean; amp: number[]; coef: number;
}
export interface RxData {
  version: string; reactions: Rx[]; families: { key: string; name: string; line: string }[];
  moonsign: { enable: string[]; level: string[] }; stellar: { enable: string[] }; levels: Record<string, number>;
}
export type People = Record<string, FeedChar>;

export const ELS = ['pyro', 'hydro', 'anemo', 'electro', 'dendro', 'cryo', 'geo'];
export const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
// The drawn four-point star (the header frame's), standing in for Stellar Glimmer: there's no icon file.
export const STAR = <svg className="rx-star" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 0c.6 4.2 1.8 5.4 6 6-4.2.6-5.4 1.8-6 6-.6-4.2-1.8-5.4-6-6 4.2-.6 5.4-1.8 6-6z" /></svg>;
export const MOON = <img src="/images/genshin/element/moonsign.webp" alt="" />;
export const MODE_ICON: Record<string, ReactNode> = { lunar: MOON, stellar: STAR };
export const fmt = (n: number) => Math.round(n).toLocaleString('en-US');

/** The reactions file and the roster (name -> feed character), together. */
let dataP: Promise<[RxData, People]> | null = null;
export function rxData() {
  dataP ||= Promise.all([
    json<RxData>('/genshin-reactions.json'),
    feed().then(f => Object.fromEntries((f.characters || []).map(c => [c.name, c])) as People).catch(() => ({}) as People),
  ]);
  dataP.catch(() => (dataP = null));
  return track(dataP);
}

// "Traveler (Cryo)" is the feed's plain "Traveler".
const who = (name: string, map: People) => map[name] || map[name.replace(/ \(.*\)$/, '')];
const Face = ({ name, map }: { name: string; map: People }) => {
  const c = who(name, map);
  return <figure className="rx-face">{c ? <Tile icon={c.icon} rarity={c.rarity} name={name} /> : <span className="gi-tile" />}<figcaption>{name}</figcaption></figure>;
};
export const Faces = ({ names, map }: { names: string[]; map: People }) => <div className="rx-faces">{names.map((n, i) => <Face key={i} name={n} map={map} />)}</div>;
const orList = (a: string[]) => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' or ' + a[a.length - 1]);
export const els = (r: Rx) => r.els || (r.with ? [r.pair[0], r.with[0]] : r.pair);
/** Element icons joined by "+". */
export const ElRow = ({ list }: { list: string[] }) => <>{list.map((el, i) => <Fragment key={i}>{i ? <span aria-hidden="true">+</span> : null}<img src={elIcon(el)} alt={cap(el)} title={cap(el)} /></Fragment>)}</>;
export const Nums = ({ r }: { r: Rx }) => <dl className="rx-nums">{r.nums.map(([k, v], i) => <div key={i}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>;

// Does reaction r happen when a and b meet? (follow-ups like Aggravate never sit on the wheel)
const hits = (r: Rx, a: string, b: string) =>
  !r.on && (r.with ? (r.pair[0] === a && r.with.includes(b)) || (r.pair[0] === b && r.with.includes(a)) : r.pair.includes(a) && r.pair.includes(b));

const MODE_NOTE: Record<string, string> = {
  classic: 'Classic = no Lunar or Stellar character in your team: every reaction works the normal way.',
  lunar: "Lunar = a Lunar character like Ineffa or Columbina in your team: Hydro's reactions change.",
  stellar: "Stellar = a Stellar character like Sandrone or the Cryo Traveler in your team: Cryo's reactions change.",
};
const C = 200;
const R = 140;
const POS = ELS.map((_, i) => {
  const t = -Math.PI / 2 + (i * 2 * Math.PI) / ELS.length;
  return [C + R * Math.cos(t), C + R * Math.sin(t)];
});

/** THE WHEEL: pick two elements (a third starts a new pair from the last), or a reaction from the list.
 * `go` gets the show(id) function, for rows elsewhere on the page. */
export function Wheel({ D, map, lobby, go }: { D: RxData; map: People; lobby?: boolean; go?: React.MutableRefObject<(id: string) => void> }) {
  const RX = D.reactions;
  const byId = Object.fromEntries(RX.map(r => [r.id, r]));
  const fam = Object.fromEntries(D.families.map(f => [f.key, f]));
  const [st, setSt] = useState<{ mode: string; picked: string[]; follow: Rx | null }>(() => {
    const start = !lobby && typeof location !== 'undefined' ? new URLSearchParams(location.search).get('r') : null;
    return (start && byId[start] && showState(start, 'classic')) || { mode: 'classic', picked: ['pyro', 'hydro'], follow: null };
  });
  function showState(id: string, mode: string) {
    const r = byId[id];
    if (!r) return null;
    // Show one reaction: its elements, in the party mode it needs. A classic reaction that has a Lunar /
    // Stellar version switches back to Classic; any other keeps the mode (the card says "no version").
    if (MODE_ICON[r.fam]) mode = r.fam;
    else if (RX.some(x => x.swap === id)) mode = 'classic';
    return { mode, picked: els(r).slice(), follow: r.on ? r : null };
  }
  const show = (id: string) => setSt(s => showState(id, s.mode) || s);
  if (go) go.current = show;
  const { mode, picked } = st;
  const find = (a: string, b: string) => {
    const base = RX.find(r => r.fam !== 'lunar' && r.fam !== 'stellar' && hits(r, a, b)) || null;
    const variant = mode === 'classic' ? null : RX.find(r => r.fam === mode && hits(r, a, b)) || null;
    return { r: variant || base, base, variant };
  };
  // A follow-up (Aggravate, ...) is shown as itself, outside any pair.
  const f = st.follow ? { r: st.follow, base: null, variant: null } : picked.length === 2 ? find(picked[0], picked[1]) : { r: null, base: null, variant: null };
  const { r, base, variant } = f;
  useEffect(() => {
    if (!lobby && r) history.replaceState(history.state, '', location.pathname + '?r=' + r.id + location.hash);
  }, [r && r.id]); // eslint-disable-line react-hooks/exhaustive-deps
  const choose = (el: string) => setSt(s => ({ ...s, follow: null, picked: s.picked.length >= 2 ? [el] : s.picked[0] === el ? [el] : [s.picked[0], el] }));
  const setMode = (m: string) => setSt(s => ({ ...s, mode: m }));
  // The line under the description: who swaps it in, what it becomes with them, or why nothing changed.
  let extra: ReactNode = null;
  if (r) {
    if (variant) extra = <><p className="rx-swap-t">{MODE_ICON[r.fam]}<span>Replaces <b>{byId[r.swap!].name}</b> when {orList(r.by)} is in your team. Since {r.since}.</span></p><Faces names={r.by} map={map} /></>;
    else {
      const up = RX.find(x => x.swap === r.id && (mode === 'classic' || x.fam === mode) && hits(x, picked[0], picked[1]));
      if (up) extra = <p className="rx-swap-t">{MODE_ICON[up.fam]}<span>With {orList(up.by)} in your team this becomes <button type="button" className="rx-go" data-go={up.id} onClick={() => show(up.id)}>{up.name}</button>.</span></p>;
      else if (mode !== 'classic' && base && !base.on)
        extra = <p className="rx-swap-t is-none">{MODE_ICON[mode]}<span>{mode === 'lunar' ? 'No Lunar version: every Lunar reaction needs Hydro, with Electro, Dendro or Geo.' : 'No Stellar version: Stellar Glimmer needs Cryo, with Electro or Anemo.'}</span></p>;
    }
  }
  const pts = picked.map(el => POS[ELS.indexOf(el)]);
  const two = picked.length > 1;
  return (
    <>
      <div className="rx-wheel-col">
        <div className="gi-tray gi-tray--sm rx-mode" role="tablist" aria-label="Your party">
          {[['classic', null, 'Classic'], ['lunar', MOON, 'Lunar'], ['stellar', STAR, 'Stellar']].map(([k, ico, name]) => (
            <Fragment key={k as string}>{k !== 'classic' ? '\n          ' : null}<button type="button" className={'gi-tab' + (mode === k ? ' active' : '')} role="tab" data-mode={k as string} aria-selected={mode === k} onClick={() => setMode(k as string)}>{ico}{name}</button></Fragment>
          ))}
        </div>
        <svg className="gi-wheel" viewBox="0 0 400 400" role="group" aria-label="Elements" data-mode={mode}
          onClick={e => { const g = (e.target as Element).closest<SVGGElement>('.rx-node'); if (g) choose(g.dataset.el!); }}
          onKeyDown={e => { const g = (e.target as Element).closest<SVGGElement>('.rx-node'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); choose(g.dataset.el!); } }}>
          <circle className="rx-ring" cx={C} cy={C} r={R + 44} /><circle className="rx-ring" cx={C} cy={C} r={R - 44} />
          <polygon className="rx-poly" points={POS.map(p => p.join(',')).join(' ')} />
          <g className="rx-links">{pts.length > 1 ? pts.map((p, i) => (i < pts.length - 1 || pts.length > 2 ? <line key={i} className="rx-link" x1={p[0]} y1={p[1]} x2={pts[(i + 1) % pts.length][0]} y2={pts[(i + 1) % pts.length][1]} /> : null)) : null}</g>
          <text className="rx-mid-k" x={C} y={C - 8}>{r ? fam[r.fam].name : two ? 'No reaction' : 'Tap one more'}</text><text className="rx-mid" x={C} y={C + 14}>{r ? r.name : ''}</text>
          {ELS.map((el, i) => (
            <g key={el} className={'rx-node' + (picked.includes(el) ? ' is-on' : '')} data-el={el} tabIndex={0} role="button" aria-label={cap(el)} transform={`translate(${POS[i][0]},${POS[i][1]})`}>
              <circle className="rx-halo" r="39" /><circle r="30" /><image href={elIcon(el)} x="-17" y="-17" width="34" height="34" /><text y="50">{cap(el)}</text>
            </g>
          ))}
        </svg>
        <p className="rx-mode-note">{MODE_NOTE[mode]}</p>
      </div>
      <div className="gi-box rx-card" aria-live="polite">
        <p className={'rx-kind' + (r && MODE_ICON[r.fam] ? ' is-new' : '')}>{r ? <>{MODE_ICON[r.fam] || null}{fam[r.fam].name}</> : two ? 'No reaction' : 'Tap a second element'}</p>
        <h3 className="rx-name">{r ? r.name : two ? 'Nothing happens' : cap(picked[0])}</h3>
        <p className="rx-eq">{picked.map((el, i) => <Fragment key={i}>{i ? <span aria-hidden="true">+</span> : null}<img src={elIcon(el)} alt="" />{cap(el)}</Fragment>)}</p>
        <p className="rx-desc">{r ? r.desc : two ? "Anemo, Geo and Dendro don't react with each other, and no element reacts with itself." : 'Choose another element on the wheel.'}</p>
        <div className="rx-extra">{r ? <Nums r={r} /> : null}{extra}</div>
        <div className="rx-list">{RX.map(x => (
          <button key={x.id} type="button" data-id={x.id} className={[MODE_ICON[x.fam] ? 'is-' + x.fam : '', r && x.id === r.id ? 'is-on' : ''].filter(Boolean).join(' ') || undefined} onClick={() => show(x.id)}>{MODE_ICON[x.fam] || null}{x.name}</button>
        ))}</div>
        {lobby ? <a className="gi-key gi-all rx-more" href="/genshin-impact/reactions">Full reactions chart<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg></a> : null}
      </div>
    </>
  );
}

/** A `.gi-rx` box with the wheel in it once the data is in (`wait` = the placeholder until then). */
export function RxBox({ className, id, kind, wait, go, onData }: { className: string; id?: string; kind: 'lobby' | 'page'; wait: ReactNode; go?: React.MutableRefObject<(id: string) => void>; onData?: (d: [RxData, People]) => void }) {
  const [d, setD] = useState<[RxData, People] | null | false>(null);
  const cb = useRef(onData);
  cb.current = onData;
  useEffect(() => {
    rxData().then(x => { setD(x); cb.current?.(x); }, err => { console.error('genshin-reactions.json failed to load:', err); setD(false); });
  }, []);
  return (
    <div className={className} id={id} data-rx={kind}>
      {d === null ? wait : d === false ? <p className="gi-box gi-empty">Couldn’t load the reactions right now. Try again in a bit.</p> : <Wheel D={d[0]} map={d[1]} lobby={kind === 'lobby'} go={go} />}
    </div>
  );
}
/* eslint-enable @typescript-eslint/no-explicit-any */
