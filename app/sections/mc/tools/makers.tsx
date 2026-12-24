// What the item makers (Enchant, Fireworks) share: the game's tooltip, who gets the item, its name and lore.
import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react';
import { Select, TARGETS } from '../Bench';
import * as F from '../font';
import { sized, useWidth } from './ColorCodes';
import './makers.css';

/** The 16 chat colours a name can take, in the order the pages show them. */
export const COLORS: Record<string, string> = {
  white: 'ffffff', gray: 'aaaaaa', dark_gray: '555555', black: '000000', red: 'ff5555', dark_red: 'aa0000', gold: 'ffaa00', yellow: 'ffff55',
  green: '55ff55', dark_green: '00aa00', aqua: '55ffff', dark_aqua: '00aaaa', blue: '5555ff', dark_blue: '0000aa', light_purple: 'ff55ff', dark_purple: 'aa00aa',
};
export const linesOf = (text: string) => text.split('\n').map(l => l.trim()).filter(Boolean);

/** An item's tooltip as the game draws it: its font on the dark purple plate. Lines the stage has no room for are counted. */
export function Tip({ stage, lines }: { stage: RefObject<HTMLElement | null>; lines: F.Run[][] }) {
  const cv = useRef<HTMLCanvasElement>(null);
  const draw = () => {
    const c = cv.current, st = stage.current;
    if (!c || !st || !F.ready()) return;
    const beside = (c.previousElementSibling as HTMLElement | null)?.offsetWidth ?? 0;
    const room = Math.max(4, Math.floor((st.clientHeight - 56) / 20));
    const show = lines.length > room ? [...lines.slice(0, room - 1), [{ text: 'and ' + (lines.length - room + 1) + ' more', color: 'aaaaaa' }]] : lines;
    const w = Math.max(...show.map(F.width)) + 9, h = show.length * 10 + (show.length > 1 ? 2 : 0) + 7;
    const fits = (k: number) => w * k <= st.clientWidth - beside - 56;
    const s = st.clientWidth >= 900 && fits(3) && h * 3 <= st.clientHeight - 56 ? 3 : fits(2) ? 2 : 1;
    const x = sized(c, w * s, h * s);
    x.scale(s, s);
    x.fillStyle = 'rgba(16, 0, 16, 0.94)';
    x.fillRect(1, 0, w - 2, h);
    x.fillRect(0, 1, w, h - 2);
    const g = x.createLinearGradient(0, 1, 0, h - 1);
    g.addColorStop(0, 'rgba(80, 0, 255, 0.5)');
    g.addColorStop(1, 'rgba(40, 0, 127, 0.5)');
    x.fillStyle = g;
    for (const [a, b, d, e] of [[1, 1, w - 2, 1], [1, h - 2, w - 2, 1], [1, 2, 1, h - 4], [w - 2, 2, 1, h - 4]]) x.fillRect(a, b, d, e);
    show.forEach((l, i) => F.draw(x, l, 5, 4 + i * 10 + (i ? 2 : 0)));
  };
  useLayoutEffect(draw);
  useEffect(() => F.load(draw), []); // eslint-disable-line react-hooks/exhaustive-deps
  useWidth(stage, draw);
  return <canvas className="mk-tip" ref={cv} role="img" aria-label={'Tooltip: ' + lines.map(l => l.map(r => r.text).join('')).join(', ')} />;
}

/** A selector, or a player typed by name ('' until something is typed). */
export function GiveTo({ value, set, label = 'Give to' }: { value: string; set: (v: string) => void; label?: string }) {
  const named = !TARGETS.some(t => t[0] === value);
  return <>
    <Select label={label} value={named ? 'name' : value} items={[...TARGETS, ['name', 'A player by name']]} pick={v => set(v === 'name' ? '' : v)} />
    {named && <label className="mb-field"><span>Player name</span><input type="text" autoComplete="off" spellCheck={false} placeholder="Steve" value={value} onChange={e => set(e.target.value)} /></label>}
  </>;
}

/** The item's name, the name's colour ('' = the game's own) and its lore. */
export function NameFields({ name, setName, color, setColor, lore, setLore, eg }: {
  name: string; setName: (v: string) => void; color: string; setColor: (v: string) => void; lore: string; setLore: (v: string) => void; eg: [string, string];
}) {
  return <>
    <label className="mb-field"><span>Name</span><input type="text" maxLength={50} placeholder={eg[0]} autoComplete="off" spellCheck={false} value={name} onChange={e => setName(e.target.value)} /></label>
    <div className="mb-sws" role="group" aria-label="Name colour">
      {Object.keys(COLORS).map(c => {
        const on = color === c, said = c.replace('_', ' ');
        return <button key={c} type="button" className="mb-sw" data-color={c} aria-pressed={on} aria-label={said} title={on ? said + ', press again for the default' : said} style={{ '--c': '#' + COLORS[c] } as React.CSSProperties} onClick={() => setColor(on ? '' : c)} />;
      })}
    </div>
    <label className="mb-field"><span>Lore, one line per row</span><textarea rows={2} placeholder={eg[1]} spellCheck={false} value={lore} onChange={e => setLore(e.target.value)} /></label>
  </>;
}
