// Every button of a game on a real controller, with a line from each name to its button; on a keyboard, the keys it uses light up.
//   <Controller game="eld" groups={[['Fight', [['Attack', 'R1', 'Left_Mouse'], ...]], ...]} />
// A press or a hover on a name lights its button, and two buttons light together. On a phone the controller stays on screen over the list.
import './controller.css';
import { useEffect, useMemo, useRef, useState } from 'react';
import { withBase } from '~/shell/paths';
import { Btn, Cap, type Control } from './YourButtons';
import { usePad } from './store';

export type ControlGroup = readonly [name: string, rows: readonly Control[]];

/** Where each button sits on its photo, in % from the left and the top. */
const SPOTS: Record<'ps' | 'xbox', Record<string, readonly [number, number]>> = {
  ps: { up: [20.1, 13.3], left: [15.2, 21.3], right: [25.5, 20.5], down: [20.6, 28], touchpad: [50.5, 13.7], options: [73.8, 7.6], triangle: [81.5, 11.8], circle: [89.1, 21.6], square: [74.8, 21.3], cross: [82.3, 31.1], l3: [36.2, 37.5], r3: [67.5, 37.5], ls: [36.2, 37.5], rs: [67.5, 37.5], l1: [18.4, 2.5], r1: [82.5, 2.5], l2: [22.8, 1.3], r2: [78.1, 1.3] },
  xbox: { l3: [22.3, 24], r3: [70.2, 47.2], ls: [22.3, 24], rs: [70.2, 47.2], up: [38, 44.2], left: [32.4, 52.5], right: [43.8, 52.1], down: [38.3, 60.4], touchpad: [44.1, 26.3], options: [60.3, 25.7], triangle: [79.3, 15.8], circle: [86.6, 25.9], square: [73.1, 25.6], cross: [80.8, 35.5], l1: [23.1, 3.2], r1: [76.7, 2.1], l2: [28.4, 0.9], r2: [71.9, -0.1] },
};
/** The photos are free to use as long as this stands under them. */
const PHOTO = {
  ps: ['A DualSense controller', 772, 'DualSense in Midnight Black', 'Chris Woodrich', 'Playstation_5_DualSense_controller_in_Midnight_Black,_2026-02-07_(front).jpg'],
  xbox: ['An Xbox controller', 802, 'Xbox Series Controller Carbon Black', 'uKER', 'Xbox_Series_Controller_Carbon_Black.jpg'],
} as const;

type K = string | readonly [string, number, 'twin'?]; // a key and how wide it is; the second Shift never lights
const KEYS: readonly (readonly K[])[] = [
  ['Esc', 'F1', 'F2', 'F3', 'F4', 'F5', 'F6', 'F7', 'F8', 'F9', 'F10', 'F11', 'F12'], ['~', ...'1234567890', '-', '=', ['Back', 1.6]], [['Tab', 1.5], ...'QWERTYUIOP', '[', ']', ['\\', 1.1]],
  [['Caps', 1.8], ...'ASDFGHJKL', ';', '’', ['Enter', 1.8]], [['Shift', 2.3], ...'ZXCVBNM', ',', '.', '/', 'Up', ['Shift', 1.3, 'twin']], [['Ctrl', 1.3], ['Alt', 1.3], ['Space', 6.2], ['Alt', 1.3, 'twin'], 'Left', 'Down', 'Right'],
];
const SIGN: Record<string, string> = { Up: '▲', Down: '▼', Left: '◀', Right: '▶' };
const SAME: Record<string, string> = { Left_Alt: 'Alt', Left_Shift: 'Shift', Caps_Lock: 'Caps' };

