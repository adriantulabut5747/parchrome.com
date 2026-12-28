// The stages: how much room there is and what breaks. Every plan is drawn to one scale, so they can be compared at a glance.
import { useState } from 'react';
import { Page, useGame } from './Page';
import { pic } from './parts';
import { BREAKS, sizeOf, STAGES, type Break, type Floor, type Size, type Stage } from './stages.data';

const VIEW = 40; // units across a plan: a normal stage is 24, anything past 40 runs off the edge
function shape({ w, h, shape: s }: Floor): string {
  const x = -w / 2, y = -h / 2, c = s === 'oct' ? 0.293 * Math.min(w, h) : Math.min(w, h) * 0.12;
  if (s === 'rect') return `M${x} ${y}h${w}v${h}h${-w}z`;
  if (s === 'circle') return `M${x} 0a${w / 2} ${h / 2} 0 1 1 ${w} 0a${w / 2} ${h / 2} 0 1 1 ${-w} 0z`;
  if (s === 'half') return `M${x} ${-y}V0a${w / 2} ${h / 2} 0 1 1 ${w} 0V${-y}z`;
  if (s === 'hex') return `M${x + w * 0.25} ${y}h${w / 2}L${-x} 0L${-x - w * 0.25} ${-y}h${-w / 2}L${x} 0z`;
  return `M${x + c} ${y}H${-x - c}L${-x} ${y + c}V${-y - c}L${-x - c} ${-y}H${x + c}L${x} ${-y - c}V${y + c}z`;
}
/** `map`: as wide as its card, in place of a picture. */
const Plan = ({ f, map }: { f: Floor; map?: boolean }) => {
  const open = f.w === Infinity, wide = f.w > VIEW || f.h > VIEW;
  return (
    <svg className={'st-plan' + (open ? ' is-open' : '') + (map ? ' is-map' : '')} viewBox={map ? '-26 -15.5 52 31' : `${-VIEW / 2} ${-VIEW / 2} ${VIEW} ${VIEW}`} role="img" aria-label={open ? 'No walls at all' : `${f.w} by ${f.h}`}>
      {!open && <path className={wide ? 'is-wide' : undefined} d={shape(f)} />}
      <circle cx="-3" cy="0" r="1.500" /><circle className="is-foe" cx="3" cy="0" r="1.500" />
    </svg>
  );
};
export const BreakIcon = ({ b }: { b: Break }) => <img src={pic('icon', b.startsWith('floor') ? 'floor_break' : 'wall_break')} alt="" width="22" height="22" loading="lazy" />;
const SIZE: Record<Size, string> = { small: 'Small', normal: 'Normal size', big: 'Big', huge: 'Huge', endless: 'No walls' };
const FILTERS: [name: string, fits: (s: Stage) => boolean][] = [
  ['All', () => true], ['Something breaks', s => s.floors.some(f => f.breaks?.length)], ['Nothing breaks', s => s.floors.length > 0 && !s.floors.some(f => f.breaks?.length)],
  ['Small', s => sizeOf(s) === 'small'], ['Huge or endless', s => ['huge', 'endless'].includes(sizeOf(s)!)],
];

/** How much a card has to tell: the fullest first, so cards in a row are about as tall. */
const much = (s: Stage) => s.floors.length * 100 + s.floors.reduce((n, f) => n + (f.breaks?.length ?? 0), 0) * 10 + (s.note?.length ?? 0) / 10;
const size = (f: Floor) => (f.w === Infinity ? 'Endless' : `${f.w} × ${f.h}`);
const Breaks = ({ f }: { f: Floor }) => !!f.breaks?.length && <ul>{f.breaks.map(([b, c]) => <li key={b}><BreakIcon b={b} />{c > 1 && c + ' × '}{BREAKS[b][0]}</li>)}</ul>;
/** With a picture its plans stand under it. Without one the plan is the picture. */
function Card({ s }: { s: Stage }) {
  const kind = sizeOf(s), [only] = s.floors, how = !kind ? 'Size not measured' : s.floors.length > 1 ? `Starts ${SIZE[kind].toLowerCase()}, ${s.floors.length} areas` : SIZE[kind];
  return (
    <li className={'tk-box' + (s.pic ? '' : ' no-pic')}>
      {s.pic ? <img className="st-pic" src={pic('stage', s.pic)} alt="" width="800" height="450" loading="lazy" /> : <Plan f={only} map />}
      <div className="st-t"><h2>{s.name}</h2><p>{how}{!s.pic && kind !== 'endless' && ', ' + size(only)}</p></div>
      {s.pic ? s.floors.length > 0 && <div className="st-f">{s.floors.map((f, n) => <div key={n}><Plan f={f} /><p>{s.floors.length > 1 && <small>{n === 0 ? 'First' : n === 1 ? 'Then' : 'Last'}</small>}<b>{size(f)}</b></p><Breaks f={f} /></div>)}</div> : !!only.breaks?.length && <div className="st-f"><Breaks f={only} /></div>}
      {s.note && <p className="st-n">{s.note}</p>}
    </li>
  );
}

export function Stages() {
  const game = useGame(), [by, setBy] = useState(0), list = STAGES[game].filter(FILTERS[by][1]).sort((a, b) => much(b) - much(a)), used = [...new Set(STAGES[game].flatMap(s => s.floors.flatMap(f => (f.breaks ?? []).map(b => b[0]))))];
  const extra = list.filter(s => s.dlc), rest = list.filter(s => !s.dlc);
  return (
    <Page id="stages" both line={`All ${STAGES[game].length} stages of Tekken ${game}: how much room you get, where the walls are and what breaks.`}>
      <div className="tf-mv-by" role="group" aria-label="Show">{FILTERS.map(([n], i) => <button key={n} type="button" aria-pressed={i === by} onClick={() => setBy(i)}>{n}</button>)}</div>
      {rest.length > 0 && <ul className={'st is-' + game}>{rest.map(s => <Card key={s.name} s={s} />)}</ul>}
      {extra.length > 0 && <><h2 className="tk-h2">Sold separately</h2><ul className="st is-extra">{extra.map(s => <Card key={s.name} s={s} />)}</ul></>}
      <h2 className="tk-h2">What breaks do</h2>
      <dl className="st-b">{used.map(b => <div key={b} className="tk-box"><dt><BreakIcon b={b} />{BREAKS[b][0]}</dt><dd>{BREAKS[b][1]}</dd></div>)}</dl>
      <p className="tk-note">Every plan is drawn to the same scale, with the two fighters where they start in most stages. A small one means the wall is never far. Sizes and breaks from <a href="https://wavu.wiki/t/Stage" target="_blank" rel="noreferrer">wavu.wiki</a>, pictures by Bandai Namco.</p>
    </Page>
  );
}