export function Controller({ game, groups }: { /** public/aaa/pads/<game>.webp stands behind it. */ game: string; groups: readonly ControlGroup[] }) {
  const [pad] = usePad(), [lit, light] = useState<readonly number[]>([]), [lines, draw] = useState<{ k: string; x: number; y: number; d: string }[]>([]);
  const box = useRef<HTMLDivElement>(null), photo = useRef<HTMLImageElement>(null);
  const { rows, on, two, used } = useMemo(() => {
    const rows = groups.flatMap(([, r]) => r).map(r => ({ r, keys: pad === 'pc' ? r[2] ?? '' : (pad === 'xbox' && r[3] || r[1]).toLowerCase() }));
    const on: Record<string, number[]> = {}, used: Record<string, number[]> = {}, two: number[] = [];
    rows.forEach(({ keys }, i) => {
      const parts = keys.split(/[+ ]/).filter(Boolean).map(k => SAME[k] ?? k);
      for (const k of parts) (used[k] ??= []).push(i);
      if (parts.length > 1) two.push(i); else if (parts[0]) (on[parts[0]] ??= []).push(i);
    });
    return { rows, on, two, used };
  }, [groups, pad]);
  useEffect(() => light([]), [rows]);

  const spots = pad === 'pc' ? null : SPOTS[pad];
  useEffect(() => {
    const cm = box.current, img = photo.current;
    if (!cm || !img || !spots) return;
    const place = () => {
      const o = cm.getBoundingClientRect(), p = img.getBoundingClientRect();
      draw(Object.keys(used).filter(k => spots[k]).map(k => {
        const x = p.left - o.left + (spots[k][0] / 100) * p.width, y = p.top - o.top + (spots[k][1] / 100) * p.height, b = cm.querySelector(`[data-k="${k}"]`)?.getBoundingClientRect();
        if (!b?.width) return { k, x, y, d: '' };
        const left = spots[k][0] < 50, from = b.top + b.height / 2 - o.top;
        return { k, x, y, d: k === 'touchpad' ? `M${b.left + b.width / 2 - o.left} ${b.bottom - o.top}L${x} ${y}` : `M${(left ? b.right : b.left) - o.left} ${from}h${left ? 20 : -20}L${x} ${y}` };
      }));
    };
    const seen = new ResizeObserver(place); // it also calls once at the start
    for (const el of [cm, img, ...cm.querySelectorAll('[data-k]')]) seen.observe(el);
    return () => seen.disconnect();
  }, [spots, used]);

  const has = (ids?: readonly number[]) => !!ids?.some(i => lit.includes(i));
  const say = (ids: readonly number[]) => ({ className: has(ids) ? 'is-on' : undefined, onClick: () => light(ids), onFocus: () => light(ids), onPointerEnter: (e: React.PointerEvent) => { if (e.pointerType === 'mouse') light(ids); } });
  const label = (k: string) => <button key={k} type="button" data-k={k} {...say(on[k])}><span><Cap t={k.length < 3 ? k.toUpperCase() : k} pad={pad} /></span><span>{on[k].map(i => <u key={i}>{rows[i].r[0]}</u>)}</span></button>;
  const side = (left: boolean) => spots && Object.keys(on).filter(k => spots[k] && k !== 'touchpad' && spots[k][0] < 50 === left).sort((a, b) => spots[a][1] - spots[b][1]).map(label);
  const key = (k: K, i: number, sign?: string) => { const [t, w, twin] = typeof k === 'string' ? [k, 1] : k, ids = twin ? undefined : used[t]; return <span key={i} style={{ flexGrow: w }} className={(ids ? 'is-used' : '') + (has(ids) ? ' is-on' : '')}>{sign ?? SIGN[t] ?? t}</span>; };
  let n = 0;
  return <div className="aa-cp-w">
    <div className="aa-box aa-cp" onPointerLeave={e => { if (e.pointerType === 'mouse') light([]); }}>
      <img className="aa-cp-bg" src={withBase(`/aaa/pads/${game}.webp`)} alt="" loading="lazy" decoding="async" />
      {pad === 'pc' ? (
        <div className="aa-kb" aria-hidden="true"><div className="aa-kb-k">{KEYS.map((r, i) => <div key={i}>{r.map((k, j) => key(k, j))}</div>)}</div><div className="aa-kb-m">{['Left_Mouse', 'Middle_Mouse', 'Right_Mouse'].map((k, i) => key(k, i, ''))}</div></div>
      ) : (
        <div className="aa-cm" ref={box}>
          <div className="aa-cm-l">{side(true)}</div>
          <div className="aa-cm-p">{on.touchpad && label('touchpad')}<img key={pad} ref={photo} src={withBase(`/aaa/pads/${pad}.webp`)} alt={PHOTO[pad][0]} width="1100" height={PHOTO[pad][1]} /></div>
          <div className="aa-cm-r">{side(false)}</div>
          <svg aria-hidden="true">{lines.map(({ k, x, y, d }) => <g key={k} className={has(used[k]) ? 'is-on' : undefined}><path d={d} /><circle cx={x} cy={y} r="4.5" /></g>)}</svg>
        </div>
      )}
      {pad !== 'pc' && two.length > 0 && <div className="aa-cp-two"><h3>Two buttons</h3><ul>{two.map(i => <li key={i}><button type="button" {...say([i])}><span>{rows[i].r[0]}</span><Btn ps={rows[i].r[1]} xbox={rows[i].r[3]} /></button></li>)}</ul></div>}
      <div className={'aa-cp-all' + (pad === 'pc' ? '' : ' is-small')}>{groups.map(([name, list]) => <div key={name}><h3>{name}</h3>{list.map(r => { const i = n++; return <button key={i} type="button" {...say([i])}><span>{r[0]}</span><Btn ps={r[1]} pc={r[2]} xbox={r[3]} /></button>; })}</div>)}</div>
    </div>
    {pad !== 'pc' && <p className="aa-note aa-cp-by">Controller photo: <a href={'https://commons.wikimedia.org/wiki/File:' + PHOTO[pad][4]} target="_blank" rel="noopener">{PHOTO[pad][2]}</a> by {PHOTO[pad][3]}, Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener">CC BY-SA 4.0</a>. Cut out and lightly edited.</p>}
  </div>;
}
